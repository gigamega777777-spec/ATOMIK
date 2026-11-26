import type { MusicProvider } from "./MusicProvider";
import type { Track, TrendingOpts, GenreOpts, ProviderResult } from "../types/music";

const BASE = "https://api.audius.co/v1";

export const audiusProvider: MusicProvider = {
  name: "audius",
  async search({ query, limit = 20 }): Promise<ProviderResult<Track>> {
    const r = await fetch(`${BASE}/tracks/search?query=${encodeURIComponent(query)}&limit=${limit}`);
    const d = await r.json();
    const items: Track[] = (d.data || []).map((t: any) => ({
      id: `audius-${t.id}`,
      source: "audius",
      title: t.title,
      artist: t.user?.name || "Unknown",
      album: t.album?.title,
      duration: Math.round((t.duration || 0)),
      coverUrl: t.artwork?.["480x480"] || t.artwork?.["150x150"] || "",
      streamUrl: `${BASE}/tracks/${t.id}/stream`,
      license: "Audius (artist-uploaded)",
      sourceUrl: `https://audius.co/${t.user?.handle}/${t.id}`,
    }));
    return { items };
  },
  async getTrending({ limit = 20 }: TrendingOpts = {}): Promise<ProviderResult<Track>> {
    const r = await fetch(`${BASE}/tracks/trending?limit=${limit}`);
    const d = await r.json();
    const items: Track[] = (d.data || []).map((t: any) => ({
      id: `audius-${t.id}`,
      source: "audius",
      title: t.title,
      artist: t.user?.name || "Unknown",
      album: t.album?.title,
      duration: Math.round(t.duration || 0),
      coverUrl: t.artwork?.["480x480"] || "",
      streamUrl: `${BASE}/tracks/${t.id}/stream`,
      license: "Audius (artist-uploaded)",
      sourceUrl: `https://audius.co/${t.user?.handle}/${t.id}`,
    }));
    return { items };
  },
  async getByGenre({ genre, limit = 20 }: GenreOpts): Promise<ProviderResult<Track>> {
    return this.search({ query: genre, limit });
  },
  async getStreamUrl(trackId: string): Promise<string> {
    return `${BASE}/tracks/${trackId.replace("audius-", "")}/stream`;
  },
};
