import { Outlet, NavLink } from "react-router-dom";
import PlayerBar from "../components/PlayerBar";

export default function Layout() {
  return (
    <div className="flex h-screen bg-black text-white">
      <aside className="w-60 bg-zinc-950 p-4 hidden md:block">
        <h1 className="text-green-500 font-bold text-xl mb-6">ATOMIK</h1>
        <nav className="flex flex-col gap-2">
          <NavLink to="/" className="hover:text-green-400">Главная</NavLink>
          <NavLink to="/search" className="hover:text-green-400">Поиск</NavLink>
          <NavLink to="/library" className="hover:text-green-400">Медиатека</NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>
      <PlayerBar />
    </div>
  );
}
