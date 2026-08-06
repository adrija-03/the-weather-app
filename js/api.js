export async function getCoordinates(cityName) {

    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`)
    if (!response.ok) {
        throw new Error("Not able to fetch coordinates")
    }
    const data = await response.json();
    return data;
}

export async function getWeather(latitude, longitude) {

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code&daily=sunrise,sunset&timezone=auto`)
    if (!response.ok) {
        throw new Error("Not able to fetch weather")
    }
    const data = await response.json();
    return data;
}

export async function fetchWeather(cityName) {
    const coordinates = await getCoordinates(cityName)
    if (!coordinates.results?.length) {
        throw new Error("City not found");
    }
    const weather = await getWeather(coordinates.results[0].latitude, coordinates.results[0].longitude)
    return weather;
}

export async function fetchTime(cityName) {
    const coordinates = await getCoordinates(cityName)
    if (!coordinates.results?.length) {
        throw new Error("City not found");
    }
    const timeZone = await getTimeZone(coordinates.results[0].latitude, coordinates.results[0].longitude)
    return timeZone;
}

export async function getTimeZone(latitude, longitude) {
    try{
        const response = await fetch(`https://timeapi.io/api/Time/current/coordinate?latitude=${latitude}&longitude=${longitude}`)
        const data = await response.json();
        return data;
    } catch(error) {
        console.log(error.message)
    }
}