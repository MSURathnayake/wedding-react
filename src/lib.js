import { useEffect, useRef, useState } from 'react';

export function load(key, fallback = null) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}
export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be blocked, the page still works */
  }
}

export function useReveal() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    const t = setTimeout(() => setOn(true), 8000);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);
  return [ref, on];
}

export function useMusic(src) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = 'auto';
    audio.current = a;
    return () => a.pause();
  }, [src]);

  const fadeTo = (v) => {
    const a = audio.current;
    const t = setInterval(() => {
      const next = a.volume + (v - a.volume) * 0.12;
      a.volume = Math.abs(v - next) < 0.01 ? v : next;
      if (a.volume === v) clearInterval(t);
    }, 80);
  };
  const start = () => {
    const a = audio.current;
    a.volume = 0;
    a.play().then(() => { setPlaying(true); fadeTo(0.6); }).catch(() => setPlaying(false));
  };
  const toggle = () => {
    const a = audio.current;
    if (a.paused) {
      a.volume = 0.6;
      a.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  };
  return { playing, start, toggle };
}
