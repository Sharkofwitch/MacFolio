import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import { blogPosts, gallery, profile, projects, resumeEntries, socials, techStack, webApps } from "#constants";
import AppIcon from "./AppIcon";

// iPhone below 640px: lock screen, home screen, Today page,
// Dynamic Island events, Control Center, Spotlight search and
// jiggle mode. Every app exists exactly once across dock + grid;
// websites are apps. Same content source as the desktop.
const APPS = [
  { id: "about", name: "About", icon: "/images/jakob-3.jpg", bg: "#f2f2f7", full: true },
  { id: "writing", name: "Writing", glyphIcon: "pen", bg: "linear-gradient(160deg, #ff9f0a, #ff6a00)" },
  { id: "terminal", name: "Terminal", icon: "/images/terminal.png", bg: "#111827" },
  { id: "resume", name: "Resume", glyphIcon: "doc", bg: "linear-gradient(160deg, #ff453a, #c81e1e)" },
];

const DOCK_APPS = [
  { id: "projects", name: "Projects", glyphIcon: "folder", bg: "linear-gradient(160deg, #64b5f6, #1e6fd9)" },
  { id: "photos", name: "Photos", icon: "/images/photos.png", bg: "#ffffff" },
  { id: "contact", name: "Contact", glyphIcon: "person", bg: "linear-gradient(160deg, #30d158, #159947)" },
];
const DOCK_WEB = webApps.find((app) => app.id === "szark");
const GRID_WEB = webApps.filter((app) => app.id !== "szark");
const GRID_LINKS = [
  { id: "github", name: "GitHub", href: "https://github.com/Sharkofwitch", icon: "/icons/github.svg", bg: "#24292f", plain: true },
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/szark", icon: "/icons/linkedin.svg", bg: "#0a66c2", plain: true },
];
const WEB_TILE = {
  szark: "linear-gradient(160deg, #2e7d94, #173f4d)",
  yinyang: "linear-gradient(160deg, #f7f2e7, #ddd2bd)",
  zettel: "linear-gradient(160deg, #48484e, #1c1c1f)",
};
const ALL_APPS = [...APPS, ...GRID_WEB, ...GRID_LINKS, ...DOCK_APPS, DOCK_WEB];
const TRACK = { title: "Let It Happen", artist: "Tame Impala" };

const StatusGlyphs = ({ airplane }) => (
  <span className="mobile-status-icons" aria-hidden="true">
    {airplane ? (
      <Glyph name="plane" size={15} />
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

const GLYPH_PATHS = {
  flashlight: "M9 2h6v3l-1.5 2v13a1.5 1.5 0 0 1-3 0V7L9 5V2Z M9.5 12h5",
  camera: "M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  plane: "M21 15.5v-2l-8.5-5V3.2a1.7 1.7 0 0 0-3.4 0v5.3L.6 13.5v2l8.5-2.6v5l-2.3 1.6v1.6l4-1.1 4 1.1v-1.6l-2.3-1.6v-5l8.5 2.6Z",
  wifi: "M2.5 9a15 15 0 0 1 19 0 M5.5 12.5a10.5 10.5 0 0 1 13 0 M8.6 16a6 6 0 0 1 6.8 0 M12 19.4h.01",
  moon: "M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z",
  search: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z M15.5 15.5 20 20",
  bolt: "M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z",
  timer: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z M12 9v4l2.5 2.5 M9.5 2.5h5",
  faceid: "M4 8V5a1 1 0 0 1 1-1h3 M16 4h3a1 1 0 0 1 1 1v3 M20 16v3a1 1 0 0 1-1 1h-3 M8 20H5a1 1 0 0 1-1-1v-3 M9 10h.01 M15 10h.01 M12 9v4h-1.5 M9.5 16.5a4 4 0 0 0 5 0",
  chevron: "M14.5 5.5 8 12l6.5 6.5",
  chevronRight: "M9.5 5.5 16 12l-6.5 6.5",
  external: "M14 5h5v5 M19 5l-7.5 7.5 M19 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5.5",
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M12 2.5v2 M12 19.5v2 M2.5 12h2 M19.5 12h2 M5 5l1.4 1.4 M17.6 17.6 19 19 M19 5l-1.4 1.4 M6.4 17.6 5 19",
  note: "M9 18V6l10-2v11.5 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19 15.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  pen: "M17.5 3.5a2.8 2.8 0 0 1 4 4L8 21l-5 1 1-5L17.5 3.5Z M14.5 6.5l3 3",
  doc: "M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z M14 3v5h5 M9.5 13h5 M9.5 16.5h5",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4.5 20.5a7.5 7.5 0 0 1 15 0",
  image: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M3 16l5-5 4 4 3-3 6 6 M8.5 9.5h.01",
};
const Glyph = ({ name, size = 20 }) => (
  <svg className="mobile-glyph" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={GLYPH_PATHS[name]} />
  </svg>
);
const PlayPause = ({ playing }) => (
  <svg className="mobile-glyph" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {playing
      ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
      : <path d="M8 5.5v13l11-6.5z" />}
  </svg>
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
  const [wallpaper, setWallpaper] = useState(0);
  const [ncOpen, setNcOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: "welcome", app: "about", title: "Jakob Szarkowicz", body: "Computer science student · Working student at dSPACE · Photographer.", time: "now" },
    { id: "contact", app: "contact", title: "Contact", body: "Say hello — contact@szark.org", time: "now" },
    { id: "project", app: "projects", title: "Latest project", body: `${projects[1].name} — ${projects[1].tagline}`, time: "now" },
  ]);
  const [trackProgress, setTrackProgress] = useState(74);
  const [viewer, setViewer] = useState(null);
  const [recents, setRecents] = useState([]);
  const [sheetOrigin, setSheetOrigin] = useState("50% 88%");
  const [termLines, setTermLines] = useState(["jakob@macfolio ~ % — type help"]);
  const [termInput, setTermInput] = useState("");
  const [brightness, setBrightness] = useState(1);
  const [toast, setToast] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [jiggle, setJiggle] = useState(false);
  const [hidden, setHidden] = useState(() => new Set());
  const [photoIndex, setPhotoIndex] = useState(0);
  const [sheetClosing, setSheetClosing] = useState(false);
  const [sheetDrag, setSheetDrag] = useState(0);
  const [lockDrag, setLockDrag] = useState(0);
  const [sheetScrolled, setSheetScrolled] = useState(false);
  const pagesRef = useRef(null);
  const touchRef = useRef(null);
  const lockTouchRef = useRef(null);
  const islandTimerRef = useRef(null);
  const pressTimerRef = useRef(null);
  const pressFiredRef = useRef(false);
  const sheetTouchRef = useRef(null);
  const pageTouchRef = useRef(null);
  const pageSwipedRef = useRef(false);
  const closeTimerRef = useRef(null);
  const notifiedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timerLeft === null) return undefined;
    if (timerLeft <= 0) {
      showIsland({ kind: "timer-done", title: "Focus timer", detail: "Done — nice work." }, 5000);
      setNotifications((prev) => [{ id: `timer-${Date.now()}`, app: null, title: "Focus timer", body: "Done — nice work.", time: "now" }, ...prev]);
      setTimerLeft(null);
      return undefined;
    }
    const tick = setTimeout(() => setTimerLeft((s) => s - 1), 1000);
    return () => clearTimeout(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerLeft]);

  useEffect(() => {
    if (!playing) return undefined;
    const tick = setInterval(() => setTrackProgress((t) => {
      if (t >= 467) { setPlaying(false); return 0; }
      return t + 1;
    }), 1000);
    return () => clearInterval(tick);
  }, [playing]);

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

  const buzz = (ms = 8) => { try { navigator.vibrate?.(ms); } catch { /* iOS Safari: no-op */ } };

  const unlock = () => {
    if (!locked || unlocking) return;
    setUnlocking(true);
    setLockDrag(0);
    buzz(10);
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

  const openApp = (app, event) => {
    if (pageSwipedRef.current) return;
    const rect = event?.currentTarget?.getBoundingClientRect?.();
    if (rect) {
      setSheetOrigin(`${((rect.left + rect.width / 2) / window.innerWidth) * 100}% ${((rect.top + rect.height / 2) / window.innerHeight) * 100}%`);
    }
    setRecents((prev) => [app.id, ...prev.filter((id) => id !== app.id)].slice(0, 4));
    if (pressFiredRef.current) { pressFiredRef.current = false; return; }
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
    setSheetClosing(false);
    setSheetDrag(0);
    setSheetScrolled(false);
    setOpen(app.id);
    setSearchOpen(false);
  };

  const closeSheet = () => {
    if (sheetClosing) return;
    setSheetClosing(true);
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpen(null);
      setProject(null);
      setSheetClosing(false);
      setSheetDrag(0);
    }, 300);
  };

  const startPress = (app) => {
    clearTimeout(pressTimerRef.current);
    pressFiredRef.current = false;
    pressTimerRef.current = setTimeout(() => {
      pressFiredRef.current = true;
      buzz(12);
      setJiggle(true);
    }, 500);
  };
  const endPress = () => clearTimeout(pressTimerRef.current);

  const appButton = (app, inDock = false) => {
    if (hidden.has(app.id)) return null;
    return (
      <span key={app.id} className={`mobile-app-wrap ${jiggle ? "jiggling" : ""}`}>
        <button
          type="button"
          className="mobile-app"
          aria-label={app.href ? `${app.name} (opens in new tab)` : app.name}
          onClick={(e) => openApp(app, e)}
          onTouchStart={() => startPress(app)}
          onTouchEnd={endPress}
          onTouchMove={endPress}
          onContextMenu={(e) => { e.preventDefault(); setJiggle(true); }}
        >
          {app.href && app.glyph ? (
            <AppIcon app={{ ...app, bg: WEB_TILE[app.id] ?? app.bg }} className="mobile-app-icon web" />
          ) : app.glyphIcon ? (
            <span className="mobile-app-icon mobile-glyph-tile" style={{ background: app.bg }}>
              <Glyph name={app.glyphIcon} size={30} />
            </span>
          ) : (
            <span className="mobile-app-icon" style={{ backgroundColor: app.bg }}>
              <img src={app.icon} alt="" loading="eager" decoding="async" className={app.full ? "mobile-full-img" : app.plain ? "mobile-plain-img" : app.href ? "mobile-glyph-img" : ""} />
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

  const togglePlay = () => {
    setPlaying((p) => !p);
    showIsland({ kind: "nowplaying", title: TRACK.title, detail: TRACK.artist }, 0);
  };
  const toggleTimer = () => {
    if (timerLeft === null) {
      setTimerLeft(25 * 60);
      showIsland({ kind: "timer", title: "25:00", detail: "Focus timer" }, 0);
    } else {
      setTimerLeft(null);
      setIsland(null);
    }
  };

  const timerLabel = timerLeft !== null
    ? `${String(Math.floor(timerLeft / 60)).padStart(2, "0")}:${String(timerLeft % 60).padStart(2, "0")}`
    : null;

  const goPage = (index) => {
    const el = pagesRef.current;
    if (el) el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };
  const pageTouch = {
    onTouchStart: (e) => {
      pageTouchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e) => {
      const start = pageTouchRef.current;
      pageTouchRef.current = null;
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        pageSwipedRef.current = true;
        setTimeout(() => { pageSwipedRef.current = false; }, 350);
        goPage(dx < 0 ? 1 : 0);
      }
    },
    onTouchCancel: () => { pageTouchRef.current = null; },
  };

  const WALLPAPERS = ["Original", "Dusk", "Mono", "Deep"];
  const trackLabel = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  const timerFraction = timerLeft === null ? 1 : timerLeft / (25 * 60);
  const ring = (fraction, size = 44) => (
    <svg className="mobile-ring" width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="5" />
      <circle cx="22" cy="22" r="19" fill="none" stroke="#ffd60a" strokeWidth="5" strokeLinecap="round"
        strokeDasharray={2 * Math.PI * 19} strokeDashoffset={2 * Math.PI * 19 * (1 - fraction)}
        transform="rotate(-90 22 22)" />
    </svg>
  );
  const nowPlayingBar = (
    <span className="mobile-track-progress" aria-hidden="true">
      <span style={{ width: `${(trackProgress / 467) * 100}%` }} />
    </span>
  );
  const runTerm = (raw) => {
    const cmd = raw.trim().toLowerCase();
    const out = {
      help: "about · projects · skills · contact · clear",
      about: profile.summary[0],
      whoami: "jakob — CS student, working student at dSPACE, photographer",
      projects: projects.slice(0, 5).map((item) => item.name).join(" · "),
      skills: techStack.map((g) => `${g.category}: ${g.items.slice(0, 3).join(", ")}`).join(" | "),
      contact: profile.email,
    }[cmd] ?? `zsh: command not found: ${cmd} — try help`;
    if (cmd === "clear") { setTermLines([]); return; }
    setTermLines((prev) => [...prev.slice(-8), `jakob@macfolio ~ % ${raw}`, out]);
  };
  const calendarCells = (() => {
    const first = now.startOf("month");
    const blanks = (first.day() + 6) % 7;
    return [...Array(blanks).fill(null), ...Array.from({ length: now.daysInMonth() }, (_, i) => i + 1)];
  })();
  const searchResults = ALL_APPS.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <section
      id="mobile"
      aria-label="Jakob Szarkowicz portfolio"
      className={`mobile-wall-${wallpaper} ${open && !sheetClosing ? "mobile-sheet-open" : ""}`}
    >
      <div
        className="mobile-status"
        onTouchStart={(e) => { touchRef.current = { y: e.touches[0].clientY }; }}
        onTouchEnd={(e) => {
          if (touchRef.current && e.changedTouches[0].clientY - touchRef.current.y > 46 && !locked) setNcOpen(true);
          touchRef.current = null;
        }}
      >
        <button type="button" className="mobile-status-time" aria-label="Open Notification Center"
          onClick={() => { if (!locked) setNcOpen(true); }}>
          <time>{now.format("h:mm")}</time>
        </button>
        <span className="mobile-island-wrap">
        <button
          type="button"
          className={`mobile-island ${island && !ncOpen ? "active" : ""} ${islandExpanded && !ncOpen ? "expanded" : ""}`}
          onClick={islandTap}
          tabIndex={island ? 0 : -1}
          aria-hidden={!island}
          aria-label={island ? `Dynamic Island: ${island.title}` : undefined}
        >
          {!island || ncOpen ? <span className="mobile-island-camera" aria-hidden="true" /> : null}
          {island && !ncOpen ? (
            <span className="mobile-island-content" key={`${island.kind}-${island.title}`}>
              {island.kind === "faceid" ? <span className="mobile-island-face"><Glyph name="faceid" size={19} /></span> : null}
              {island.kind === "charging" ? <span className="mobile-island-bolt"><Glyph name="bolt" size={17} /></span> : null}
              {island.kind === "nowplaying" ? <EqBars playing={playing} /> : null}
              {island.kind === "timer" || island.kind === "timer-done" ? <span className="mobile-island-timer"><Glyph name="timer" size={18} /></span> : null}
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
                <span className="mobile-island-art" aria-hidden="true"><Glyph name="note" size={14} /></span>
              ) : null}
            </span>
          ) : null}
        </button>
        </span>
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
          style={lockDrag ? { transform: `translateY(${-lockDrag}px)`, opacity: 1 - Math.min(lockDrag / 420, 0.35) } : undefined}
          onTouchStart={(e) => { lockTouchRef.current = { y: e.touches[0].clientY, t: Date.now() }; }}
          onTouchMove={(e) => {
            if (lockTouchRef.current) {
              setLockDrag(Math.max(0, Math.min(160, lockTouchRef.current.y - e.touches[0].clientY)));
            }
          }}
          onTouchEnd={(e) => {
            const start = lockTouchRef.current;
            if (start) {
              const dy = start.y - e.changedTouches[0].clientY;
              const velocity = dy / Math.max(Date.now() - start.t, 1);
              if (dy > 80 || velocity > 0.45) unlock();
              else setLockDrag(0);
            }
            lockTouchRef.current = null;
          }}
          onTouchCancel={() => { lockTouchRef.current = null; setLockDrag(0); }}
        >
          <p className="mobile-lock-date">{now.format("dddd, MMMM D")}</p>
          <p className="mobile-lock-time">{now.format("h:mm")}</p>
          <div className="mobile-lock-notification">
            <span className="mobile-lock-notif-icon" aria-hidden="true"><Glyph name="person" size={21} /></span>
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
              <Glyph name="flashlight" size={22} />
            </button>
            <button
              type="button"
              aria-label="Open camera (Photos)"
              onClick={() => { unlock(); setTimeout(() => setOpen("photos"), 850); }}
            >
              <Glyph name="camera" size={22} />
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
            {...pageTouch}
            onScroll={(e) => {
              const el = e.currentTarget;
              setPage(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            <div
              className="mobile-page"
              onTouchStart={(e) => {
                if (e.target.closest("button, a")) return;
                clearTimeout(pressTimerRef.current);
                pressTimerRef.current = setTimeout(() => { buzz(12); setJiggle(true); }, 550);
              }}
              onTouchEnd={endPress}
              onTouchMove={endPress}
            >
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
              <div className="mobile-home-widgets">
                <div className="mobile-widget small">
                  <p className="mobile-widget-date">Now Playing</p>
                  <p className="mobile-widget-main"><strong>{TRACK.title}</strong></p>
                  <p className="mobile-widget-sub">{TRACK.artist}</p>
                  {nowPlayingBar}
                  <button type="button" className="mobile-widget-link" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
                    <PlayPause playing={playing} /> {playing ? "Pause" : "Play"} <EqBars playing={playing} />
                  </button>
                </div>
                <div className="mobile-widget small">
                  <p className="mobile-widget-date">Focus</p>
                  <span className="mobile-focus-row">{ring(timerFraction, 38)}<strong>{timerLabel ?? "25:00"}</strong></span>
                  <p className="mobile-widget-sub">{timerLeft === null ? "Deep-work timer" : "Timer running"}</p>
                  <button type="button" className="mobile-widget-link" onClick={toggleTimer}>
                    {timerLeft === null ? "Start" : "Stop"}
                  </button>
                </div>
              </div>
              {jiggle ? (
                <>
                  {hidden.size ? (
                    <button type="button" className="mobile-jiggle-reset" onClick={() => setHidden(new Set())}>
                      Reset hidden
                    </button>
                  ) : null}
                  <button type="button" className="mobile-jiggle-done" onClick={() => setJiggle(false)}>
                    Done
                  </button>
                </>
              ) : null}
            </div>

            <div className="mobile-page mobile-page-today">
              <div className="mobile-today">
                <div className="mobile-widget small mobile-calendar-widget">
                  <p className="mobile-widget-date">{now.format("MMMM")}</p>
                  <div className="mobile-calendar-grid" aria-label={`Calendar, today is ${now.format("MMMM D")}`}>
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="mobile-calendar-head">{d}</span>)}
                    {calendarCells.map((day, i) => (
                      <span key={i} className={day === now.date() ? "today" : ""}>{day ?? ""}</span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  className="mobile-widget small mobile-photo-widget"
                  onClick={() => setOpen("photos")}
                  aria-label="Open Photos"
                >
                  <img key={photoIndex} className="mobile-photo-fade" src={gallery[photoIndex].img} alt="" />
                  <span>{gallery[photoIndex].caption}</span>
                </button>
                <div className="mobile-widget wide">
                  <p className="mobile-widget-date">Now Playing</p>
                  <span className="mobile-track-row">
                    <span className="mobile-track-art" aria-hidden="true"><Glyph name="note" size={22} /></span>
                    <span className="mobile-widget-main"><strong>{TRACK.title}</strong> — {TRACK.artist}</span>
                  </span>
                  {nowPlayingBar}
                  <span className="mobile-track-times"><span>{trackLabel(trackProgress)}</span><span>-{trackLabel(467 - trackProgress)}</span></span>
                  <button
                    type="button"
                    className="mobile-widget-link"
                    onClick={togglePlay}
                  >
                    <PlayPause playing={playing} /> {playing ? "Pause" : "Play"} <EqBars playing={playing} />
                  </button>
                </div>
                <div className="mobile-widget wide">
                  <p className="mobile-widget-date">Focus</p>
                  <span className="mobile-focus-row">{ring(timerFraction)}<strong>{timerLabel ?? "25:00"}</strong><span className="mobile-today-focus">Theoretical CS · Formal methods · Quantum computing</span></span>
                  <button
                    type="button"
                    className="mobile-widget-link"
                    onClick={toggleTimer}
                  >
                    {timerLeft === null ? "Start 25:00 focus timer" : `Stop timer (${timerLabel})`}
                  </button>
                </div>
                <div className="mobile-widget wide">
                  <p className="mobile-widget-date">Latest project</p>
                  <p className="mobile-widget-main"><strong>{projects[1].name}</strong> — {projects[1].tagline}</p>
                  <button
                    type="button"
                    className="mobile-widget-link"
                    onClick={() => { setOpen("projects"); setProject(projects[1]); }}
                  >
                    Open in Projects
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mobile-dots-row" {...pageTouch}>
            <div className="mobile-dots" aria-hidden="true">
              {[0, 1].map((i) => (
                <span key={i} className={page === i ? "active" : ""} />
              ))}
            </div>
            <button type="button" className="mobile-search-pill" onClick={() => setSearchOpen(true)}>
              <Glyph name="search" size={13} /> Search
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
            <div className="mobile-cc-main">
              <div className="mobile-cc-grid">
                <button type="button" className={airplane ? "on" : ""} onClick={() => setAirplane((a) => !a)}>
                  <span><Glyph name="plane" size={22} /></span>Airplane
                </button>
                <button type="button" className={!airplane ? "on" : ""} onClick={() => setAirplane(false)}>
                  <span><Glyph name="wifi" size={22} /></span>Wi-Fi
                </button>
                <button type="button" className={wallpaper ? "on" : ""} aria-label={`Wallpaper: ${WALLPAPERS[wallpaper]}. Tap to change.`}
                  onClick={() => { const next = (wallpaper + 1) % WALLPAPERS.length; setWallpaper(next); showToast(`Wallpaper: ${WALLPAPERS[next]}`); }}>
                  <span><Glyph name="image" size={21} /></span>{WALLPAPERS[wallpaper]}
                </button>
                <button type="button" className={flashlight ? "on" : ""} onClick={() => setFlashlight((f) => !f)}>
                  <span><Glyph name="flashlight" size={21} /></span>Light
                </button>
              </div>
              <div className="mobile-cc-brightness">
                <div
                  className="mobile-brightness-pill"
                  role="slider"
                  aria-label="Brightness"
                  aria-valuemin="35"
                  aria-valuemax="100"
                  aria-valuenow={Math.round(brightness * 100)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowUp") setBrightness((b) => Math.min(1, b + 0.05));
                    if (e.key === "ArrowDown") setBrightness((b) => Math.max(0.35, b - 0.05));
                  }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    const rect = e.currentTarget.getBoundingClientRect();
                    const update = (clientY) => {
                      const ratio = 1 - (clientY - rect.top) / rect.height;
                      setBrightness(0.35 + Math.max(0, Math.min(1, ratio)) * 0.65);
                    };
                    update(e.clientY);
                    const move = (ev) => update(ev.clientY);
                    const up = () => {
                      window.removeEventListener("pointermove", move);
                      window.removeEventListener("pointerup", up);
                    };
                    window.addEventListener("pointermove", move);
                    window.addEventListener("pointerup", up);
                  }}
                >
                  <span className="mobile-brightness-fill" style={{ height: `${((brightness - 0.35) / 0.65) * 100}%` }} />
                  <Glyph name="sun" size={20} />
                </div>
                <span className="mobile-cc-brightness-label">Brightness</span>
              </div>
            </div>
            <button type="button" className="mobile-cc-close" onClick={() => setCcOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="mobile-search" role="dialog" aria-label="Search apps">
          <div className="mobile-search-field">
            <Glyph name="search" size={16} />
            <input
              autoFocus
              type="search"
              inputMode="search"
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search apps"
            />
            <button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(""); }}>Cancel</button>
          </div>
          {searchQuery.trim() === "" ? (
            <>
              {recents.length ? (
                <>
                  <h3 className="mobile-search-header">Recent</h3>
                  <div className="mobile-grid mobile-search-grid">
                    {recents.map((id) => ALL_APPS.find((app) => app.id === id)).filter(Boolean).map((app) => appButton(app))}
                  </div>
                </>
              ) : null}
              <h3 className="mobile-search-header">Suggested</h3>
              <div className="mobile-grid mobile-search-grid">
                {["projects", "photos", "contact", "szark"].map((id) => ALL_APPS.find((app) => app.id === id)).filter(Boolean).map((app) => appButton(app))}
              </div>
            </>
          ) : (
            <>
              {[["Apps", searchResults.filter((app) => !app.href)], ["Websites", searchResults.filter((app) => app.href)]]
                .filter(([, apps]) => apps.length)
                .map(([label, apps]) => (
                  <div key={label}>
                    <h3 className="mobile-search-header">{label}</h3>
                    <div className="mobile-grid mobile-search-grid">{apps.map((app) => appButton(app))}</div>
                  </div>
                ))}
              {searchResults.length === 0 ? <p className="mobile-search-empty">No results for “{searchQuery}”</p> : null}
            </>
          )}
        </div>
      ) : null}

      {toast ? <p className="mobile-toast" role="status">{toast}</p> : null}
      {flashlight ? <div className="mobile-flashlight" aria-hidden="true" /> : null}
      {brightness < 1 ? (
        <div className="mobile-dim" style={{ opacity: (1 - brightness) * 0.8 }} aria-hidden="true" />
      ) : null}

      {open ? (
        <div
          className={`mobile-sheet ${sheetClosing ? "closing" : ""} ${sheetDrag ? "dragging" : ""}`}
          role="dialog"
          aria-modal="true"
          style={{
            transformOrigin: sheetOrigin,
            ...(sheetDrag ? { transform: `translateY(${sheetDrag}px) scale(${1 - Math.min(sheetDrag / 2400, 0.04)})`, borderRadius: "38px" } : {}),
          }}
          onTouchStart={(e) => {
            const body = e.currentTarget.querySelector(".mobile-sheet-body");
            sheetTouchRef.current = {
              y: e.touches[0].clientY,
              t: Date.now(),
              atTop: !body || body.scrollTop <= 0,
              fromBottom: e.touches[0].clientY > window.innerHeight - 72,
            };
          }}
          onTouchMove={(e) => {
            const start = sheetTouchRef.current;
            if (!start) return;
            const dy = e.touches[0].clientY - start.y;
            if (start.fromBottom && dy < -42) { sheetTouchRef.current = null; closeSheet(); return; }
            if (dy < -6) { start.atTop = false; setSheetDrag(0); return; }
            if (start.atTop && dy > 10) setSheetDrag(Math.min(dy - 10, 320));
          }}
          onTouchEnd={(e) => {
            const start = sheetTouchRef.current;
            if (start?.atTop && sheetDrag > 0) {
              const dy = e.changedTouches[0].clientY - start.y;
              const velocity = dy / Math.max(Date.now() - start.t, 1);
              if (dy > 120 || velocity > 0.55) closeSheet();
              else setSheetDrag(0);
            } else {
              setSheetDrag(0);
            }
            sheetTouchRef.current = null;
          }}
          onTouchCancel={() => { sheetTouchRef.current = null; setSheetDrag(0); }}
        >
          <div className="mobile-sheet-bar">
            <button
              type="button"
              onClick={() => (project ? setProject(null) : closeSheet())}
            >
              <Glyph name="chevron" size={20} />{project ? "Projects" : "Home"}
            </button>
            <strong className={sheetScrolled ? "visible" : ""}>{sheetTitle}</strong>
            <span />
          </div>
          <div
            className="mobile-sheet-body"
            onScroll={(e) => setSheetScrolled(e.currentTarget.scrollTop > 30)}
          >
            <h2 className="mobile-large-title">{sheetTitle}</h2>
            {open === "about" && (
              <>
                <img className="mobile-portrait" src="/images/jakob-3.jpg" alt={profile.name} />
                {profile.summary.map((para) => <p key={para}>{para}</p>)}
                <h3 className="mobile-section-header">Facts</h3>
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
                      <span className="mobile-list-icon" aria-hidden="true"><Glyph name="folder" size={23} /></span>
                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.tagline}</small>
                        <small className="mobile-meta">{item.year} · {item.stack.join(" · ")}</small>
                      </span>
                      <span className="mobile-row-chevron" aria-hidden="true"><Glyph name="chevronRight" size={16} /></span>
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
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<Glyph name="external" size={15} /></a>
                  ))}
                </div>
              </>
            )}

            {open === "photos" && (
              <>
                <p className="mobile-photos-meta">{gallery.length} photos · Leica T &amp; Yashica FX-1 · paired with poems at szark.org</p>
                <div className="mobile-gallery">
                  {gallery.map((photo, index) => (
                    <button key={photo.id} type="button" aria-label={`Open ${photo.caption}`} onClick={() => setViewer(index)}>
                      <img src={photo.img} alt={photo.caption} loading="lazy" />
                    </button>
                  ))}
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
                      <span className="mobile-row-chevron" aria-hidden="true"><Glyph name="chevronRight" size={16} /></span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {open === "terminal" && (
              <>
                <div className="mobile-term">
                  {termLines.map((line, i) => <p key={i}>{line}</p>)}
                  <form onSubmit={(e) => { e.preventDefault(); if (termInput.trim()) runTerm(termInput); setTermInput(""); }}>
                    <span aria-hidden="true">%</span>
                    <input value={termInput} onChange={(e) => setTermInput(e.target.value)}
                      placeholder="help" aria-label="Terminal command" autoCapitalize="none" autoCorrect="off" enterKeyHint="go" />
                  </form>
                </div>
                <p>On desktop this is the full live shell. The short version:</p>
                <h3 className="mobile-section-header">Stack</h3>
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
                <h3 className="mobile-section-header">Recent</h3>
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
                <h3 className="mobile-section-header">Links</h3>
                <div className="mobile-links">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <button type="button" className="mobile-copy-mail"
                    onClick={() => { navigator.clipboard?.writeText(profile.email); showToast("Email copied"); }}>
                    Copy email
                  </button>
                  {socials.map((social) => (
                    <a key={social.id} href={social.link} target="_blank" rel="noopener noreferrer">{social.text}<Glyph name="external" size={15} /></a>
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
            onTouchStart={(e) => { touchRef.current = { y: e.touches[0].clientY }; }}
            onTouchEnd={(e) => {
              if (touchRef.current && touchRef.current.y - e.changedTouches[0].clientY > 36) closeSheet();
              touchRef.current = null;
            }}
          />
        </div>
      ) : null}

      {ncOpen && !locked ? (
        <div className="mobile-nc" role="dialog" aria-label="Notification Center"
          onTouchStart={(e) => { touchRef.current = { y: e.touches[0].clientY }; }}
          onTouchEnd={(e) => {
            if (touchRef.current && touchRef.current.y - e.changedTouches[0].clientY > 60) setNcOpen(false);
            touchRef.current = null;
          }}>
          <p className="mobile-nc-date">{now.format("dddd, MMMM D")}</p>
          <p className="mobile-nc-time">{now.format("h:mm")}</p>
          <div className="mobile-nc-head">
            <h2>Notification Center</h2>
            {notifications.length ? (
              <button type="button" onClick={() => setNotifications([])}>Clear all</button>
            ) : null}
          </div>
          {notifications.length === 0 ? <p className="mobile-nc-empty">No notifications</p> : null}
          {notifications.map((note) => (
            <button key={note.id} type="button" className="mobile-nc-card"
              onClick={() => {
                setNcOpen(false);
                if (note.app) { setProject(null); setSheetClosing(false); setOpen(note.app); }
              }}>
              <span className="mobile-lock-notif-icon" aria-hidden="true"><Glyph name="person" size={21} /></span>
              <span>
                <strong>{note.title}</strong> <small>{note.time}</small>
                <span>{note.body}</span>
              </span>
            </button>
          ))}
          <button type="button" className="mobile-nc-close" aria-label="Close Notification Center" onClick={() => setNcOpen(false)} />
          <span className="mobile-home-indicator" aria-hidden="true" />
        </div>
      ) : null}

      {viewer !== null ? (
        <div className="mobile-viewer" role="dialog" aria-label={gallery[viewer].caption}
          onTouchStart={(e) => { touchRef.current = { x: e.touches[0].clientX }; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touchRef.current?.x ?? 0);
            if (dx < -50) setViewer((v) => (v + 1) % gallery.length);
            if (dx > 50) setViewer((v) => (v - 1 + gallery.length) % gallery.length);
            touchRef.current = null;
          }}>
          <button type="button" className="mobile-viewer-close" aria-label="Close viewer" onClick={() => setViewer(null)}>×</button>
          <img key={gallery[viewer].id} src={gallery[viewer].img} alt={gallery[viewer].caption} />
          <p>{gallery[viewer].caption} · {viewer + 1} of {gallery.length}</p>
          <small>{gallery[viewer].tags.join(" · ")}</small>
          <div className="mobile-viewer-nav">
            <button type="button" aria-label="Previous photo" onClick={() => setViewer((v) => (v - 1 + gallery.length) % gallery.length)}>
              <Glyph name="chevron" size={20} />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => setViewer((v) => (v + 1) % gallery.length)}>
              <Glyph name="chevronRight" size={20} />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default Mobile;
