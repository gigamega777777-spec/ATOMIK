import type { MusicProvider } from "./MusicProvider";
import type { Track, TrendingOpts, GenreOpts, ProviderResult } from "../types/music";

export const internetArchiveProvider: MusicProvider = {
  name: "archive",
  async search({ query, limit = 20 }): Promise<ProviderResult<Track>> {
    const q = `collection:(audio OR etree OR netlabels) AND (${query})`;
    const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier,title,creator&rows=${limit}&output=json`;
    const r = await fetch(url); const d = await r.json();
    const docs = d.response?.docs || [];
    const items: Track[] = docs.map((x: any) => ({
      id: `archive-${x.identifier}`,
      source: "archive",
      title: x.title || x.identifier,
      artist: x.creator || "Unknown",
      duration: 0,
      coverUrl: `https://archive.org/services/img/${x.identifier}`,
      streamUrl: `https://archive.org/download/${x.identifier}/${x.identifier}.mp3`,
      license: "Various (check item)",
      sourceUrl: `https://archive.org/details/${x.identifier}`,
    }));
    return { items };
  },
  async getTrending({ limit = 20 }: TrendingOpts = {}): Promise<ProviderResult<Track>> {
    return this.search({ query: "audio", limit });
  },
  async getByGenre({ genre, limit = 20 }: GenreOpts): Promise<ProviderResult<Track>> {
    return this.search({ query: genre, limit });
  },
  async getStreamUrl(trackId: string): Promise<string> {
    const id = trackId.replace("archive-", "");
    return `https://archive.org/download/${id}/${id}.mp3`;
  },
};
