# Real Weather

A weather web app built with React, TypeScript, Vite, and Material UI, powered by the OpenWeather API. Originally built with Create React App and migrated to Vite + TypeScript.

## Features

- **Current weather via geolocation:** Displays temperature, feels-like temperature, weather condition and icon, sunrise/sunset times, wind speed (km/h), and humidity.
- **24-hour forecast:** Horizontally scrollable view using the next 8 intervals (3-hour steps).
- **Multi-day daily forecast:** Groups forecast data by date to show daily min/max temperatures, humidity, and condition icon.
- **City search:** Search any city using the OpenWeather Geocoding API directly from the top bar.
- **Automatic dark/light theme:** Follows the system `prefers-color-scheme` preference via Material UI `ThemeProvider` and `CssBaseline`.
- **Loading & error states:** Displays a loading indicator and clear error alerts when geolocation is denied or a request fails.

## Tech Stack

- React & TypeScript
- Vite
- Material UI (`@mui/material`, `@mui/icons-material`)
- Axios
- OpenWeather API (`data/2.5/weather`, `data/2.5/forecast`, and `geo/1.0/direct`)

## Project Structure

```text
├── public/
│   └── sunny_icon.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── DailyForecastDetails.tsx
│   │   ├── Header.tsx
│   │   ├── Loader.tsx
│   │   ├── SearchByCity.tsx
│   │   └── Weather.tsx
│   ├── services/
│   │   └── weatherApi.ts
│   ├── types/
│   │   └── weather.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root (next to `package.json`) and add your OpenWeather API key:

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

Make sure `.env` is listed in `.gitignore`. If the dev server is already running, restart it after updating `.env`.

### 3. Run locally

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
npm run preview
```

## API Notes

- Uses OpenWeather's standard `data/2.5` endpoints (`/weather` and `/forecast`) instead of One Call (`3.0`/`4.0`), which requires a separate subscription.
- Because `2.5/weather` does not include UV index data, the UV index row renders `—` when unavailable.
- City names entered in search are converted to coordinates via `/geo/1.0/direct`.
- Because this is a client-side Vite app, `VITE_WEATHER_API_KEY` is bundled into the build output at build time.

## Deployment (Firebase Hosting)

Make sure `firebase.json` points `hosting.public` to `dist` (Vite's output directory) with a single-page app rewrite to `/index.html`, and ensure `.env` is present before building:

```bash
npm run build
firebase deploy --only hosting
```
