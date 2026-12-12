import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import { blogPosts, gallery, profile, projects, resumeEntries, socials, techStack, webApps } from "#constants";
import AppIcon from "./AppIcon";

// iPhone below 640px: lock screen, home screen, Today page,
// Dynamic Island events, Control Center, Spotlight search and
// jiggle mode. Every app exists exactly once across dock + grid;
// websites are apps. Same content source as the desktop.
const APPS = [
  { id: "about", name: "About", icon: "/images/contact.png", bg: "#f2f2f7" },
  { id: "writing", name: "Writing", icon: "/images/safari.png", bg: "#ffffff" },
  { id: "terminal", name: "Terminal", icon: "/images/terminal.png", bg: "#111827" },
  { id: "resume", name: "Resume", icon: "/images/pdf.png", bg: "#ffffff" },
];

const DOCK_APPS = [
  { id: "projects", name: "Projects", icon: "/images/folder.png", bg: "#e8f0fe" },
  { id: "photos", name: "Photos", icon: "/images/photos.png", bg: "#ffffff" },
  { id: "contact", name: "Contact", icon: "/images/contact.png", bg: "#e7f6ec" },
];
const DOCK_WEB = webApps.find((app) => app.id === "szark");
const GRID_WEB = webApps.filter((app) => app.id !== "szark");
const GRID_LINKS = [
  { id: "github", name: "GitHub", href: "https://github.com/Sharkofwitch", icon: "/icons/github.svg", bg: "#24292f" },
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/szark", icon: "/icons/linkedin.svg", bg: "#0a66c2" },
];
const ALL_APPS = [...APPS, ...GRID_WEB, ...GRID_LINKS, ...DOCK_APPS, DOCK_WEB];
const TRACK = { title: "Let It Happen", artist: "Tame Impala" };

const StatusGlyphs = ({ airplane }) => (
  <span className="mobile-status-icons" aria-hidden="true">
    {airplane ? (
      <span className="mobile-plane">✈</span>
    ) : (
      <>
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" opacity="0.35" />
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 10.6 1.4 4.2a9.4 9.4 0 0 1 13.2 0L8 10.6Z" />
        </svg>
      </>
    )}
    <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" opacity="0.4" />
      <rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" />
      <path d="M23.5 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity="0.4" />
    </svg>
  </span>
);

const EqBars = ({ playing }) => (
  <span className={`mobile-eq ${playing ? "playing" : ""}`} aria-hidden="true">
    <span /><span /><span /><span />
  </span>
);

const Mobile = () => {
  const [locked, setLocked] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [open, setOpen] = useState(null);
  const [project, setProject] = useState(null);
  const [page, setPage] = useState(0);
  const [now, setNow] = useState(() => dayjs());
  const [island, setIsland] = useState(null); // {kind, title, detail}
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [timerLeft, setTimerLeft] = useState(null); // seconds
  const [ccOpen, setCcOpen] = useState(false);
  const [airplane, setAirplane] = useState(false);
  const [flashlight, setFlashlight] = useState(false);
  const [darkWall, setDarkWall] = useState(false);
  const [brightness, setBrightness] = useState(1);
  const [toast, setToast] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [jiggle, setJiggle] = useState(false);
  const [hidden, setHidden] = useState(() => new Set());
  const [photoIndex, setPhotoIndex] = useState(0);
  const pagesRef = useRef(null);
  const touchRef = useRef(null);
  const lockTouchRef = useRef(null);
  const islandTimerRef = useRef(null);
  const pressTimerRef = useRef(null);
  const notifiedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timerLeft === null) return undefined;
    if (timerLeft <= 0) {
      showIsland({ kind: "timer-done", title: "Focus timer", detail: "Done — nice work." }, 5000);
      setTimerLeft(null);
      return undefined;
    }
    const tick = setTimeout(() => setTimerLeft((s) => s - 1), 1000);
    return () => clearTimeout(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerLeft]);

  useEffect(() => {
    const cycle = setInterval(() => setPhotoIndex((i) => (i + 1) % gallery.length), 6000);
    return () => clearInterval(cycle);
  }, []);

  const showIsland = (event, ms = 3200) => {
    setIsland(event);
    setIslandExpanded(false);
    clearTimeout(islandTimerRef.current);
    if (ms) {
      islandTimerRef.current = setTimeout(() => {
        setIsland(null);
        setIslandExpanded(false);
      }, ms);
    }
  };

  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(null), 2400);
  };

  const unlock = () => {
    if (!locked || unlocking) return;
    setUnlocking(true);
    showIsland({ kind: "faceid", title: "Face ID" }, 900);
    setTimeout(() => {
      setLocked(false);
      setUnlocking(false);
      showIsland({ kind: "charging", title: "78% Charged", detail: "Battery" }, 2600);
      if (!notifiedRef.current) {
        notifiedRef.current = true;
        setTimeout(() => {
          showIsland(
            { kind: "notification", title: "Contact", detail: "Say hello — contact@szark.org", app: "contact" },
            5200,
          );
        }, 3400);
      }
    }, 750);
  };

  const openApp = (app) => {
    if (jiggle) {
      setJiggle(false);
      return;
    }
    if (app.href) {
      if (airplane) {
        showToast("Airplane Mode is on — websites are offline.");
        return;
      }
      showIsland({ kind: "app", title: app.name, detail: "Opening website…" }, 1800);
      window.open(app.href, "_blank", "noopener,noreferrer");
      return;
    }
    setProject(null);
    setOpen(app.id);
    setSearchOpen(false);
  };

  const closeSheet = () => {
    setOpen(null);
    setProject(null);
  };

  const startPress = (app) => {
    clearTimeout(pressTimerRef.current);
    pressTimerRef.current = setTimeout(() => setJiggle(true), 550);
  };
  const endPress = () => clearTimeout(pressTimerRef.current);

  const appButton = (app, inDock = false) => {
    if (hidden.has(app.id)) return null;
    return (
      <span key={app.id} className={`mobile-app-wrap ${jiggle ? "jiggling" : ""}`}>
        <button
          type="button"
          className="mobile-app"
          onClick={() => openApp(app)}
          onTouchStart={() => startPress(app)}
          onTouchEnd={endPress}
          onTouchMove={endPress}
          onContextMenu={(e) => { e.preventDefault(); setJiggle(true); }}
        >
          {app.href && app.glyph ? (
            <AppIcon app={app} className="mobile-app-icon web" />
          ) : (
            <span className="mobile-app-icon" style={{ backgroundColor: app.bg }}>
              <img src={app.icon} alt="" className={app.href ? "mobile-glyph-img" : ""} />
            </span>
          )}
          {inDock ? null : <span className="mobile-app-name">{app.name}</span>}
        </button>
        {jiggle ? (
          <button
            type="button"
            className="mobile-jiggle-minus"
            aria-label={`Remove ${app.name} until reload`}
            onClick={() => setHidden((prev) => new Set(prev).add(app.id))}
          >
            −
          </button>
        ) : null}
      </span>
    );
  };

  const sheetTitle = project
    ? project.name
    : ALL_APPS.find((app) => app.id === open)?.name;

  const islandTap = () => {
    if (!island) return;
    if (island.kind === "notification" && islandExpanded) {
      setIsland(null);
      setOpen("contact");
      return;
    }
    if (island.kind === "nowplaying") {
      setPlaying((p) => !p);
      return;
    }
    setIslandExpanded((expanded) => !expanded);
  };

  const timerLabel = timerLeft !== null
    ? `${String(Math.floor(timerLeft / 60)).padStart(2, "0")}:${String(timerLeft % 60).padStart(2, "0")}`
    : null;

  const searchResults = ALL_APPS.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <section
      id="mobile"
      aria-label="Jakob Szarkowicz portfolio"
      className={darkWall ? "mobile-dark-wall" : ""}
    >
      <div className="mobile-status">
        <time>{now.format("h:mm")}</time>
        <button
          type="button"
          className={`mobile-island ${island ? "active" : ""} ${islandExpanded ? "expanded" : ""}`}
          onClick={islandTap}
          aria-label={island ? `Dynamic Island: ${island.title}` : "Dynamic Island"}
        >
          {island ? (
            <span className="mobile-island-content">
              {island.kind === "faceid" ? <span className="mobile-island-face">◉</span> : null}
              {island.kind === "charging" ? <span className="mobile-island-bolt">⚡</span> : null}
              {island.kind === "nowplaying" ? <EqBars playing={playing} /> : null}
              {island.kind === "timer" || island.kind === "timer-done" ? <span>◷</span> : null}
              <span className="mobile-island-text">
                <strong>{island.kind === "timer" ? timerLabel : island.title}</strong>
                {(islandExpanded || island.kind === "notification") && island.detail ? (
                  <small>{island.detail}</small>
                ) : null}
                {island.kind === "nowplaying" && islandExpanded ? (
                  <small>{TRACK.artist} — tap to {playing ? "pause" : "play"}</small>
                ) : null}
              </span>
              {island.kind === "nowplaying" && !islandExpanded ? (
                <span className="mobile-island-art" aria-hidden="true">♪</span>
              ) : null}
            </span>
          ) : null}
        </button>
        <button
          type="button"
          className="mobile-cc-button"
          aria-label="Open Control Center"
          onClick={() => setCcOpen(true)}
        >
          <StatusGlyphs airplane={airplane} />
        </button>
      </div>

      {locked ? (
        <div
          className="mobile-lockscreen"
          onTouchStart={(e) => { lockTouchRef.current = e.touches[0].clientY; }}
          onTouchEnd={(e) => {
            if (lockTouchRef.current !== null && lockTouchRef.current - e.changedTouches[0].clientY > 50) unlock();
            lockTouchRef.current = null;
          }}
        >
          <p className="mobile-lock-date">{now.format("dddd, MMMM D")}</p>
          <p className="mobile-lock-time">{now.format("h:mm")}</p>
          <div className="mobile-lock-notification">
            <img src="/images/contact.png" alt="" />
            <div>
              <p><strong>Jakob Szarkowicz</strong> <span>now</span></p>
              <p>Computer science student · Working student at dSPACE · Photographer. Swipe up to explore.</p>
            </div>
          </div>
          <div className="mobile-lock-actions">
            <button
              type="button"
              aria-label="Toggle flashlight"
              className={flashlight ? "on" : ""}
              onClick={() => setFlashlight((f) => !f)}
            >
              🔦
            </button>
            <button
              type="button"
              aria-label="Open camera (Photos)"
              onClick={() => { unlock(); setTimeout(() => setOpen("photos"), 850); }}
            >
              📷
            </button>
          </div>
          <button type="button" className="mobile-unlock" onClick={unlock}>
            {unlocking ? "Face ID…" : "Swipe up to open"}
          </button>
          <span className="mobile-home-indicator" aria-hidden="true" />
        </div>
      ) : (
        <>
          <div
            className="mobile-pages"
            ref={pagesRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              setPage(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            <div className="mobile-page">
              <header className="mobile-widget">
                <img className="mobile-widget-photo" src="/images/jakob-3.jpg" alt="" />
                <div>
                  <p className="mobile-widget-date">{now.format("dddd, MMMM D")}</p>
                  <h1>{profile.name}</h1>
                  <p>{profile.role}</p>
                  <p className="mobile-widget-meta">{profile.location}</p>
                </div>
              </header>

              <div className="mobile-grid">
                {APPS.map((app) => appButton(app))}
                {GRID_WEB.map((app) => appButton(app))}
                {GRID_LINKS.map((app) => appButton(app))}
              </div>
              {jiggle ? (
                <button type="button" className="mobile-jiggle-done" onClick={() => setJiggle(false)}>
                  Done
                </button>
              ) : null}
            </div>

            <div className="mobile-page">
              <div className="mobile-today">
                <div className="mobile-widget small">
                  <p className="mobile-widget-date">{now.format("dddd")}</p>
                  <p className="mobile-today-day">{now.format("D")}</p>
                  <p>{now.format("MMMM YYYY")}</p>
                </div>
                <button
                  type="button"
                  className="mobile-widget small mobile-photo-widget"
                  onClick={() => setOpen("photos")}
                  aria-label="Open Photos"
                >
                  <img src={gallery[photoIndex].img} alt="" />
                  <span>{gallery[photoIndex].caption}</span>
                </button>
                <div className="mobile-widget wide">
                  <p className="mobile-widget-date">Now Playing</p>
                  <p><strong>{TRACK.title}</strong> — {TRACK.artist}</p>
                  <button
                    type="button"
                    className="mobile-widget-link"
                    onClick={() => {
                      setPlaying((p) => !p);
                      showIsland({ kind: "nowplaying", title: TRACK.title, detail: TRACK.artist }, 0);
                    }}
                  >
                    {playing ? "❚❚ Pause" : "▶ Play"} <EqBars playing={playing} />
                  </button>
                </div>
                <div className="mobile-widget wide">
                  <p className="mobile-widget-date">Focus</p>
                  <p className="mobile-today-focus">Theoretical CS · Formal methods · Quantum computing</p>
                  <button
                    type="button"
                    className="mobile-widget-link"
                    onClick={() => {
                      if (timerLeft === null) {
                        setTimerLeft(25 * 60);
                        showIsland({ kind: "timer", title: "25:00", detail: "Focus timer" }, 0);
                      } else {
                        setTimerLeft(null);
                        setIsland(null);
                      }
                    }}
                  >
                    {timerLeft === null ? "Start 25:00 focus timer" : `Stop timer (${timerLabel})`}
                  </button>
                </div>
                <div className="mobile-widget wide">
                  <p className="mobile-widget-date">Latest project</p>
                  <p><strong>{projects[1].name}</strong> — {projects[1].tagline}</p>
                  <button
                    type="button"
                    className="mobile-widget-link"
                    onClick={() => { setOpen("projects"); setProject(projects[1]); }}
                  >
                    Open in Projects ›
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mobile-dots-row">
            <div className="mobile-dots" aria-hidden="true">
              {[0, 1].map((i) => (
                <span key={i} className={page === i ? "active" : ""} />
              ))}
            </div>
            <button type="button" className="mobile-search-pill" onClick={() => setSearchOpen(true)}>
              ⌕ Search
            </button>
          </div>

          <div className="mobile-dock">
            {DOCK_APPS.map((app) => appButton(app, true))}
            {appButton(DOCK_WEB, true)}
          </div>
          <span className="mobile-home-indicator" aria-hidden="true" />
        </>
      )}

      {ccOpen ? (
        <div className="mobile-cc-backdrop" onClick={() => setCcOpen(false)}>
          <div className="mobile-cc" role="dialog" aria-label="Control Center" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-cc-grid">
              <button type="button" className={airplane ? "on" : ""} onClick={() => setAirplane((a) => !a)}>
                <span>✈</span>Airplane
              </button>
              <button type="button" className={!airplane ? "on" : ""} onClick={() => setAirplane(false)}>
                <span>≋</span>Wi-Fi
              </button>
              <button type="button" className={darkWall ? "on" : ""} onClick={() => setDarkWall((d) => !d)}>
                <span>◐</span>Dark
              </button>
              <button type="button" className={flashlight ? "on" : ""} onClick={() => setFlashlight((f) => !f)}>
                <span>🔦</span>Light
              </button>
            </div>
            <label className="mobile-cc-slider">
              <span>Brightness</span>
              <input
                type="range"
                min="0.35"
                max="1"
                step="0.01"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                aria-label="Brightness"
              />
            </label>
            <button type="button" className="mobile-cc-close" onClick={() => setCcOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="mobile-search" role="dialog" aria-label="Search apps">
          <div className="mobile-search-field">
            <span aria-hidden="true">⌕</span>
            <input
              autoFocus
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search apps"
            />
            <button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(""); }}>Cancel</button>
          </div>
          <div className="mobile-grid mobile-search-grid">
            {searchResults.map((app) => appButton(app))}
          </div>
          {searchResults.length === 0 ? <p className="mobile-search-empty">No results for “{searchQuery}”</p> : null}
        </div>
      ) : null}

      {toast ? <p className="mobile-toast" role="status">{toast}</p> : null}
      {flashlight ? <div className="mobile-flashlight" aria-hidden="true" /> : null}
      {brightness < 1 ? (
        <div className="mobile-dim" style={{ opacity: (1 - brightness) * 0.8 }} aria-hidden="true" />
      ) : null}

      {open ? (
        <div
          className="mobile-sheet"
          role="dialog"
          aria-modal="true"
          onTouchStart={(e) => { touchRef.current = e.touches[0].clientY; }}
          onTouchEnd={(e) => {
            if (touchRef.current !== null && e.changedTouches[0].clientY - touchRef.current > 90) {
              if (project) setProject(null);
              else closeSheet();
            }
            touchRef.current = null;
          }}
        >
          <div className="mobile-sheet-bar">
            <button
              type="button"
              onClick={() => (project ? setProject(null) : closeSheet())}
            >
              ‹ {project ? "Projects" : "Home"}
            </button>
            <strong>{sheetTitle}</strong>
            <span />
          </div>
          <div className="mobile-sheet-body">
            {open === "about" && (
              <>
                <img className="mobile-portrait" src="/images/jakob-3.jpg" alt={profile.name} />
                {profile.summary.map((para) => <p key={para}>{para}</p>)}
                <dl className="mobile-facts">
                  {profile.facts.map((fact) => (
                    <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                  ))}
                </dl>
              </>
            )}

            {open === "projects" && !project && (
              <ul className="mobile-list">
                {projects.map((item) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => setProject(item)}>
                      <img src="/images/folder.png" alt="" />
                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.tagline}</small>
                        <small className="mobile-meta">{item.year} · {item.stack.join(" · ")}</small>
                      </span>
                      <span aria-hidden="true">›</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {open === "projects" && project && (
              <>
                <p className="mobile-meta">{project.year} · {project.stack.join(" · ")}</p>
                <p className="mobile-lead">{project.tagline}</p>
                {project.description.map((para) => <p key={para}>{para}</p>)}
                {project.image ? <img className="mobile-shot" src={project.image} alt={project.name} loading="lazy" /> : null}
                <div className="mobile-links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                  ))}
                </div>
              </>
            )}

            {open === "photos" && (
              <>
                <div className="mobile-gallery">
                  {gallery.map((photo) => <img key={photo.id} src={photo.img} alt={photo.caption} loading="lazy" />)}
                </div>
                <p>More photography, paired with poems, at <a href="https://szark.org" target="_blank" rel="noopener noreferrer">szark.org</a>.</p>
              </>
            )}

            {open === "writing" && (
              <ul className="mobile-list">
                {blogPosts.map((post) => (
                  <li key={post.id}>
                    <a href={post.link} target="_blank" rel="noopener noreferrer">
                      <img src={post.image} alt="" loading="lazy" />
                      <span>
                        <strong>{post.title}</strong>
                        <small>{post.excerpt}</small>
                        <small className="mobile-meta">{post.date}</small>
                      </span>
                      <span aria-hidden="true">›</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {open === "terminal" && (
              <>
                <p className="mobile-lead">Terminal</p>
                <p>On desktop this is a live shell — type <code>help</code> there. The short version:</p>
                <dl className="mobile-facts">
                  {techStack.map((group) => (
                    <div key={group.category}><dt>{group.category}</dt><dd>{group.items.join(", ")}</dd></div>
                  ))}
                </dl>
              </>
            )}

            {open === "resume" && (
              <>
                <p>One page, current as of December 2026. The PDF is the document; this sheet is just the door to it.</p>
                <div className="mobile-links">
                  <a href="/files/resume.pdf" download>Download PDF</a>
                  <a href="/files/resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a>
                </div>
                <ul className="mobile-resume">
                  {resumeEntries.slice(0, 3).map((entry) => (
                    <li key={`${entry.period}-${entry.title}`}>
                      <p className="mobile-meta">{entry.period}</p>
                      <strong>{entry.title}</strong>
                      <p className="mobile-org">{entry.org}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {open === "contact" && (
              <>
                <img className="mobile-portrait" src="/images/jakob-3.jpg" alt={profile.name} />
                <p className="mobile-lead">{profile.name}</p>
                <p>{profile.role}</p>
                <p>{profile.location}</p>
                <div className="mobile-links">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  {socials.map((social) => (
                    <a key={social.id} href={social.link} target="_blank" rel="noopener noreferrer">{social.text} ↗</a>
                  ))}
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            className="mobile-sheet-indicator"
            aria-label="Close app"
            onClick={closeSheet}
          />
        </div>
      ) : null}
    </section>
  );
};

export default Mobile;
