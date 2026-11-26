const CLIENT_ID = (import.meta as any).env?.VITE_JAMENDO_CLIENT_ID || "";

export async function searchJamendo(q: string, limit = 20) {
  if (!CLIENT_ID) throw new Error("Укажите VITE_JAMENDO_CLIENT_ID в .env");
  const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=${limit}&search=${encodeURIComponent(q)}&audioformat=mp32&include=musicinfo`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.headers?.status !== "success") throw new Error(data.headers?.error_message || "Jamendo error");
  return (data.results || []).map((t: any) => ({
    id: `jamendo-${t.id}`,
    title: t.name,
    artist: t.artist_name,
    album: t.album_name,
    year: t.releasedate ? Number(t.releasedate.slice(0,4)) : new Date().getFullYear(),
    era: (t.releasedate && Number(t.releasedate.slice(0,4)) < 2010) ? "classic" : "modern",
    genre: (t.musicinfo?.tags?.genres?.[0]) || "Unknown",
    duration: t.duration,
    cover: t.image,
    url: t.audio,
    tags: ["jamendo"],
    downloadUrl: t.audiodownload,
  }));
}
