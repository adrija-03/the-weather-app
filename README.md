# 🌦️ Weather App

A responsive weather application built with **Vanilla JavaScript** that provides real-time weather information for any searched location.

## Features

* 🔍 Search weather by city/location
* 🌡️ Current temperature and feels-like temperature
* 💧 Humidity and wind speed
* 🌤️ Weather condition based on WMO weather codes
* 🌅 Sunrise and sunset detection
* 🌞 Automatic light/dark background based on local time
* 🔄 Background updates every minute
* 🕘 Last 5 searched locations
* 💾 Persistent data using `localStorage`
* ⚡ Parallel API requests using `Promise.all`
* ❌ Loading and error states

## Tech Stack

* HTML5
* CSS3
* Vanilla JavaScript (ES Modules)
* Fetch API
* LocalStorage

## APIs

### Open-Meteo

Used for:

* Geocoding
* Weather data
* Sunrise & sunset

### TimeAPI

Used to retrieve the current local time for the searched location.

## Project Structure

```text
weather-app/
│
├── index.html
├── css/
│   └── style.css
│
└── js/
    ├── api.js       # API requests
    ├── storage.js   # LocalStorage operations
    ├── ui.js        # DOM rendering
    ├── utils.js     # Weather/time utility functions
    └── main.js      # Application logic
```

## How It Works

```text
User searches location
        ↓
Geocoding API
        ↓
Latitude + Longitude
        ↓
 ┌──────────────┬──────────────┐
 ↓              ↓              ↓
Weather API   Time API    Sunrise/Sunset
 └──────────────┴──────────────┘
                ↓
          Render UI
                ↓
          Save to LocalStorage
```

The application periodically fetches the current local time and updates the light/dark theme accordingly.

## Run Locally

Clone the repository and open `index.html` using a local development server such as **VS Code Live Server**.

No API key is required.

## Future Improvements

* Weather icons and richer weather visuals
* Location autocomplete
* More detailed forecasts
* Geolocation support
* Improved responsive/mobile UI
* Better handling of multiple locations with the same name
