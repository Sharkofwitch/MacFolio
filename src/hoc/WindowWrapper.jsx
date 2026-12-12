import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useEffect, useLayoutEffect, useRef } from "react";

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, toggleMaximizeWindow, windows } = useWindowStore();
        const { isOpen = false, isMinimized = false, isMaximized = false, zIndex = 0 } = windows[windowKey] ?? {};
        const ref = useRef(null);
        const dragRef = useRef(null);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen || isMinimized) return;
            gsap.fromTo(
                el,
                { scale: 0.92, opacity: 0, y: "+=24" },
                { scale: 1, opacity: 1, y: "-=24", duration: 0.35, ease: "power3.out", clearProps: "scale,opacity" },
            );
        }, [isOpen, isMinimized]);

        useGSAP(() => {
            const el = ref.current;
            if (!el) return;
            const header = el.querySelector("#window-header");
            const [instance] = Draggable.create(el, {
                trigger: header ?? el,
                bounds: "main",
                edgeResistance: 0.65,
                onPress: () => focusWindow(windowKey),
            });
            dragRef.current = instance;
            return () => instance.kill();
        }, []);

        useEffect(() => {
            const el = ref.current;
            const drag = dragRef.current;
            if (!el || !drag) return;
            if (isMaximized) {
                drag.disable();
                gsap.set(el, { clearProps: "transform" });
            } else {
                drag.enable();
            }
        }, [isMaximized]);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            el.style.display = isOpen && !isMinimized ? "block" : "none";
            // Cascade: each window opens offset from the last so title
            // bars never stack exactly on top of each other.
            if (isOpen && !el.dataset.cascaded) {
                el.dataset.cascaded = "1";
                const order = ["finder", "safari", "photos", "contact", "terminal", "resume", "txtfile", "imgfile"];
                const step = Math.max(0, order.indexOf(windowKey)) % 5;
                if (step > 0) gsap.set(el, { x: step * 28, y: step * 22 });
            }
        }, [isOpen, isMinimized, windowKey]);

        return (
            <section
                id={windowKey}
                ref={ref}
                style={{ zIndex }}
                className={isMaximized ? "absolute window-maximized" : "absolute"}
                onMouseDown={() => focusWindow(windowKey)}
                onDoubleClick={(e) => {
                    if (e.target.closest("#window-header") && !e.target.closest("button, input, a")) {
                        toggleMaximizeWindow(windowKey);
                    }
                }}
            >
                <Component {...props} />
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;
    return Wrapped;
};

export default WindowWrapper;
