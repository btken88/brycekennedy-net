import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-text">
              <p className="hero-greeting">Hey, I'm</p>
              <h1 className="hero-name">Bryce Kennedy</h1>
              <p className="hero-tagline">
                Software engineer building thoughtful tools and interfaces.
                I enjoy the intersection of design and engineering.
              </p>
              <div className="hero-actions">
                <Link to="/projects" className="btn btn-primary">View Projects</Link>
                <a href="mailto:hello@brycekennedy.net" className="btn btn-ghost">Get in touch</a>
              </div>
            </div>
            <div className="hero-avatar">
              <div className="avatar-ring">
                <div className="avatar-placeholder">BK</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-details">
        <div className="container">
          <div className="about-grid">
            <div className="about-bio">
              <h2 className="section-title">About me</h2>
              <p>
                I'm a full-stack software engineer with a passion for building
                products that are both technically sound and a pleasure to use.
                I specialize in React, Node.js, and modern web technologies.
              </p>
              <p style={{ marginTop: '16px' }}>
                Outside of work I spend time exploring new frameworks, contributing
                to open-source projects, and thinking about how the web can be made
                more accessible and performant.
              </p>
            </div>

            <div className="about-skills">
              <h3 className="skills-title">Technologies</h3>
              <div className="skills-grid">
                {['JavaScript', 'TypeScript', 'React', 'Node.js',
                  'CSS / Tailwind', 'PostgreSQL', 'GraphQL', 'Docker'].map(skill => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="timeline">
            <h2 className="section-title mt-8 mb-6">Experience</h2>
            {[
              {
                role: 'Senior Software Engineer',
                place: 'Company Name',
                period: '2022 — Present',
                desc: 'Led frontend architecture, built design-system components, and mentored junior engineers.'
              },
              {
                role: 'Software Engineer',
                place: 'Another Company',
                period: '2019 — 2022',
                desc: 'Full-stack development across multiple product areas using React and Node.'
              },
              {
                role: 'Junior Developer',
                place: 'Startup',
                period: '2017 — 2019',
                desc: 'Shipped features, fixed bugs, and learned a lot about shipping software fast.'
              },
            ].map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-body">
                  <div className="timeline-header">
                    <span className="timeline-role">{item.role}</span>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <div className="timeline-place">{item.place}</div>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
