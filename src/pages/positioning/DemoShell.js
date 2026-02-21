import { Link } from 'react-router-dom';
import './DemoShell.css';

/**
 * Shared wrapper for all positioning demo pages.
 * Props:
 *  - title: string
 *  - subtitle: string (the CSS value, e.g. "position: relative")
 *  - description: string
 *  - children: demo content
 *  - annotations: array of { label, text } items
 */
export default function DemoShell({ title, subtitle, description, children, annotations = [] }) {
  return (
    <div className="demo-shell">
      <div className="container">
        <div className="page-header">
          <div className="breadcrumb">
            <Link to="/resources">Resources</Link>
            <span>›</span>
            <Link to="/resources/positioning">Positioning</Link>
            <span>›</span>
            <span>{title}</span>
          </div>
          <h1>{title}</h1>
          {subtitle && (
            <code className="demo-shell-subtitle">{subtitle}</code>
          )}
          {description && <p style={{ marginTop: '12px' }}>{description}</p>}
        </div>

        <div className="demo-shell-content">
          {children}
        </div>

        {annotations.length > 0 && (
          <div className="annotations-section">
            <h2 className="annotations-title">How it works</h2>
            <div className="annotations-list">
              {annotations.map((ann, i) => (
                <div key={i} className="annotation-item">
                  <div className="annotation-num">{i + 1}</div>
                  <div className="annotation-body">
                    <strong>{ann.label}</strong>
                    <p>{ann.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
