const userLocation = document.querySelector("#user-location")
const temperature = document.querySelector("#temperature")
const humidity = document.querySelector("#humidity")
const wind = document.querySelector("#wind")
const feelsLike = document.querySelector("#feels-like")
const loadingCard = document.querySelector("#loading-card")

export function setWeatherData(weatherData, cityName) {

    const {
        current: {
            temperature_2m: temp_curr,
            relative_humidity_2m: humidity_curr,
            wind_speed_10m: windSpeed_curr,
            apparent_temperature: appTemp_curr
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
        feelsLike: appTemp_curr + appTemp_unit
    }
    localStorage.setItem("weather", JSON.stringify(weatherInfo))
}

export function getWeatherData() {
    const weatherInfo = JSON.parse(localStorage.getItem("weather")) || {}

    userLocation.textContent = weatherInfo.location
    temperature.textContent = weatherInfo.temperature
    humidity.textContent = weatherInfo.humidity
    wind.textContent = weatherInfo.wind
    feelsLike.textContent = weatherInfo.feelsLike
    loadingCard.style.display = 'none'
}