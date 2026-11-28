function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13m-5-5 5 5-5 5" />
    </svg>
  )
}

export function AboutPage() {
  return (
    <section className="story" id="our-story">
      <div className="story-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1560427450-00fa9481f01e?auto=format&fit=crop&w=1200&q=85"
          alt="Assorted loose gemstones in a range of natural colours"
        />
        <span className="story-image-label">COLOUR FROM THE EARTH</span>
      </div>
      <div className="story-copy">
        <p className="eyebrow">A LOVE OF NATURAL STONES</p>
        <h2>Every stone has<br />its own <em>story.</em></h2>
        <p>
          From the gem-rich earth of Sri Lanka to our Copenhagen studio, we look for natural colour,
          fascinating inclusions, and the small details that make each gemstone one of a kind.
        </p>
        <a className="text-link" href="#/craft">
          How we choose gemstones <ArrowIcon />
        </a>
        <div className="story-signature">A closer look at nature <span>✳</span></div>
      </div>
    </section>
  )
}
