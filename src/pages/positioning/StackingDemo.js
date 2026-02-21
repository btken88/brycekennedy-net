import { useState } from 'react';
import DemoShell from './DemoShell';
import './demos.css';
import './StackingDemo.css';

export default function StackingDemo() {
  const [zA, setZA] = useState(1);
  const [zB, setZB] = useState(2);
  const [zC, setZC] = useState(3);
  const [isolateB, setIsolateB] = useState(false);
  const [childZOfB, setChildZOfB] = useState(999);

  return (
    <DemoShell
      title="Z-Index & Stacking Contexts"
      subtitle="z-index"
      description="z-index controls paint order along the Z axis (depth). A higher z-index paints on top. But z-index only works on positioned elements — and stacking contexts create isolated layers that can trap children regardless of their z-index values."
      annotations={[
        {
          label: 'z-index only works on positioned elements',
          text: 'Setting z-index on a position: static element has no effect. The element must be positioned (relative, absolute, fixed, or sticky) for z-index to apply.',
        },
        {
          label: 'Stacking contexts are isolated layers',
          text: 'A stacking context is a self-contained rendering layer. Children of a stacking context are painted entirely within it — they can\'t appear above elements outside their context, no matter how high their z-index is. This is why a child with z-index: 9999 can still appear behind a sibling element.',
        },
        {
          label: 'What creates a new stacking context',
          text: 'The most common triggers: position with a z-index value other than auto; opacity < 1; transform, filter, clip-path, perspective, or mask; will-change; isolation: isolate; contain: layout/paint/strict.',
        },
        {
          label: 'Stacking order within a context',
          text: 'Within a stacking context, elements paint in this order (back to front): (1) background/borders of the element itself, (2) negative z-index children, (3) block children in flow, (4) floating children, (5) inline children, (6) z-index: 0 and auto positioned children, (7) positive z-index children.',
        },
      ]}
    >
      {/* Demo 1: z-index basics */}
      <div className="demo-section">
        <h3 className="demo-section-title">Z-index order</h3>
        <p className="demo-section-desc mb-4">
          Three positioned boxes overlap. Adjust their <code>z-index</code> values to control which paints on top.
        </p>

        <div className="demo-container">
          <div className="demo-viewport" style={{ minHeight: '220px', position: 'relative' }}>
            {/* Box A */}
            <div
              className="stack-box stack-box-a"
              style={{
                position: 'absolute',
                top: '30px',
                left: '40px',
                zIndex: zA,
              }}
            >
              <span>Box A</span>
              <span className="stack-z">z-index: {zA}</span>
            </div>

            {/* Box B */}
            <div
              className="stack-box stack-box-b"
              style={{
                position: 'absolute',
                top: '60px',
                left: '100px',
                zIndex: zB,
              }}
            >
              <span>Box B</span>
              <span className="stack-z">z-index: {zB}</span>
            </div>

            {/* Box C */}
            <div
              className="stack-box stack-box-c"
              style={{
                position: 'absolute',
                top: '45px',
                left: '160px',
                zIndex: zC,
              }}
            >
              <span>Box C</span>
              <span className="stack-z">z-index: {zC}</span>
            </div>
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>Box A z-index</label>
              <div className="range-row">
                <input type="range" min="-1" max="10" value={zA} onChange={e => setZA(Number(e.target.value))} />
                <span className="range-val">{zA}</span>
              </div>
            </div>
            <div className="control-group">
              <label>Box B z-index</label>
              <div className="range-row">
                <input type="range" min="-1" max="10" value={zB} onChange={e => setZB(Number(e.target.value))} />
                <span className="range-val">{zB}</span>
              </div>
            </div>
            <div className="control-group">
              <label>Box C z-index</label>
              <div className="range-row">
                <input type="range" min="-1" max="10" value={zC} onChange={e => setZC(Number(e.target.value))} />
                <span className="range-val">{zC}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo 2: Stacking context isolation */}
      <div className="demo-section">
        <h3 className="demo-section-title">Stacking context isolation</h3>
        <p className="demo-section-desc mb-4">
          Box B has a child with a very high <code>z-index</code>. When Box B creates its own stacking context
          (via <code>isolation: isolate</code>), the child is trapped inside it — no matter how high its
          z-index is, it can't appear above Box C if Box B paints behind Box C.
        </p>

        <div className="demo-container">
          <div className="demo-viewport" style={{ minHeight: '260px', position: 'relative' }}>
            {/* Box A — background */}
            <div
              className="stack-box stack-box-a"
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                zIndex: 1,
              }}
            >
              <span>A</span>
              <span className="stack-z">z:1</span>
            </div>

            {/* Box B — potentially isolated, with child */}
            <div
              className="stack-box stack-box-b"
              style={{
                position: 'absolute',
                top: '50px',
                left: '90px',
                zIndex: 2,
                isolation: isolateB ? 'isolate' : 'auto',
                width: '130px',
                height: '130px',
              }}
            >
              <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>B</span>
              <span className="stack-z">z:2 {isolateB ? '(isolated)' : ''}</span>
              {/* Child of B with huge z-index */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  right: '-20px',
                  width: '80px',
                  height: '50px',
                  background: '#a78bfa',
                  borderRadius: '6px',
                  zIndex: childZOfB,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  color: 'white',
                  fontFamily: 'var(--font-mono)',
                  border: '2px solid rgba(255,255,255,0.2)',
                }}
              >
                <span>B's child</span>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>z:{childZOfB}</span>
              </div>
            </div>

            {/* Box C — on top of B */}
            <div
              className="stack-box stack-box-c"
              style={{
                position: 'absolute',
                top: '80px',
                left: '170px',
                zIndex: 3,
              }}
            >
              <span>C</span>
              <span className="stack-z">z:3</span>
            </div>

            {/* Explanation overlay */}
            <div style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              right: '12px',
              padding: '8px 12px',
              background: 'rgba(0,0,0,0.6)',
              borderRadius: '6px',
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-mono)',
            }}>
              {isolateB
                ? `B is isolated → B's child (z:${childZOfB}) is trapped in B's context → C (z:3) paints above B's child`
                : `No isolation → B's child (z:${childZOfB}) paints above C (z:3) in the shared context`}
            </div>
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>Isolate Box B (isolation: isolate)</label>
              <label style={{ flexDirection: 'row', gap: '8px', cursor: 'pointer', textTransform: 'none', letterSpacing: 0 }}>
                <input
                  type="checkbox"
                  checked={isolateB}
                  onChange={e => setIsolateB(e.target.checked)}
                />
                <span style={{ color: isolateB ? 'var(--color-warning)' : 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                  {isolateB ? 'Isolated — child trapped in B\'s context' : 'Not isolated — child competes globally'}
                </span>
              </label>
            </div>
            <div className="control-group">
              <label>B's child z-index</label>
              <div className="range-row">
                <input type="range" min="1" max="999" value={childZOfB} onChange={e => setChildZOfB(Number(e.target.value))} />
                <span className="range-val">{childZOfB}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reference table */}
      <div className="demo-section">
        <h3 className="demo-section-title">What creates a stacking context</h3>
        <div className="stacking-context-table">
          {[
            { trigger: 'position: relative/absolute/fixed/sticky + z-index ≠ auto', note: 'Most common — any z-index value (even 0) creates a context' },
            { trigger: 'opacity < 1', note: 'Even opacity: 0.99 creates a new context' },
            { trigger: 'transform ≠ none', note: 'Also breaks position: fixed viewport behavior' },
            { trigger: 'filter ≠ none', note: 'Including drop-shadow, blur, etc.' },
            { trigger: 'isolation: isolate', note: 'Explicit isolation — cleanest way to create context' },
            { trigger: 'will-change: opacity, transform, etc.', note: 'Browser optimization hint — creates context as a side effect' },
            { trigger: 'clip-path, mask, perspective', note: 'Less common but all create stacking contexts' },
            { trigger: 'contain: layout, paint, or strict', note: 'CSS containment contexts' },
          ].map((row, i) => (
            <div key={i} className="sct-row">
              <code className="sct-trigger">{row.trigger}</code>
              <span className="sct-note">{row.note}</span>
            </div>
          ))}
        </div>
      </div>
    </DemoShell>
  );
}
