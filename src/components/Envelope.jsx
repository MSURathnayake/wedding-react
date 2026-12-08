import React, { useEffect, useState } from 'react';
import { SealIcon } from './Art.jsx';
import { useC } from '../i18n.jsx';

// Fixed spark layout so the burst looks the same on every open.
const SPARKS = Array.from({ length: 22 }, (_, i) => ({
  a: Math.round((i * 360) / 22 + (i % 2 ? 7 : -5)),
  d: 150 + ((i * 53) % 190),
  s: 5 + ((i * 7) % 9),
  t: ((i * 37) % 60) / 100,
}));
const TWINKLES = [[12, 18], [82, 12], [24, 72], [90, 66], [8, 46], [70, 86], [50, 8], [36, 90]];

export default function Envelope({ open, leaving, onOpen }) {
  const { c } = useC();
  const [behind, setBehind] = useState(false);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setBehind(true), 420);
    return () => clearTimeout(t);
  }, [open]);

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <div className={`intro${open ? ' open' : ''}${leaving ? ' leaving' : ''}`}>
      <div className="intro-frame" aria-hidden="true" />
      {TWINKLES.map(([x, y], i) => (
        <i key={i} className="twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.35}s` }} aria-hidden="true" />
      ))}

      {/* shining light that blasts out of the envelope */}
      <div className={`burst${open ? ' go' : ''}`} aria-hidden="true">
        <div className="glow" />
        <div className="rays" />
        {SPARKS.map((s, i) => (
          <i key={i} className="spark" style={{ '--a': `${s.a}deg`, '--d': `${s.d}px`, '--s': `${s.s}px`, '--t': `${s.t}s` }} />
        ))}
      </div>
      <div className="flash" aria-hidden="true" />

      <div className="intro-inner">
        <div className="intro-kicker">{c.kicker}</div>
        <div
          className={`envelope${open ? ' open' : ''}${behind ? ' behind' : ''}`}
          role="button"
          tabIndex={0}
          aria-label={c.ui.open}
          onClick={onOpen}
          onKeyDown={onKey}
        >
          <div className="env-back" />
          <div className="env-card">
            <span className="small">{c.envSmall}</span>
            <span className="nm">{c.names}</span>
            <span className="dt">{c.dateShort}</span>
          </div>
          <div className="env-front">
            <svg viewBox="0 0 420 286" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0L212 160L0 286Z" fill="#dcd1f8" />
              <path d="M420 0L208 160L420 286Z" fill="#d3c6f4" />
              <path d="M0 286L210 148L420 286Z" fill="#e7dffb" />
              <path d="M0 0L212 160L0 286M420 0L208 160L420 286M0 286L210 148L420 286" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" />
            </svg>
          </div>
          <div className="env-names">
            <span className="small">{c.envOf}</span>
            <span className="nm ini">{c.initials}</span>
          </div>
          <div className="flap">
            <div className="face out">
              <svg viewBox="0 0 420 165" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0H420L210 165Z" fill="#ebe4fc" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="face in">
              <svg viewBox="0 0 420 165" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0H420L210 165Z" fill="#c4b4ee" />
              </svg>
            </div>
          </div>
          <button className="seal" type="button" aria-label={c.ui.seal} onClick={(e) => { e.stopPropagation(); onOpen(); }}>
            <SealIcon />
          </button>
        </div>
        <div className="hint">{c.hint}</div>
      </div>
    </div>
  );
}
