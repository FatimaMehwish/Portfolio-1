import './Hero.css'

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <p className="hero__greeting">Hi, I'm</p>
        <h1 className="hero__title">Fatima Mehwish</h1>
        <p className="hero__tagline">
          Frontend Developer &amp; UI enthusiast. I build clean, fast web experiences.
        </p>
        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={scrollToProjects}>
            View my work
          </button>
          <a
            href="#contact"
            className="hero__btn hero__btn--secondary"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Get in touch
          </a>
        </div>
      </div>
      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
