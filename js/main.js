import { fetchWeather } from './api.js'
import { setWeatherData, getWeatherData, getBackgroundData, saveSearch, getSearches } from './storage.js'
import { renderWeatherFromStorage, renderErrorState, renderLoadingState, applyBackground, createNewLi } from './ui.js'

const searchForm = document.querySelector("#search-form")
const searchInput = document.querySelector("#search-input")
const statusMessage = document.querySelector("#status-message")

// getWeatherBackgroundData()

window.addEventListener("DOMContentLoaded", () => {
    const weatherInfo = getWeatherData()
    if (weatherInfo.location) {
        renderWeatherFromStorage(weatherInfo)
        applyBackground(getBackgroundData())
    }

    let searchHistory = getSearches()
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
    addToHistory(cityName)
})

export function addToHistory (cityName) {
    let searchHistory = getSearches();

    if(!checkForDuplicates(cityName) /** && cityname is valid */) {
        if(searchHistory.length >= 5) {
            searchHistory.pop(); 
        }
            searchHistory.unshift(cityName);
            saveSearch(searchHistory)
            createNewLi(cityName)
    }
}

function checkForDuplicates(cityName) {
    let searchHistory = JSON.parse(localStorage.getItem("search-history")) || []
    return searchHistory.includes(cityName)
}

async function renderDataSetData(cityName) {
    renderLoadingState()
    try {
        const { weatherData, timeData } = await fetchWeather(cityName);
        setWeatherData(weatherData, cityName, timeData);
        renderWeatherFromStorage(getWeatherData());
        applyBackground(getBackgroundData());
    }
    catch (error) {
        renderErrorState(error.message)
    }
}


