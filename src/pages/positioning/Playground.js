import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import './Playground.css';

const POSITION_TYPES = ['static', 'relative', 'absolute', 'fixed', 'sticky'];

const POS_COLORS = {
  static:   '#6b7280',
  relative: '#8b5cf6',
  absolute: '#ef4444',
  fixed:    '#f59e0b',
  sticky:   '#06b6d4',
};

const POS_DESCRIPTIONS = {
  static:   'Default — in normal flow, offsets ignored',
  relative: 'In flow, offsets applied visually; creates containing block',
  absolute: 'Out of flow, positions to nearest positioned ancestor',
  fixed:    'Out of flow, always viewport-relative (with caveats)',
  sticky:   'In flow until threshold; sticks within scroll container',
};

function Slider({ label, value, onChange, min = -200, max = 200, unit = 'px', disabled = false }) {
  return (
    <div className="control-group" style={{ opacity: disabled ? 0.4 : 1 }}>
      <label>{label}</label>
      <div className="range-row">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          disabled={disabled}
        />
        <span className="range-val">{value}{unit}</span>
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div className="control-group">
      <label>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}>
        {options.map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function CodeDisplay({ outerPos, innerPos, childPos, outerOffset, innerOffset, childOffset, childZ }) {
  const lines = useMemo(() => {
    const r = [];
    r.push({ type: 'comment', text: '/* Outer container */' });
    r.push({ type: 'rule', sel: '.outer', props: [
      { k: 'position', v: outerPos, highlight: outerPos !== 'static' },
      ...(outerPos !== 'static' ? [
        { k: 'top', v: `${outerOffset.top}px` },
        { k: 'left', v: `${outerOffset.left}px` },
      ] : []),
    ]});
    r.push({ type: 'blank' });
    r.push({ type: 'comment', text: '/* Inner container */' });
    r.push({ type: 'rule', sel: '.inner', props: [
      { k: 'position', v: innerPos, highlight: innerPos !== 'static' },
      ...(innerPos !== 'static' ? [
        { k: 'top', v: `${innerOffset.top}px` },
        { k: 'left', v: `${innerOffset.left}px` },
      ] : []),
    ]});
    r.push({ type: 'blank' });
    r.push({ type: 'comment', text: '/* Child element */' });
    r.push({ type: 'rule', sel: '.child', props: [
      { k: 'position', v: childPos, highlight: true },
      ...(childPos !== 'static' ? [
        { k: 'top', v: `${childOffset.top}px` },
        { k: 'right', v: `${childOffset.right}px` },
      ] : []),
      ...(childPos !== 'static' && childPos !== 'sticky' ? [
        { k: 'z-index', v: `${childZ}` },
      ] : []),
    ]});
    return r;
  }, [outerPos, innerPos, childPos, outerOffset, innerOffset, childOffset, childZ]);

  return (
    <div className="code-block pg-code" style={{ fontSize: '0.78rem', lineHeight: 1.7, minHeight: '180px' }}>
      {lines.map((line, i) => {
        if (line.type === 'blank') return <div key={i}>{'\n'}</div>;
        if (line.type === 'comment') return (
          <div key={i} style={{ color: '#6b7280' }}>{line.text}</div>
        );
        return (
          <div key={i}>
            <span style={{ color: '#79c0ff' }}>{line.sel}</span>
            {' {'}{'\n'}
            {line.props.map((p, j) => (
              <div key={j} style={{ paddingLeft: '14px' }}>
                <span style={{ color: '#a5d6ff' }}>{p.k}</span>
                {': '}
                <span style={{ color: p.highlight ? POS_COLORS[p.v] || 'var(--color-success)' : 'var(--color-accent)' }}>
                  {p.v}
                </span>
                {';'}
              </div>
            ))}
            {'}'}
          </div>
        );
      })}
    </div>
  );
}

function ExplanationPanel({ outerPos, innerPos, childPos }) {
  const getContainingBlock = () => {
    if (childPos === 'static' || childPos === 'relative') {
      return 'N/A — static/relative elements are in normal flow';
    }
    if (childPos === 'fixed') {
      return 'Viewport (unless an ancestor has transform/filter/perspective)';
    }
    if (childPos === 'sticky') {
      return 'Scroll container (nearest overflow: scroll/auto ancestor)';
    }
    // absolute — walk up: inner, then outer
    if (innerPos !== 'static') {
      return `Inner container (position: ${innerPos}) — nearest positioned ancestor`;
    }
    if (outerPos !== 'static') {
      return `Outer container (position: ${outerPos}) — inner is static, so skip to outer`;
    }
    return 'Initial containing block (viewport/html) — no positioned ancestors';
  };

  const getFlowBehavior = () => {
    if (childPos === 'static') return 'In normal flow — occupies space, stacks with siblings';
    if (childPos === 'relative') return 'In normal flow — occupies original space, visually offset';
    if (childPos === 'absolute') return 'Out of flow — no space reserved, positioned to containing block';
    if (childPos === 'fixed') return 'Out of flow — no space reserved, fixed to viewport';
    if (childPos === 'sticky') return 'In normal flow — relative until scroll threshold, then sticks';
    return '';
  };

  return (
    <div className="pg-explanation">
      <div className="pg-exp-row">
        <span className="pg-exp-label">Child position</span>
        <code style={{ color: POS_COLORS[childPos] }}>{childPos}</code>
      </div>
      <div className="pg-exp-row">
        <span className="pg-exp-label">Flow behavior</span>
        <span>{getFlowBehavior()}</span>
      </div>
      <div className="pg-exp-row">
        <span className="pg-exp-label">Containing block</span>
        <span>{getContainingBlock()}</span>
      </div>
      <div className="pg-exp-row">
        <span className="pg-exp-label">Child description</span>
        <span>{POS_DESCRIPTIONS[childPos]}</span>
      </div>
    </div>
  );
}

export default function Playground() {
  // Outer container
  const [outerPos, setOuterPos] = useState('static');
  const [outerTop, setOuterTop] = useState(0);
  const [outerLeft, setOuterLeft] = useState(0);

  // Inner container
  const [innerPos, setInnerPos] = useState('relative');
  const [innerTop, setInnerTop] = useState(0);
  const [innerLeft, setInnerLeft] = useState(0);

  // Child element
  const [childPos, setChildPos] = useState('absolute');
  const [childTop, setChildTop] = useState(16);
  const [childRight, setChildRight] = useState(16);
  const [childZ, setChildZ] = useState(1);

  // Extra siblings
  const [siblingCount, setSiblingCount] = useState(2);

  const outerStyle = {
    position: outerPos,
    ...(outerPos !== 'static' ? { top: `${outerTop}px`, left: `${outerLeft}px` } : {}),
    border: `2px dashed ${outerPos !== 'static' ? POS_COLORS[outerPos] : '#4b5563'}`,
    background: outerPos !== 'static' ? `${POS_COLORS[outerPos]}10` : 'rgba(255,255,255,0.02)',
    borderRadius: '10px',
    padding: '20px',
    minHeight: '280px',
  };

  const innerStyle = {
    position: innerPos,
    ...(innerPos !== 'static' ? { top: `${innerTop}px`, left: `${innerLeft}px` } : {}),
    border: `2px dashed ${innerPos !== 'static' ? POS_COLORS[innerPos] : '#374151'}`,
    background: innerPos !== 'static' ? `${POS_COLORS[innerPos]}10` : 'rgba(255,255,255,0.01)',
    borderRadius: '8px',
    padding: '16px',
    minHeight: '160px',
    marginBottom: '12px',
  };

  const childStyle = {
    position: childPos,
    ...(childPos !== 'static' ? {
      top: `${childTop}px`,
      right: `${childRight}px`,
      zIndex: childPos !== 'sticky' ? childZ : undefined,
    } : {}),
    background: POS_COLORS[childPos],
    width: '100px',
    height: '60px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '0.65rem',
    fontWeight: 700,
    fontFamily: 'var(--font-mono)',
    border: '2px solid rgba(255,255,255,0.2)',
    userSelect: 'none',
    textAlign: 'center',
    lineHeight: 1.3,
    padding: '4px',
  };

  return (
    <div className="pg-page">
      <div className="container">
        <div className="page-header">
          <div className="breadcrumb">
            <Link to="/resources">Resources</Link>
            <span>›</span>
            <Link to="/resources/positioning">Positioning</Link>
            <span>›</span>
            <span>Playground</span>
          </div>
          <h1>Positioning Playground</h1>
          <p>
            Combine positioning types on nested containers and a child element.
            Watch the live CSS output and the explanation update as you make changes.
          </p>
        </div>

        <div className="pg-layout">
          {/* Main canvas */}
          <div className="pg-canvas-wrap">
            <div className="pg-canvas-header">
              <span>Canvas</span>
              <div className="pg-legend">
                {Object.entries(POS_COLORS).map(([pos, color]) => (
                  <span key={pos} className="pg-legend-item">
                    <span className="pg-legend-dot" style={{ background: color }} />
                    {pos}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="demo-viewport"
              style={{ minHeight: '420px', padding: '24px', position: 'relative', overflow: 'hidden' }}
            >
              {/* Outer container */}
              <div style={outerStyle}>
                <div className="pg-layer-label" style={{ color: POS_COLORS[outerPos] !== '#6b7280' ? POS_COLORS[outerPos] : '#6b7280' }}>
                  OUTER — position: {outerPos}
                </div>

                {/* Siblings above inner */}
                {siblingCount > 0 && Array.from({ length: Math.min(siblingCount, 1) }, (_, i) => (
                  <div key={i} className="pg-sibling">
                    <span>static sibling {i + 1}</span>
                  </div>
                ))}

                {/* Inner container */}
                <div style={innerStyle}>
                  <div className="pg-layer-label" style={{ color: POS_COLORS[innerPos] !== '#6b7280' ? POS_COLORS[innerPos] : '#6b7280' }}>
                    INNER — position: {innerPos}
                  </div>

                  {/* Static content inside inner */}
                  <div className="pg-sibling" style={{ marginBottom: '8px', height: '36px', fontSize: '0.65rem' }}>
                    <span>static content</span>
                  </div>

                  {/* The child element */}
                  <div style={childStyle}>
                    <span>child</span>
                    <span style={{ opacity: 0.7 }}>{childPos}</span>
                    {childPos !== 'static' && (
                      <span style={{ opacity: 0.6 }}>t:{childTop} r:{childRight}</span>
                    )}
                  </div>
                </div>

                {/* More siblings below inner */}
                {siblingCount > 1 && Array.from({ length: siblingCount - 1 }, (_, i) => (
                  <div key={i} className="pg-sibling">
                    <span>static sibling {i + 2}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls + code */}
          <div className="pg-sidebar">
            {/* Outer controls */}
            <div className="pg-control-section">
              <div className="pg-control-section-header" style={{ borderLeftColor: POS_COLORS[outerPos] }}>
                Outer container
              </div>
              <Select label="position" value={outerPos} onChange={setOuterPos} options={POSITION_TYPES} />
              {outerPos !== 'static' && (
                <>
                  <Slider label="top" value={outerTop} onChange={setOuterTop} min={-100} max={100} />
                  <Slider label="left" value={outerLeft} onChange={setOuterLeft} min={-100} max={100} />
                </>
              )}
            </div>

            {/* Inner controls */}
            <div className="pg-control-section">
              <div className="pg-control-section-header" style={{ borderLeftColor: POS_COLORS[innerPos] }}>
                Inner container
              </div>
              <Select label="position" value={innerPos} onChange={setInnerPos} options={POSITION_TYPES} />
              {innerPos !== 'static' && (
                <>
                  <Slider label="top" value={innerTop} onChange={setInnerTop} min={-80} max={80} />
                  <Slider label="left" value={innerLeft} onChange={setInnerLeft} min={-80} max={80} />
                </>
              )}
            </div>

            {/* Child controls */}
            <div className="pg-control-section">
              <div className="pg-control-section-header" style={{ borderLeftColor: POS_COLORS[childPos] }}>
                Child element
              </div>
              <Select label="position" value={childPos} onChange={setChildPos} options={POSITION_TYPES} />
              {childPos !== 'static' && (
                <>
                  <Slider label="top" value={childTop} onChange={setChildTop} min={-100} max={200} />
                  <Slider label="right" value={childRight} onChange={setChildRight} min={-100} max={200} />
                  {childPos !== 'sticky' && (
                    <Slider label="z-index" value={childZ} onChange={setChildZ} min={-1} max={10} unit="" />
                  )}
                </>
              )}
            </div>

            {/* Layout controls */}
            <div className="pg-control-section">
              <div className="pg-control-section-header" style={{ borderLeftColor: 'var(--color-border)' }}>
                Canvas
              </div>
              <Slider label="# of static siblings" value={siblingCount} onChange={setSiblingCount} min={0} max={4} unit="" />
            </div>
          </div>
        </div>

        {/* Explanation + code */}
        <div className="pg-bottom">
          <div className="pg-bottom-section">
            <h3 className="pg-bottom-title">Explanation</h3>
            <ExplanationPanel
              outerPos={outerPos}
              innerPos={innerPos}
              childPos={childPos}
            />
          </div>

          <div className="pg-bottom-section">
            <h3 className="pg-bottom-title">Generated CSS</h3>
            <CodeDisplay
              outerPos={outerPos}
              innerPos={innerPos}
              childPos={childPos}
              outerOffset={{ top: outerTop, left: outerLeft }}
              innerOffset={{ top: innerTop, left: innerLeft }}
              childOffset={{ top: childTop, right: childRight }}
              childZ={childZ}
            />
          </div>
        </div>

        {/* Matrix of combinations */}
        <div className="pg-matrix-section">
          <h2>Combination matrix</h2>
          <p className="mb-6">
            How the child's containing block changes based on the nearest positioned ancestor.
            The child is always <code>position: absolute</code> in this table.
          </p>
          <div className="pg-matrix-wrap">
            <table className="pos-table">
              <thead>
                <tr>
                  <th>Inner \ Outer</th>
                  {POSITION_TYPES.map(p => <th key={p} style={{ color: POS_COLORS[p] }}>{p}</th>)}
                </tr>
              </thead>
              <tbody>
                {POSITION_TYPES.map(innerType => (
                  <tr key={innerType}>
                    <td style={{ color: POS_COLORS[innerType], fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                      {innerType}
                    </td>
                    {POSITION_TYPES.map(outerType => {
                      const getResult = () => {
                        // For absolute child, who is the containing block?
                        if (innerType !== 'static') {
                          return <span style={{ color: POS_COLORS[innerType] }}>Inner ({innerType})</span>;
                        }
                        if (outerType !== 'static') {
                          return <span style={{ color: POS_COLORS[outerType] }}>Outer ({outerType})</span>;
                        }
                        return <span style={{ color: 'var(--color-warning)' }}>Viewport / ICB</span>;
                      };
                      return (
                        <td key={outerType} style={{
                          background: innerType !== 'static' || outerType !== 'static'
                            ? 'rgba(108,140,255,0.04)'
                            : 'rgba(251,191,36,0.04)',
                          fontSize: '0.8rem',
                        }}>
                          {getResult()}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pg-matrix-note">
            Table shows which element becomes the containing block for an <code>absolute</code> child, given each combination of inner and outer container position values.
          </p>
        </div>
      </div>
    </div>
  );
}
