export async function getCoordinates(cityName) {

    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`)
    if (!response.ok) {
        throw new Error("Not able to fetch coordinates")
    }
    const data = await response.json();
    return data;
}

export async function getWeather(latitude, longitude) {

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature`)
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