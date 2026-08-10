export function getWeatherDescription(weatherCode) {
    const weatherMap = {
        0: "Clear", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Cloudy",
        45: "Fog", 48: "Fog",
        51: "Drizzle", 53: "Drizzle", 55: "Drizzle",
        61: "Rain", 63: "Rain", 65: "Heavy Rain",
        71: "Snow", 73: "Snow", 75: "Heavy Snow",
        95: "Thunderstorm", 96: "Thunderstorm"
    };
    return weatherMap[weatherCode] ?? "Unknown";
}

export function isDaytime(sunrise, sunset, current) {
    const sunriseTime = new Date(sunrise);
    const sunsetTime = new Date(sunset);
    const currentTime = new Date(current);

    return currentTime >= sunriseTime && currentTime < sunsetTime;
}