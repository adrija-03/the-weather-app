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

export function renderWeatherData(weatherData, cityName) {
    searchInput.textContent = "";
    showCard("weather")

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

    let weatherCode = renderWeatherType(weather_code);

    userLocation.textContent = `${cityName}`;
    temperature.textContent = `${temp_curr}${temp_unit}`;
    weatherType.textContent = `${weatherCode}`;
    humidity.textContent = `${humidity_curr}${humidity_unit}`
    wind.textContent = `${windSpeed_curr}${windSpeed_unit}`
    feelsLike.textContent = `${appTemp_curr}${appTemp_unit}`;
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

export function renderUIBackground(timeData, weatherData) {
    const sunrise = new Date(weatherData.daily.sunrise[0])
    const sunset = new Date(weatherData.daily.sunset[0])
    const current = new Date(timeData.dateTime)
    if (current >= sunrise && current < sunset) {
        body.style.background = "#FFFFFF"
        return "Sun"
    } else {
        body.style.background = "#0f172a"
        return "Moon"
    }
}

export function renderWeatherType(weatherCode) {
    const weatherMap = {
        0: "Clear",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Cloudy",
        45: "Fog",
        61: "Rain",
        63: "Rain",
        65: "Heavy Rain",
        71: "Snow",
        95: "Thunderstorm",
    };
    let background = ""

    if (weatherCode === 0) background = "clear";
    else if ([1, 2, 3].includes(weatherCode)) background = "cloudy";
    else if ([61, 63, 65].includes(weatherCode)) background = "rain";
    else if (weatherCode === 95) background = "storm";

    return background;
}

export function renderLastSearch (cityName) {
    //getSearchHistory
    
    let searchHistory = JSON.parse(localStorage.getItem("search-history")) || []
console.log(searchHistory)
    if(!checkForDuplicates(cityName) /** && cityname is valid */) {
        if(searchHistory.length >= 5) {
            searchHistory.pop(); 
        }
            searchHistory.unshift(cityName);
            localStorage.setItem("search-history", JSON.stringify(searchHistory))
            createNewLi(cityName)
    }
}

export function createNewLi(items) {
    const li = document.createElement("li")
    li.textContent = items
    historyList.appendChild(li);
}

function checkForDuplicates(cityName) {
    let searchHistory = JSON.parse(localStorage.getItem("search-history")) || []
    return searchHistory.includes(cityName)
}