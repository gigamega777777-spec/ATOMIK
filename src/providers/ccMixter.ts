import type { MusicProvider } from "./MusicProvider";
import type { Track, TrendingOpts, GenreOpts, ProviderResult } from "../types/music";

export const ccMixterProvider: MusicProvider = {
  name: "ccmixter",
  async search({ query, limit = 20 }): Promise<ProviderResult<Track>> {
    const url = `https://ccmixter.org/api/query?tags=${encodeURIComponent(query)}&limit=${limit}&format=json`;
    const r = await fetch(url); const d = await r.json();
    const items: Track[] = (Array.isArray(d) ? d : []).map((t: any) => ({
      id: `ccmixter-${t.upload_id || t.id}`,
      source: "ccmixter",
      title: t.upload_name || t.name,
      artist: t.user_name || "Unknown",
      duration: t.length_seconds || 0,
      coverUrl: t.artwork_url || "",
      streamUrl: t.download_url || t.files?.[0]?.download_url || "",
      license: t.license_name || "CC",
      sourceUrl: t.page_url || "https://ccmixter.org",
    }));
    return { items };
  },
  async getTrending({ limit = 20 }: TrendingOpts = {}): Promise<ProviderResult<Track>> {
    return this.search({ query: "pop", limit });
  },
  async getByGenre({ genre, limit = 20 }: GenreOpts): Promise<ProviderResult<Track>> {
    return this.search({ query: genre, limit });
  },
  async getStreamUrl(): Promise<string> { return ""; },
};
