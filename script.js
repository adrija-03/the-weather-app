const searchInput = document.querySelector("#search-input")
const submitBtn = document.querySelector("#submit-button")
const searchForm = document.querySelector("#search-form")
const statusMessage = document.querySelector("#status-message")
const userLocation = document.querySelector("#user-location")
const temperature = document.querySelector("#temperature")
const humidity = document.querySelector("#humidity")
const wind = document.querySelector("#wind")
const feelsLike = document.querySelector("#feels-like")

 getWeatherData()

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cityName = searchInput.value.trim()
    if (!cityName) {
        statusMessage.textContent = "Enter a location"
    }
    renderDataSetData(cityName)
})

window.addEventListener("DOMContentLoaded", () => {
    getWeatherData()
})

async function getCoordinates(cityName) {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`)
        if (!response.ok) {
            throw new Error("Not able to fetch coordinates")
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error.message)
    }
}

async function getWeather(latitude, longitude) {
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`)
        if (!response.ok) {
            throw new Error("Not able to fetch weather")
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error.message)
    }
}

async function fetchWeather(cityName) {
    const coordinates = await getCoordinates(cityName)

    if (!coordinates.results?.length) {
        throw new Error("City not found");
    }

    const weather = await getWeather(coordinates.results[0].latitude, coordinates.results[0].longitude)

    return weather;
}

async function renderDataSetData(cityName) {
    const weatherData = await fetchWeather(cityName);
    renderWeatherData(weatherData, cityName)
    setWeatherData(weatherData, cityName)
}

function renderWeatherData(weatherData, cityName) {
    userLocation.textContent = `${cityName}`;
    temperature.textContent = `${weatherData.current.temperature_2m + weatherData.current_units.temperature_2m}`;
    humidity.textContent = `Humidity : ${weatherData.current.relative_humidity_2m + weatherData.current_units.relative_humidity_2m}`
    wind.textContent = `Wind : ${weatherData.current.wind_speed_10m + weatherData.current_units.wind_speed_10m}`
    // feelsLike.textContent = "";
}

function setWeatherData(weatherData, cityName) {
    localStorage.setItem("location", cityName)
    localStorage.setItem("temperature", weatherData.current.temperature_2m + weatherData.current_units.temperature_2m)
    localStorage.setItem("humidity", weatherData.current.relative_humidity_2m + weatherData.current_units.relative_humidity_2m)
    localStorage.setItem("wind", weatherData.current.wind_speed_10m + weatherData.current_units.wind_speed_10m)
    // feelsLike.textContent = "";
}

function getWeatherData () {
    userLocation.textContent = localStorage.getItem("location")
    temperature.textContent = localStorage.getItem("temperature")
    humidity.textContent = localStorage.getItem("humidity")
    wind.textContent = localStorage.getItem("wind")
}


