import { useState } from 'react'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13m-5-5 5 5-5 5" />
    </svg>
  )
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="contact-page section-wrap">
      <div className="contact-copy">
        <p className="eyebrow">COPENHAGEN · SRI LANKA</p>
        <h1>Let’s talk <em>gemstones.</em></h1>
        <p>
          Questions about a stone, sourcing, or a private collection?
          Send us a note and our studio will be in touch.
        </p>
        <div className="contact-details">
          <span>studio@ceylonnordicgems.com</span>
          <span>+45 00 00 00 00</span>
        </div>
      </div>
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Message<textarea name="message" rows={6} required /></label>
        <button className="button button-dark" type="submit">
          Send enquiry <ArrowIcon />
        </button>
        {submitted && (
          <p className="contact-success" role="status">
            Thank you. Your message is ready for our studio.
          </p>
        )}
      </form>
    </section>
  )
}
