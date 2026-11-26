import type { Track, SearchOpts, TrendingOpts, GenreOpts, ProviderResult } from "../types/music";

export interface MusicProvider {
  name: string;
  search(opts: SearchOpts): Promise<ProviderResult<Track>>;
  getTrending(opts?: TrendingOpts): Promise<ProviderResult<Track>>;
  getByGenre(opts: GenreOpts): Promise<ProviderResult<Track>>;
  getStreamUrl(trackId: string): Promise<string>;
}
