import React, { useEffect } from 'react';
import { useC } from '../i18n.jsx';

/** Full-screen viewer with previous/next. index is null when closed. */
export default function Lightbox({ items, index, onIndex }) {
  const { c } = useC();
  const open = index !== null && items[index] !== undefined;
  const go = (d) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onIndex(null);
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, items.length, onIndex]);

  if (!open) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={() => onIndex(null)}>
      <img src={items[index]} alt="" onClick={(e) => e.stopPropagation()} />
      <div className="lb-row" onClick={(e) => e.stopPropagation()}>
        {items.length > 1 && <button type="button" className="btn ghost lb-nav" aria-label={c.ui.prev} onClick={() => go(-1)}>‹</button>}
        <button type="button" className="btn ghost" onClick={() => onIndex(null)}>{c.ui.close}</button>
        {items.length > 1 && <button type="button" className="btn ghost lb-nav" aria-label={c.ui.next} onClick={() => go(1)}>›</button>}
      </div>
    </div>
  );
}
