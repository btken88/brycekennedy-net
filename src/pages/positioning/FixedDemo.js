import { useState } from 'react';
import DemoShell from './DemoShell';
import './demos.css';
import './FixedDemo.css';

export default function FixedDemo() {
  const [showFixedBanner, setShowFixedBanner] = useState(false);
  const [bannerSide, setBannerSide] = useState('top');
  const [useTransform, setUseTransform] = useState(false);
  const [transformX, setTransformX] = useState(0);

  return (
    <DemoShell
      title="Fixed Positioning"
      subtitle="position: fixed"
      description="A fixed element is removed from the normal document flow and positioned relative to the browser viewport. It stays in place even when the page scrolls — the classic pattern for sticky navbars, floating action buttons, and modal overlays."
      annotations={[
        {
          label: 'Viewport-relative',
          text: 'top: 0; left: 0 on a fixed element means "the top-left corner of the browser viewport", regardless of where the element lives in the DOM or what its ancestors\' positions are.',
        },
        {
          label: 'Removed from flow',
          text: 'Like absolute, a fixed element doesn\'t occupy space in the document. Content flows beneath it. If a fixed element covers important content, use padding or margin on the body to compensate (e.g. for a fixed nav at the top).',
        },
        {
          label: 'The transform exception',
          text: 'If an ancestor has a CSS transform, perspective, or filter (other than none) applied, that ancestor becomes the containing block for the fixed element — breaking the viewport-relative behavior. This is a common source of bugs.',
        },
        {
          label: 'Scroll containers',
          text: 'Fixed positioning is relative to the viewport, not a scroll container. This is different from sticky, which is scoped to its nearest scroll ancestor.',
        },
      ]}
    >
      {/* Live fixed element demo */}
      <div className="demo-section">
        <h3 className="demo-section-title">Live fixed element</h3>
        <p className="demo-section-desc mb-4">
          Toggle the fixed element to add a real <code>position: fixed</code> banner to this page.
          It will stick to the edge of your viewport.
        </p>

        <div className="demo-container">
          <div className="controls-panel" style={{ borderTop: 'none', borderBottom: '1px solid var(--color-border)' }}>
            <div className="control-group">
              <label>Toggle fixed banner</label>
              <label style={{ flexDirection: 'row', gap: '8px', cursor: 'pointer', textTransform: 'none', letterSpacing: 0 }}>
                <input
                  type="checkbox"
                  checked={showFixedBanner}
                  onChange={e => setShowFixedBanner(e.target.checked)}
                />
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                  {showFixedBanner ? 'Fixed banner visible' : 'Fixed banner hidden'}
                </span>
              </label>
            </div>
            <div className="control-group">
              <label>Position</label>
              <select
                value={bannerSide}
                onChange={e => setBannerSide(e.target.value)}
                disabled={!showFixedBanner}
              >
                <option value="top">top</option>
                <option value="bottom">bottom</option>
                <option value="left">left</option>
                <option value="right">right</option>
              </select>
            </div>
          </div>

          <div className="demo-viewport" style={{ minHeight: '140px', padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: 'var(--color-text-faint)', fontSize: '0.9rem', textAlign: 'center' }}>
              {showFixedBanner
                ? `A fixed element is now pinned to the ${bannerSide} of your viewport. Scroll to see it stay in place.`
                : 'Toggle the fixed banner above to see a live example.'}
            </p>
          </div>
        </div>

        {showFixedBanner && (
          <div
            className="fixed-demo-banner"
            style={{
              position: 'fixed',
              [bannerSide]: 0,
              left: bannerSide === 'left' ? 0 : bannerSide === 'right' ? undefined : 0,
              right: bannerSide === 'right' ? 0 : bannerSide === 'left' ? undefined : 0,
              zIndex: 9999,
              background: 'linear-gradient(90deg, #6c8cff, #a78bfa)',
              color: 'white',
              padding: bannerSide === 'left' || bannerSide === 'right' ? '16px 12px' : '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              fontSize: '0.875rem',
              fontWeight: 600,
              boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
              writingMode: bannerSide === 'left' || bannerSide === 'right' ? 'vertical-rl' : undefined,
              width: bannerSide === 'left' || bannerSide === 'right' ? '48px' : '100%',
              height: bannerSide === 'left' || bannerSide === 'right' ? '100vh' : undefined,
              top: bannerSide === 'left' || bannerSide === 'right' ? 0 : undefined,
              bottom: bannerSide === 'left' || bannerSide === 'right' ? 0 : undefined,
            }}
          >
            <span>position: fixed; {bannerSide}: 0</span>
            <button
              onClick={() => setShowFixedBanner(false)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '4px',
                color: 'white',
                padding: '4px 10px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: 700,
                writingMode: 'initial',
              }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* The transform exception */}
      <div className="demo-section">
        <h3 className="demo-section-title">The transform exception</h3>
        <p className="demo-section-desc mb-4">
          Apply a <code>transform</code> to the parent and the fixed child is no longer viewport-relative —
          it becomes relative to the transformed ancestor. This is a notorious CSS gotcha.
        </p>

        <div className="demo-container">
          <div
            className="demo-viewport"
            style={{
              padding: '24px',
              minHeight: '240px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Simulated parent with optional transform */}
            <div
              style={{
                transform: useTransform ? `translateX(${transformX}px)` : undefined,
                border: `2px dashed ${useTransform ? 'var(--color-warning)' : 'var(--color-border)'}`,
                borderRadius: '10px',
                padding: '16px',
                background: useTransform ? 'rgba(251,191,36,0.05)' : 'rgba(255,255,255,0.02)',
                minHeight: '180px',
                position: 'relative',
                transition: 'border-color 0.2s',
              }}
            >
              <div style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: useTransform ? 'var(--color-warning)' : 'var(--color-text-faint)',
                fontFamily: 'var(--font-mono)',
                marginBottom: '12px',
              }}>
                Parent {useTransform ? `— transform: translateX(${transformX}px) ← creates containing block for fixed!` : '— no transform'}
              </div>
              <div className="demo-box" style={{ background: '#374151', marginBottom: '8px' }}>
                <span className="elem-label">Normal content</span>
              </div>

              {/* "Fixed" child — inside the transformed parent */}
              <div
                style={{
                  position: 'fixed',
                  top: '120px',
                  right: '20px',
                  width: '130px',
                  height: '50px',
                  background: '#ef4444',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  color: 'white',
                  fontFamily: 'var(--font-mono)',
                  zIndex: 50,
                  textAlign: 'center',
                  lineHeight: 1.3,
                  padding: '4px',
                  pointerEvents: 'none',
                }}
              >
                {useTransform ? 'fixed — but relative to transformed parent!' : 'fixed — viewport relative'}
              </div>
            </div>
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>Apply transform to parent</label>
              <label style={{ flexDirection: 'row', gap: '8px', cursor: 'pointer', textTransform: 'none', letterSpacing: 0 }}>
                <input
                  type="checkbox"
                  checked={useTransform}
                  onChange={e => setUseTransform(e.target.checked)}
                />
                <span style={{ color: useTransform ? 'var(--color-warning)' : 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                  {useTransform ? 'transform active — fixed is no longer viewport-relative' : 'No transform'}
                </span>
              </label>
            </div>
            {useTransform && (
              <div className="control-group">
                <label>translateX</label>
                <div className="range-row">
                  <input type="range" min="-100" max="100" value={transformX} onChange={e => setTransformX(Number(e.target.value))} />
                  <span className="range-val">{transformX}px</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
