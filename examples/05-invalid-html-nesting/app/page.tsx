'use client'

export default function Page() {
  return (
    <main>
      <h1>Invalid HTML nesting example</h1>

      {/* Bad on purpose: a div inside p is invalid HTML. */}
      <p>
        This paragraph contains an invalid child.
        <div>Invalid div inside paragraph</div>
      </p>

      {/* Correct version:
      <div>
        <p>This paragraph is valid.</p>
        <div>Valid sibling div</div>
      </div>
      */}
    </main>
  )
}
