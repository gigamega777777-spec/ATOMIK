export type MusicSource = "audius" | "jamendo" | "archive" | "ccmixter" | "openverse";

export interface Track {
  id: string;
  source: MusicSource;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  coverUrl: string;
  streamUrl: string;
  license: string;
  sourceUrl: string;
}

export interface Artist { id: string; name: string; coverUrl?: string; }
export interface Playlist { id: string; name: string; trackIds: string[]; createdAt: number; }
export interface ProviderResult<T> { items: T[]; nextCursor?: string; }
export interface SearchOpts { query: string; limit?: number; cursor?: string; }
export interface TrendingOpts { genre?: string; limit?: number; }
export interface GenreOpts { genre: string; limit?: number; cursor?: string; }
