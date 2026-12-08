import React, { createContext, useContext, useEffect, useState } from 'react';
import { CONTENT } from './config.js';
import { load, save } from './lib.js';

const Ctx = createContext({ c: CONTENT.en, lang: 'en', setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = load('nm_lang');
    if (saved === 'en' || saved === 'si') return saved;
    return (navigator.language || '').toLowerCase().startsWith('si') ? 'si' : 'en';
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = CONTENT[lang].docTitle;
    save('nm_lang', lang);
  }, [lang]);
  return <Ctx.Provider value={{ c: CONTENT[lang], lang, setLang }}>{children}</Ctx.Provider>;
}

export const useC = () => useContext(Ctx);
