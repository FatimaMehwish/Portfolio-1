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
           Bibimehwish1100@gmail.com
          </a>
          <a href="https://github.com/FatimaMehwish" target="_blank" rel="noopener noreferrer" className="contact__link">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/fatima-mehwish-a65b7a302" target="_blank" rel="noopener noreferrer" className="contact__link">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
