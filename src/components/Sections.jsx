import React, { useEffect, useState } from 'react';
import { LotusIcon } from './Art.jsx';
import { BASE, COUPLE_IMG } from '../config.js';
import { useC } from '../i18n.jsx';
import { useReveal } from '../lib.js';

export function Reveal({ id, children }) {
  const [ref, on] = useReveal();
  return (
    <section id={id} ref={ref} className={`wrap rv${on ? ' in' : ''}`}>
      {children}
    </section>
  );
}

export function Head({ eyebrow, title }) {
  return (
    <div className="head">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      <div className="divider"><LotusIcon size={26} /></div>
    </div>
  );
}

/** First thing after the envelope: the couple's picture. */
export function Cover() {
  const { c } = useC();
  return (
    <section className="cover wrap" id="top">
      <div className="photo">
        <img src={COUPLE_IMG} alt={c.alt} width="769" height="1024" />
      </div>
      <p className="cap">{c.heroCaption}</p>
      <a className="cue" href="#invite">
        {c.scroll}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>
  );
}

/** Card with the couple's names and the date. */
export function InviteCard() {
  const { c } = useC();
  return (
    <Reveal id="invite">
      <div className="card">
        <LotusIcon className="emblem" size={62} />
        <div className="eyebrow">{c.together}</div>
        <h1 className="names">
          <span>{c.groom}</span>
          <span className="amp">{c.and}</span>
          <span>{c.bride}</span>
        </h1>
        <p className="lede">{c.lede}</p>
        <div className="datebox">
          <div className="dow">{c.weekday}</div>
          <div className="dmy"><span>{c.month}</span><b>{c.day}</b><span>{c.year}</span></div>
          <div className="at">{c.ceremonyAt}</div>
        </div>
      </div>
    </Reveal>
  );
}

/** About the groom and the bride. */
export function CoupleDetails() {
  const { c } = useC();
  const s = c.coupleSec;
  return (
    <Reveal id="couple">
      <Head eyebrow={s.eyebrow} title={s.title} />
      <p className="story">{c.story}</p>
      <div className="people">
        {s.people.map((p) => (
          <div className="glass person" key={p.role}>
            <div className="role">{p.role}</div>
            <h3>{p.name}</h3>
            <div className="line">{p.line}</div>
            <p>{p.bio}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/** Parents, siblings and the wedding party. */
export function Family() {
  const { c } = useC();
  const s = c.familySec;
  return (
    <Reveal id="family">
      <Head eyebrow={s.eyebrow} title={s.title} />
      <div className="glass fam">
        <div className="famcols">
          {[[s.groomTitle, s.groomLines], [s.brideTitle, s.brideLines]].map(([title, lines]) => (
            <div className="famcol" key={title}>
              <h3>{title}</h3>
              {lines.map((l) => <p key={l}>{l}</p>)}
            </div>
          ))}
        </div>
        <div className="party">
          <h3>{s.partyTitle}</h3>
          {s.party.map(([role, name]) => (
            <div className="prow" key={role}><span>{role}</span><b>{name}</b></div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const pad = (v) => String(v).padStart(2, '0');

export function Countdown() {
  const { c } = useC();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = new Date(BASE.dateISO).getTime() - now;
  const s = Math.max(0, Math.floor(diff / 1000));
  const [u0, u1, u2, u3] = c.countdown.units;
  return (
    <Reveal id="date">
      <Head eyebrow={c.countdown.eyebrow} title={c.countdown.title} />
      <div className="glass count">
        {diff <= 0 ? (
          <div className="count-msg">{c.countdown.today}</div>
        ) : (
          [
            [Math.floor(s / 86400), u0],
            [pad(Math.floor((s % 86400) / 3600)), u1],
            [pad(Math.floor((s % 3600) / 60)), u2],
            [pad(s % 60), u3],
          ].map(([v, l]) => (
            <div key={l}><b>{v}</b><span>{l}</span></div>
          ))
        )}
      </div>
    </Reveal>
  );
}

export function Venue() {
  const { c } = useC();
  const v = c.venueSec;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BASE.mapQuery)}`;
  return (
    <Reveal id="venue">
      <Head eyebrow={v.eyebrow} title={v.title} />
      <div className="events">
        {[v.ceremony, v.reception].map((e) => (
          <div className="glass ev" key={e.title}>
            <h3>{e.title}</h3><div className="t">{e.time}</div><p>{c.dateLong}</p><p>{e.place}</p>
          </div>
        ))}
      </div>
      <div className="glass venue">
        <h3>{v.name}</h3>
        <p>{v.address}</p>
        <a className="btn" href={map} target="_blank" rel="noopener noreferrer">{v.maps}</a>
      </div>
    </Reveal>
  );
}

export function Flow() {
  const { c } = useC();
  const f = c.flowSec;
  return (
    <Reveal id="flow">
      <Head eyebrow={f.eyebrow} title={f.title} />
      <div className="glass flow">
        {f.items.map(([time, title, sub]) => (
          <div className="step" key={time}>
            <time>{time}</time>
            <div><b>{title}</b><span>{sub}</span></div>
          </div>
        ))}
      </div>
      <div className="glass dress">
        <div className="lab">{f.dressLab}</div>
        <div className="swatches">
          {['#cbbcf0', '#8c78dc', '#fffdfc', '#c9ccd6'].map((col) => <i key={col} style={{ background: col }} />)}
        </div>
        <p>{f.dress}</p>
      </div>
    </Reveal>
  );
}

export function Footer() {
  const { c } = useC();
  return (
    <footer className="wrap">
      <LotusIcon size={54} />
      <div className="names">{c.names}</div>
      <p>{c.footer.text}</p>
      <small>{c.footer.small}</small>
    </footer>
  );
}
