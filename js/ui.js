import { getWeatherDescription, isDaytime } from './utils.js'

const searchInput = document.querySelector("#search-input")
const submitBtn = document.querySelector("#submit-button")
const searchForm = document.querySelector("#search-form")
const statusMessage = document.querySelector("#status-message")
const userLocation = document.querySelector("#user-location")
const temperature = document.querySelector("#temperature")
const weatherType = document.querySelector("#weather-type")
const humidity = document.querySelector("#humidity")
const wind = document.querySelector("#wind")
const feelsLike = document.querySelector("#feels-like")
const weatherCard = document.querySelector("#weather-card")
const loadingCard = document.querySelector("#loading-card")
const errorCard = document.querySelector("#error-card")
const body = document.querySelector("body")
const historyList = document.querySelector("#history-list")

export function renderWeatherFromStorage(weatherInfo) {
    showCard("weather")
    userLocation.textContent = `📍${weatherInfo.location}`;
    temperature.textContent = weatherInfo.temperature;
    weatherType.textContent = getWeatherDescription(weatherInfo.weatherType);
    humidity.textContent = weatherInfo.humidity;
    wind.textContent = weatherInfo.wind;
    feelsLike.textContent = weatherInfo.feelsLike;
}

export function renderLoadingState() {
    showCard("loading")
}

export function renderErrorState(message) {
    showCard("error")
    errorCard.innerHTML = ""
    const errorH2 = document.createElement('h2')
    errorH2.textContent = message;
    errorCard.appendChild(errorH2)
}

function showCard(section) {
    if (section === "error") {
        weatherCard.style.display = 'none'
        loadingCard.style.display = 'none'
        errorCard.style.display = 'block'

    } else if (section === "loading") {
        weatherCard.style.display = 'none'
        loadingCard.style.display = 'block'
        errorCard.style.display = 'none'

    } else if (section === "weather") {
        weatherCard.style.display = 'block'
        loadingCard.style.display = 'none'
        errorCard.style.display = 'none'
    }
}

export function applyBackground(bgInfo, timeData) {
    const isDay = isDaytime(bgInfo.sunrise, bgInfo.sunset, timeData.dateTime)
    if(isDay) {
        document.body.classList.add("light-mode")
    } else {
        document.body.classList.remove("light-mode")
    }
}

export function createNewLi(items) {
    const li = document.createElement("li")
    li.textContent = items
    historyList.appendChild(li);
}