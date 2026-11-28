import { useState } from 'react'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13m-5-5 5 5-5 5" />
    </svg>
  )
}

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="newsletter">
      <div>
        <p className="eyebrow">A NOTE FROM THE STUDIO</p>
        <h2>More colour, <em>now and then.</em></h2>
      </div>
      <form
        className="newsletter-form"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
        <input id="newsletter-email" type="email" placeholder="Your email address" required />
        <button type="submit" aria-label="Subscribe to the newsletter"><ArrowIcon /></button>
      </form>
      {submitted && <p className="newsletter-success" role="status">Thank you. You’re on the list.</p>}
    </section>
  )
}
