import { useState } from 'react';
import DemoShell from './DemoShell';
import './demos.css';

export default function StaticDemo() {
  const [boxCount, setBoxCount] = useState(4);
  const [showOffsets, setShowOffsets] = useState(false);

  return (
    <DemoShell
      title="Static Positioning"
      subtitle="position: static"
      description="Static is the default position value for every element. Elements flow in document order (left to right, top to bottom). The top, right, bottom, and left properties have no effect."
      annotations={[
        {
          label: 'Default behavior',
          text: 'You never need to write position: static — it\'s the default. Elements stack vertically in block context and sit side-by-side in inline context.',
        },
        {
          label: 'Offsets are ignored',
          text: 'Setting top, right, bottom, or left on a static element does nothing. Those properties only take effect on positioned elements (relative, absolute, fixed, or sticky).',
        },
        {
          label: 'Not a containing block',
          text: 'A static element does NOT establish a containing block for absolutely positioned descendants. An absolute child will skip right over a static parent to find the nearest positioned ancestor.',
        },
        {
          label: 'Normal flow',
          text: 'Block-level static elements (like div) stack vertically and stretch to their container\'s width. Inline elements sit in a line and wrap when they run out of room.',
        },
      ]}
    >
      <div className="demo-section">
        <h3 className="demo-section-title">Normal flow demo</h3>
        <p className="demo-section-desc mb-4">
          All boxes below are <code>position: static</code>. They stack in document order and fill the container width.
          The offset fields below have <strong>no effect</strong> on static elements — toggle them to see.
        </p>

        <div className="demo-container">
          <div className="demo-viewport" style={{ padding: '24px', minHeight: '260px' }}>
            {Array.from({ length: boxCount }, (_, i) => (
              <div
                key={i}
                className="demo-box"
                style={{
                  position: 'static',
                  top: showOffsets ? '40px' : undefined,
                  left: showOffsets ? '40px' : undefined,
                  background: `hsl(${220 + i * 25}, 70%, 45%)`,
                  marginBottom: '8px',
                }}
              >
                <span className="elem-label">Box {i + 1} — static</span>
              </div>
            ))}
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>Number of boxes</label>
              <input
                type="range"
                min="1"
                max="6"
                value={boxCount}
                onChange={e => setBoxCount(Number(e.target.value))}
              />
              <span className="control-value">{boxCount}</span>
            </div>

            <div className="control-group">
              <label>Apply top: 40px, left: 40px</label>
              <label style={{ flexDirection: 'row', gap: '8px', cursor: 'pointer', textTransform: 'none', letterSpacing: 0 }}>
                <input
                  type="checkbox"
                  checked={showOffsets}
                  onChange={e => setShowOffsets(e.target.checked)}
                />
                <span style={{ color: showOffsets ? 'var(--color-warning)' : 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                  {showOffsets ? 'Offsets set — no movement (static ignores them)' : 'Offsets off'}
                </span>
              </label>
            </div>

            <div className="control-group" style={{ minWidth: '280px' }}>
              <label>Live CSS</label>
              <div className="code-block" style={{ padding: '8px 12px', fontSize: '0.8rem' }}>
                <span style={{ color: '#79c0ff' }}>.box</span> {'{'}{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>position</span>: <span style={{ color: 'var(--color-success)' }}>static</span>;{'\n'}
                {showOffsets && (
                  <>
                    {'  '}<span style={{ color: '#a5d6ff' }}>top</span>: <span style={{ color: 'var(--color-warning)' }}>40px</span>; <span style={{ color: 'var(--color-text-faint)' }}>{'/* ignored */'}</span>{'\n'}
                    {'  '}<span style={{ color: '#a5d6ff' }}>left</span>: <span style={{ color: 'var(--color-warning)' }}>40px</span>; <span style={{ color: 'var(--color-text-faint)' }}>{'/* ignored */'}</span>{'\n'}
                  </>
                )}
                {'}'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="demo-section">
        <h3 className="demo-section-title">Inline vs block flow</h3>
        <p className="demo-section-desc mb-4">
          Block elements (<code>div</code>) stack vertically. Inline elements (<code>span</code>) flow horizontally.
        </p>
        <div className="demo-container">
          <div className="demo-viewport" style={{ padding: '24px', minHeight: '180px' }}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '8px' }}>Block elements:</div>
            {['Block A', 'Block B', 'Block C'].map((label, i) => (
              <div
                key={label}
                className="demo-box"
                style={{ background: `hsl(${220 + i * 20}, 65%, 40%)`, marginBottom: '6px' }}
              >
                <span className="elem-label">{label}</span>
              </div>
            ))}
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '16px 0 8px' }}>Inline elements (span):</div>
            <div>
              {['Inline A', 'Inline B', 'Inline C', 'Inline D'].map((label, i) => (
                <span
                  key={label}
                  style={{
                    display: 'inline-block',
                    background: `hsl(${280 + i * 20}, 65%, 40%)`,
                    padding: '8px 14px',
                    borderRadius: '6px',
                    color: 'white',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    marginRight: '6px',
                    marginBottom: '6px',
                  }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
