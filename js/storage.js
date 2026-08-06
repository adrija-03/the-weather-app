import { renderWeatherType } from './ui.js'

const userLocation = document.querySelector("#user-location")
const temperature = document.querySelector("#temperature")
const weatherType = document.querySelector("#weather-type")
const humidity = document.querySelector("#humidity")
const wind = document.querySelector("#wind")
const feelsLike = document.querySelector("#feels-like")
const loadingCard = document.querySelector("#loading-card")
const body = document.querySelector("body")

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
        weatherType: renderWeatherType(weather_code)
        // weatherType: weather_code
    }
    localStorage.setItem("weather", JSON.stringify(weatherInfo))

    const sunrise = new Date(weatherData.daily.sunrise[0])
    const sunset = new Date(weatherData.daily.sunset[0])
    const current = new Date(timeData.dateTime)

    const backgroundTheme = {
        sunrise: sunrise,
        sunset: sunset,
        current: current,
    }
    localStorage.setItem("bgTheme", JSON.stringify(backgroundTheme))
}

export function getWeatherData() {
    const weatherInfo = JSON.parse(localStorage.getItem("weather")) || {}
    const bgInfo = JSON.parse(localStorage.getItem("bgTheme")) || {}

    userLocation.textContent = weatherInfo.location
    temperature.textContent = weatherInfo.temperature
    humidity.textContent = weatherInfo.humidity
    wind.textContent = weatherInfo.wind
    feelsLike.textContent = weatherInfo.feelsLike
    loadingCard.style.display = 'none'
    weatherType.textContent = weatherInfo.weatherType

    const sunrise = new Date(bgInfo.sunrise);
    const sunset = new Date(bgInfo.sunset);
    const current = new Date(bgInfo.current);
    if (current >= sunrise && current < sunset) {
        body.style.background = "#FFFFFF"
        return "Sun"
    } else {
        body.style.background = "#0f172a"
        return "Moon"
    }
}