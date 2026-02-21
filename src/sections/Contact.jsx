import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <h2 className="contact__title">Get in touch</h2>
        <p className="contact__text">
          I'm open to new opportunities and conversations. Say hello.
        </p>
        <div className="contact__links">
          <a href="mailto:hello@example.com" className="contact__link">
            hello@example.com
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact__link">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact__link">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
