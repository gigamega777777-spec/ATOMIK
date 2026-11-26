export type Era = "modern" | "classic";
export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: number;
  era: Era;
  genre: string;
  duration: number;
  cover: string;
  url: string;
  tags?: string[];
};

const cover = (seed: string) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/300/300`;

const audio = (i: number) =>
  `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(i % 16) + 1}.mp3`;

const modernArtists = [
  "The Weeknd", "Dua Lipa", "Drake", "Billie Eilish", "Bad Bunny",
  "Taylor Swift", "Ed Sheeran", "Olivia Rodrigo", "Harry Styles", "SZA",
];
const classicArtists = [
  "Queen", "Michael Jackson", "The Beatles", "Nirvana", "Pink Floyd",
  "Led Zeppelin", "David Bowie", "Elvis Presley", "ABBA", "Madonna",
];

const genres = ["Pop", "Rock", "Hip-Hop", "R&B", "Electronic", "Jazz"];

let id = 1;
const tracks: Track[] = [];

for (let i = 0; i < 30; i++) {
  const artist = modernArtists[i % modernArtists.length];
  tracks.push({
    id: `m${id++}`,
    title: `${artist} Hit ${i + 1}`,
    artist,
    album: `${artist} Album`,
    year: 2018 + (i % 7),
    era: "modern",
    genre: genres[i % genres.length],
    duration: 180 + (i * 13) % 120,
    cover: cover(`modern-${i}`),
    url: audio(i),
    tags: ["modern", "hit"],
  });
}

for (let i = 0; i < 25; i++) {
  const artist = classicArtists[i % classicArtists.length];
  tracks.push({
    id: `c${id++}`,
    title: `${artist} Classic ${i + 1}`,
    artist,
    album: `${artist} Greatest`,
    year: 1965 + (i * 3) % 40,
    era: "classic",
    genre: genres[(i + 2) % genres.length],
    duration: 200 + (i * 11) % 150,
    cover: cover(`classic-${i}`),
    url: audio(i + 5),
    tags: ["classic", "legend"],
  });
}

export const CATALOG: Track[] = tracks;
export const GENRES = genres;
export const ERAS: { id: Era; label: string }[] = [
  { id: "modern", label: "Современные" },
  { id: "classic", label: "Классика / Старые" },
];
