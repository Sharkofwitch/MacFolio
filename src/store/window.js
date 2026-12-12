import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useWindowStore = create(
    immer((set) => ({
        windows: WINDOW_CONFIG,
        nextZIndex: INITIAL_Z_INDEX + 1,
        focusedKey: null,

        openWindow: (windowKey, data = null) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isOpen = true;
                win.isMinimized = false;
                win.zIndex = state.nextZIndex++;
                win.data = data ?? win.data;
                state.focusedKey = windowKey;
            }),

        closeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isOpen = false;
                win.isMinimized = false;
                win.isMaximized = false;
                win.zIndex = INITIAL_Z_INDEX;
                win.data = null;
                if (state.focusedKey === windowKey) state.focusedKey = null;
            }),

        minimizeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (win) win.isMinimized = true;
            }),

        toggleMaximizeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return;
                win.isMaximized = !win.isMaximized;
                win.zIndex = state.nextZIndex++;
                state.focusedKey = windowKey;
            }),

        focusWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (win && win.isOpen && !win.isMinimized) {
                    win.zIndex = state.nextZIndex++;
                    state.focusedKey = windowKey;
                }
            }),
    })),
);

export default useWindowStore;
