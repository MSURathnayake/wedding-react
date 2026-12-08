import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Reveal, Head } from './Sections.jsx';
import { LotusIcon } from './Art.jsx';
import Lightbox from './Lightbox.jsx';
import { PRESHOOT } from '../config.js';
import { useC } from '../i18n.jsx';

/**
 * Pre-shoot gallery: a rotating 3-card carousel. The centre card is big, the two beside it are smaller
 * and turned inwards. It slides by itself, by swipe, by the arrows, or by tapping a side card.
 */
export default function PreShoot() {
  const { c } = useC();
  const s = c.preshootSec;
  const urls = PRESHOOT.map((f) => `/assets/preshoot/${f}`);
  const items = urls.length ? urls : Array.from({ length: 6 }, () => null); // placeholders until photos are listed
  const n = items.length;

  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState(null);
  const drag = useRef(null);
  const resume = useRef(null);

  const go = useCallback((d) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce || n < 2) return;
    const t = setInterval(() => go(1), 3600);
    return () => clearInterval(t);
  }, [paused, n, go]);
  useEffect(() => () => clearTimeout(resume.current), []);

  const hold = () => { clearTimeout(resume.current); setPaused(true); };
  const release = (ms = 2500) => { clearTimeout(resume.current); resume.current = setTimeout(() => setPaused(false), ms); };

  const down = (e) => { drag.current = e.clientX; hold(); };
  const up = (e) => {
    if (drag.current !== null) {
      const dx = e.clientX - drag.current;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    }
    drag.current = null;
    release(4000);
  };
  const key = (e) => {
    if (e.key === 'ArrowRight') { go(1); hold(); release(5000); }
    if (e.key === 'ArrowLeft') { go(-1); hold(); release(5000); }
  };

  const onCard = (k, d, moved) => {
    if (moved) return;
    if (d === 0) { if (urls.length) setView(k); } else setI(k);
  };

  return (
    <Reveal id="preshoot">
      <Head eyebrow={s.eyebrow} title={s.title} />
      <div className="cf" onMouseEnter={hold} onMouseLeave={() => release(800)}>
        <div
          className="stage"
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={s.title}
          onPointerDown={down}
          onPointerUp={up}
          onPointerCancel={() => { drag.current = null; release(); }}
          onKeyDown={key}
        >
          {items.map((u, k) => {
            let d = k - i;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            const a = Math.abs(d);
            const style = {
              transform: `translateX(${-50 + d * 58}%) translateZ(${-a * 150}px) rotateY(${-d * 38}deg) scale(${1 - a * 0.05})`,
              zIndex: 10 - a,
              opacity: a === 0 ? 1 : a === 1 ? 0.88 : 0,
              pointerEvents: a > 1 ? 'none' : 'auto',
            };
            return (
              <button
                type="button"
                key={k}
                className={`slide${a === 0 ? ' on' : ''}`}
                style={style}
                aria-label={s.slide(k + 1, n)}
                aria-current={a === 0}
                tabIndex={a === 0 ? 0 : -1}
                onClick={() => onCard(k, d, false)}
              >
                {u ? <img src={u} alt="" draggable="false" loading="lazy" /> : <span className="ph"><LotusIcon size={34} />{s.placeholder}</span>}
              </button>
            );
          })}
        </div>
      </div>
      <div className="cfbar">
        <button type="button" className="cfarrow" aria-label={c.ui.prev} onClick={() => { go(-1); hold(); release(5000); }}>‹</button>
        <div className="dots">
          {items.map((_, k) => (
            <button type="button" key={k} className={k === i ? 'on' : ''} aria-label={s.slide(k + 1, n)} onClick={() => { setI(k); hold(); release(5000); }} />
          ))}
        </div>
        <button type="button" className="cfarrow" aria-label={c.ui.next} onClick={() => { go(1); hold(); release(5000); }}>›</button>
      </div>
      <p className="note">{s.hint}</p>
      <Lightbox items={urls} index={view} onIndex={setView} />
    </Reveal>
  );
}
