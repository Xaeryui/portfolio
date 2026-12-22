import { useEffect, useState } from 'react';
import {
  HugeiconsIcon,
} from '@hugeicons/react';
import {
  Home01Icon, UserIcon, Briefcase01Icon, GameController01Icon, Mail01Icon, Sun01Icon, Moon02Icon,
} from '@hugeicons/core-free-icons';
import ClickSpark from './components/ClickSpark.jsx';
import Dock from './components/Dock.jsx';
import Lanyard from './components/Lanyard.jsx';
import WarpText from './components/WarpText.jsx';

const ico = (icon) => <HugeiconsIcon icon={icon} size={22} />;

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    Promise.all([
      document.fonts.load('800 100px "Fraunces Variable"'),
      document.fonts.load('400 16px "DM Sans Variable"'),
    ]).finally(() => setFontReady(true));
  }, []);

  const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const items = [
    { icon: ico(Home01Icon), label: 'Home', active: true, onClick: go('home') },
    { icon: ico(UserIcon), label: 'About', onClick: go('home') },
    { icon: ico(Briefcase01Icon), label: 'Projects', onClick: go('playground') },
    { icon: ico(GameController01Icon), label: 'Playground', onClick: go('playground') },
    { icon: ico(Mail01Icon), label: 'Contact', onClick: () => (window.location.href = 'mailto:karealymco@gmail.com') },
    {
      icon: ico(theme === 'dark' ? Sun01Icon : Moon02Icon),
      label: theme === 'dark' ? 'Light mode' : 'Dark mode',
      onClick: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    },
  ];

  return (
    <ClickSpark sparkColor="#ff2d87" sparkCount={10} sparkRadius={22} duration={500}>
      <main>
        <section id="home" className="hero">
          <div className="logo">k.</div>
          <div className="blob" style={{ width: 380, height: 380, background: '#ff2d87', right: '-80px', top: '10%' }} />
          <div className="hero-copy">
            <span className="eyebrow">✦ Portfolio 2026</span>
            {fontReady && (
              <WarpText
                className="headline"
                text={"Hi, I build\ncozy things\nfor the web."}
                fontFamily='"Fraunces Variable"'
                fontWeight={800}
                fontSize={128}
                letterSpacing={-2}
                style={{ height: 430 }}
              />
            )}
            <p className="intro">
              I'm Karylle — a BSIT student, full-stack web developer and game dev from the Philippines.
              I like turning ideas into playful, polished experiences.
            </p>
            <div className="btns">
              <button className="pill primary" onClick={go('playground')}>See my work</button>
              <a className="pill ghost" href="mailto:karealymco@gmail.com">Say hello</a>
            </div>
          </div>
          <div className="hero-card">
            <Lanyard
              frontImage="/card-front.png"
              backImage="/card-back.png"
              strapImage="/strap.png"
              finish="glossy"
              anchor="center"
              size={0.45}
              strapLength={0.5}
              metal="silver"
            />
          </div>
        </section>

        <section id="playground" className="playground">
          <span className="eyebrow">✦ Playground</span>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: '3rem', margin: 0 }}>More to explore — coming next.</h2>
        </section>
      </main>
      <div className="dock-wrap">
        <Dock items={items} position="bottom" theme={theme} accentColor="#ff2d87" />
      </div>
    </ClickSpark>
  );
}
