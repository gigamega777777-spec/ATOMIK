import { openDB } from "idb";
import type { Track, Playlist } from "../types/music";

const dbPromise = openDB("atomik", 1, {
  upgrade(db) {
    db.createObjectStore("likes", { keyPath: "id" });
    db.createObjectStore("playlists", { keyPath: "id" });
    db.createObjectStore("history", { keyPath: "id", autoIncrement: true });
    db.createObjectStore("cache", { keyPath: "key" });
  },
});

export const db = {
  async like(track: Track) { const d = await dbPromise; await d.put("likes", track); },
  async unlike(id: string) { const d = await dbPromise; await d.delete("likes", id); },
  async likes(): Promise<Track[]> { const d = await dbPromise; return d.getAll("likes"); },
  async savePlaylist(p: Playlist) { const d = await dbPromise; await d.put("playlists", p); },
  async playlists(): Promise<Playlist[]> { const d = await dbPromise; return d.getAll("playlists"); },
  async deletePlaylist(id: string) { const d = await dbPromise; await d.delete("playlists", id); },
  async pushHistory(track: Track) { const d = await dbPromise; await d.add("history", { ...track, playedAt: Date.now() }); },
  async history(): Promise<(Track & { playedAt: number })[]> { const d = await dbPromise; return d.getAll("history"); },
};
