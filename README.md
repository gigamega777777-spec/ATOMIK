# ATOMIK — музыкальное веб-приложение

## Запуск
npm install
npm run dev

## Сборка APK (Capacitor)
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init ATOMIK com.atomik.music --web-dir dist
npx cap add android
npx cap sync
npx cap open android
# затем в Android Studio: Build > Build APK(s)

## Добавление треков в каталог
Редактируйте src/data/tracks.ts — массив CATALOG. Поля: id, title, artist, album, year, era (modern/classic), genre, duration, cover (URL), url (audio URL), tags.

## Локальные треки
Хранятся в IndexedDB (аудио-блобы + метаданные), сохраняются между перезапусками.
