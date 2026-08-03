import { useState } from 'react';
import DemoShell from './DemoShell';
import './demos.css';
import './StickyDemo.css';

const SECTIONS = [
  { id: 'A', color: '#4f6ef7', label: 'Section A' },
  { id: 'B', color: '#7c3aed', label: 'Section B' },
  { id: 'C', color: '#0f766e', label: 'Section C' },
  { id: 'D', color: '#b45309', label: 'Section D' },
];

export default function StickyDemo() {
  const [stickyTop, setStickyTop] = useState(0);
  const [breakoutEnabled, setBreakoutEnabled] = useState(false);

  return (
    <DemoShell
      title="Sticky Positioning"
      subtitle="position: sticky"
      description="Sticky is a hybrid of relative and fixed. An element is treated as relative until it crosses a scroll threshold defined by top, right, bottom, or left — at which point it 'sticks' like a fixed element. Crucially, it's confined to its scroll container."
      annotations={[
        {
          label: 'Hybrid behavior',
          text: 'A sticky element starts in normal flow (like relative) and participates in document layout. When scrolled past the threshold (e.g. top: 0), it sticks to that position within its scroll container.',
        },
        {
          label: 'Scoped to scroll container',
          text: 'Unlike fixed, sticky elements only stick within their containing (scrollable) ancestor. When the scroll container is scrolled past, the sticky element scrolls away with its parent. This is why sticky section headers "peel off" when their section ends.',
        },
        {
          label: 'The threshold property matters',
          text: 'You must set at least one of top, right, bottom, or left for sticky to take effect. Without it, the element just behaves as relative. top: 0 is the most common — stick to the top of the scroll container.',
        },
        {
          label: 'Overflow can break sticky',
          text: 'If an ancestor has overflow: hidden, overflow: auto, or overflow: scroll set, that ancestor becomes the scroll container — and sticky may not work as expected if the container itself doesn\'t scroll.',
        },
      ]}
    >
      {/* Demo 1: Sticky section headers */}
      <div className="demo-section">
        <h3 className="demo-section-title">Sticky section headers</h3>
        <p className="demo-section-desc mb-4">
          Scroll inside the box below. Each section header is <code>position: sticky; top: {stickyTop}px</code>.
          Headers stick at the top and are replaced when the next section scrolls in.
        </p>

        <div className="demo-container">
          <div className="controls-panel" style={{ borderTop: 'none', borderBottom: '1px solid var(--color-border)' }}>
            <div className="control-group">
              <label>Sticky top offset</label>
              <div className="range-row">
                <input type="range" min="0" max="60" value={stickyTop} onChange={e => setStickyTop(Number(e.target.value))} />
                <span className="range-val">{stickyTop}px</span>
              </div>
            </div>
            <div className="control-group" style={{ minWidth: '220px' }}>
              <label>Live CSS</label>
              <div className="code-block" style={{ padding: '8px 12px', fontSize: '0.8rem' }}>
                <span style={{ color: '#79c0ff' }}>.header</span> {'{'}{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>position</span>: <span style={{ color: 'var(--color-danger)' }}>sticky</span>;{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>top</span>: <span style={{ color: 'var(--color-accent)' }}>{stickyTop}px</span>;{'\n'}
                {'}'}
              </div>
            </div>
          </div>

          <div
            className="sticky-scroll-container"
            style={{ height: '360px', overflow: 'auto', position: 'relative' }}
          >
            {SECTIONS.map((section) => (
              <div key={section.id} className="sticky-section">
                <div
                  className="sticky-header"
                  style={{
                    position: 'sticky',
                    top: `${stickyTop}px`,
                    background: section.color,
                    color: 'white',
                    padding: '10px 20px',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    fontFamily: 'var(--font-mono)',
                    zIndex: 1,
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    userSelect: 'none',
                  }}
                >
                  <span>{section.label}</span>
                  <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>position: sticky; top: {stickyTop}px</span>
                </div>
                <div className="sticky-section-content">
                  {Array.from({ length: 5 }, (_, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '12px 20px',
                        borderBottom: '1px solid var(--color-border)',
                        fontSize: '0.875rem',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {section.label} — item {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Demo 2: Sticky vs overflow parent */}
      <div className="demo-section">
        <h3 className="demo-section-title">The overflow gotcha</h3>
        <p className="demo-section-desc mb-4">
          Sticky breaks when an ancestor has <code>overflow: hidden</code>.
          Toggle to compare a scrollable parent (sticky works) vs an overflow-hidden parent (sticky broken).
        </p>

        <div className="demo-container">
          <div className="controls-panel" style={{ borderTop: 'none', borderBottom: '1px solid var(--color-border)' }}>
            <div className="control-group">
              <label>Parent overflow</label>
              <label style={{ flexDirection: 'row', gap: '8px', cursor: 'pointer', textTransform: 'none', letterSpacing: 0 }}>
                <input
                  type="checkbox"
                  checked={breakoutEnabled}
                  onChange={e => setBreakoutEnabled(e.target.checked)}
                />
                <span style={{ color: breakoutEnabled ? 'var(--color-danger)' : 'var(--color-success)', fontSize: '0.875rem' }}>
                  {breakoutEnabled ? 'overflow: hidden (sticky BROKEN)' : 'overflow: auto (sticky works)'}
                </span>
              </label>
            </div>
          </div>

          <div className="demo-viewport" style={{ padding: '24px', minHeight: '200px' }}>
            <div
              style={{
                height: '200px',
                overflow: breakoutEnabled ? 'hidden' : 'auto',
                border: `2px solid ${breakoutEnabled ? 'var(--color-danger)' : 'var(--color-success)'}`,
                borderRadius: '8px',
                transition: 'border-color 0.2s',
              }}
            >
              <div
                style={{
                  position: 'sticky',
                  top: 0,
                  background: breakoutEnabled ? '#ef4444' : '#34d399',
                  color: 'white',
                  padding: '10px 16px',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  transition: 'background 0.2s',
                }}
              >
                {breakoutEnabled ? 'Sticky broken — parent has overflow: hidden' : 'Sticky works — parent has overflow: auto'}
              </div>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{ padding: '10px 16px', borderBottom: '1px solid var(--color-border)', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                  Content item {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
