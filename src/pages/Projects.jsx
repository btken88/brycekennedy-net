import './Projects.css';

const projects = [
  {
    name: 'Personal Site',
    description: 'This website — built with React and deployed via GitHub Pages. Includes a CSS positioning reference.',
    url: 'https://brycekennedy.net',
    tags: ['React', 'CSS', 'React Router'],
    status: 'Live',
    color: 'blue',
  },
  {
    name: 'Project Two',
    description: 'A description of another project. Replace this with your actual project details.',
    url: '#',
    tags: ['Node.js', 'PostgreSQL', 'REST API'],
    status: 'In Progress',
    color: 'purple',
  },
  {
    name: 'Project Three',
    description: 'Another project showcase slot. Fill in with a real project link and description.',
    url: '#',
    tags: ['TypeScript', 'GraphQL', 'React'],
    status: 'Live',
    color: 'green',
  },
  {
    name: 'Open Source Contributions',
    description: 'Various contributions to open-source projects across the ecosystem.',
    url: 'https://github.com/btken88',
    tags: ['Open Source', 'GitHub'],
    status: 'Ongoing',
    color: 'yellow',
  },
];

const tagColorMap = {
  blue: 'tag-blue',
  purple: 'tag-purple',
  green: 'tag-green',
  yellow: 'tag-yellow',
  red: 'tag-red',
};

const statusColorMap = {
  'Live': 'tag-green',
  'In Progress': 'tag-yellow',
  'Ongoing': 'tag-blue',
  'Archived': 'tag-red',
};

export default function Projects() {
  return (
    <div className="projects-page">
      <div className="container">
        <div className="page-header">
          <h1>Projects</h1>
          <p>A selection of things I've built or contributed to.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.url}
              target={project.url !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="project-card"
            >
              <div className="project-card-header">
                <div className={`project-icon project-icon-${project.color}`}>
                  {project.name.slice(0, 2).toUpperCase()}
                </div>
                <span className={`tag ${statusColorMap[project.status]}`}>
                  {project.status}
                </span>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className={`tag ${tagColorMap[project.color]}`}>{tag}</span>
                ))}
              </div>

              <div className="project-link-hint">
                View project →
              </div>
            </a>
          ))}
        </div>

        <div className="projects-footer">
          <p>More on <a href="https://github.com/btken88" target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </div>
      </div>
    </div>
  );
}
