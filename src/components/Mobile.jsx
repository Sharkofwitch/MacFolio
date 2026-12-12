import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import { blogPosts, gallery, profile, projects, resumeEntries, socials, techStack, webApps } from "#constants";
import AppIcon from "./AppIcon";

// iPhone home screen below 640px. Every app exists exactly once:
// the dock holds the four most-used, the grid holds the rest —
// including websites as apps. Page 2 is a Today view with widgets.
// Same content source as the desktop.
const APPS = [
  { id: "about", name: "About", icon: "/images/contact.png", bg: "#f2f2f7" },
  { id: "writing", name: "Writing", icon: "/images/safari.png", bg: "#ffffff" },
  { id: "skills", name: "Skills", icon: "/images/terminal.png", bg: "#111827" },
  { id: "resume", name: "Resume", icon: "/images/pdf.png", bg: "#ffffff" },
];

const DOCK_APPS = [
  { id: "projects", name: "Projects", icon: "/images/folder.png", bg: "#e8f0fe" },
  { id: "photos", name: "Photos", icon: "/images/photos.png", bg: "#ffffff" },
  { id: "contact", name: "Contact", icon: "/images/contact.png", bg: "#e7f6ec" },
];
const DOCK_WEB = webApps.find((app) => app.id === "szark");
const GRID_WEB = webApps.filter((app) => app.id !== "szark");

const StatusGlyphs = () => (
  <span className="mobile-status-icons" aria-hidden="true">
    <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
      <rect x="0" y="7" width="3" height="4" rx="1" />
      <rect x="4.5" y="5" width="3" height="6" rx="1" />
      <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
      <rect x="13.5" y="0" width="3" height="11" rx="1" opacity="0.35" />
    </svg>
    <svg width="16" height="11" viewBox="0 0 16 12" fill="currentColor">
      <path d="M8 10.6 1.4 4.2a9.4 9.4 0 0 1 13.2 0L8 10.6Z" />
    </svg>
    <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" opacity="0.4" />
      <rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" />
      <path d="M23.5 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity="0.4" />
    </svg>
  </span>
);

const Mobile = () => {
  const [open, setOpen] = useState(null);
  const [project, setProject] = useState(null);
  const [page, setPage] = useState(0);
  const [now, setNow] = useState(() => dayjs());
  const pagesRef = useRef(null);
  const touchRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 20000);
    return () => clearInterval(timer);
  }, []);

  const openApp = (app) => {
    if (app.href) {
      window.open(app.href, "_blank", "noopener,noreferrer");
      return;
    }
    setProject(null);
    setOpen(app.id);
  };

  const closeSheet = () => {
    setOpen(null);
    setProject(null);
  };

  const appButton = (app, inDock = false) => (
    <button key={app.id} type="button" className="mobile-app" onClick={() => openApp(app)}>
      {app.href ? (
        <AppIcon app={app} className="mobile-app-icon web" />
      ) : (
        <span className="mobile-app-icon" style={{ backgroundColor: app.bg }}>
          <img src={app.icon} alt="" />
        </span>
      )}
      {inDock ? null : <span className="mobile-app-name">{app.name}</span>}
    </button>
  );

  const sheetTitle = project
    ? project.name
    : [...APPS, ...DOCK_APPS].find((app) => app.id === open)?.name;

  return (
    <section id="mobile" aria-label="Jakob Szarkowicz portfolio">
      <div className="mobile-status">
        <time>{now.format("h:mm")}</time>
        <span className="mobile-island" aria-hidden="true" />
        <StatusGlyphs />
      </div>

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
            <button
              type="button"
              className="mobile-app"
              onClick={() => window.open("https://github.com/Sharkofwitch", "_blank", "noopener,noreferrer")}
            >
              <span className="mobile-app-icon" style={{ backgroundColor: "#24292f" }}>
                <img src="/icons/github.svg" alt="" className="mobile-glyph-img" />
              </span>
              <span className="mobile-app-name">GitHub</span>
            </button>
            <button
              type="button"
              className="mobile-app"
              onClick={() => window.open("https://www.linkedin.com/in/szark", "_blank", "noopener,noreferrer")}
            >
              <span className="mobile-app-icon" style={{ backgroundColor: "#0a66c2" }}>
                <img src="/icons/linkedin.svg" alt="" className="mobile-glyph-img" />
              </span>
              <span className="mobile-app-name">LinkedIn</span>
            </button>
          </div>
        </div>

        <div className="mobile-page">
          <div className="mobile-today">
            <div className="mobile-widget small">
              <p className="mobile-widget-date">{now.format("dddd")}</p>
              <p className="mobile-today-day">{now.format("D")}</p>
              <p>{now.format("MMMM YYYY")}</p>
            </div>
            <div className="mobile-widget small">
              <p className="mobile-widget-date">Focus</p>
              <p className="mobile-today-focus">Theoretical CS · Formal methods · Quantum computing</p>
            </div>
            <div className="mobile-widget wide">
              <p className="mobile-widget-date">Now</p>
              <p>Working student at dSPACE · B.Sc. Informatik, University of Paderborn · Studienstiftung scholar</p>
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

      <div className="mobile-dots" aria-hidden="true">
        {[0, 1].map((i) => (
          <span key={i} className={page === i ? "active" : ""} />
        ))}
      </div>

      <div className="mobile-dock">
        {DOCK_APPS.map((app) => appButton(app, true))}
        {appButton(DOCK_WEB, true)}
      </div>
      <span className="mobile-home-indicator" aria-hidden="true" />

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

            {open === "skills" && (
              <dl className="mobile-facts">
                {techStack.map((group) => (
                  <div key={group.category}><dt>{group.category}</dt><dd>{group.items.join(", ")}</dd></div>
                ))}
              </dl>
            )}

            {open === "resume" && (
              <>
                <ul className="mobile-resume">
                  {resumeEntries.map((entry) => (
                    <li key={`${entry.period}-${entry.title}`}>
                      <p className="mobile-meta">{entry.period}</p>
                      <strong>{entry.title}</strong>
                      <p className="mobile-org">{entry.org}</p>
                      {entry.points.map((point) => <p key={point}>— {point}</p>)}
                    </li>
                  ))}
                </ul>
                <div className="mobile-links">
                  <a href="/files/resume.pdf" download>Download PDF</a>
                </div>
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
