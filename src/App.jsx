import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  GitBranch,
  Link2,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { education, experience, profile, projects, skills, stats } from './data/profile.js';
import HeroScene from './components/HeroScene.jsx';

const MotionContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function Reveal({ children, className = '', delay = 0, as = 'div', amount = 0.18 }) {
  const enabled = useContext(MotionContext);
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={enabled ? { opacity: 0, y: 26 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: enabled ? 0.7 : 0, delay: enabled ? delay : 0, ease: EASE }}
    >
      {children}
    </Component>
  );
}

function Magnetic({ children, className = '' }) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 260, damping: 22 });
  const y = useSpring(0, { stiffness: 260, damping: 22 });

  const handleMove = (event) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 8);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}

function Social({ href, label, children }) {
  return (
    <a className="social" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
    </a>
  );
}

function Nav({ motionOn, onToggleMotion }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.25 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top" aria-label={`${profile.name} — home`}>
            <span className="brand-mark">{profile.initials}</span>
            <span className="brand-text">
              <b>{profile.name}</b>
              <br />
              {profile.tagline}
            </span>
          </a>

          <nav className="nav-links" aria-label="Sections">
            {navLinks.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="motion-btn"
              onClick={onToggleMotion}
              aria-pressed={motionOn}
            >
              Motion {motionOn ? 'on' : 'off'}
            </button>
            <a className="btn btn-primary nav-cta" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Stats() {
  return (
    <div className="stats">
      {stats.map((stat, index) => (
        <Reveal key={stat.label} className="stat" delay={index * 0.07}>
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
          <div className="stat-note">{stat.note}</div>
        </Reveal>
      ))}
    </div>
  );
}

function Hero({ motionOn }) {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <Reveal as="p" className="eyebrow" amount={0.4}>
              <span className="dot" />
              {profile.availability}
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="display hero-title">
                Aditya
                <br />
                <em>Vardhan</em>
              </h1>
            </Reveal>

            <Reveal delay={0.12} className="hero-role">
              <span className="line" aria-hidden="true" />
              <p className="hero-tagline">{profile.tagline}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="hero-sub">{profile.subtitle}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="hero-lede">{profile.lede}</p>
            </Reveal>

            <Reveal delay={0.26} className="hero-actions">
              <Magnetic>
                <a className="btn btn-primary" href="#projects">
                  View work
                  <ArrowUpRight size={16} />
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-ghost" href={profile.resume} download>
                  <Download size={16} />
                  Download CV
                </a>
              </Magnetic>
              <div className="socials">
                <Social href={profile.github} label="GitHub">
                  <GitBranch size={17} />
                </Social>
                <Social href={profile.linkedin} label="LinkedIn">
                  <Link2 size={17} />
                </Social>
              </div>
            </Reveal>

            <Reveal delay={0.32} className="meta-row">
              <span className="chip">
                <MapPin size={13} />
                {profile.location}
              </span>
              <a className="chip" href={`mailto:${profile.email}`}>
                <Mail size={13} />
                {profile.email}
              </a>
            </Reveal>
          </div>

          <div className="hero-scene" aria-hidden="true">
            <HeroScene animate={motionOn} />
          </div>
        </div>

        <Stats />

        <div className="hero-foot mono">
          <span>LLMOps · MLOps · GenAI</span>
          <a href="#about" className="scroll-hint">
            Scroll
            <ArrowDown size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ num, title, sub }) {
  return (
    <Reveal className="section-head">
      <span className="section-num mono">{num}</span>
      <h2 className="display section-title">{title}</h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </Reveal>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead
          num="01"
          title="About"
          sub="Engineer first, researcher by habit — the systems matter as much as the model."
        />

        <div className="about-grid">
          <Reveal>
            <figure className="portrait">
              <div className="portrait-frame">
                <img
                  src={profile.portrait}
                  alt={`Portrait of ${profile.name}`}
                  width="856"
                  height="1680"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="portrait-badge">Jamshedpur · IN</figcaption>
            </figure>
          </Reveal>

          <div className="about-copy">
            <Reveal delay={0.05}>
              <h3 className="about-headline">{profile.aboutHeadline}</h3>
            </Reveal>
            <Reveal delay={0.1} className="about-body">
              {profile.aboutBody.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="facts">
                <div className="fact wide">
                  <dt>Education</dt>
                  <dd>
                    {education.degree}
                    <br />
                    {education.school} · {education.period}
                  </dd>
                </div>
                <div className="fact">
                  <dt>Focus</dt>
                  <dd>{profile.focus}</dd>
                </div>
                <div className="fact">
                  <dt>Currently</dt>
                  <dd>{profile.currently}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <SectionHead
          num="02"
          title="Experience"
          sub="Internships, freelance builds and the projects that taught me how production breaks."
        />

        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal key={item.role} className="tl-item" delay={index * 0.05}>
              <div className="tl-date">{item.period}</div>
              <div>
                <h3 className="tl-title">{item.role}</h3>
                <div className="tl-org">{item.org}</div>
                <p className="tl-text">{item.text}</p>
                <div className="tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHead
          num="03"
          title="Projects"
          sub="Five builds: two in production, one hackathon finalist, and two that started as excuses to learn."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              as="article"
              className={`project ${index === 0 ? 'featured' : ''}`}
              delay={index * 0.05}
            >
              <div className="project-head">
                <span className="project-idx">{project.index}</span>
                <span className="project-cat">
                  {project.category} · {project.year}
                </span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-blurb">{project.blurb}</p>
              <div className="project-metric">{project.metric}</div>
              <div className="project-foot">
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="project-link is-disabled">Link TBA</span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead
          num="04"
          title="Skills"
          sub="The stack I reach for when a model needs to become a service."
        />

        <div className="skill-grid">
          {skills.map((group, index) => (
            <Reveal key={group.title} className="skill-card" delay={index * 0.05}>
              <div className="skill-index mono">{String(index + 1).padStart(2, '0')}</div>
              <h3 className="skill-title">{group.title}</h3>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item} className="skill-item">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">
          <span className="dot" />
          05 — Contact
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="display contact-title">
            Let’s build
            <br />
            <em>something</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="contact-lede">
            {profile.engagements} Tell me the problem, the constraints and the deadline — you get
            scoped milestones, working software you can inspect before you pay for more, and{' '}
            {profile.responseTime.toLowerCase()}.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="contact-actions">
          <Magnetic>
            <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight size={18} />
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-ghost btn-lg" href={profile.resume} download>
              <Download size={18} />
              Download CV
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="contact-rows">
            <a className="contact-row" href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
              <Phone size={15} />
              {profile.phone}
            </a>
            <span className="contact-row">
              <MapPin size={15} />
              {profile.location}
            </span>
            <a
              className="contact-row"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Link2 size={15} />
              LinkedIn
            </a>
            <a className="contact-row" href={profile.github} target="_blank" rel="noreferrer">
              <GitBranch size={15} />
              GitHub
            </a>
            <span className="contact-row">{profile.responseTime}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ motionOn, onToggleMotion }) {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand mono">
          © {new Date().getFullYear()} {profile.name}
        </div>
        <div className="footer-meta mono">React · Three.js · Framer Motion</div>
        <div className="footer-actions">
          <button
            type="button"
            className="motion-btn"
            onClick={onToggleMotion}
            aria-pressed={motionOn}
          >
            Motion {motionOn ? 'on' : 'off'}
          </button>
          <a className="to-top" href="#top">
            Back to top
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [motionOn, setMotionOn] = useState(() => {
    const stored = window.localStorage.getItem('aditya-motion');
    if (stored === 'off') return false;
    if (stored === 'on') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    window.localStorage.setItem('aditya-motion', motionOn ? 'on' : 'off');
  }, [motionOn]);

  return (
    <MotionContext.Provider value={motionOn}>
      <Nav motionOn={motionOn} onToggleMotion={() => setMotionOn((value) => !value)} />
      <main>
        <Hero motionOn={motionOn} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer motionOn={motionOn} onToggleMotion={() => setMotionOn((value) => !value)} />
    </MotionContext.Provider>
  );
}
