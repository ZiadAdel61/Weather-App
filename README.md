# 🌤️ Weather App Dashboard

A modern, responsive, and real-time Weather Dashboard built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. This dashboard allows users to search for cities worldwide, view current weather statistics, add multiple cities to a dynamic grid, and receive live background weather updates.

---

## ✨ Features

- **🌐 Global City Search**: Search for any city worldwide using the **Open-Meteo Geocoding API**. Suggests up to 10 matching results dynamically as you type.
- **📊 Live Weather Info**: View real-time weather details including temperature, weather condition description, current weather icon, and wind speed.
- **🔄 Auto-Refresh Dashboard**: Features a live auto-updating mechanism that periodically refreshes the weather data to ensure you always have the latest conditions.
- **📱 Responsive Grid Layout**: Track multiple cities simultaneously on a beautiful grid structure that adapts seamlessly across mobile, tablet, and desktop screens.
- **🎨 Premium Modern Design**:
  - High-fidelity layout with custom indigo-to-blue gradients
  - Elegant card layouts with micro-interactions, smooth hover transitions, and shadow highlights
  - Clean iconography powered by **Lucide React**
  - Instant card removal with quick delete actions

---

## 🛠️ Tech Stack

- **Core Framework**: React 19 (Functional Components & Hooks)
- **Build Tool**: Vite
- **Programming Language**: TypeScript
- **Styling**: Tailwind CSS v4 (using the `@tailwindcss/vite` compiler plugin)
- **Icons**: Lucide React
- **Hosting / Deployment**: GitHub Pages integration (`gh-pages` package pre-configured)

---

## 📂 Project Structure

```text
weather-app/
├── public/                 # Static assets
└── src/
    ├── components/         # Reusable React components
    │   ├── Header.tsx      # Main application header and live status indicator
    │   ├── SearchCity.tsx  # Interactive search bar with autocomplete suggestions
    │   └── WeatherCard.tsx # Detailed card presenting real-time weather metrics
    ├── types/              # TypeScript type definitions
    │   ├── CityData.ts     # Structures for geocoding responses and city attributes
    │   └── WeatherData.ts  # Structures for Open-Meteo current weather forecasts
    ├── utils/              # Utility helper functions
    │   ├── getWeatherCodeDescription.ts # Maps Open-Meteo weather codes to descriptors
    │   └── getWeatherCodeIcon.ts        # Maps Open-Meteo codes to dynamic emojis
    ├── App.tsx             # Main App layout & state management (cities, intervals)
    ├── index.css           # Global stylesheet containing Tailwind directive
    └── main.tsx            # Application entrypoint
```

---

## 🔌 API Integrations

The dashboard integrates two key open APIs from **Open-Meteo** (no API key required):

1. **Geocoding API**: 
   `https://geocoding-api.open-meteo.com/v1/search?name={query}&count=10&language=en&format=json`
   Used to search and match cities, returning their latitude, longitude, and country metadata.

2. **Forecast API**:
   `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true`
   Used to fetch current weather details (temperature, windspeed, weather code) using the coordinates retrieved from the Geocoding API.

---

## 🚀 Getting Started

Follow these steps to set up and run the application locally:

### Prerequisites

Ensure you have **Node.js** (v18 or higher recommended) and **npm** installed on your system.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ZiadAdel61/Weather-Dashboard.git
   cd weather-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` (or the port specified in your console output).

### Building for Production

To build the application optimized for production:
```bash
npm run build
```
The output files will be created in the `dist` directory.

### Deployment

The project has **gh-pages** pre-configured for automated deployment to GitHub Pages. To deploy:
```bash
npm run deploy
```
This script will build the project and push the assets to your repository's `gh-pages` branch.

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
