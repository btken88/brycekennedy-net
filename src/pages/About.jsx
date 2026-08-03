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
                Senior software engineer leading the development of generative AI
                and web-component based applications for the fintech market.
              </p>
              <div className="hero-actions">
                <a href="mailto:hello@brycekennedy.net" className="btn btn-primary">Get in touch</a>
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
                I lead the development of new web-component based applications
                and generative AI systems that serve millions of responses daily.
                My work spans production-ready applications, internal components,
                and modernizing legacy systems with reliable CI/CD practices.
              </p>
              <p style={{ marginTop: '16px' }}>
                Before moving into technology, I worked in arts education and
                leadership. That background continues to shape my curiosity,
                creativity, teaching, and ability to collaborate across product,
                technical, and management teams.
              </p>
            </div>

            <div className="about-skills">
              <h3 className="skills-title">Technologies</h3>
              <div className="skills-grid">
                {['C# / .NET', 'JavaScript', 'React', 'Node.js',
                  'Web Components', 'Generative AI', 'Jenkins', 'Docker',
                  'CI/CD', 'Natural Language Generation'].map(skill => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="timeline">
            <h2 className="section-title mt-8 mb-6">Experience</h2>
            <div className="timeline-items">
              {[
                {
                  role: 'Senior Software Engineer',
                  place: 'Communify',
                  period: 'Mar 2026 — Present',
                  desc: 'Lead development of generative AI applications and maintain deterministic AI solutions. Manage developers building reusable market data products for global client sites.'
                },
                {
                  role: 'Software Engineer',
                  place: 'Communify',
                  period: 'Oct 2024 — Mar 2026',
                  desc: 'Led development of generative AI applications and maintained deterministic AI solutions while building proof-of-concept applications for internal and external stakeholders.'
                },
                {
                  role: 'Software Engineer III',
                  place: 'S&P Global',
                  period: 'Jan 2024 — Oct 2024',
                  desc: 'Maintained production applications serving millions of users daily and modernized systems with CI/CD, containerized deployments, testing, and automated build pipelines.'
                },
                {
                  role: 'Software Engineer II',
                  place: 'S&P Global',
                  period: 'Jul 2022 — Jan 2024',
                  desc: 'Designed production applications and internal components, developed generative AI systems, and modernized legacy applications with Jenkins and containerized deployments.'
                },
                {
                  role: 'Associate Software Engineer',
                  place: 'IHS Markit',
                  period: 'Nov 2020 — Feb 2022',
                  desc: 'Built C#/.NET extensions, natural language generation capabilities, Microsoft Teams integrations with React, and custom analytics libraries.'
                },
                {
                  role: 'Arts Education & Leadership',
                  place: 'Denver Public Schools',
                  period: 'Jul 2014 — Jun 2020',
                  desc: 'Taught choir and ceramics while leading arts departments, analyzing student mastery data, managing budgets, and directing productions with students, teachers, and contractors.'
                },
                {
                  role: 'Middle School Vocal Music Teacher',
                  place: 'Falcon School District 49',
                  period: 'Jul 2011 — Jun 2014',
                  desc: 'Developed a unified music curriculum, managed program resources, and collaborated across theater and art departments on productions.'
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
        </div>
      </section>
    </div>
  );
}
