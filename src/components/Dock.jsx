import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import { dockApps, locations, webApps } from "#constants";
import useLocationStore from "#store/location";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import useSystemStore from "#store/system";
import useWindowStore from "#store/window";
import AppIcon from "./AppIcon";

// Dock = apps: window apps, then website apps, then Archive —
// separated like a real macOS Dock. Magnification is the original
// Gaussian falloff; Control Center can switch it off.
const Dock = () => {
    const { openWindow, windows } = useWindowStore();
    const { setActiveLocation } = useLocationStore();
    const dockRef = useRef(null);

    useGSAP(() => {
        const dock = dockRef.current;
        if (!dock) return;
        const icons = dock.querySelectorAll(".dock-icon");

        const animateIcons = (mouseX) => {
            const { left } = dock.getBoundingClientRect();
            icons.forEach((icon) => {
                const { left: iconLeft, width } = icon.getBoundingClientRect();
                const center = iconLeft - left + width / 2;
                const distance = Math.abs(mouseX - center);
                const intensity = Math.exp(-(distance ** 2.5) / 20000);
                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease: "power1.out",
                });
            });
        };

        const resetIcons = () =>
            icons.forEach((icon) =>
                gsap.to(icon, { scale: 1, y: 0, duration: 0.3, ease: "power1.out" }),
            );

        const handleMouseMove = (e) => {
            if (!useSystemStore.getState().magnification) return;
            const { left } = dock.getBoundingClientRect();
            animateIcons(e.clientX - left);
        };

        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", resetIcons);
        return () => {
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", resetIcons);
        };
    }, []);

    const bounce = (e) => {
        gsap.fromTo(
            e.currentTarget,
            { y: 0 },
            { y: -18, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" },
        );
    };

    const openApp = (app, e) => {
        bounce(e);
        if (app.id === "finder") setActiveLocation(locations.work);
        openWindow(app.id);
    };

    return (
        <section id="dock">
            <div ref={dockRef} className="dock-container">
                {dockApps.map((app) => (
                    <div key={app.id} className="relative flex justify-center">
                        <button
                            type="button"
                            className="dock-icon"
                            aria-label={app.name}
                            data-tooltip-id="dock-tooltip"
                            data-tooltip-content={app.name}
                            data-tooltip-delay-show={150}
                            onClick={(e) => openApp(app, e)}
                        >
                            <img src={`/images/${app.icon}`} alt={app.name} loading="lazy" />
                        </button>
                        {windows[app.id]?.isOpen ? <span className="dock-dot" /> : null}
                    </div>
                ))}

                <span className="dock-separator" aria-hidden="true" />

                {webApps.map((app) => (
                    <div key={app.id} className="relative flex justify-center">
                        <button
                            type="button"
                            className="dock-icon"
                            aria-label={`${app.name} (website)`}
                            data-tooltip-id="dock-tooltip"
                            data-tooltip-content={app.name}
                            data-tooltip-delay-show={150}
                            onClick={(e) => {
                                bounce(e);
                                window.open(app.href, "_blank", "noopener,noreferrer");
                            }}
                        >
                            <AppIcon app={app} className="dock-web-icon" />
                        </button>
                    </div>
                ))}

                <span className="dock-separator" aria-hidden="true" />

                <div className="relative flex justify-center">
                    <button
                        type="button"
                        className="dock-icon"
                        aria-label="Archive"
                        data-tooltip-id="dock-tooltip"
                        data-tooltip-content="Archive"
                        data-tooltip-delay-show={150}
                        onClick={(e) => {
                            bounce(e);
                            setActiveLocation(locations.trash);
                            openWindow("finder");
                        }}
                    >
                        <img src="/images/trash.png" alt="Archive" loading="lazy" />
                    </button>
                    {/* No running dot: Archive is a Finder location,
                        not its own app — the Finder dot covers it. */}
                </div>

                <Tooltip id="dock-tooltip" place="top" className="tooltip" />
            </div>
        </section>
    );
};

export default Dock;
