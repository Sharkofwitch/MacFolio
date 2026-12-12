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

        // Cascade + clamp run BEFORE the open animation is created.
        // Previously the animation tween captured x/y first and then
        // re-rendered its cached transform on every tick, silently
        // overwriting the cascade/clamp offsets — that is how the
        // Gallery ended up clipped above the menu bar despite the
        // clamp. Declared first, this layout effect settles the
        // final position and the tween captures it as-is.
        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            // "" (not "block"): window CSS owns the display mode
            // (flex column with fixed header + scrolling body).
            // Forcing block here broke that structure.
            el.style.display = isOpen && !isMinimized ? "" : "none";
            // Cascade: each window opens offset from the last so title
            // bars never stack exactly on top of each other.
            if (isOpen && !el.dataset.cascaded) {
                el.dataset.cascaded = "1";
                const order = ["finder", "safari", "photos", "contact", "terminal", "resume", "txtfile", "imgfile"];
                const step = Math.max(0, order.indexOf(windowKey)) % 5;
                if (step > 0) gsap.set(el, { x: step * 28, y: step * 22 });
            }
            // Clamp into the usable desktop: never above the menu
            // bar, never under the dock, whatever the cascade or a
            // previous drag left behind.
            if (isOpen && !isMinimized && !isMaximized) {
                const rect = el.getBoundingClientRect();
                const menuBar = 48;
                const dockTop = window.innerHeight - 96;
                let dy = 0;
                if (rect.top < menuBar) dy = menuBar - rect.top;
                else if (rect.bottom > dockTop && rect.height < dockTop - menuBar) dy = dockTop - rect.bottom;
                if (dy !== 0) gsap.set(el, { y: `+=${dy}` });
            }
        }, [isOpen, isMinimized, isMaximized, windowKey]);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen || isMinimized) return;
            // Scale/opacity only: relative y offsets could accumulate
            // across open/minimize cycles and drift the window up
            // under the menu bar. No clearProps: clearing "scale"
            // can drop the whole inline transform, cascade/clamp
            // offsets included; ending at scale 1 / opacity 1 is
            // already the resting state.
            gsap.fromTo(
                el,
                { scale: 0.94, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out" },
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
