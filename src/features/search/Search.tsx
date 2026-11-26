import { useState } from "react";
import { useSearchTracks } from "../../hooks/useTracks";
import { usePlayer } from "../../store/player";

export default function Search() {
  const [q, setQ] = useState("");
  const { data, isLoading } = useSearchTracks(q);
  const { setQueue } = usePlayer();
  return (
    <div className="p-6">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск..." className="w-full p-2 rounded bg-zinc-800 mb-4" />
      {isLoading && <div>Загрузка...</div>}
      <ul className="space-y-2">
        {(data || []).map((t, i) => (
          <li key={t.id} className="flex items-center gap-3 cursor-pointer hover:bg-zinc-800 p-2 rounded" onClick={() => setQueue(data!, i)}>
            <img src={t.coverUrl} alt="" className="w-10 h-10 rounded" />
            <div className="flex-1 min-w-0">
              <div className="truncate">{t.title}</div>
              <div className="truncate text-sm text-zinc-400">{t.artist} · {t.license}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
