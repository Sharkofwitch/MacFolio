import { create } from "zustand";

// Desktop-wide settings the menu bar, Control Center, Dock and
// context menu all share: wallpaper variant, dock magnification,
// dark glass, screen brightness, Spotlight and sleep/shutdown.
export const WALLPAPERS = [
  { id: "sonoma", name: "Sonoma", filter: "none" },
  { id: "dusk", name: "Dusk", filter: "hue-rotate(-32deg) saturate(1.15) brightness(0.92)" },
  { id: "mono", name: "Mono", filter: "grayscale(0.85) contrast(1.05) brightness(0.95)" },
  { id: "aurora", name: "Aurora", filter: "hue-rotate(58deg) saturate(1.25)" },
];

const useSystemStore = create((set) => ({
  wallpaper: 0,
  magnification: true,
  darkGlass: false,
  brightness: 1,
  spotlightOpen: false,
  power: "on", // "on" | "sleep" | "off"

  cycleWallpaper: () =>
    set((state) => ({ wallpaper: (state.wallpaper + 1) % WALLPAPERS.length })),
  setWallpaper: (index) => set({ wallpaper: index }),
  toggleMagnification: () => set((state) => ({ magnification: !state.magnification })),
  toggleDarkGlass: () => set((state) => ({ darkGlass: !state.darkGlass })),
  setBrightness: (value) => set({ brightness: value }),
  setSpotlightOpen: (open) => set({ spotlightOpen: open }),
  setPower: (power) => set({ power }),
}));

export default useSystemStore;
