const locationInput = document.querySelector("#location")
const submitBtn = document.querySelector("#submit-button")
const result = document.querySelector("#result")
const userLocation = document.querySelector("#user-location")
const temperature = document.querySelector("#temperature")
const humidity = document.querySelector("#humidity")
const wind = document.querySelector("#wind")
const feelsLike = document.querySelector("#feels-like")

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const cityName = locationInput.value.trim()
    if (!cityName) {
        result.textContent = "Enter a location"
    }
    renderWeatherData(cityName)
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

async function renderWeatherData(cityName) {
    const weatherData = await fetchWeather(cityName);
    userLocation.textContent = `Location : ${cityName}`;
    temperature.textContent = `Temperature : ${weatherData.current.temperature_2m + weatherData.current_units.temperature_2m}`;
    humidity.textContent = `Humidity : ${weatherData.current.relative_humidity_2m + weatherData.current_units.relative_humidity_2m}`
    wind.textContent = `Wind : ${weatherData.current.wind_speed_10m + weatherData.current_units.wind_speed_10m}`

    // feelsLike.textContent = "";
}


