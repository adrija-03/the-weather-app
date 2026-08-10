import { fetchWeather, getTimeZone } from './api.js'
import { setWeatherData, getWeatherData, getBackgroundData, saveSearch, getSearches } from './storage.js'
import { renderWeatherFromStorage, renderErrorState, renderLoadingState, applyBackground, createNewLi } from './ui.js'

const searchForm = document.querySelector("#search-form")
const searchInput = document.querySelector("#search-input")
const statusMessage = document.querySelector("#status-message")
const historyList = document.querySelector("#history-list")

// getWeatherBackgroundData()

window.addEventListener("DOMContentLoaded", async () => {
    const weatherInfo = getWeatherData()
    const timeData = await getTimeZone(
        weatherInfo.latitude,
        weatherInfo.longitude,
    );
    if (weatherInfo.location) {
        renderWeatherFromStorage(weatherInfo)
        applyBackground(getBackgroundData(), timeData)
    }

    let searchHistory = getSearches()
    for (let items of searchHistory) {
        createNewLi(items)
    }
})

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cityName = searchInput.value.trim()
    searchInput.value = ""
    if (!cityName) {
        statusMessage.textContent = "Enter a location"
        return
    }
    renderDataSetData(cityName)
})

historyList.addEventListener("click", (e) => {
    if (e.target.tagName !== "LI") return
    renderDataSetData(e.target.textContent)
})

export function addToHistory(cityName) {
    let searchHistory = getSearches();

    if (!checkForDuplicates(cityName)) {
        if (searchHistory.length >= 5) {
            searchHistory.pop();
        }
        searchHistory.unshift(cityName);
        saveSearch(searchHistory)
        historyList.innerHTML = '';
        searchHistory.forEach(cityName => {
            createNewLi(cityName)
        });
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
        applyBackground(getBackgroundData(), timeData);
        addToHistory(cityName)
    }
    catch (error) {
        renderErrorState(error.message)
    }
}

async function updateBackground() {
    const weatherInfo = getWeatherData();

    if (!weatherInfo.location) return;

    const timeData = await getTimeZone(
        weatherInfo.latitude,
        weatherInfo.longitude
    );

    applyBackground(
        getBackgroundData(),
        timeData
    );
}

updateBackground();

setInterval(updateBackground, 60000);


