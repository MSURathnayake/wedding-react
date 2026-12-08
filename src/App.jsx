import React, { useEffect, useRef, useState } from 'react';
import { Defs, CenterArt, CornerArt } from './components/Art.jsx';
import Envelope from './components/Envelope.jsx';
import TopBar from './components/TopBar.jsx';
import { Cover, InviteCard, CoupleDetails, Family, Countdown, Venue, Flow, Footer } from './components/Sections.jsx';
import Rsvp from './components/Rsvp.jsx';
import Wishes from './components/Wishes.jsx';
import Photos from './components/Photos.jsx';
import PreShoot from './components/PreShoot.jsx';
import { LangProvider, useC } from './i18n.jsx';
import { SONG } from './config.js';
import { load, save, useMusic } from './lib.js';

function Invitation() {
  const { c } = useC();
  // closed -> opening (light burst, flap, card) -> leaving (fade to the lotus page) -> done
  const [phase, setPhase] = useState('closed');
  const timers = useRef([]);
  const music = useMusic(SONG);
  const [wishes, setWishes] = useState(() => load('nm_wishes', []).reverse());

  useEffect(() => {
    document.body.classList.toggle('locked', phase !== 'done');
  }, [phase]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    music.start();
    timers.current.push(
      setTimeout(() => { setPhase('leaving'); window.scrollTo(0, 0); }, 3600),
      setTimeout(() => setPhase('done'), 4700)
    );
  };

  const addWish = (n, m) => {
    setWishes((list) => [{ n, m }, ...list]);
    save('nm_wishes', [...load('nm_wishes', []), { n, m }]);
  };

  const past = phase === 'leaving' || phase === 'done';

  return (
    <>
      <Defs />
      {/* The lotus art only appears after the envelope has opened. */}
      <div className={`artbg${past ? ' show' : ''}`} aria-hidden="true">
        <div className="center"><CenterArt /></div>
        <div className="corner tl"><CornerArt /></div>
        <div className="corner br"><CornerArt /></div>
      </div>

      <TopBar musicOn={phase !== 'closed'} playing={music.playing} onToggleMusic={music.toggle} />

      {phase !== 'done' && <Envelope open={phase !== 'closed'} leaving={phase === 'leaving'} onOpen={open} />}

      <main className={past ? 'show' : ''}>
        <Cover />
        <InviteCard />
        <CoupleDetails />
        <Family />
        <PreShoot />
        <Countdown />
        <Venue />
        <Flow />
        <Rsvp onWish={addWish} />
        <Wishes wishes={wishes} onAdd={addWish} />
        <Photos />
        <Footer />
      </main>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Invitation />
    </LangProvider>
  );
}
