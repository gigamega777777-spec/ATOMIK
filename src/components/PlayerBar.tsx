import { usePlayer } from "../store/player";
import { useEffect, useRef } from "react";

export default function PlayerBar() {
  const { current, isPlaying, play, pause, next, prev, volume, setVolume } = usePlayer();
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const a = audioRef.current;
    if (!a || !current) return;
    a.src = current.streamUrl;
    if (isPlaying) a.play().catch(() => {});
    else a.pause();
  }, [current, isPlaying]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  if (!current) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-3 flex items-center gap-3">
      <audio ref={audioRef} onEnded={() => next()} />
      <img src={current.coverUrl} alt="" className="w-12 h-12 rounded" />
      <div className="flex-1 min-w-0">
        <div className="truncate font-semibold">{current.title}</div>
        <div className="truncate text-sm text-zinc-400">{current.artist}</div>
      </div>
      <button onClick={prev}>⏮</button>
      <button onClick={isPlaying ? pause : play}>{isPlaying ? "❚❚" : "▶"}</button>
      <button onClick={next}>⏭</button>
      <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
    </div>
  );
}
