# ATOMIK — Spotify-клон (React 18 + TS + Vite)

## Запуск
npm install
npm run dev          # фронтенд
node server/index.ts # прокси (опционально)

## Ключи
Jamendo: https://devportal.jamendo.com → Client ID → .env
Audius/Openverse/Archive/ccMixter — без ключей.

## Ограничения
- Полный стриминг зависит от доступности источников.
- MusicBrainz rate limit 1 req/sec (кэш в IndexedDB).
- Временные деплои Vercel живут 60 минут.
