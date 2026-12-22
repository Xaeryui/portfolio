import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Home01Icon,
  UserIcon,
  Briefcase01Icon,
  GameController01Icon,
  Mail01Icon,
  Sun01Icon,
  Moon02Icon,
} from '@hugeicons/core-free-icons';
import ClickSpark from './components/ClickSpark.jsx';
import Dock from './components/Dock.jsx';
import Lanyard from './components/Lanyard.jsx';
import WarpText from './components/WarpText.jsx';

const ico = (icon) => <HugeiconsIcon icon={icon} size={22} />;

const EXPERIENCE = [
  {
    initials: 'PV',
    company: 'Pinili Villa',
    type: 'Project-Based · Web Development',
    role: 'Full-Stack Web Developer',
    date: 'Mar 2026 – Jun 2026',
    location: 'Sta. Maria, Bulacan',
    summary:
      "Built the resort's online booking system website, allowing guests to reserve accommodations directly through a responsive web interface.",
    highlights: [
      'Developed responsive front-end pages and back-end functionality using PHP, MySQL, HTML, CSS, JavaScript, and Tailwind CSS.',
      'Designed user-friendly layouts focused on a smooth customer booking experience.',
    ],
    skills: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
  },
  {
    initials: 'PLV',
    company: 'Pamantasan ng Lungsod ng Valenzuela',
    type: 'Academic Projects & Competitions',
    role: 'BSIT Student · Developer & Team Lead',
    date: 'Aug 2024 – Present',
    location: 'Valenzuela City, Philippines',
    summary:
      'Leading student teams across full-stack web apps, Unity games, tabletop prototypes, and national tech competitions.',
    highlights: [
      'Ranked 5th in the DOST Game Development Competition as a game developer.',
      'Joined hackathons including the GCash Imagination Challenge, eGov Hackathon, PLDT Hackathon, and UNESCO — developing concepts, prototypes, and pitch decks.',
      'Built LedgerFlow (cashflow and operations tool for a multi-branch clothing shop), ScrapGrade (PHP & MySQL junk shop purchase system), and rebuilt a library management app with Ionic, Angular, and Supabase.',
      'Led student teams designing advergames and board/card games in Unity, including game design documents and playable prototypes.',
    ],
    skills: ['Unity', 'Ionic / Angular', 'Supabase', 'UI/UX Design'],
  },
  {
    initials: 'ADB',
    company: 'AFour De Brew',
    type: 'Frontline Service',
    role: 'Barista',
    date: 'Jan 2025 – Apr 2025',
    location: 'Coloong, Valenzuela City',
    summary:
      'Delivered fast, friendly, customer-first service in a busy cafe environment while keeping operations organized.',
    highlights: [
      'Prepared beverages, handled orders and payments accurately, and maintained a clean workstation during peak hours.',
      'Resolved customer concerns promptly to ensure consistent guest satisfaction.',
    ],
    skills: ['Customer Service', 'Communication', 'Time Management'],
  },
];

const PROJECTS = [
  {
    title: 'LINK-IN — Short Film & Trailer',
    category: 'Film · Video Editing · Graphic Design',
    role: 'Visual & Design Head · Contributing Editor',
    description:
      'Short romantic comedy film produced under 2NE1 Productions for the PLV IT Film Festival. Contributed to film and trailer edits and designed the official movie poster.',
    image: '/link-in.jpg',
    links: [
      {
        label: 'Watch Movie',
        href: 'https://drive.google.com/file/d/1T2nlvIQ4VSwGxZO97PypS22rFYq3xpAv/view?usp=drivesdk',
      },
      {
        label: 'Watch Trailer',
        href: 'https://drive.google.com/file/d/1WQAWJbKbzWpSwmAD96YwrzPxmCfQGXVL/view?usp=drivesdk',
      },
    ],
  },
  {
    title: 'ECOtures — Game Trailer',
    category: 'Game Development · Video Editing',
    role: 'Trailer & Promotional Media',
    description:
      'Official trailer for ECOtures, a pixel-art game developed with Team Quantum Pixels that placed 5th in the DOST-NCR Gear Up NCR Esports Game Dev Challenge.',
    image: '/ecotures.png',
    links: [
      {
        label: 'Watch Trailer',
        href: 'https://drive.google.com/file/d/1vKLraQKMB7yoZDuBYUhIjrPVmr_PsGF0/view?usp=drivesdk',
      },
    ],
  },
  {
    title: 'ZENITH — A Survival Race to the Summit',
    category: 'Game Development · Tabletop & Promotional Video',
    role: 'Game Designer & Visual Artist · ButterBEE Studio',
    description:
      'Four-sided pyramid pixel-art mountain-climbing tabletop and virtual board game playable on PlayingCards.io, featuring custom hiker dashboards, hazard wheels, trail cards, and a hybrid promotional video.',
    image: '/zenith-logo.png',
    links: [
      {
        label: 'Download v1.0.0 (Windows)',
        href: 'https://drive.google.com/uc?export=download&id=14m1MbwLFCN3dPxydQWz6ZDWyXBQYLLw-',
      },
      {
        label: 'Watch Promo Video',
        href: 'https://drive.google.com/file/d/1QZ_cmQNf65XpUQ-eeG0C1w7RMMAf_kib/view?usp=drivesdk',
      },
    ],
  },
];

const SOCIALS = [
  {
    label: 'Facebook',
    value: '@kayeiou.zzz',
    href: 'https://www.facebook.com/kayeiou.zzz/',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    value: '@kayeiou.zz',
    href: 'https://www.instagram.com/kayeiou.zz/',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    value: '+63 976 518 1901',
    href: 'https://wa.me/639765181901',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.138.56 4.145 1.539 5.887L0 24l6.309-1.654C7.989 23.266 9.947 23.8 12 23.8c6.627 0 12-5.373 12-12s-5.373-11.8-12-11.8z" />
      </svg>
    ),
  },
  {
    label: 'Gmail',
    value: 'karealymco@gmail.com',
    href: 'mailto:karealymco@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
      </svg>
    ),
  },
  {
    label: 'Telegram',
    value: '@xinnamonrei11',
    href: 'https://t.me/xinnamonrei11',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.832.942z" />
      </svg>
    ),
  },
];

export default function App() {
  const [theme, setTheme] = useState('dark');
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
    { icon: ico(UserIcon), label: 'About', onClick: go('experience') },
    { icon: ico(Briefcase01Icon), label: 'Projects', onClick: go('playground') },
    { icon: ico(GameController01Icon), label: 'Playground', onClick: go('playground') },
    { icon: ico(Mail01Icon), label: 'Contact', onClick: go('contact') },
    {
      icon: ico(theme === 'dark' ? Sun01Icon : Moon02Icon),
      label: theme === 'dark' ? 'Light mode' : 'Dark mode',
      onClick: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    },
  ];

  return (
    <ClickSpark sparkColor="#ff5c30" sparkCount={10} sparkRadius={22} duration={500}>
      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="halftone-layer" />
            <div className="blob blob-1" />
            <div className="blob blob-2" />
            <div className="sparkle s1">✦</div>
            <div className="sparkle s2">✦</div>
            <div className="sparkle s3">•</div>
            <div className="sparkle s4">✦</div>
            <div className="sparkle s5">•</div>
            <div className="y2k-sticker st-purple-monster">👾</div>
            <div className="y2k-sticker st-heart">💖</div>
            <div className="y2k-sticker st-cassette">📼</div>
            <div className="y2k-sticker st-star-orange">✦</div>
            <div className="y2k-sticker st-star-yellow">✦</div>
          </div>

          <header className="hero-header">
            <div className="hello-pill">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="hello-text">hello there!</span>
            </div>
            <div className="status-chip">
              <span className="pulse-dot" /> open for remote & creative collabs
            </div>
          </header>

          <div className="hero-copy">
            <span className="eyebrow">✦ Portfolio · Web, Games, Film & Design</span>
            {fontReady && (
              <WarpText
                className="headline"
                text={"Hi, I build\ncozy things across\ndigital media."}
                fontFamily='"Fraunces Variable"'
                fontWeight={800}
                fontSize={106}
                letterSpacing={-2}
                style={{ height: 370 }}
              />
            )}

            <div className="scrapbook-row">
              <p className="intro">
                I'm Karylle — an IT student from Valenzuela City creating across full-stack
                web apps, Unity & tabletop games, UI/UX design, video editing, and
                digital graphics.
              </p>
              <div className="sticky-note">
                <span className="sticky-pin">📌</span>
                <p className="sticky-title">currently into:</p>
                <p className="sticky-text">
                  cozy indie games, pixel art, editing reels & playing bass 🎸
                </p>
              </div>
            </div>

            <div className="btns">
              <button className="pill primary" onClick={go('playground')}>See my work</button>
              <button className="pill ghost" onClick={go('contact')}>Say hello</button>
            </div>

            <div className="media-tags">
              <span className="tag-sticker">💻 Web Dev</span>
              <span className="tag-sticker">🎮 Game Dev</span>
              <span className="tag-sticker">🎬 Video Editing</span>
              <span className="tag-sticker">🎨 UI/UX & Graphics</span>
            </div>
          </div>

          <div className="hero-card">
            <Lanyard
              frontImage="/card-front.png"
              backImage="/card-back.png"
              strapImage="/strap.png"
              finish="glossy"
              anchor="center"
              size={0.5}
              strapLength={0.55}
              metal="silver"
            />
          </div>
        </section>

        {/* SCRAPBOOK & PHOTO COLLAGE STRIP */}
        <section className="scrapbook-strip">
          <div className="collage-header">
            <span className="collage-badge">🎞️ DIGITAL SCRAPBOOK</span>
            <h3 className="collage-title">Behind the projects & life.</h3>
          </div>
          <div className="collage-container">
            <div className="polaroid p1">
              <div className="polaroid-img-wrap">
                <img src="/band-bass.png" alt="Playing bass at a gig" />
              </div>
              <div className="polaroid-caption">
                <span>playing bass live 🎸</span>
                <span className="polaroid-date">2025</span>
              </div>
            </div>

            <div className="polaroid p2">
              <div className="polaroid-img-wrap">
                <img src="/award-dost.png" alt="DOST-NCR 5th place award" />
              </div>
              <div className="polaroid-caption">
                <span>5th place DOST-NCR Game Dev 🏆</span>
                <span className="polaroid-date">2026</span>
              </div>
            </div>

            <div className="polaroid p3">
              <div className="polaroid-img-wrap">
                <img src="/hackathon-egov.png" alt="eGov Hackathon team" />
              </div>
              <div className="polaroid-caption">
                <span>eGov Hackathon team ⚡</span>
                <span className="polaroid-date">2026</span>
              </div>
            </div>

            <div className="polaroid p4">
              <div className="polaroid-img-wrap">
                <img src="/ecotures-setup.png" alt="ECOtures gameplay setup" />
              </div>
              <div className="polaroid-caption">
                <span>ECOtures game setup 🎮</span>
                <span className="polaroid-date">Team Quantum Pixels</span>
              </div>
            </div>

            <div className="polaroid p5">
              <div className="polaroid-img-wrap">
                <img src="/pinili-preview.png" alt="Pinili Villa" />
              </div>
              <div className="polaroid-caption">
                <span>Pinili Villa booking system 🏨</span>
                <span className="polaroid-date">Full-stack PHP</span>
              </div>
            </div>

            <div className="polaroid p6">
              <div className="polaroid-img-wrap">
                <img src="/scrapgrade-preview.png" alt="ScrapGrade Dashboard" />
              </div>
              <div className="polaroid-caption">
                <span>ScrapGrade Dashboard 📈</span>
                <span className="polaroid-date">Purchase System</span>
              </div>
            </div>

            <div className="polaroid polaroid-soon">
              <div className="polaroid-soon-box">
                <span>+</span>
                <p>more coming soon</p>
              </div>
              <div className="polaroid-caption">
                <span>next chapter ✨</span>
                <span className="polaroid-date">2026 & beyond</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="playground" className="playground">
          <span className="eyebrow">✦ Selected Work · Video & Design</span>
          <h2 className="work-title">Academic films, trailers & visuals.</h2>
          <div className="work-grid">
            {PROJECTS.map((project) => (
              <article key={project.title} className="work-card">
                {project.image && (
                  <div className="work-media">
                    <img src={project.image} alt={project.title} />
                  </div>
                )}
                <div className="work-body">
                  <span className="work-cat">{project.category}</span>
                  <h3 className="work-name">{project.title}</h3>
                  <p className="work-role">{project.role}</p>
                  <p className="work-desc">{project.description}</p>
                  <div className="work-links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        className="pill ghost"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            <article className="work-card work-card-soon">
              <div className="soon-icon">✦</div>
              <span className="work-cat">In the works</span>
              <h3 className="work-name">More projects soon</h3>
              <p className="work-desc">
                Currently brewing new web apps, Unity games, reels, and design experiments.
                Check back soon!
              </p>
              <button className="pill ghost" onClick={go('contact')}>
                Let's build something
              </button>
            </article>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="experience">
          <div className="exp-bg" aria-hidden="true">
            <div className="exp-grid-dots" />
          </div>

          <div className="exp-top">
            <span className="eyebrow">✦ Experience & Background</span>
            <h2 className="exp-heading">Building across web, games & design.</h2>
            <p className="exp-intro">
              Information Technology student with hands-on experience in full-stack web
              development, UI/UX design, game development, and frontline customer service.
            </p>
          </div>

          <div className="exp-timeline">
            {EXPERIENCE.map((item, idx) => (
              <div key={`${item.company}-${item.role}`} className="exp-row">
                <div className="exp-rail" aria-hidden="true">
                  <div className="exp-node">{item.initials}</div>
                  {idx < EXPERIENCE.length - 1 && <div className="exp-line" />}
                </div>

                <article className="exp-window">
                  <div className="exp-winbar">
                    <div className="exp-dots">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <span className="exp-path">
                      ~/xp/{item.company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.log
                    </span>
                    <span className="exp-win-date">{item.date}</span>
                  </div>

                  <div className="exp-win-body">
                    <div className="exp-top-row">
                      <h3 className="exp-company">{item.company}</h3>
                      <span className="exp-type">{item.type}</span>
                    </div>

                    <p className="exp-role">
                      {item.role} <span className="exp-loc">· {item.location}</span>
                    </p>

                    <p className="exp-summary">{item.summary}</p>

                    <ul className="exp-bullets">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className="exp-skills">
                      {item.skills.map((skill) => (
                        <span key={skill} className="exp-pill">
                          # {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact">
          <span className="eyebrow">✦ Say Hello</span>
          <h2 className="contact-title">Let's connect.</h2>
          <p className="contact-sub">
            Open for projects, collaborations, and remote opportunities. Reach out anywhere below:
          </p>
          <div className="social-grid">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                className="social-card"
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <div className="social-icon">{s.icon}</div>
                <div className="social-text">
                  <span className="social-label">{s.label}</span>
                  <span className="social-value">{s.value}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <div className="dock-wrap">
        <Dock items={items} position="bottom" theme={theme} accentColor="#ff2a38" />
      </div>
    </ClickSpark>
  );
}
