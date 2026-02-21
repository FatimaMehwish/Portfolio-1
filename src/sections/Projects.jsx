import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'Project One',
    description: 'A responsive web app built with React. Features modern UI and smooth interactions.',
    tags: ['React', 'CSS', 'Vite'],
    link: '#',
    repo: '#',
  },
  {
    id: 2,
    title: 'Project Two',
    description: 'Dashboard and data visualization tool. Clean architecture and reusable components.',
    tags: ['React', 'JavaScript', 'API'],
    link: '#',
    repo: '#',
  },
  {
    id: 3,
    title: 'Project Three',
    description: 'Portfolio and blog hybrid. Fast load times and SEO-friendly structure.',
    tags: ['React', 'Markdown', 'SSG'],
    link: '#',
    repo: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects__inner">
        <h2 className="projects__title">Projects</h2>
        <p className="projects__subtitle">
          A selection of things I've built recently.
        </p>
        <ul className="projects__list">
          {projects.map((project) => (
            <li key={project.id} className="project-card">
              <div className="project-card__content">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>
                <div className="project-card__links">
                  <a href={project.link} className="project-card__link">Live</a>
                  <a href={project.repo} className="project-card__link">Code</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
