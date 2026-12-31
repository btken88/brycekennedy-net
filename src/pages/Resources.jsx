import { Link } from 'react-router-dom';
import { trackEvent } from '../analytics';
import './Resources.css';

const resources = [
  {
    title: 'CSS Positioning',
    description:
      'A hands-on reference for every CSS position value and how parent containers affect child element placement. Includes interactive demos and a full playground.',
    to: '/resources/positioning',
    tag: 'CSS',
    tagClass: 'tag-blue',
    icon: '⬡',
    featured: true,
  },
  {
    title: 'Pronunciation Playground',
    description:
      "Look up any English word's IPA, hear it spoken, then swap individual sounds and hear the result. Includes an interactive IPA sound chart.",
    to: '/resources/pronunciation',
    tag: 'Language',
    tagClass: 'tag-green',
    icon: 'ə',
    featured: true,
  },
  {
    title: 'More coming soon',
    description: 'Additional references and guides will appear here over time.',
    to: null,
    tag: 'Soon',
    tagClass: 'tag-yellow',
    icon: '◎',
    featured: false,
  },
];

export default function Resources() {
  return (
    <div className="resources-page">
      <div className="container">
        <div className="page-header">
          <h1>Resources</h1>
          <p>Guides, references, and interactive tools I've built to help understand web development concepts.</p>
        </div>

        <div className="resources-grid">
          {resources.map((r, i) => {
            const inner = (
              <div className={`resource-card ${r.featured ? 'resource-card--featured' : ''}`}>
                <div className="resource-card-top">
                  <span className="resource-icon">{r.icon}</span>
                  <span className={`tag ${r.tagClass}`}>{r.tag}</span>
                </div>
                <h3 className="resource-title">{r.title}</h3>
                <p className="resource-desc">{r.description}</p>
                {r.to && (
                  <div className="resource-cta">Explore →</div>
                )}
              </div>
            );

            return r.to ? (
              <Link
                key={i}
                to={r.to}
                className="resource-link"
                onClick={() => trackEvent('resource_click', { resource_name: r.title, destination: r.to })}
              >{inner}</Link>
            ) : (
              <div key={i}>{inner}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
