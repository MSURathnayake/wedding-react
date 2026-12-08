import React, { useState } from 'react';
import { Reveal, Head } from './Sections.jsx';
import { useC } from '../i18n.jsx';

/** wishes: [{n, m}] typed by guests. Samples are added here so they follow the language. */
export default function Wishes({ wishes, onAdd }) {
  const { c } = useC();
  const w = c.wishesSec;
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!msg.trim()) return;
    onAdd(name.trim(), msg.trim());
    setMsg('');
  };
  return (
    <Reveal id="wishes">
      <Head eyebrow={w.eyebrow} title={w.title} />
      <form className="glass" onSubmit={submit} noValidate>
        <div className="field"><label htmlFor="wName">{w.name}</label><input type="text" id="wName" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="field"><label htmlFor="wMsg">{w.msg}</label><textarea id="wMsg" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={w.ph} /></div>
        <button className="btn" type="submit">{w.post}</button>
      </form>
      <div className="wishes">
        {[...wishes, ...w.samples].map((x, i) => (
          <div className="glass wish" key={i}>
            <p>“{x.m}”</p>
            <small>{x.n || w.anon}</small>
          </div>
        ))}
      </div>
      <p className="note">{w.note}</p>
    </Reveal>
  );
}
