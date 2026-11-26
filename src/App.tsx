import { useEffect, useRef, useState } from "react";
import { CATALOG, GENRES, ERAS, type Track, type Era } from "./data/tracks";
import { loadLocalTracks, saveLocalTrack } from "./lib/idb";
import { searchJamendo } from "./lib/jamendo";

type Section = "home" | "search" | "library";
type Status = "idle" | "downloading" | "done" | "error";

export default function App() {
  const [section, setSection] = useState<Section>("home");
  const [query, setQuery] = useState("");
  const [eraFilter, setEraFilter] = useState<Era | "all">("all");
  const [genreFilter, setGenreFilter] = useState<string>("all");
  const [localTracks, setLocalTracks] = useState<Track[]>([]);
  const [jamendoTracks, setJamendoTracks] = useState<Track[]>([]);
  const [current, setCurrent] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [toast, setToast] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadLocalTracks().then((ts) => setLocalTracks(ts as Track[])).catch(() => {});
  }, []);
  useEffect(() => {
    if (section !== "search" || !query.trim()) { setJamendoTracks([]); return; }
    const t = setTimeout(() => {
      searchJamendo(query).then((ts) => setJamendoTracks(ts as Track[])).catch((e) => setToast(String(e.message || e)));
    }, 500);
    return () => clearTimeout(t);
  }, [query, section]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => { setCurrentTime(a.currentTime); setProgress(a.duration ? a.currentTime / a.duration : 0); };
    const onMeta = () => setDuration(a.duration || 0);
    const onEnd = () => { if (repeat) { a.currentTime = 0; a.play(); } else next(); };
    const onErr = () => { setToast("Ошибка загрузки аудио"); setPlaying(false); };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);
    a.addEventListener("error", onErr);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
      a.removeEventListener("error", onErr);
    };
  }, [current, repeat]);

  useEffect(() => {
    if (current && audioRef.current) {
      const src = (current as any).blob ? URL.createObjectURL((current as any).blob) : current.url;
      audioRef.current.src = src;
      audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [current]);

  const allTracks = [...CATALOG, ...localTracks];

  const filtered = allTracks.filter((t) => {
    if (eraFilter !== "all" && t.era !== eraFilter) return false;
    if (genreFilter !== "all" && t.genre !== genreFilter) return false;
    if (query) {
      const q = query.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.artist.toLowerCase().includes(q) && !t.genre.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  function playTrack(t: Track) { setCurrent(t); }

  function togglePlay() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => {}); }
  }

  function next() {
    if (!current) return;
    const list = filtered.length ? filtered : allTracks;
    let idx = list.findIndex((t) => t.id === current.id);
    if (shuffle) idx = Math.floor(Math.random() * list.length);
    else idx = (idx + 1) % list.length;
    setCurrent(list[idx]);
  }

  function prev() {
    if (!current) return;
    const list = filtered.length ? filtered : allTracks;
    let idx = list.findIndex((t) => t.id === current.id);
    idx = (idx - 1 + list.length) % list.length;
    setCurrent(list[idx]);
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
    const a = audioRef.current;
    if (!a || !duration) return;
    const v = Number(e.target.value);
    a.currentTime = v * duration;
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    for (const file of Array.from(files)) {
      const id = `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const track: Track = {
        id,
        title: file.name.replace(/\.[^.]+$/, ""),
        artist: "Мой трек",
        album: "Локальные",
        year: new Date().getFullYear(),
        era: "modern",
        genre: "Local",
        duration: 0,
        cover: URL.createObjectURL(file),
        url: "",
      };
      (track as any).blob = file;
      await saveLocalTrack(track, file);
      setLocalTracks((prev) => [...prev, track]);
    }
    setToast("Треки загружены");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function download(t: Track) {
    setStatuses((s) => ({ ...s, [t.id]: "downloading" }));
    try {
      const src = (t as any).blob ? (t as any).blob : t.url;
      const res = await fetch(src);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${t.artist} - ${t.title}.mp3`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatuses((s) => ({ ...s, [t.id]: "done" }));
      setTimeout(() => setStatuses((s) => ({ ...s, [t.id]: "idle" })), 2000);
    } catch {
      setStatuses((s) => ({ ...s, [t.id]: "error" }));
      setToast("Не удалось скачать");
    }
  }

  function fmt(s: number) {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }

  const TrackCard = ({ t }: { t: Track }) => (
    <div className="card" onClick={() => playTrack(t)}>
      <img src={t.cover} alt={t.title} loading="lazy" />
      <div className="card-info">
        <div className="card-title">{t.title}</div>
        <div className="card-artist">{t.artist}</div>
      </div>
      <button className="dl-btn" onClick={(e) => { e.stopPropagation(); download(t); }}>
        {statuses[t.id] === "downloading" ? "…" : statuses[t.id] === "done" ? "✓" : "↓"}
      </button>
    </div>
  );

  return (
    <div className="app">
      <audio ref={audioRef} />
      <header className="header">
        <h1>ATOMIK</h1>
        <button className="upload-btn" onClick={() => fileInputRef.current?.click()}>+ Загрузить</button>
        <input ref={fileInputRef} type="file" accept="audio/mp3,audio/wav,audio/ogg,audio/m4a,audio/*" multiple hidden onChange={handleUpload} />
      </header>

      <main className="main">
        {section === "home" && (
          <>
            <div className="filters">
              <select value={eraFilter} onChange={(e) => setEraFilter(e.target.value as any)}>
                <option value="all">Все эпохи</option>
                {ERAS.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}
              </select>
              <select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}>
                <option value="all">Все жанры</option>
                {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="grid">
              {filtered.map((t) => <TrackCard key={t.id} t={t} />)}
            </div>
          </>
        )}
        {section === "search" && (
          <>
            <input className="search" placeholder="Поиск по названию, исполнителю, жанру…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <div className="grid">
              {filtered.map((t) => <TrackCard key={t.id} t={t} />)}
              {jamendoTracks.map((t) => <TrackCard key={t.id} t={t} />)}
            </div>
          </>
        )}
        {section === "library" && (
          <>
            <h2>Мои треки</h2>
            {localTracks.length === 0 && <p className="empty">Загрузите свой трек кнопкой «+ Загрузить»</p>}
            <div className="grid">
              {localTracks.map((t) => <TrackCard key={t.id} t={t} />)}
            </div>
            <h2 style={{ marginTop: 24 }}>Все треки</h2>
            <div className="grid">
              {CATALOG.slice(0, 12).map((t) => <TrackCard key={t.id} t={t} />)}
            </div>
          </>
        )}
      </main>

      {current && (
        <div className="minip" onClick={() => setExpanded(true)}>
          <img src={current.cover} alt="" />
          <div className="minip-info">
            <div className="minip-title">{current.title}</div>
            <div className="minip-artist">{current.artist}</div>
          </div>
          <button onClick={(e) => { e.stopPropagation(); togglePlay(); }}>{playing ? "❚❚" : "▶"}</button>
          <button onClick={(e) => { e.stopPropagation(); next(); }}>⏭</button>
        </div>
      )}

      {expanded && current && (
        <div className="fullp">
          <button className="close" onClick={() => setExpanded(false)}>✕</button>
          <img className="cover-big" src={current.cover} alt="" />
          <h2>{current.title}</h2>
          <p>{current.artist}</p>
          <input type="range" min={0} max={1} step={0.001} value={progress} onChange={seek} className="seek" />
          <div className="times"><span>{fmt(currentTime)}</span><span>{fmt(duration)}</span></div>
          <div className="controls">
            <button onClick={() => setShuffle((s) => !s)} className={shuffle ? "active" : ""}>🔀</button>
            <button onClick={prev}>⏮</button>
            <button className="playbig" onClick={togglePlay}>{playing ? "❚❚" : "▶"}</button>
            <button onClick={next}>⏭</button>
            <button onClick={() => setRepeat((r) => !r)} className={repeat ? "active" : ""}>🔁</button>
          </div>
        </div>
      )}

      <nav className="nav">
        <button className={section === "home" ? "active" : ""} onClick={() => setSection("home")}>Главная</button>
        <button className={section === "search" ? "active" : ""} onClick={() => setSection("search")}>Поиск</button>
        <button className={section === "library" ? "active" : ""} onClick={() => setSection("library")}>Медиатека</button>
      </nav>

      {toast && <div className="toast" onClick={() => setToast(null)}>{toast}</div>}
    </div>
  );
}
