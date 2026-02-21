import { Link } from 'react-router-dom';
import './PositioningHome.css';

const demos = [
  {
    to: '/resources/positioning/static',
    title: 'Static',
    badge: 'position: static',
    badgeClass: 'tag-blue',
    description:
      'The default. Elements flow in document order, top/right/bottom/left have no effect. The starting point for understanding every other value.',
    icon: '▤',
  },
  {
    to: '/resources/positioning/relative',
    title: 'Relative',
    badge: 'position: relative',
    badgeClass: 'tag-purple',
    description:
      'Element stays in normal flow but can be nudged with top/right/bottom/left. Also establishes a containing block for absolutely positioned children.',
    icon: '◱',
  },
  {
    to: '/resources/positioning/absolute',
    title: 'Absolute',
    badge: 'position: absolute',
    badgeClass: 'tag-green',
    description:
      'Removed from normal flow and positioned relative to its nearest positioned ancestor. The ancestor\'s position type determines the reference frame.',
    icon: '◈',
  },
  {
    to: '/resources/positioning/fixed',
    title: 'Fixed',
    badge: 'position: fixed',
    badgeClass: 'tag-yellow',
    description:
      'Positioned relative to the viewport. Stays in place while scrolling. Unaffected by ancestor positioning — except when a transform/filter is applied.',
    icon: '⊞',
  },
  {
    to: '/resources/positioning/sticky',
    title: 'Sticky',
    badge: 'position: sticky',
    badgeClass: 'tag-red',
    description:
      'Behaves like relative until it reaches a scroll threshold, then sticks like fixed — but only within its scroll container.',
    icon: '⊟',
  },
  {
    to: '/resources/positioning/stacking',
    title: 'Z-Index & Stacking',
    badge: 'z-index',
    badgeClass: 'tag-blue',
    description:
      'Control paint order and stacking contexts. Covers how z-index works, what creates a new stacking context, and why z-index sometimes seems to "not work".',
    icon: '⧉',
  },
  {
    to: '/resources/positioning/playground',
    title: 'Playground',
    badge: 'Interactive',
    badgeClass: 'tag-green',
    description:
      'Freely combine parent and child positioning types. Adjust offsets, observe how the containing block changes, and inspect the live CSS output.',
    icon: '⚙',
    featured: true,
  },
];

export default function PositioningHome() {
  return (
    <div className="pos-home-page">
      <div className="container">
        <div className="page-header">
          <div className="breadcrumb">
            <Link to="/resources">Resources</Link>
            <span>›</span>
            <span>Positioning</span>
          </div>
          <h1>CSS Positioning</h1>
          <p>
            A comprehensive, interactive reference for every CSS <code>position</code> value.
            Learn how each type works, how parent containers affect children's placement,
            and experiment in the full-featured playground.
          </p>
        </div>

        <div className="pos-concept-banner">
          <h3>The key rule</h3>
          <p>
            An element with <code>position: absolute</code> positions itself relative to its{' '}
            <strong>nearest positioned ancestor</strong> — any element with a <code>position</code> other
            than <code>static</code>. If no such ancestor exists, it falls back to the{' '}
            <strong>initial containing block</strong> (effectively the viewport). This single rule
            drives the majority of CSS layout decisions.
          </p>
        </div>

        <div className="pos-home-grid">
          {demos.map((demo) => (
            <Link key={demo.to} to={demo.to} className={`pos-card-link ${demo.featured ? 'pos-card-link--featured' : ''}`}>
              <div className="pos-card">
                <div className="pos-card-top">
                  <span className="pos-card-icon">{demo.icon}</span>
                  <span className={`tag ${demo.badgeClass}`}>{demo.badge}</span>
                </div>
                <h3 className="pos-card-title">{demo.title}</h3>
                <p className="pos-card-desc">{demo.description}</p>
                <div className="pos-card-cta">Explore demo →</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pos-table-section">
          <h2>Quick reference: how containers affect children</h2>
          <p className="mb-6">
            This table shows how a child's effective reference frame changes based on
            the nearest positioned ancestor's <code>position</code> value.
          </p>
          <div className="pos-table-wrap">
            <table className="pos-table">
              <thead>
                <tr>
                  <th>Child position</th>
                  <th>No positioned ancestor</th>
                  <th>Relative ancestor</th>
                  <th>Absolute ancestor</th>
                  <th>Fixed ancestor</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>static</code></td>
                  <td>Normal flow</td>
                  <td>Normal flow</td>
                  <td>Normal flow inside abs box</td>
                  <td>Normal flow inside fixed box</td>
                </tr>
                <tr>
                  <td><code>relative</code></td>
                  <td>Normal flow + offset</td>
                  <td>Normal flow + offset</td>
                  <td>Normal flow + offset inside abs box</td>
                  <td>Normal flow + offset inside fixed box</td>
                </tr>
                <tr>
                  <td><code>absolute</code></td>
                  <td className="cell-highlight">Viewport / ICB</td>
                  <td className="cell-highlight">Relative ancestor</td>
                  <td className="cell-highlight">Absolute ancestor</td>
                  <td className="cell-highlight">Fixed ancestor</td>
                </tr>
                <tr>
                  <td><code>fixed</code></td>
                  <td className="cell-fixed">Viewport always</td>
                  <td className="cell-fixed">Viewport always*</td>
                  <td className="cell-fixed">Viewport always*</td>
                  <td className="cell-fixed">Viewport always*</td>
                </tr>
                <tr>
                  <td><code>sticky</code></td>
                  <td>Relative until threshold → sticks in scroll container</td>
                  <td colSpan="3">Same — sticky is scoped to its own scroll container, not the positioned ancestor</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="pos-table-note">
            * <code>position: fixed</code> is positioned relative to the viewport <em>unless</em> an ancestor
            has a CSS <code>transform</code>, <code>perspective</code>, or <code>filter</code> property set —
            in which case that ancestor becomes the containing block.
          </p>
        </div>
      </div>
    </div>
  );
}
