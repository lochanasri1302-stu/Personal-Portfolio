import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Search,
  X,
  Check,
  Trash2,
  Plus,
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowDown,
  RefreshCw,
} from 'lucide-react';
import { PROFILE, RESUME } from '../data';

/* 1. GLIDING TAB — sliding active pill indicator */
export function GlidingTabs({ items, active, onChange, className = '', ariaLabel = 'Navigation tabs', renderLabel }) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const idx = items.indexOf(active);
    const el = itemRefs.current[idx];
    const container = containerRef.current;
    if (!el || !container) return;
    setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, [active, items]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    const container = containerRef.current;
    const ro = typeof ResizeObserver !== 'undefined' && container ? new ResizeObserver(measure) : null;
    if (ro && container) ro.observe(container);
    return () => {
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, [measure]);

  // Keep active pill scrolled into view on narrow phone bars
  useEffect(() => {
    const idx = items.indexOf(active);
    const el = itemRefs.current[idx];
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [active, items]);

  return (
    <div ref={containerRef} className={`gliding-tabs ${className}`} role="tablist" aria-label={ariaLabel}>
      <span
        className={`gliding-pill ${indicator.ready ? 'ready' : ''}`}
        aria-hidden="true"
        style={{
          transform: `translate3d(${indicator.left}px, 0, 0)`,
          width: `${indicator.width}px`,
        }}
      />
      {items.map((item, i) => {
        const isActive = item === active;
        return (
          <button
            key={item}
            ref={(el) => { itemRefs.current[i] = el; }}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`gliding-tab ${isActive ? 'active' : ''}`}
            onClick={() => onChange(item)}
          >
            {renderLabel ? renderLabel(item, isActive) : item}
          </button>
        );
      })}
    </div>
  );
}

/* 2. TOGGLE SQUASH — squash & stretch tactile switch */
export function SquashToggle({ checked, onChange, label, title }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      title={title || label}
      className={`squash-toggle ${checked ? 'on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="squash-track" aria-hidden="true">
        <span className="squash-thumb" />
      </span>
      {label && <span className="squash-label">{label}</span>}
    </button>
  );
}

/* 3. HOLD TO DELETE — hold-to-confirm destructive action with fill track */
export function HoldToDelete({
  label = 'Hold to clear',
  doneLabel = 'Cleared!',
  duration = 1100,
  onConfirm,
  disabled = false,
  className = '',
}) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);

  const stop = useCallback((reset = true) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    if (reset) setProgress(0);
  }, []);

  const start = useCallback(() => {
    if (disabled || done) return;
    setHolding(true);
    startRef.current = performance.now();
    const tick = (now) => {
      const pct = Math.min(1, (now - startRef.current) / duration);
      setProgress(pct);
      if (pct >= 1) {
        stop(false);
        setDone(true);
        setProgress(1);
        onConfirm?.();
        setTimeout(() => {
          setDone(false);
          setProgress(0);
        }, 1200);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [disabled, done, duration, onConfirm, stop]);

  useEffect(() => () => stop(true), [stop]);

  return (
    <button
      type="button"
      disabled={disabled}
      className={`hold-delete ${holding ? 'holding' : ''} ${done ? 'done' : ''} ${className}`}
      onPointerDown={start}
      onPointerUp={() => !done && stop(true)}
      onPointerLeave={() => !done && stop(true)}
      onPointerCancel={() => !done && stop(true)}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          start();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') stop(true);
      }}
      aria-label={label}
    >
      <span className="hold-fill" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <span className="hold-content">
        {done ? <Check size={15} /> : <Trash2 size={15} />}
        <span>{done ? doneLabel : holding ? 'Keep holding…' : label}</span>
      </span>
    </button>
  );
}

/* 4. MENU FROM THE BUTTON — floating action menu expanding out of button */
export function MenuFromButton({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, []);

  const actions = [
    { label: 'GitHub', icon: Github, href: PROFILE.github, external: true },
    { label: 'LinkedIn', icon: Linkedin, href: PROFILE.linkedin, external: true },
    { label: 'Email Me', icon: Mail, href: PROFILE.emailHref },
    { label: 'Resume PDF', icon: Download, href: RESUME, download: true },
  ];

  return (
    <div className={`mfb-wrap ${open ? 'open' : ''}`} ref={wrapRef}>
      <div className="mfb-items" aria-hidden={!open}>
        {actions.map((act, i) => {
          const Icon = act.icon;
          return (
            <a
              key={act.label}
              href={act.href}
              target={act.external ? '_blank' : undefined}
              rel={act.external ? 'noopener noreferrer' : undefined}
              download={act.download || undefined}
              className="mfb-item"
              style={{ '--i': actions.length - i }}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="mfb-item-label">{act.label}</span>
              <span className="mfb-item-icon"><Icon size={17} /></span>
            </a>
          );
        })}
        <button
          type="button"
          className="mfb-item"
          style={{ '--i': 0 }}
          tabIndex={open ? 0 : -1}
          onClick={() => {
            setOpen(false);
            onNavigate?.('Contact');
          }}
        >
          <span className="mfb-item-label">Quick Message</span>
          <span className="mfb-item-icon"><Mail size={17} /></span>
        </button>
      </div>
      <button
        type="button"
        className="mfb-trigger"
        aria-expanded={open}
        aria-label={open ? 'Close quick actions menu' : 'Open quick actions menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <Plus size={22} className="mfb-plus" />
      </button>
    </div>
  );
}

/* 5. SKELETON HANDOFF — shimmer skeleton morphing smoothly into real content */
export function SkeletonHandoff({ triggerKey, duration = 260, children }) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), duration);
    return () => clearTimeout(t);
  }, [triggerKey, duration]);

  return (
    <div className={`handoff-shell ${loading ? 'is-loading' : 'is-ready'}`}>
      {loading ? (
        <div className="skeleton-stage" aria-hidden="true">
          <div className="sk-pill" />
          <div className="sk-title" />
          <div className="sk-line wide" />
          <div className="sk-line med" />
          <div className="sk-grid">
            <div className="sk-card" />
            <div className="sk-card" />
          </div>
        </div>
      ) : (
        <div className="handoff-content">{children}</div>
      )}
    </div>
  );
}

/* 6. BUTTON TO PROGRESS — button that morphs into progress bar then checkmark */
export function ProgressButton({
  children,
  doneText = 'Done!',
  loadingText = 'Working…',
  className = '',
  icon: Icon,
  onAction,
  type = 'button',
  disabled = false,
  downloadHref,
}) {
  const [state, setState] = useState('idle'); // idle | loading | done
  const [pct, setPct] = useState(0);

  const run = async (e) => {
    if (type === 'submit' && onAction) {
      // Allow form submit handler to coordinate
      setState('loading');
      setPct(12);
      const timer = setInterval(() => {
        setPct((p) => (p < 88 ? p + Math.random() * 18 : p));
      }, 120);
      try {
        await onAction(e);
        clearInterval(timer);
        setPct(100);
        setState('done');
        setTimeout(() => {
          setState('idle');
          setPct(0);
        }, 1600);
      } catch {
        clearInterval(timer);
        setState('idle');
        setPct(0);
      }
      return;
    }

    if (state !== 'idle' || disabled) return;
    setState('loading');
    setPct(10);
    const start = performance.now();
    const total = 950;
    const step = (now) => {
      const p = Math.min(100, Math.round(((now - start) / total) * 100));
      setPct(p);
      if (p < 100) {
        requestAnimationFrame(step);
      } else {
        if (downloadHref) {
          const a = document.createElement('a');
          a.href = downloadHref;
          a.download = 'Lochana-Sri-J-Resume.pdf';
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
        onAction?.(e);
        setState('done');
        setTimeout(() => {
          setState('idle');
          setPct(0);
        }, 1700);
      }
    };
    requestAnimationFrame(step);
  };

  return (
    <button
      type={type}
      disabled={disabled || state === 'loading'}
      className={`btn-progress ${state} ${className}`}
      onClick={type === 'submit' ? undefined : run}
    >
      <span className="bp-track" aria-hidden="true">
        <span className="bp-fill" style={{ width: `${pct}%` }} />
      </span>
      <span className="bp-content">
        {state === 'idle' && (
          <>
            {Icon && <Icon size={17} />}
            <span>{children}</span>
          </>
        )}
        {state === 'loading' && (
          <span>{loadingText} {Math.round(pct)}%</span>
        )}
        {state === 'done' && (
          <>
            <Check size={17} />
            <span>{doneText}</span>
          </>
        )}
      </span>
    </button>
  );
}

/* 7. SEARCH UNROLL — compact search button that unrolls into live input */
export function SearchUnroll({ value, onChange, placeholder = 'Search projects, skills…' }) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  const close = () => {
    onChange('');
    setOpen(false);
  };

  return (
    <div className={`search-unroll ${open || value ? 'open' : ''}`}>
      <button
        type="button"
        className="su-icon-btn"
        aria-label={open ? 'Close search' : 'Search portfolio'}
        onClick={() => (open && !value ? setOpen(false) : setOpen(true))}
      >
        <Search size={17} />
      </button>
      <input
        ref={inputRef}
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && close()}
      />
      {(open || value) && (
        <button type="button" className="su-clear" aria-label="Clear search" onClick={close}>
          <X size={15} />
        </button>
      )}
    </div>
  );
}

/* 8. DRAG TILT — 3D hover & touch-drag perspective tilt card */
export function DragTiltCard({ children, className = '', maxTilt = 10, enabled = true }) {
  const cardRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const updateTilt = (clientX, clientY) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * maxTilt * 2;
    const ry = (x - 0.5) * maxTilt * 2;
    cardRef.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--glare', '0.18');
  };

  const resetTilt = () => {
    setDragging(false);
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
    cardRef.current.style.setProperty('--glare', '0');
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${dragging ? 'is-dragging' : ''} ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || dragging) updateTilt(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        if (e.target.closest('button, a, input, textarea')) return;
        setDragging(true);
        updateTilt(e.clientX, e.clientY);
      }}
      onPointerUp={resetTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      {children}
      <div className="tilt-glare" aria-hidden="true" />
    </div>
  );
}

/* 9. ELASTIC PULL — rubber-band pull gesture to switch/refresh active card */
export function ElasticPull({ onPullComplete, hint = 'Pull down for next card', children }) {
  const [pull, setPull] = useState(0);
  const [released, setReleased] = useState(false);
  const startYRef = useRef(null);
  const threshold = 78;

  const onStart = (e) => {
    if (window.scrollY > 8) return;
    if (e.target.closest('button, a, input, textarea, iframe, .gliding-tabs')) return;
    startYRef.current = e.clientY ?? e.touches?.[0]?.clientY ?? null;
  };

  const onMove = (e) => {
    if (startYRef.current === null) return;
    const currentY = e.clientY ?? e.touches?.[0]?.clientY;
    if (currentY == null) return;
    const raw = currentY - startYRef.current;
    if (raw > 0) {
      // Elastic rubber-band resistance curve
      const damped = Math.min(125, raw * 0.52);
      setPull(damped);
    } else {
      setPull(0);
    }
  };

  const onEnd = () => {
    if (startYRef.current === null) return;
    if (pull >= threshold) {
      setReleased(true);
      onPullComplete?.();
      setTimeout(() => setReleased(false), 520);
    }
    setPull(0);
    startYRef.current = null;
  };

  const ready = pull >= threshold;

  return (
    <div
      className={`elastic-pull-zone ${pull > 0 ? 'pulling' : ''}`}
      onTouchStart={onStart}
      onTouchMove={onMove}
      onTouchEnd={onEnd}
      onPointerDown={(e) => e.pointerType === 'mouse' && onStart(e)}
      onPointerMove={(e) => e.pointerType === 'mouse' && onMove(e)}
      onPointerUp={onEnd}
      onPointerLeave={onEnd}
    >
      <div
        className={`elastic-indicator ${pull > 8 || released ? 'visible' : ''} ${ready ? 'ready' : ''}`}
        style={{ height: `${Math.max(released ? 38 : 0, pull * 0.58)}px` }}
        aria-hidden="true"
      >
        <span className="elastic-badge">
          {released ? <RefreshCw size={14} className="spin" /> : <ArrowDown size={14} style={{ transform: ready ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />}
          <span>{released ? 'Switching card…' : ready ? 'Release to switch!' : hint}</span>
        </span>
      </div>
      <div
        className="elastic-content"
        style={{
          transform: pull > 0 ? `translate3d(0, ${pull}px, 0)` : 'translate3d(0, 0, 0)',
          transition: pull > 0 ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1.35, 0.36, 1)',
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* 10. LIQUID HEART — liquid wave fill + burst particles on like */
export function LiquidHeartButton({ liked, count = 0, onToggle, label = 'Like project' }) {
  const [burst, setBurst] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    const next = !liked;
    onToggle?.(next);
    if (next) {
      setBurst(true);
      setTimeout(() => setBurst(false), 620);
    }
  };

  return (
    <button
      type="button"
      className={`liquid-heart ${liked ? 'liked' : ''} ${burst ? 'burst' : ''}`}
      onClick={handleClick}
      aria-pressed={liked}
      aria-label={label}
    >
      <span className="lh-svg-wrap" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="22" height="22">
          <defs>
            <clipPath id={`lh-clip-${label.replace(/\W+/g, '-')}`}>
              <path d="M16 27.6C15.5 27.6 4 19.9 4 11.4 4 7.4 7.2 4.2 11.1 4.2c2.2 0 4.1 1 4.9 2.6.8-1.6 2.7-2.6 4.9-2.6 3.9 0 7.1 3.2 7.1 7.2 0 8.5-11.5 16.2-12 16.2z" />
            </clipPath>
          </defs>
          {/* Heart outline */}
          <path
            className="lh-outline"
            d="M16 27.6C15.5 27.6 4 19.9 4 11.4 4 7.4 7.2 4.2 11.1 4.2c2.2 0 4.1 1 4.9 2.6.8-1.6 2.7-2.6 4.9-2.6 3.9 0 7.1 3.2 7.1 7.2 0 8.5-11.5 16.2-12 16.2z"
          />
          {/* Rising liquid wave inside clip */}
          <g clipPath={`url(#lh-clip-${label.replace(/\W+/g, '-')})`}>
            <g className="lh-liquid">
              <path
                className="lh-wave"
                d="M-16 8 Q -8 4, 0 8 T 16 8 T 32 8 T 48 8 L 48 34 L -16 34 Z"
              />
            </g>
          </g>
        </svg>
        <span className="lh-sparks">
          <i /><i /><i /><i /><i /><i />
        </span>
      </span>
      <span className="lh-count">{count}</span>
    </button>
  );
}
