import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import { locations, navLinks, profile } from "#constants";
import useLocationStore from "#store/location";
import useSystemStore, { WALLPAPERS } from "#store/system";
import useWindowStore from "#store/window";

// Menu bar where every item does something: Apple menu (About, Sleep,
// Restart, Shut Down), app menus, Window menu listing open windows,
// and status items — Wi-Fi panel, Spotlight, user, Control Center
// (wallpaper, magnification, dark glass, brightness), clock calendar.
const Navbar = () => {
    const { openWindow, closeWindow, minimizeWindow, focusWindow, windows, focusedKey } = useWindowStore();
    const { setActiveLocation } = useLocationStore();
    const system = useSystemStore();
    const [now, setNow] = useState(() => dayjs());
    const [menu, setMenu] = useState(null);
    const navRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => setNow(dayjs()), 20000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const onDown = (e) => {
            if (!navRef.current?.contains(e.target)) setMenu(null);
        };
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, []);

    const toggle = (name) => setMenu((current) => (current === name ? null : name));
    const run = (fn) => () => { setMenu(null); fn(); };

    const handleNav = (type) => {
        if (type === "about") {
            setActiveLocation(locations.about);
            openWindow("finder");
            return;
        }
        if (type === "finder") setActiveLocation(locations.work);
        openWindow(type);
    };

    const windowNames = {
        finder: "Projects", safari: "Writing & Links", photos: "Gallery",
        contact: "Contact", terminal: "Terminal", resume: "Resume",
        txtfile: "Text", imgfile: "Preview",
    };
    const openWindows = Object.entries(windows).filter(([, win]) => win.isOpen);
    // Menu bar shows the frontmost app like real macOS; falls back
    // to the site name on the bare desktop.
    const frontmost = focusedKey && windows[focusedKey]?.isOpen && !windows[focusedKey]?.isMinimized
        ? windowNames[focusedKey]
        : null;

    const menuButton = (name, label, bold = false) => (
        <button
            type="button"
            className={`menu-title ${bold ? "font-bold" : ""} ${menu === name ? "menu-open" : ""}`}
            onClick={() => toggle(name)}
            onMouseEnter={() => menu && setMenu(name)}
        >
            {label}
        </button>
    );

    const item = (label, fn, hint = "") => (
        <button type="button" className="menu-item" onClick={run(fn)}>
            <span>{label}</span>
            {hint ? <span className="menu-hint">{hint}</span> : null}
        </button>
    );

    return (
        <nav ref={navRef}>
            <div className="menu-left">
                <div className="menu-wrap">
                    <button
                        type="button"
                        className={`menu-title ${menu === "apple" ? "menu-open" : ""}`}
                        aria-label="Apple menu"
                        onClick={() => toggle("apple")}
                        onMouseEnter={() => menu && setMenu("apple")}
                    >
                        <img src="/images/logo.svg" alt="" className="size-4" />
                    </button>
                    {menu === "apple" ? (
                        <div className="menu-dropdown">
                            {item("About This Mac", () => handleNav("about"))}
                            <hr />
                            {item("Spotlight Search…", () => system.setSpotlightOpen(true), "⌘Space")}
                            {item("Change Wallpaper", system.cycleWallpaper)}
                            <hr />
                            {item("Sleep", () => system.setPower("sleep"))}
                            {item("Restart…", () => window.location.reload())}
                            {item("Shut Down…", () => system.setPower("off"))}
                        </div>
                    ) : null}
                </div>

                <div className="menu-wrap">
                    {menuButton("app", frontmost ?? "Jakob MacFolio", true)}
                    {menu === "app" ? (
                        <div className="menu-dropdown">
                            {item("About Jakob", () => handleNav("about"))}
                            {item("Contact…", () => openWindow("contact"))}
                            <hr />
                            {item("Resume", () => openWindow("resume"))}
                            {item("szark.org ↗", () => window.open("https://szark.org", "_blank", "noopener,noreferrer"))}
                        </div>
                    ) : null}
                </div>

                <ul className="menu-links">
                    {navLinks.map(({ id, name, type }) => (
                        <li key={id}>
                            <button type="button" className="menu-title" onClick={() => handleNav(type)}>
                                {name}
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="menu-wrap">
                    {menuButton("window", "Window")}
                    {menu === "window" ? (
                        <div className="menu-dropdown">
                            {openWindows.length === 0 ? (
                                <p className="menu-empty">No open windows</p>
                            ) : (
                                openWindows.map(([key, win]) => (
                                    <div key={key} className="menu-window-row">
                                        <button
                                            type="button"
                                            className="menu-item flex-1"
                                            onClick={run(() => { if (win.isMinimized) openWindow(key); else focusWindow(key); })}
                                        >
                                            <span>{win.isMinimized ? "◇ " : "◆ "}{windowNames[key] ?? key}</span>
                                        </button>
                                        <button type="button" className="menu-mini" aria-label={`Minimize ${windowNames[key]}`} onClick={run(() => minimizeWindow(key))}>−</button>
                                        <button type="button" className="menu-mini" aria-label={`Close ${windowNames[key]}`} onClick={run(() => closeWindow(key))}>×</button>
                                    </div>
                                ))
                            )}
                        </div>
                    ) : null}
                </div>
            </div>

            <div className="menu-right">
                <div className="menu-wrap">
                    <button type="button" className={`menu-title ${menu === "wifi" ? "menu-open" : ""}`} aria-label="Wi-Fi" onClick={() => toggle("wifi")}>
                        <img src="/icons/wifi.svg" alt="" className="size-4" />
                    </button>
                    {menu === "wifi" ? (
                        <div className="menu-dropdown menu-panel">
                            <p className="panel-title">Wi-Fi</p>
                            <p className="panel-row"><span>Altenbeken-5G</span><span className="text-blue-600">✓ Connected</span></p>
                            <p className="panel-note">Signal excellent · This desktop runs entirely in your browser.</p>
                        </div>
                    ) : null}
                </div>

                <button
                    type="button"
                    className="menu-title"
                    aria-label="Spotlight Search"
                    onClick={() => system.setSpotlightOpen(true)}
                >
                    <img src="/icons/search.svg" alt="" className="size-4" />
                </button>

                <button
                    type="button"
                    className="menu-title"
                    aria-label="User — contact Jakob"
                    onClick={() => openWindow("contact")}
                >
                    <img src="/icons/user.svg" alt="" className="size-4" />
                </button>

                <div className="menu-wrap">
                    <button type="button" className={`menu-title ${menu === "control" ? "menu-open" : ""}`} aria-label="Control Center" onClick={() => toggle("control")}>
                        <img src="/icons/mode.svg" alt="" className="size-4" />
                    </button>
                    {menu === "control" ? (
                        <div className="menu-dropdown menu-panel control-center">
                            <p className="panel-title">Control Center</p>
                            <label className="cc-row">
                                <span>Wallpaper</span>
                                <button type="button" className="cc-button" onClick={system.cycleWallpaper}>
                                    {WALLPAPERS[system.wallpaper].name} ›
                                </button>
                            </label>
                            <label className="cc-row">
                                <span>Dock magnification</span>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={system.magnification}
                                    className={`cc-switch ${system.magnification ? "on" : ""}`}
                                    onClick={system.toggleMagnification}
                                />
                            </label>
                            <label className="cc-row">
                                <span>Dark glass</span>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={system.darkGlass}
                                    className={`cc-switch ${system.darkGlass ? "on" : ""}`}
                                    onClick={system.toggleDarkGlass}
                                />
                            </label>
                            <label className="cc-row">
                                <span>Brightness</span>
                                <input
                                    type="range"
                                    min="0.45"
                                    max="1"
                                    step="0.01"
                                    value={system.brightness}
                                    onChange={(e) => system.setBrightness(Number(e.target.value))}
                                    aria-label="Brightness"
                                />
                            </label>
                        </div>
                    ) : null}
                </div>

                <div className="menu-wrap">
                    <button type="button" className={`menu-title ${menu === "clock" ? "menu-open" : ""}`} onClick={() => toggle("clock")}>
                        <time>{now.format("ddd MMM D h:mm A")}</time>
                    </button>
                    {menu === "clock" ? (
                        <div className="menu-dropdown menu-panel calendar-panel">
                            <p className="panel-title">{now.format("dddd")}</p>
                            <p className="calendar-day">{now.format("D")}</p>
                            <p className="panel-note">{now.format("MMMM YYYY")} · {profile.location}</p>
                        </div>
                    ) : null}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
