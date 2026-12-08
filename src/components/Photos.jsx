import React, { useEffect, useRef, useState } from 'react';
import { Reveal, Head } from './Sections.jsx';
import { BASE } from '../config.js';
import { useC } from '../i18n.jsx';
import Lightbox from './Lightbox.jsx';

/** Shrinks a photo to max 1280px JPEG so uploads stay small on mobile data. */
async function shrink(file, max = 1280, quality = 0.82) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width * k);
  cv.height = Math.round(bmp.height * k);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv.toDataURL('image/jpeg', quality);
}

const driveThumb = (id, w = 700) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
const OPENS_AT = new Date(BASE.photosOpenISO).getTime();
// Add ?unlock to the page address to preview the open state before the wedding day.
const FORCED = typeof location !== 'undefined' && /[?&]unlock\b/.test(location.search);

export default function Photos() {
  const { c } = useC();
  const p = c.photosSec;
  const [now, setNow] = useState(Date.now());
  const isOpen = FORCED || now >= OPENS_AT;

  // Opens by itself: while locked, check the clock every 30 seconds.
  useEffect(() => {
    if (isOpen) return;
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, [isOpen]);

  const [name, setName] = useState('');
  const [photos, setPhotos] = useState([]); // [{ src, full }]
  const [status, setStatus] = useState(null); // { kind: 'busy'|'done'|'err', i, n }
  const [view, setView] = useState(null);
  const input = useRef(null);

  // Photos already stored in Google Drive (needs appsScriptUrl).
  useEffect(() => {
    if (!isOpen || !BASE.appsScriptUrl) return;
    fetch(`${BASE.appsScriptUrl}?action=photos`)
      .then((r) => r.json())
      .then((list) => setPhotos(list.map((f) => ({ src: driveThumb(f.id), full: driveThumb(f.id, 1600) }))))
      .catch(() => {});
  }, [isOpen]);

  const onPick = async (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/')).slice(0, BASE.maxPhotosPerPick);
    e.target.value = '';
    if (!files.length) return setStatus({ kind: 'err' });
    const added = [];
    for (let i = 0; i < files.length; i++) {
      setStatus({ kind: 'busy', i: i + 1, n: files.length });
      try {
        const data = await shrink(files[i]);
        added.push({ src: data, full: data });
        if (BASE.appsScriptUrl) {
          await fetch(BASE.appsScriptUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify({ type: 'photo', guest: name.trim(), name: files[i].name, mime: 'image/jpeg', data: data.split(',')[1] }),
          });
        }
      } catch {
        /* skip a file that cannot be read */
      }
    }
    setPhotos((list) => [...added.reverse(), ...list]);
    setStatus({ kind: 'done' });
  };

  if (!isOpen) {
    const diff = OPENS_AT - now;
    const days = Math.floor(diff / 86400000);
    const hours = Math.max(1, Math.ceil(diff / 3600000));
    return (
      <Reveal id="photos">
        <Head eyebrow={p.eyebrow} title={p.title} />
        <div className="glass locked">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          <h3>{p.locked.title}</h3>
          <p>{p.locked.body(c.dateLong)}</p>
          <div className="lockin">{p.locked.in(days, hours)}</div>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal id="photos">
      <Head eyebrow={p.eyebrow} title={p.title} />
      <div className="glass upload">
        <p>{p.desc}</p>
        <div className="field">
          <label htmlFor="pName">{p.name}</label>
          <input type="text" id="pName" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <input ref={input} id="pFiles" className="file" type="file" accept="image/*" multiple onChange={onPick} />
        <button className="btn" type="button" disabled={status?.kind === 'busy'} onClick={() => input.current.click()}>
          {status?.kind === 'busy' ? p.busy(status.i, status.n) : p.pick}
        </button>
        <div className="upmsg" role="status">
          {status?.kind === 'done' && (BASE.appsScriptUrl ? p.done : p.saved)}
          {status?.kind === 'err' && p.err}
        </div>
      </div>

      <div className="gallery" aria-label={p.gallery}>
        {photos.length === 0 && <p className="note">{p.empty}</p>}
        {photos.map((ph, i) => (
          <button type="button" className="tile" key={i} onClick={() => setView(i)}>
            <img src={ph.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox items={photos.map((x) => x.full)} index={view} onIndex={setView} />
    </Reveal>
  );
}
