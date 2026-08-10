export function setWeatherData(weatherData, cityName, timeData) {
    const {
        current: {
            temperature_2m: temp_curr,
            relative_humidity_2m: humidity_curr,
            wind_speed_10m: windSpeed_curr,
            apparent_temperature: appTemp_curr,
            weather_code: weather_code,
        },
        current_units: {
            temperature_2m: temp_unit,
            relative_humidity_2m: humidity_unit,
            wind_speed_10m: windSpeed_unit,
            apparent_temperature: appTemp_unit
        }
    } = weatherData;

    const weatherInfo = {
        location: cityName,
        temperature: temp_curr + temp_unit,
        humidity: humidity_curr + humidity_unit,
        wind: windSpeed_curr + windSpeed_unit,
        feelsLike: appTemp_curr + appTemp_unit,
        weatherType: weather_code,
    }
    localStorage.setItem("weather", JSON.stringify(weatherInfo))

    const backgroundTheme = {
        sunrise: new Date(weatherData.daily.sunrise[0]),
        sunset: new Date(weatherData.daily.sunset[0]),
        current: new Date(timeData.dateTime),
    }
    localStorage.setItem("bgTheme", JSON.stringify(backgroundTheme))
}

export function getWeatherData() {
    return JSON.parse(localStorage.getItem("weather")) || {}
}

export function getBackgroundData() {
    return JSON.parse(localStorage.getItem("bgTheme")) || {}
}

export function saveSearch(searchHistory) {
    localStorage.setItem("search-history", JSON.stringify(searchHistory))
}

export function getSearches() {
    let searchHistory = JSON.parse(localStorage.getItem("search-history")) || []
    return searchHistory;
}