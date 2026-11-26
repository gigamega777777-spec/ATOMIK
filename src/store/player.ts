import { create } from "zustand";
import type { Track } from "../types/music";

interface PlayerState {
  queue: Track[];
  currentIndex: number;
  isPlaying: boolean;
  volume: number;
  shuffle: boolean;
  repeat: boolean;
  current: Track | null;
  setQueue: (tracks: Track[], startIndex?: number) => void;
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  setVolume: (v: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
}

export const usePlayer = create<PlayerState>((set, get) => ({
  queue: [],
  currentIndex: 0,
  isPlaying: false,
  volume: 1,
  shuffle: false,
  repeat: false,
  current: null,
  setQueue: (tracks, startIndex = 0) => set({ queue: tracks, currentIndex: startIndex, current: tracks[startIndex] ?? null, isPlaying: true }),
  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  next: () => {
    const { queue, currentIndex, shuffle, repeat } = get();
    if (!queue.length) return;
    let idx = shuffle ? Math.floor(Math.random() * queue.length) : currentIndex + 1;
    if (idx >= queue.length) { if (repeat) idx = 0; else { set({ isPlaying: false }); return; } }
    set({ currentIndex: idx, current: queue[idx], isPlaying: true });
  },
  prev: () => {
    const { queue, currentIndex } = get();
    if (!queue.length) return;
    const idx = (currentIndex - 1 + queue.length) % queue.length;
    set({ currentIndex: idx, current: queue[idx], isPlaying: true });
  },
  setVolume: (v) => set({ volume: v }),
  toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
  toggleRepeat: () => set((s) => ({ repeat: !s.repeat })),
}));
