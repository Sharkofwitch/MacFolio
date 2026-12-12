import { Dock, Home, Mobile, Navbar, Spotlight, Welcome } from "#components";
import { locations } from "#constants";
import useLocationStore from "#store/location";
import useSystemStore, { WALLPAPERS } from "#store/system";
import useWindowStore from "#store/window";
import { Contact, Finder, Image, Photos, Resume, Safari, Terminal, Text } from "#windows";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { Power } from "lucide-react";
import { useEffect, useState } from "react";

gsap.registerPlugin(Draggable);

const App = () => {
  const { wallpaper, darkGlass, brightness, power, setPower, cycleWallpaper, setSpotlightOpen } =
    useSystemStore();
  const { openWindow } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const [contextMenu, setContextMenu] = useState(null);

  useEffect(() => {
    const close = () => setContextMenu(null);
    window.addEventListener("click", close);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("resize", close);
    };
  }, []);

  const onContextMenu = (e) => {
    // Only on the bare desktop, not on windows/dock/menu bar/mobile.
    if (e.target.closest("nav, #dock, section[id]:not(#home):not(#welcome), #mobile, .spotlight-backdrop")) return;
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const menuAction = (fn) => () => {
    setContextMenu(null);
    fn();
  };

  return (
    <main className={darkGlass ? "dark-glass" : ""} onContextMenu={onContextMenu}>
      <div
        className="wallpaper"
        style={{ filter: WALLPAPERS[wallpaper].filter }}
        aria-hidden="true"
      />
      <div className="desktop-only">
        <Navbar />
        <Welcome />
        <Dock />
        <Home />

        <Image />
        <Resume />
        <Text />

        <Contact />
        <Finder />
        <Photos />
        <Safari />
        <Terminal />
        <Spotlight />
      </div>
      <Mobile />

      {brightness < 1 ? (
        <div
          className="brightness-overlay"
          style={{ opacity: (1 - brightness) * 0.85 }}
          aria-hidden="true"
        />
      ) : null}

      {contextMenu ? (
        <div
          className="context-menu"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          role="menu"
        >
          <button type="button" onClick={menuAction(cycleWallpaper)}>
            Change Wallpaper ({WALLPAPERS[wallpaper].name})
          </button>
          <hr />
          <button type="button" onClick={menuAction(() => { setActiveLocation(locations.work); openWindow("finder"); })}>
            Open Projects
          </button>
          <button type="button" onClick={menuAction(() => { setActiveLocation(locations.about); openWindow("finder"); })}>
            About Jakob
          </button>
          <button type="button" onClick={menuAction(() => openWindow("contact"))}>
            Contact…
          </button>
          <hr />
          <button type="button" onClick={menuAction(() => setSpotlightOpen(true))}>
            Spotlight Search…
          </button>
        </div>
      ) : null}

      {power !== "on" ? (
        <button
          type="button"
          className="power-overlay"
          onClick={() => setPower("on")}
          aria-label={power === "sleep" ? "Wake" : "Power on"}
        >
          {power === "sleep" ? (
            <span className="power-hint">Click to wake</span>
          ) : (
            <span className="power-button">
              <Power size={28} />
            </span>
          )}
        </button>
      ) : null}
    </main>
  );
};

export default App;
