import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import { dockApps, locations } from "#constants";
import useLocationStore from "#store/location";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import useWindowStore from "#store/window";

const Dock = () => {
    const { openWindow, closeWindow, windows } = useWindowStore();
    const { setActiveLocation } = useLocationStore();
    const dockRef = useRef(null);

    useGSAP(() => {
        const dock = dockRef.current;
        if(!dock) return;

        const icons = dock.querySelectorAll(".dock-icon");

        const animateIcons = (mouseX) => {
            const {left} = dock.getBoundingClientRect();

            icons.forEach((icon) =>{
                const {left: iconLeft, width} = icon.getBoundingClientRect();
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
        
        const handleMouseMove = (e) => {
            const { left } = dock.getBoundingClientRect();

            animateIcons(e.clientX - left);
        };

        const resetIcons = () =>
            icons.forEach((icon) => 
                gsap.to(icon, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "power1.out",
                }),
            );
        dock.addEventListener('mousemove', handleMouseMove);
        dock.addEventListener('mouseleave', resetIcons);

        return () => {
            dock.removeEventListener('mousemove', handleMouseMove);
            dock.removeEventListener('mouseleave', resetIcons);
        }
    }, []);

    const toggleApp = (app) => {
        if (!app.canOpen) return;
        if (app.action === "archive") {
            setActiveLocation(locations.trash);
            openWindow("finder");
            return;
        }
        const win = windows[app.id];
        if (!win) return;
        if (win.isOpen && !win.isMinimized) {
            closeWindow(app.id);
        } else {
            openWindow(app.id);
        }
    };

    return (
        <section id="dock">
            <div ref={dockRef} className="dock-container">
                {dockApps.map(({ id, name, icon, canOpen, action }) => (
                    <div key={id} className="relative flex justify-center">
                        {action === "archive" ? <span className="dock-separator" aria-hidden="true" /> : null}
                        <button
                            type="button"
                            className="dock-icon"
                            aria-label={name}
                            data-tooltip-id="dock-tooltip"
                            data-tooltip-content={name}
                            data-tooltip-delay-show={150}
                            disabled={!canOpen}
                            onClick={() => toggleApp({ id, canOpen, action })}
                        >
                            <img
                                src={`/images/${icon}`}
                                alt={name}
                                loading="lazy"
                                className={canOpen ? "" : "opacity-60"}
                            />
                        </button>
                        {windows[id]?.isOpen ? <span className="dock-dot" /> : null}
                    </div>
                ))}

                <Tooltip id="dock-tooltip" place="top" className="tooltip"/>
            </div>
        </section>
    );
};
 
export default Dock;