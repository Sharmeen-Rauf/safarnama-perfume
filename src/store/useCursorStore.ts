import { create } from "zustand";

export type CursorMode = "default" | "hover" | "view" | "explore" | "drag" | "add";

interface CursorState {
  cursorText: string;
  cursorMode: CursorMode;
  setCursor: (mode: CursorMode, text?: string) => void;
  resetCursor: () => void;
}

export const useCursorStore = create<CursorState>((set) => ({
  cursorText: "",
  cursorMode: "default",
  setCursor: (mode, text = "") => set({ cursorMode: mode, cursorText: text }),
  resetCursor: () => set({ cursorMode: "default", cursorText: "" }),
}));
