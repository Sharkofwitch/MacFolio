import { locations, projects, webApps } from "#constants";
import useLocationStore from "#store/location";
import useSystemStore from "#store/system";
import useWindowStore from "#store/window";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

// Spotlight: Cmd+Space / Cmd+K or the menu-bar magnifier. Searches
// projects, apps, websites and actions; Enter opens the selection.
const Spotlight = () => {
  const { spotlightOpen, setSpotlightOpen, cycleWallpaper } = useSystemStore();
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.code === "Space" || e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setSpotlightOpen(!useSystemStore.getState().spotlightOpen);
      }
      if (e.key === "Escape") setSpotlightOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSpotlightOpen]);

  useEffect(() => {
    if (spotlightOpen) {
      setQuery("");
      setSelected(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [spotlightOpen]);

  const entries = useMemo(() => {
    const openProject = (project) => {
      const folder = [...locations.work.children, ...locations.playground.children].find(
        (f) => f.id === project.id,
      );
      if (folder) setActiveLocation(folder);
      openWindow("finder");
    };
    return [
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        kind: "Project",
        name: p.name,
        detail: p.tagline,
        run: () => openProject(p),
      })),
      { id: "app-finder", kind: "App", name: "Projects", detail: "Finder", run: () => { setActiveLocation(locations.work); openWindow("finder"); } },
      { id: "app-about", kind: "App", name: "About me", detail: "Profile and facts", run: () => { setActiveLocation(locations.about); openWindow("finder"); } },
      { id: "app-photos", kind: "App", name: "Gallery", detail: "Photos", run: () => openWindow("photos") },
      { id: "app-safari", kind: "App", name: "Writing & Links", detail: "Safari", run: () => openWindow("safari") },
      { id: "app-terminal", kind: "App", name: "Terminal", detail: "Type help — ask about Jakob", run: () => openWindow("terminal") },
      { id: "app-contact", kind: "App", name: "Contact", detail: "contact@szark.org", run: () => openWindow("contact") },
      { id: "app-resume", kind: "App", name: "Resume", detail: "CV and PDF download", run: () => openWindow("resume") },
      ...webApps.map((app) => ({
        id: `web-${app.id}`,
        kind: "Website",
        name: app.name,
        detail: app.tagline,
        run: () => window.open(app.href, "_blank", "noopener,noreferrer"),
      })),
      { id: "action-wallpaper", kind: "Action", name: "Change wallpaper", detail: "Cycle desktop background", run: cycleWallpaper },
      { id: "action-archive", kind: "Action", name: "Archive", detail: "Earlier versions of this site", run: () => { setActiveLocation(locations.trash); openWindow("finder"); } },
    ];
  }, [openWindow, setActiveLocation, cycleWallpaper]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? entries.filter((e) => `${e.name} ${e.detail} ${e.kind}`.toLowerCase().includes(q))
      : entries;
    return list.slice(0, 8);
  }, [entries, query]);

  if (!spotlightOpen) return null;

  const choose = (entry) => {
    setSpotlightOpen(false);
    entry?.run();
  };

  return (
    <div className="spotlight-backdrop" onMouseDown={() => setSpotlightOpen(false)}>
      <div className="spotlight" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Spotlight search">
        <div className="spotlight-field">
          <Search size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
              if (e.key === "Enter") choose(results[selected]);
            }}
            placeholder="Spotlight Search"
            aria-label="Spotlight Search"
          />
        </div>
        <ul className="spotlight-results">
          {results.map((entry, i) => (
            <li key={entry.id}>
              <button
                type="button"
                className={i === selected ? "selected" : ""}
                onMouseEnter={() => setSelected(i)}
                onClick={() => choose(entry)}
              >
                <span className="spotlight-kind">{entry.kind}</span>
                <span className="spotlight-name">{entry.name}</span>
                <span className="spotlight-detail">{entry.detail}</span>
              </button>
            </li>
          ))}
          {results.length === 0 ? <li className="spotlight-empty">No results for “{query}”</li> : null}
        </ul>
      </div>
    </div>
  );
};

export default Spotlight;
