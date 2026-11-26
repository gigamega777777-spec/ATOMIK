import type { MusicProvider } from "./MusicProvider";
import type { Track, TrendingOpts, GenreOpts, ProviderResult } from "../types/music";

const CLIENT_ID = import.meta.env.VITE_JAMENDO_CLIENT_ID || "";

export const jamendoProvider: MusicProvider = {
  name: "jamendo",
  async search({ query, limit = 20 }): Promise<ProviderResult<Track>> {
    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=${limit}&search=${encodeURIComponent(query)}&audioformat=mp32`;
    const r = await fetch(url); const d = await r.json();
    const items: Track[] = (d.results || []).map((t: any) => ({
      id: `jamendo-${t.id}`, source: "jamendo", title: t.name, artist: t.artist_name,
      album: t.album_name, duration: t.duration, coverUrl: t.image,
      streamUrl: t.audio, license: t.license_ccurl || "CC", sourceUrl: t.shareurl,
    }));
    return { items };
  },
  async getTrending({ limit = 20 }: TrendingOpts = {}): Promise<ProviderResult<Track>> {
    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=${limit}&order=popularity_total&audioformat=mp32`;
    const r = await fetch(url); const d = await r.json();
    const items: Track[] = (d.results || []).map((t: any) => ({
      id: `jamendo-${t.id}`, source: "jamendo", title: t.name, artist: t.artist_name,
      album: t.album_name, duration: t.duration, coverUrl: t.image,
      streamUrl: t.audio, license: t.license_ccurl || "CC", sourceUrl: t.shareurl,
    }));
    return { items };
  },
  async getByGenre({ genre, limit = 20 }: GenreOpts): Promise<ProviderResult<Track>> {
    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=${limit}&tags=${encodeURIComponent(genre)}&audioformat=mp32`;
    const r = await fetch(url); const d = await r.json();
    const items: Track[] = (d.results || []).map((t: any) => ({
      id: `jamendo-${t.id}`, source: "jamendo", title: t.name, artist: t.artist_name,
      album: t.album_name, duration: t.duration, coverUrl: t.image,
      streamUrl: t.audio, license: t.license_ccurl || "CC", sourceUrl: t.shareurl,
    }));
    return { items };
  },
  async getStreamUrl(trackId: string): Promise<string> {
    return `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&id=${trackId.replace("jamendo-", "")}`;
  },
};
