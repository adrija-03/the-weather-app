import { fetchTime, fetchWeather } from './api.js'
import { setWeatherData, getWeatherData } from './storage.js'
import { renderWeatherData, renderLoadingState, renderErrorState, renderUIBackground, renderLastSearch, createNewLi } from './ui.js'

const searchForm = document.querySelector("#search-form")
const searchInput = document.querySelector("#search-input")
const statusMessage = document.querySelector("#status-message")

getWeatherData()

window.addEventListener("DOMContentLoaded", () => {
    let searchHistory = JSON.parse(localStorage.getItem("search-history")) || []
    for(let items of searchHistory) {
        createNewLi(items)
    }
})

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cityName = searchInput.value.trim()
    if (!cityName) {
        statusMessage.textContent = "Enter a location"
        return
    }
    //have to polish and fix this
    renderDataSetData(cityName)
    renderLastSearch(cityName)
})

async function renderDataSetData(cityName) {
    renderLoadingState()
    try {
        const weatherData = await fetchWeather(cityName);
        const timeData = await fetchTime(cityName);
        renderWeatherData(weatherData, cityName);
        setWeatherData(weatherData, cityName, timeData);
        renderUIBackground(timeData, weatherData);
    }
    catch (error) {
        renderErrorState(error.message)
    }
}


