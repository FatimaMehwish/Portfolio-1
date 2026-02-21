import './About.css'

const skills = ['React', 'JavaScript', 'CSS', 'HTML', 'Vite', 'Git']

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner">
        <h2 className="about__title">About me</h2>
        <div className="about__grid">
          <div className="about__text">
            <p>
              I'm a developer who loves turning ideas into polished interfaces.
              I focus on performance, accessibility, and clean code.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new tools and contributing
              to open source. Always learning, always building.
            </p>
          </div>
          <div className="about__skills">
            <h3 className="about__skills-title">Technologies I use</h3>
            <ul className="about__skills-list">
              {skills.map((skill) => (
                <li key={skill} className="about__skill">{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
