import type { MusicProvider } from "./MusicProvider";
import type { Track, TrendingOpts, GenreOpts, ProviderResult } from "../types/music";

export const openverseProvider: MusicProvider = {
  name: "openverse",
  async search({ query, limit = 20 }): Promise<ProviderResult<Track>> {
    const url = `https://api.openverse.org/v1/audio/?q=${encodeURIComponent(query)}&page_size=${limit}`;
    const r = await fetch(url); const d = await r.json();
    const items: Track[] = (d.results || []).map((t: any) => ({
      id: `openverse-${t.id}`,
      source: "openverse",
      title: t.title,
      artist: t.creator || "Unknown",
      duration: 0,
      coverUrl: t.thumbnail || "",
      streamUrl: t.url,
      license: t.license || "CC",
      sourceUrl: t.foreign_landing_url || t.url,
    }));
    return { items };
  },
  async getTrending({ limit = 20 }: TrendingOpts = {}): Promise<ProviderResult<Track>> {
    return this.search({ query: "music", limit });
  },
  async getByGenre({ genre, limit = 20 }: GenreOpts): Promise<ProviderResult<Track>> {
    return this.search({ query: genre, limit });
  },
  async getStreamUrl(): Promise<string> { return ""; },
};
