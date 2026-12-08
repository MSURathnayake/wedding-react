import React from 'react';
import { useC } from '../i18n.jsx';

/** Language switch (always visible) and music button (after the envelope opens). */
export default function TopBar({ musicOn, playing, onToggleMusic }) {
  const { c, lang, setLang } = useC();
  return (
    <div className="topbar">
      <div className="lang" role="group" aria-label={c.ui.language}>
        <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">English</button>
        <button type="button" aria-pressed={lang === 'si'} onClick={() => setLang('si')} lang="si">සිංහල</button>
      </div>
      <button
        className={`music${musicOn ? ' on' : ''}${playing ? ' playing' : ''}`}
        type="button"
        aria-label={c.ui.music}
        aria-pressed={playing}
        onClick={onToggleMusic}
      >
        <span className="bars"><i /><i /><i /><i /></span>
      </button>
    </div>
  );
}
