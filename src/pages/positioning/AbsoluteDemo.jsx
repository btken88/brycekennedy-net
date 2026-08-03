import { useState } from 'react';
import DemoShell from './DemoShell';
import './demos.css';

const PARENT_TYPES = ['static', 'relative', 'absolute', 'fixed'];

const parentColors = {
  static:   { border: 'var(--color-text-faint)',  bg: 'rgba(255,255,255,0.02)', label: '#6b7280' },
  relative: { border: 'var(--color-accent-2)',    bg: 'rgba(167,139,250,0.05)', label: '#a78bfa' },
  absolute: { border: 'var(--color-success)',     bg: 'rgba(52,211,153,0.05)',  label: '#34d399' },
  fixed:    { border: 'var(--color-warning)',     bg: 'rgba(251,191,36,0.05)',  label: '#fbbf24' },
};

export default function AbsoluteDemo() {
  const [parentPos, setParentPos] = useState('relative');
  const [top, setTop] = useState(16);
  const [right, setRight] = useState(16);
  const [childW, setChildW] = useState(120);
  const [childH, setChildH] = useState(50);

  const pc = parentColors[parentPos];
  const isStaticParent = parentPos === 'static';

  return (
    <DemoShell
      title="Absolute Positioning"
      subtitle="position: absolute"
      description="An absolutely positioned element is removed from normal document flow and positioned relative to its nearest positioned ancestor. If no positioned ancestor exists, it falls back to the initial containing block (the viewport on the root element)."
      annotations={[
        {
          label: 'Removed from flow',
          text: 'Unlike relative, an absolutely positioned element does not occupy space in the document. Sibling elements fill the gap as if the element was never there.',
        },
        {
          label: 'The containing block rule',
          text: 'An absolute element walks up the DOM tree looking for the first ancestor with position: relative, absolute, fixed, or sticky. That ancestor becomes its containing block. top: 0; right: 0 means "top-right corner of that ancestor\'s padding box".',
        },
        {
          label: 'Static parent = no containing block',
          text: 'If all ancestors are position: static, the absolute element positions itself relative to the initial containing block (ICB) — typically the <html> element, which is viewport-sized.',
        },
        {
          label: 'Width & height behavior',
          text: 'Without explicit width/height set, an absolute element shrinks to fit its content. Setting opposite edges (top + bottom or left + right) without a fixed height allows the element to stretch to fill its containing block.',
        },
      ]}
    >
      {/* Demo 1: change parent position type */}
      <div className="demo-section">
        <h3 className="demo-section-title">Containing block explorer</h3>
        <p className="demo-section-desc mb-4">
          Change the <strong>parent's position</strong> to see how the absolute child's reference frame shifts.
          The red child box is always <code>position: absolute; top: {top}px; right: {right}px</code>.
        </p>

        {isStaticParent && (
          <div className="info-box mb-4" style={{ borderLeftColor: 'var(--color-warning)' }}>
            <p style={{ color: 'var(--color-warning)', fontSize: '0.875rem' }}>
              Parent is <strong>static</strong> — the absolute child escapes to the nearest positioned ancestor
              outside the demo frame (or the ICB). The demo clips it to show the concept.
            </p>
          </div>
        )}

        <div className="demo-container">
          <div
            className="demo-viewport"
            style={{ padding: '24px', minHeight: '280px', position: 'relative', overflow: 'hidden' }}
          >
            {/* Outer "page" context for static demo */}
            <div
              style={{
                position: parentPos === 'static' ? 'static' : parentPos,
                border: `2px dashed ${pc.border}`,
                borderRadius: '10px',
                background: pc.bg,
                padding: '16px',
                minHeight: '220px',
              }}
            >
              <div style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
                color: pc.label,
                marginBottom: '12px',
              }}>
                Parent — position: {parentPos}
                {isStaticParent ? ' (not a containing block)' : ' ← containing block'}
              </div>

              {/* Sibling blocks to show flow */}
              <div className="demo-box" style={{ background: '#374151', marginBottom: '8px' }}>
                <span className="elem-label">Static sibling</span>
              </div>
              <div className="demo-box" style={{ background: '#374151' }}>
                <span className="elem-label">Static sibling — gap left by absolute child</span>
              </div>

              {/* The absolute child */}
              <div
                className="demo-box"
                style={{
                  position: 'absolute',
                  top: `${top}px`,
                  right: `${right}px`,
                  width: `${childW}px`,
                  height: `${childH}px`,
                  background: '#ef4444',
                  zIndex: 2,
                  margin: 0,
                }}
              >
                <span className="elem-label" style={{ position: 'static', fontSize: '0.65rem', whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.3 }}>
                  absolute child{'\n'}top:{top}px right:{right}px
                </span>
              </div>
            </div>
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>Parent position</label>
              <select value={parentPos} onChange={e => setParentPos(e.target.value)}>
                {PARENT_TYPES.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="control-group">
              <label>Child top</label>
              <div className="range-row">
                <input type="range" min="0" max="150" value={top} onChange={e => setTop(Number(e.target.value))} />
                <span className="range-val">{top}px</span>
              </div>
            </div>
            <div className="control-group">
              <label>Child right</label>
              <div className="range-row">
                <input type="range" min="0" max="200" value={right} onChange={e => setRight(Number(e.target.value))} />
                <span className="range-val">{right}px</span>
              </div>
            </div>
            <div className="control-group">
              <label>Child width</label>
              <div className="range-row">
                <input type="range" min="60" max="300" value={childW} onChange={e => setChildW(Number(e.target.value))} />
                <span className="range-val">{childW}px</span>
              </div>
            </div>
            <div className="control-group">
              <label>Child height</label>
              <div className="range-row">
                <input type="range" min="30" max="150" value={childH} onChange={e => setChildH(Number(e.target.value))} />
                <span className="range-val">{childH}px</span>
              </div>
            </div>
            <div className="control-group" style={{ minWidth: '240px' }}>
              <label>Live CSS</label>
              <div className="code-block" style={{ padding: '8px 12px', fontSize: '0.78rem' }}>
                <span style={{ color: '#6b7280' }}>{`/* Parent */`}</span>{'\n'}
                <span style={{ color: '#79c0ff' }}>.parent</span> {'{'}{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>position</span>:{' '}
                <span style={{ color: isStaticParent ? 'var(--color-warning)' : 'var(--color-success)' }}>{parentPos}</span>;{'\n'}
                {'}'}{'\n\n'}
                <span style={{ color: '#6b7280' }}>{`/* Child */`}</span>{'\n'}
                <span style={{ color: '#79c0ff' }}>.child</span> {'{'}{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>position</span>: <span style={{ color: 'var(--color-danger)' }}>absolute</span>;{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>top</span>: <span style={{ color: 'var(--color-accent)' }}>{top}px</span>;{'\n'}
                {'  '}<span style={{ color: '#a5d6ff' }}>right</span>: <span style={{ color: 'var(--color-accent)' }}>{right}px</span>;{'\n'}
                {'}'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo 2: nested containing blocks */}
      <div className="demo-section">
        <h3 className="demo-section-title">Nested positioned containers</h3>
        <p className="demo-section-desc mb-4">
          When there are multiple positioned ancestors, the absolute child latches onto the <em>nearest</em> one.
          The outer container is <code>position: relative</code>, and the inner is also <code>position: relative</code>.
          The absolute child is inside the inner — it positions to the inner, not the outer.
        </p>
        <div className="demo-container">
          <div className="demo-viewport" style={{ padding: '24px', minHeight: '280px', position: 'relative', overflow: 'hidden' }}>
            {/* Outer relative */}
            <div style={{
              position: 'relative',
              border: '2px dashed var(--color-accent)',
              borderRadius: '10px',
              background: 'rgba(108,140,255,0.05)',
              padding: '16px',
              minHeight: '220px',
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
                OUTER — position: relative
              </div>

              {/* Inner relative */}
              <div style={{
                position: 'relative',
                border: '2px dashed var(--color-accent-2)',
                borderRadius: '8px',
                background: 'rgba(167,139,250,0.05)',
                padding: '16px',
                width: '70%',
                minHeight: '140px',
              }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-accent-2)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
                  INNER — position: relative (← nearest ancestor)
                </div>
                <div className="demo-box" style={{ background: '#374151', height: '44px' }}>
                  <span className="elem-label">Normal content</span>
                </div>

                {/* Absolute child — positions to INNER */}
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  width: '90px',
                  height: '44px',
                  background: '#ef4444',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  color: 'white',
                  fontFamily: 'var(--font-mono)',
                  textAlign: 'center',
                  lineHeight: 1.3,
                  zIndex: 2,
                }}>
                  abs child → inner
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
