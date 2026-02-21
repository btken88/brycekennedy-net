import { useState } from 'react';
import DemoShell from './DemoShell';
import './demos.css';

export default function RelativeDemo() {
  const [top, setTop] = useState(0);
  const [left, setLeft] = useState(0);
  const [showAbsChild, setShowAbsChild] = useState(false);

  return (
    <DemoShell
      title="Relative Positioning"
      subtitle="position: relative"
      description="A relatively positioned element stays in the normal document flow — it still occupies its original space — but can be offset visually with top, right, bottom, and left. Crucially, it also establishes a containing block for absolutely positioned children."
      annotations={[
        {
          label: 'Still in flow',
          text: 'Unlike absolute or fixed, a relative element\'s original space is preserved. Sibling elements behave as if the relative element hasn\'t moved — the gap it leaves is real.',
        },
        {
          label: 'Offset is visual-only',
          text: 'The top/left/right/bottom values shift the rendered position of the element but do not affect the layout of surrounding elements. Other elements do not react to the offset.',
        },
        {
          label: 'Establishes a containing block',
          text: 'This is the most important use of position: relative. By adding it to a container, you create a reference frame for any absolutely positioned children inside it — the child will position itself relative to this element\'s padding edge.',
        },
        {
          label: 'Creates a stacking context (sometimes)',
          text: 'A relatively positioned element with a z-index value other than auto creates a new stacking context, isolating its children\'s z-index values from the rest of the page.',
        },
      ]}
    >
      {/* Demo 1: offset playground */}
      <div className="demo-section">
        <h3 className="demo-section-title">Interactive offset</h3>
        <p className="demo-section-desc mb-4">
          The blue box is <code>position: relative</code>. Adjust <code>top</code> and <code>left</code> to offset it visually.
          Notice that the surrounding boxes (grey) do not move — the space is preserved.
        </p>
        <div className="demo-container">
          <div className="demo-viewport" style={{ padding: '24px', minHeight: '260px' }}>
            <div className="demo-box" style={{ background: '#374151', marginBottom: '8px' }}>
              <span className="elem-label">Sibling — static</span>
            </div>
            <div
              className="demo-box"
              style={{
                position: 'relative',
                top: `${top}px`,
                left: `${left}px`,
                background: '#4f6ef7',
                marginBottom: '8px',
                zIndex: 1,
              }}
            >
              <span className="elem-label">Relative element</span>
            </div>
            <div className="demo-box" style={{ background: '#374151', marginBottom: '8px' }}>
              <span className="elem-label">Sibling — static (still in same position)</span>
            </div>
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>top</label>
              <div className="range-row">
                <input type="range" min="-80" max="80" value={top} onChange={e => setTop(Number(e.target.value))} />
                <span className="range-val">{top}px</span>
              </div>
            </div>
            <div className="control-group">
              <label>left</label>
              <div className="range-row">
                <input type="range" min="-200" max="200" value={left} onChange={e => setLeft(Number(e.target.value))} />
                <span className="range-val">{left}px</span>
              </div>
            </div>
            <div className="control-group" style={{ minWidth: '240px' }}>
              <label>Live CSS</label>
              <div className="code-block" style={{ padding: '8px 12px', fontSize: '0.8rem' }}>
                <span style={{ color: '#79c0ff' }}>.element</span> {'{'}{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>position</span>: <span style={{ color: 'var(--color-success)' }}>relative</span>;{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>top</span>: <span style={{ color: 'var(--color-accent)' }}>{top}px</span>;{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>left</span>: <span style={{ color: 'var(--color-accent)' }}>{left}px</span>;{'\n'}
                {'}'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo 2: relative as containing block */}
      <div className="demo-section">
        <h3 className="demo-section-title">Containing block for absolute children</h3>
        <p className="demo-section-desc mb-4">
          Compare: a <strong>static</strong> parent (left) vs a <strong>relative</strong> parent (right).
          The absolutely positioned child escapes the static parent and falls back to the viewport/ICB,
          but stays contained within the relative parent.
        </p>

        <label className="toggle-label mb-4" style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginBottom: '20px' }}>
          <input
            type="checkbox"
            checked={showAbsChild}
            onChange={e => setShowAbsChild(e.target.checked)}
            style={{ width: '16px', height: '16px', cursor: 'pointer' }}
          />
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            Show absolute child inside each container
          </span>
        </label>

        <div className="demo-compare">
          <div className="demo-compare-item">
            <div className="demo-compare-label">Static parent (position: static)</div>
            <div className="demo-compare-viewport" style={{ overflow: 'visible', minHeight: '180px' }}>
              <div
                className="demo-parent demo-parent--static"
                style={{ minHeight: '120px', overflow: 'hidden' }}
              >
                <div className="demo-parent-label" style={{ color: 'var(--color-text-faint)' }}>
                  position: static — NOT a containing block
                </div>
                <div className="demo-box" style={{ background: '#4b5563', height: '44px' }}>
                  <span className="elem-label">Static content</span>
                </div>
                {showAbsChild && (
                  <div
                    className="demo-box"
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      width: '120px',
                      height: '40px',
                      background: '#ef4444',
                      zIndex: 10,
                    }}
                  >
                    <span className="elem-label">abs child — escapes!</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="demo-compare-item">
            <div className="demo-compare-label">Relative parent (position: relative)</div>
            <div className="demo-compare-viewport" style={{ minHeight: '180px' }}>
              <div
                className="demo-parent demo-parent--relative"
                style={{ minHeight: '120px', position: 'relative', overflow: 'hidden' }}
              >
                <div className="demo-parent-label" style={{ color: 'var(--color-accent-2)' }}>
                  position: relative — containing block ✓
                </div>
                <div className="demo-box" style={{ background: '#6b46c1', height: '44px' }}>
                  <span className="elem-label">Static content</span>
                </div>
                {showAbsChild && (
                  <div
                    className="demo-box"
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      width: '120px',
                      height: '40px',
                      background: '#34d399',
                      zIndex: 1,
                    }}
                  >
                    <span className="elem-label">abs child — contained!</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
