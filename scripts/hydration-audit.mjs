#!/usr/bin/env node
/*
  Hydration audit smoke test for Next.js/React projects.

  This is intentionally lightweight: no dependencies, no AST parser.
  It flags common patterns that often cause hydration mismatch bugs.

  Usage:
    node scripts/hydration-audit.mjs ./app ./src ./pages ./components
*/

import fs from 'node:fs'
import path from 'node:path'

const DEFAULT_TARGETS = ['app', 'src', 'pages', 'components']
const targets = process.argv.slice(2)
const roots = targets.length > 0 ? targets : DEFAULT_TARGETS

const IGNORE_DIRS = new Set([
  '.git', '.next', 'node_modules', 'dist', 'build', 'coverage', '.turbo', '.vercel', 'out'
])

const EXTENSIONS = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs'])

const rules = [
  {
    id: 'browser-api-window',
    severity: 'high',
    label: 'window/document/navigator in render path risk',
    regex: /\b(window|document|navigator)\s*\./g,
    hint: 'Move browser-only reads to useEffect, useSyncExternalStore, or a no-SSR component.'
  },
  {
    id: 'storage-api',
    severity: 'high',
    label: 'localStorage/sessionStorage in render path risk',
    regex: /\b(localStorage|sessionStorage)\s*\./g,
    hint: 'Render a stable fallback first, then read storage after mount.'
  },
  {
    id: 'match-media',
    severity: 'high',
    label: 'matchMedia in render path risk',
    regex: /\bmatchMedia\s*\(/g,
    hint: 'Use an effect or useSyncExternalStore with a server snapshot.'
  },
  {
    id: 'date-now',
    severity: 'medium',
    label: 'Date/time-dependent rendering risk',
    regex: /\b(new\s+Date\s*\(|Date\.now\s*\(|\.toLocale(DateString|TimeString|String)\s*\()/g,
    hint: 'Pass a stable server value or render a placeholder until mounted.'
  },
  {
    id: 'random',
    severity: 'medium',
    label: 'Random/id rendering risk',
    regex: /\b(Math\.random\s*\(|crypto\.randomUUID\s*\()/g,
    hint: 'Generate IDs on the server and pass them as props, or use stable React IDs where appropriate.'
  },
  {
    id: 'typeof-window',
    severity: 'medium',
    label: 'typeof window conditional rendering risk',
    regex: /typeof\s+window\s*!==?\s*['"]undefined['"]/g,
    hint: 'Do not branch rendered markup on typeof window during the first render.'
  },
  {
    id: 'suppress-warning',
    severity: 'low',
    label: 'suppressHydrationWarning escape hatch detected',
    regex: /suppressHydrationWarning/g,
    hint: 'Confirm this is unavoidable and only one level deep.'
  },
  {
    id: 'dangerously-set-html',
    severity: 'low',
    label: 'dangerouslySetInnerHTML can hide server/client HTML differences',
    regex: /dangerouslySetInnerHTML/g,
    hint: 'Ensure the HTML string is byte-stable between server and first client render.'
  }
]

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files
  const stat = fs.statSync(dir)
  if (stat.isFile()) {
    if (EXTENSIONS.has(path.extname(dir))) files.push(dir)
    return files
  }
  if (!stat.isDirectory()) return files
  const base = path.basename(dir)
  if (IGNORE_DIRS.has(base)) return files
  for (const entry of fs.readdirSync(dir)) {
    walk(path.join(dir, entry), files)
  }
  return files
}

function lineNumberForIndex(text, index) {
  return text.slice(0, index).split('\n').length
}

function getLine(text, lineNumber) {
  return text.split('\n')[lineNumber - 1]?.trim() ?? ''
}

function hasIgnoreComment(text, lineNumber, ruleId) {
  const lines = text.split('\n')
  const current = lines[lineNumber - 1] ?? ''
  const previous = lines[lineNumber - 2] ?? ''
  const marker = 'hydration-audit-ignore'
  return (
    current.includes(marker) ||
    previous.includes(marker) ||
    current.includes(`hydration-audit-ignore ${ruleId}`) ||
    previous.includes(`hydration-audit-ignore-next-line ${ruleId}`)
  )
}

function isProbablyInsideEffect(text, index) {
  const before = text.slice(0, index)
  const lastEffect = Math.max(
    before.lastIndexOf('useEffect('),
    before.lastIndexOf('useLayoutEffect('),
    before.lastIndexOf('useInsertionEffect(')
  )
  if (lastEffect === -1) return false

  const between = text.slice(lastEffect, index)
  const effectClose = between.lastIndexOf('],')
  const nextHookOrFunction = Math.max(
    between.lastIndexOf('function '),
    between.lastIndexOf('export function '),
    between.lastIndexOf('return (')
  )

  // Lightweight heuristic: if the risky call appears shortly after a useEffect call
  // and before the dependency array closes, it is probably post-hydration code.
  return effectClose === -1 && between.length < 2000 && nextHookOrFunction <= 20
}

function hasUseClientDirective(text) {
  const head = text.slice(0, 300)
  return /['"]use client['"]/.test(head)
}

const allFiles = []
for (const root of roots) {
  walk(path.resolve(process.cwd(), root), allFiles)
}

const findings = []
for (const file of [...new Set(allFiles)]) {
  const text = fs.readFileSync(file, 'utf8')
  const isClient = hasUseClientDirective(text)
  const normalizedFile = file.split(path.sep).join('/')
  const isAppRouterServerComponent = normalizedFile.includes('/app/') && !isClient

  for (const rule of rules) {
    rule.regex.lastIndex = 0
    let match
    while ((match = rule.regex.exec(text)) !== null) {
      const line = lineNumberForIndex(text, match.index)
      if (hasIgnoreComment(text, line, rule.id)) continue

      // Values read inside effects usually update after hydration, so they are
      // not first-render mismatches. This is a heuristic, not a parser.
      if (isProbablyInsideEffect(text, match.index)) continue

      // App Router Server Components do not hydrate as client components.
      // Date/random in Server Components may be fine when passed as stable props.
      if (isAppRouterServerComponent && ['date-now', 'random'].includes(rule.id)) continue

      const snippet = getLine(text, line)
      let severity = rule.severity

      // Browser APIs in Server Components often fail even earlier than hydration,
      // but they are still worth surfacing clearly.
      if (!isClient && ['browser-api-window', 'storage-api', 'match-media'].includes(rule.id)) {
        severity = 'critical'
      }

      findings.push({
        severity,
        file: path.relative(process.cwd(), file),
        line,
        rule: rule.id,
        label: rule.label,
        snippet,
        hint: rule.hint,
        clientComponent: isClient
      })
    }
  }
}

const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 }
findings.sort((a, b) => {
  const severityDelta = severityOrder[a.severity] - severityOrder[b.severity]
  if (severityDelta !== 0) return severityDelta
  return a.file.localeCompare(b.file) || a.line - b.line
})

console.log('Hydration audit report')
console.log(`Scanned files: ${new Set(allFiles).size}`)
console.log(`Findings: ${findings.length}`)
console.log('')

if (findings.length === 0) {
  console.log('No obvious hydration-risk patterns found.')
  process.exit(0)
}

for (const f of findings) {
  console.log(`[${f.severity}] ${f.file}:${f.line} ${f.label}`)
  console.log(`  ${f.snippet}`)
  console.log(`  Hint: ${f.hint}`)
  if (!f.clientComponent && ['critical'].includes(f.severity)) {
    console.log('  Note: this file does not appear to start with "use client".')
  }
  console.log('')
}

const hasCritical = findings.some((f) => f.severity === 'critical')
process.exit(hasCritical ? 2 : 0)
