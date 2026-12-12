import useWindowStore from "#store/window";
import gsap from "gsap";

// Traffic lights with macOS behaviour: glyphs appear on hover of the
// group, inactive windows show grey lights, close/minimize animate
// before the state change lands.
const WindowControls = ({ target }) => {
    const { closeWindow, minimizeWindow, toggleMaximizeWindow, focusedKey } = useWindowStore();
    const inactive = focusedKey !== target;

    const animateOut = (kind) => {
        const el = document.getElementById(target);
        if (!el) {
            (kind === "close" ? closeWindow : minimizeWindow)(target);
            return;
        }
        gsap.to(el, {
            scale: kind === "close" ? 0.94 : 0.6,
            opacity: 0,
            duration: kind === "close" ? 0.16 : 0.34,
            ease: "power2.in",
            onComplete: () => {
                (kind === "close" ? closeWindow : minimizeWindow)(target);
                gsap.set(el, { clearProps: "scale,opacity" });
            },
        });
    };

    return (
        <div id="window-controls" className={inactive ? "inactive" : ""}>
            <button type="button" className="close" aria-label="Close window" onClick={() => animateOut("close")}>
                <span aria-hidden="true">×</span>
            </button>
            <button type="button" className="minimize" aria-label="Minimize window" onClick={() => animateOut("minimize")}>
                <span aria-hidden="true">−</span>
            </button>
            <button type="button" className="maximize" aria-label="Zoom window" onClick={() => toggleMaximizeWindow(target)}>
                <span aria-hidden="true">+</span>
            </button>
        </div>
    );
};

export default WindowControls;
