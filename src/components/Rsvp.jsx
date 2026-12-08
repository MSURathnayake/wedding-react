import React, { useState } from 'react';
import { Reveal, Head } from './Sections.jsx';
import { BASE } from '../config.js';
import { useC } from '../i18n.jsx';
import { load, save } from '../lib.js';

function Stepper({ label, value, min, onChange, fewer, more }) {
  return (
    <div className="field">
      <span className="lab">{label}</span>
      <div className="step-in">
        <button type="button" aria-label={`${fewer} ${label}`} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <output>{value}</output>
        <button type="button" aria-label={`${more} ${label}`} onClick={() => onChange(Math.min(10, value + 1))}>+</button>
      </div>
    </div>
  );
}

export default function Rsvp({ onWish }) {
  const { c } = useC();
  const r = c.rsvp;
  const [f, setF] = useState({ name: '', phone: '', email: '', attend: 'yes', adults: 1, kids: 0, message: '' });
  const [err, setErr] = useState(null); // key of the error message, so it follows the language
  const [done, setDone] = useState(null); // { yes, name, total }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const name = f.name.trim();
    const phone = f.phone.trim();
    const email = f.email.trim();
    if (!name) return setErr('errName');
    if (!/^[+()\d\s-]{7,}$/.test(phone)) return setErr('errPhone');
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return setErr('errEmail');
    setErr(null);
    const yes = f.attend === 'yes';
    const rec = {
      type: 'rsvp', lang: c.code, name, phone, email,
      attending: yes ? 'Yes' : 'No',
      adults: yes ? f.adults : 0,
      children: yes ? f.kids : 0,
      message: f.message.trim(),
      time: new Date().toISOString(),
    };
    save('nm_rsvp', [...load('nm_rsvp', []), rec]);
    if (BASE.appsScriptUrl) {
      fetch(BASE.appsScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(rec),
      }).catch(() => {});
    }
    if (rec.message) onWish(name, rec.message);
    setDone({ yes, name, total: rec.adults + rec.children });
  };

  return (
    <Reveal id="rsvp">
      <Head eyebrow={r.eyebrow} title={r.title} />
      {done ? (
        <div className="glass thanks">
          <h3>{r.thanks}</h3>
          <p>{done.yes ? r.okYes(done.name, done.total, c.dateLong) : r.okNo(done.name)}</p>
          <button className="btn ghost" type="button" onClick={() => setDone(null)}>{r.edit}</button>
        </div>
      ) : (
        <form className="glass" onSubmit={submit} noValidate>
          <div className="field"><label htmlFor="rName">{r.name}</label><input type="text" id="rName" autoComplete="name" value={f.name} onChange={set('name')} required /></div>
          <div className="two">
            <div className="field"><label htmlFor="rPhone">{r.phone}</label><input type="tel" id="rPhone" autoComplete="tel" inputMode="tel" value={f.phone} onChange={set('phone')} required /></div>
            <div className="field"><label htmlFor="rEmail">{r.email}</label><input type="email" id="rEmail" autoComplete="email" value={f.email} onChange={set('email')} /></div>
          </div>
          <div className="field">
            <span className="lab">{r.attend}</span>
            <div className="seg">
              <input type="radio" name="attend" id="aYes" value="yes" checked={f.attend === 'yes'} onChange={set('attend')} /><label htmlFor="aYes">{r.yes}</label>
              <input type="radio" name="attend" id="aNo" value="no" checked={f.attend === 'no'} onChange={set('attend')} /><label htmlFor="aNo">{r.no}</label>
            </div>
          </div>
          {f.attend === 'yes' && (
            <div className="two">
              <Stepper label={r.adults} fewer={r.fewer} more={r.more} value={f.adults} min={1} onChange={(v) => setF({ ...f, adults: v })} />
              <Stepper label={r.kids} fewer={r.fewer} more={r.more} value={f.kids} min={0} onChange={(v) => setF({ ...f, kids: v })} />
            </div>
          )}
          <div className="field"><label htmlFor="rMsg">{r.msg}</label><textarea id="rMsg" value={f.message} onChange={set('message')} placeholder={r.ph} /></div>
          <div className="err" role="alert">{err ? r[err] : ''}</div>
          <button className="btn" type="submit">{r.send}</button>
        </form>
      )}
    </Reveal>
  );
}
