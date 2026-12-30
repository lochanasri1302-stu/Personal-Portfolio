import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Home,
  Briefcase,
  User,
  Sparkles,
  Award,
  FileText,
  Mail,
  Github,
  Linkedin,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Send,
  GraduationCap,
} from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  CONTACT_ENDPOINT,
  RESUME,
  NAV,
  DATASETS,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILLS,
  INTERNSHIPS,
  CERTIFICATIONS,
  LINKS,
} from './data';
import {
  GlidingTabs,
  SquashToggle,
  HoldToDelete,
  MenuFromButton,
  SkeletonHandoff,
  ProgressButton,
  SearchUnroll,
  DragTiltCard,
  ElasticPull,
  LiquidHeartButton,
} from './components/Interactions';

const NAV_ICONS = {
  Home,
  Work: Briefcase,
  About: User,
  Expertise: Sparkles,
  Experience: Award,
  Resume: FileText,
  Contact: Mail,
};

function getInitialTab() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const match = NAV.find((n) => n.toLowerCase() === hash);
  return match || 'Home';
}

function DatasetMini({ data: [name, type, head, rows] }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <figure className="orbit">
      <div className="ds-card">
        <figcaption><span>{name}</span><small>{type}</small></figcaption>
        <table>
          <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{rows.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
        <div className="bars" aria-hidden="true">
          {rows.map(([a, b]) => <i key={a} style={{ height: `${(b / max) * 100}%` }} />)}
        </div>
        <p>sample data</p>
      </div>
    </figure>
  );
}

function SocialLinks({ compact = false }) {
  return (
    <div className={`social-row ${compact ? 'compact' : ''}`}>
      <a className="social-chip" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
        <Github size={16} />
        <span>GitHub</span>
        <ExternalLink size={13} className="ext" />
      </a>
      <a className="social-chip" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
        <Linkedin size={16} />
        <span>LinkedIn</span>
        <ExternalLink size={13} className="ext" />
      </a>
      {!compact && (
        <a className="social-chip" href={PROFILE.emailHref}>
          <Mail size={16} />
          <span>Email</span>
        </a>
      )}
    </div>
  );
}

function HomeCard({ onNavigate, fxEnabled }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!fxEnabled || e.pointerType !== 'mouse' || !ref.current) return;
    ref.current.style.setProperty('--mx', e.clientX / window.innerWidth - 0.5);
    ref.current.style.setProperty('--my', e.clientY / window.innerHeight - 0.5);
  };

  return (
    <div className="view-card hero-card" ref={ref} onPointerMove={move}>
      <div className="hero-grid">
        <div className="hero-intro">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {PROFILE.shortRole}
          </p>
          <h1>Turning raw data into clear answers.</h1>
          <p className="lead">
            I’m <strong>{PROFILE.name}</strong>, studying Computer Science and Business Systems at Sona College of Technology (CGPA {PROFILE.cgpa}). I code in Java, C, and Python and craft visuals with Power BI and Tableau.
          </p>
          <SocialLinks />
          <div className="hero-actions">
            <button type="button" className="btn solid" onClick={() => onNavigate('Work')}>
              Explore projects <ArrowRight size={17} />
            </button>
            <ProgressButton
              className="btn ghost"
              icon={Download}
              downloadHref={RESUME}
              loadingText="Preparing PDF…"
              doneText="Downloaded!"
            >
              Download resume
            </ProgressButton>
          </div>
          <div className="stat-strip">
            <div><b>{PROFILE.cgpa}</b><span>CGPA</span></div>
            <div><b>{PROJECTS.length}</b><span>Project Cards</span></div>
            <div><b>{INTERNSHIPS.length}</b><span>Internships</span></div>
            <div><b>{CERTIFICATIONS.length}</b><span>Certs</span></div>
          </div>
        </div>
        <div className="field" aria-label="Sample datasets">
          {DATASETS.map((d) => <DatasetMini key={d[0]} data={d} />)}
        </div>
      </div>
    </div>
  );
}

function WorkCard({ searchQuery, likes, onToggleLike, onClearLikes, fxEnabled }) {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.text.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery]);

  const totalLiked = Object.values(likes).filter(Boolean).length;

  return (
    <div className="view-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Resume-Backed Portfolio</p>
          <h2>Project Work</h2>
          <p className="sub">Drag or hover cards to tilt in 3D, and tap the liquid heart to bookmark favorites.</p>
        </div>
        <div className="work-controls">
          <GlidingTabs
            items={PROJECT_CATEGORIES}
            active={category}
            onChange={setCategory}
            className="filter-tabs"
            ariaLabel="Project category filters"
          />
          {totalLiked > 0 && (
            <HoldToDelete
              label={`Hold to clear (${totalLiked})`}
              doneLabel="Favorites cleared"
              onConfirm={onClearLikes}
            />
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No projects match “{searchQuery}” in {category}.</p>
          <button type="button" className="btn ghost" onClick={() => setCategory('All')}>
            Show all projects
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filtered.map((p, i) => {
            const isLiked = !!likes[p.id];
            return (
              <DragTiltCard key={p.id} className="project-card" enabled={fxEnabled} maxTilt={7}>
                <div className="project-media">
                  <img src={p.image} alt={`${p.title} visual illustration`} loading="lazy" />
                  <span className="project-num">0{i + 1}</span>
                  <span className="project-badge">{p.badge}</span>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="highlights">
                    {p.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                  <div className="tech-tags">
                    {p.tech.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <div className="project-footer">
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                      <Github size={15} />
                      <span>View GitHub</span>
                      <ExternalLink size={13} />
                    </a>
                    <LiquidHeartButton
                      liked={isLiked}
                      count={isLiked ? 1 : 0}
                      label={`Like ${p.title}`}
                      onToggle={(val) => onToggleLike(p.id, val)}
                    />
                  </div>
                </div>
              </DragTiltCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AboutCard({ onNavigate, fxEnabled }) {
  return (
    <div className="view-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Profile & Education</p>
          <h2>About Me</h2>
        </div>
      </div>
      <div className="about-grid">
        <DragTiltCard className="sub-card code-card" enabled={fxEnabled} maxTilt={6}>
          <pre aria-hidden="true">{`SELECT ideas, insights\nFROM curiosity\nWHERE learning = TRUE\nORDER BY impact DESC;`}</pre>
          <div className="edu-box">
            <GraduationCap size={20} className="accent-icon" />
            <div>
              <strong>{PROFILE.college}</strong>
              <p>{PROFILE.degree}</p>
              <small>Expected Graduation: {PROFILE.graduation} · CGPA: {PROFILE.cgpa}</small>
            </div>
          </div>
          <div className="meta-list">
            <span><MapPin size={15} /> {PROFILE.location}</span>
          
            <span><Mail size={15} /> {PROFILE.email}</span>
          </div>
        </DragTiltCard>
        <div className="about-copy">
          <p className="quote">
            I’m interested in <em>data science and analytics</em>, and eager to learn by contributing to <em>practical technology projects.</em>
          </p>
          <p className="body-text">{PROFILE.summary}</p>
          <p className="body-text muted">{EDUCATION}</p>
          <SocialLinks />
          <div className="hero-actions">
            <button type="button" className="btn solid" onClick={() => onNavigate('Resume')}>
              View resume PDF <ArrowRight size={17} />
            </button>
            <button type="button" className="btn ghost" onClick={() => onNavigate('Experience')}>
              Internships & certs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpertiseCard({ searchQuery, fxEnabled }) {
  const q = searchQuery.trim().toLowerCase();
  const visible = SKILLS.filter(
    ([k, v, tags]) =>
      !q ||
      k.toLowerCase().includes(q) ||
      v.toLowerCase().includes(q) ||
      tags.some((t) => t.toLowerCase().includes(q))
  );

  return (
    <div className="view-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Technical Toolkit</p>
          <h2>Expertise</h2>
          <p className="sub">Programming languages, BI visualization platforms, and focus areas from my resume.</p>
        </div>
      </div>
      <div className="skills-grid">
        {visible.map(([category, desc, tags], idx) => (
          <DragTiltCard key={category} className="sub-card skill-card" enabled={fxEnabled} maxTilt={6}>
            <span className="skill-index">0{idx + 1}</span>
            <h3>{category}</h3>
            <p>{desc}</p>
            <div className="tech-tags">
              {tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          </DragTiltCard>
        ))}
      </div>
      {visible.length === 0 && (
        <div className="empty-state">No skills match “{searchQuery}”.</div>
      )}
    </div>
  );
}

function ExperienceCard({ searchQuery, fxEnabled }) {
  const q = searchQuery.trim().toLowerCase();
  const internships = INTERNSHIPS.filter(
    ([k, v, tag]) =>
      !q || k.toLowerCase().includes(q) || v.toLowerCase().includes(q) || tag.toLowerCase().includes(q)
  );
  const certs = CERTIFICATIONS.filter(
    ([org, name]) => !q || org.toLowerCase().includes(q) || name.toLowerCase().includes(q)
  );

  return (
    <div className="view-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Learning & Growth</p>
          <h2>Internships</h2>
        </div>
      </div>
      <div className="exp-grid">
        {internships.map(([title, desc, tag]) => (
          <DragTiltCard key={title} className="sub-card exp-card" enabled={fxEnabled} maxTilt={5}>
            <span className="project-badge inline-badge">{tag}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </DragTiltCard>
        ))}
      </div>

      <div className="card-head certs-head">
        <div>
          <p className="eyebrow">Credentials</p>
          <h2>Certifications</h2>
        </div>
      </div>
      <div className="certs-grid">
        {certs.map(([org, name, score]) => (
          <DragTiltCard key={name} className="sub-card cert-card" enabled={fxEnabled} maxTilt={5}>
            <div className="cert-top">
              <span className="cert-org">{org}</span>
              <span className="cert-score">{score}</span>
            </div>
            <h3>{name}</h3>
          </DragTiltCard>
        ))}
      </div>
    </div>
  );
}

function ResumeCard() {
  return (
    <div className="view-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">One-Page PDF</p>
          <h2>Resume</h2>
          <p className="sub">Preview directly below or download the PDF file to keep offline.</p>
        </div>
        <div className="resume-actions">
          <ProgressButton
            className="btn solid"
            icon={Download}
            downloadHref={RESUME}
            loadingText="Downloading…"
            doneText="Saved PDF!"
          >
            Download PDF
          </ProgressButton>
          <a className="btn ghost" href={RESUME} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} />
            Open full tab
          </a>
        </div>
      </div>

      <div className="resume-layout">
        <div className="pdf-frame-wrap">
          <iframe
            src={`${RESUME}#view=FitH`}
            title="Lochana Sri J Resume PDF"
            className="pdf-frame"
          />
          <div className="pdf-mobile-note">
            <p>On some mobile browsers, embedded PDF preview may scroll inside or prompt to open externally.</p>
            <a className="inline-link" href={RESUME} target="_blank" rel="noopener noreferrer">
              <FileText size={15} /> Open resume.pdf directly <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <aside className="sub-card resume-summary">
          <h3>Quick Snapshot</h3>
          <p className="rs-name">{PROFILE.name}</p>
          <p className="rs-role">{PROFILE.degree}</p>
          <dl className="rs-dl">
            <div><dt>College</dt><dd>{PROFILE.college}</dd></div>
            <div><dt>CGPA</dt><dd>{PROFILE.cgpa} (Class of {PROFILE.graduation})</dd></div>
            <div><dt>Location</dt><dd>{PROFILE.location}</dd></div>
           
            <div><dt>Email</dt><dd><a href={PROFILE.emailHref}>{PROFILE.email}</a></dd></div>
          </dl>
          <SocialLinks compact />
        </aside>
      </div>
    </div>
  );
}

function ContactCard({ fxEnabled }) {
  const [status, setStatus] = useState('');
  const [formKey, setFormKey] = useState(0);
  const [hasDraft, setHasDraft] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!CONTACT_ENDPOINT) {
      setStatus('This demo form is not connected to a backend yet — please email me or connect on LinkedIn/GitHub!');
      return;
    }
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Failed');
      form.reset();
      setHasDraft(false);
      setStatus('Message sent successfully!');
    } catch {
      setStatus('Message not sent. Please check your connection and try again.');
    }
  }

  const clearForm = () => {
    setFormKey((k) => k + 1);
    setHasDraft(false);
    setStatus('Form draft cleared.');
  };

  return (
    <div className="view-card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Get In Touch</p>
          <h2>Contact</h2>
          <p className="sub">Reach out directly via GitHub, LinkedIn, or Email.</p>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-links">
          {LINKS.map(([label, url, display]) => {
            const isExternal = url.startsWith('http');
            const Icon = label === 'GitHub' ? Github : label === 'LinkedIn' ? Linkedin : label === 'Phone' ? Phone : Mail;
            return (
              <DragTiltCard key={label} className="sub-card link-card" enabled={fxEnabled} maxTilt={6}>
                <a
                  href={url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="link-card-inner"
                >
                  <span className="link-icon"><Icon size={18} /></span>
                  <span className="link-meta">
                    <strong>{label}</strong>
                    <small>{display}</small>
                  </span>
                  <ExternalLink size={14} className="ext" />
                </a>
              </DragTiltCard>
            );
          })}
        </div>

        <form
          key={formKey}
          className="sub-card contact-form"
          onSubmit={handleSubmit}
          onInput={() => setHasDraft(true)}
        >
          <label>
            <span>Name</span>
            <input name="name" placeholder="Your name" required autoComplete="name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="4" placeholder="Let’s talk about data, analytics, or a project…" required />
          </label>
          <div className="form-actions">
            <ProgressButton
              type="submit"
              className="btn solid"
              icon={Send}
              loadingText="Sending…"
              doneText="Ready!"
            >
              Send message
            </ProgressButton>
            <HoldToDelete
              label="Hold to reset"
              doneLabel="Reset!"
              disabled={!hasDraft}
              onConfirm={clearForm}
            />
          </div>
          {status && <p role="status" className="form-status">{status}</p>}
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [fxEnabled, setFxEnabled] = useState(true);
  const [likes, setLikes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lochana_likes') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('lochana_likes', JSON.stringify(likes));
    } catch {
      // ignore storage errors
    }
  }, [likes]);

  useEffect(() => {
    document.documentElement.classList.toggle('fx-off', !fxEnabled);
  }, [fxEnabled]);

  useEffect(() => {
    const onHash = () => setActiveTab(getInitialTab());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigateTo = (tab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${tab.toLowerCase()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stepCard = (dir) => {
    const idx = NAV.indexOf(activeTab);
    const nextIdx = (idx + dir + NAV.length) % NAV.length;
    navigateTo(NAV[nextIdx]);
  };

  const handleSearch = (val) => {
    setSearchQuery(val);
    if (val.trim() && !['Work', 'Expertise', 'Experience'].includes(activeTab)) {
      setActiveTab('Work');
      window.history.replaceState(null, '', '#work');
    }
  };

  const toggleLike = (id, val) => setLikes((prev) => ({ ...prev, [id]: val }));
  const clearLikes = () => setLikes({});

  const activeIndex = NAV.indexOf(activeTab);
  const prevTab = NAV[(activeIndex - 1 + NAV.length) % NAV.length];
  const nextTab = NAV[(activeIndex + 1) % NAV.length];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => navigateTo('Home')}>
          <span className="brand-dot" aria-hidden="true" />
          <span>Lochana Sri J</span>
        </button>

        {/* Desktop Gliding Tab Navbar */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <GlidingTabs
            items={NAV}
            active={activeTab}
            onChange={navigateTo}
            className="nav-glider"
          />
        </nav>

        <div className="topbar-tools">
          <SearchUnroll value={searchQuery} onChange={handleSearch} placeholder="Search…" />
          <SquashToggle
            checked={fxEnabled}
            onChange={setFxEnabled}
            label="FX"
            title="Toggle 3D tilt and ambient animations"
          />
        </div>
      </header>

      <main className="card-stage">
        <ElasticPull
          onPullComplete={() => stepCard(1)}
          hint={`Pull down → ${nextTab}`}
        >
          <SkeletonHandoff triggerKey={activeTab} duration={fxEnabled ? 250 : 0}>
            {activeTab === 'Home' && <HomeCard onNavigate={navigateTo} fxEnabled={fxEnabled} />}
            {activeTab === 'Work' && (
              <WorkCard
                searchQuery={searchQuery}
                likes={likes}
                onToggleLike={toggleLike}
                onClearLikes={clearLikes}
                fxEnabled={fxEnabled}
              />
            )}
            {activeTab === 'About' && <AboutCard onNavigate={navigateTo} fxEnabled={fxEnabled} />}
            {activeTab === 'Expertise' && <ExpertiseCard searchQuery={searchQuery} fxEnabled={fxEnabled} />}
            {activeTab === 'Experience' && <ExperienceCard searchQuery={searchQuery} fxEnabled={fxEnabled} />}
            {activeTab === 'Resume' && <ResumeCard />}
            {activeTab === 'Contact' && <ContactCard fxEnabled={fxEnabled} />}
          </SkeletonHandoff>
        </ElasticPull>

        {/* Card pager bar */}
        <div className="card-pager">
          <button type="button" className="pager-btn" onClick={() => stepCard(-1)}>
            <ChevronLeft size={16} />
            <span>{prevTab}</span>
          </button>
          <span className="pager-count">
            {String(activeIndex + 1).padStart(2, '0')} / {String(NAV.length).padStart(2, '0')}
          </span>
          <button type="button" className="pager-btn" onClick={() => stepCard(1)}>
            <span>{nextTab}</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={RESUME} download="Lochana-Sri-J-Resume.pdf">Resume</a>
        </div>
      </footer>

      {/* Mobile Gliding Bottom Dock */}
      <nav className="mobile-dock" aria-label="Mobile navigation">
        <GlidingTabs
          items={NAV}
          active={activeTab}
          onChange={navigateTo}
          className="mobile-glider"
          renderLabel={(item) => {
            const Icon = NAV_ICONS[item];
            return (
              <span className="dock-item">
                <Icon size={17} />
                <span>{item}</span>
              </span>
            );
          }}
        />
      </nav>

      {/* Menu From The Button (FAB) */}
      <MenuFromButton onNavigate={navigateTo} />
    </div>
  );
}
