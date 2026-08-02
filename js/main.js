import { fetchWeather } from './api.js'
import { setWeatherData, getWeatherData } from './storage.js'
import { renderWeatherData, renderLoadingState, renderErrorState } from './ui.js'

const searchForm = document.querySelector("#search-form")
const searchInput = document.querySelector("#search-input")

getWeatherData()

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cityName = searchInput.value.trim()
    if (!cityName) {
        statusMessage.textContent = "Enter a location"
        return
    }
    renderDataSetData(cityName)
})

async function renderDataSetData(cityName) {
    renderLoadingState()
    try {
        const weatherData = await fetchWeather(cityName);
        renderWeatherData(weatherData, cityName)
        setWeatherData(weatherData, cityName)
    }
    catch (error) {
        renderErrorState(error.message)
    }

}


