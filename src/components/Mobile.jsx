import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { blogPosts, gallery, profile, projects, resumeEntries, socials, techStack } from "#constants";

// iOS-style home screen for phones. Same content as the desktop,
// presented as apps instead of windows. Shown below the sm breakpoint.
const APPS = [
  { id: "about", name: "About", icon: "/images/contact.png", bg: "#f2f2f7" },
  { id: "projects", name: "Projects", icon: "/images/folder.png", bg: "#e8f0fe" },
  { id: "photos", name: "Photos", icon: "/images/photos.png", bg: "#ffffff" },
  { id: "writing", name: "Writing", icon: "/images/safari.png", bg: "#ffffff" },
  { id: "skills", name: "Skills", icon: "/images/terminal.png", bg: "#111827" },
  { id: "resume", name: "Resume", icon: "/images/pdf.png", bg: "#ffffff" },
  { id: "contact", name: "Contact", icon: "/images/contact.png", bg: "#e7f6ec" },
  { id: "szark", name: "szark.org", icon: "/images/safari.png", bg: "#1d4e5f", href: "https://szark.org" },
];

const DOCK = ["about", "projects", "photos", "contact"];

const Mobile = () => {
  const [open, setOpen] = useState(null);
  const [project, setProject] = useState(null);
  const [now, setNow] = useState(() => dayjs());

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

  const appButton = (app) => (
    <button key={app.id} type="button" className="mobile-app" onClick={() => openApp(app)}>
      <span className="mobile-app-icon" style={{ backgroundColor: app.bg }}>
        <img src={app.icon} alt="" />
      </span>
      <span className="mobile-app-name">{app.name}</span>
    </button>
  );

  return (
    <section id="mobile" aria-label="Jakob Szarkowicz portfolio">
      <div className="mobile-status">
        <time>{now.format("h:mm")}</time>
        <span className="mobile-island" aria-hidden="true" />
        <span className="mobile-status-icons" aria-hidden="true">5G ▰▰▰</span>
      </div>

      <header className="mobile-widget">
        <p className="mobile-widget-date">{now.format("dddd, MMMM D")}</p>
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
        <p className="mobile-widget-meta">{profile.location} · {profile.email}</p>
      </header>

      <div className="mobile-grid">{APPS.map(appButton)}</div>

      <div className="mobile-dock">
        {DOCK.map((id) => appButton(APPS.find((app) => app.id === id)))}
      </div>

      {open ? (
        <div className="mobile-sheet" role="dialog" aria-modal="true">
          <div className="mobile-sheet-bar">
            <button
              type="button"
              onClick={() => (project ? setProject(null) : setOpen(null))}
            >
              ‹ {project ? "Projects" : "Home"}
            </button>
            <strong>{project ? project.name : APPS.find((app) => app.id === open)?.name}</strong>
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
                {project.image ? <img className="mobile-shot" src={project.image} alt={project.name} /> : null}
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
                      <img src={post.image} alt="" />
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
        </div>
      ) : null}
    </section>
  );
};

export default Mobile;
