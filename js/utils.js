export function getWeatherDescription(weatherCode) {
    const weatherMap = {
        0: "Clear", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Cloudy",
        45: "Fog", 48: "Fog",
        51: "Drizzle", 53: "Drizzle", 55: "Drizzle",
        61: "Rain", 63: "Rain", 65: "Heavy Rain",
        71: "Snow", 73: "Snow", 75: "Heavy Snow",
        95: "Thunderstorm", 96: "Thunderstorm"
    };
    console.log("Util.js : " +weatherCode)
    return weatherMap[weatherCode] ?? "Unknown";
}

export function isDaytime(sunrise, sunset, current) {
    return new Date(current) >= new Date(sunrise) && new Date(current) < new Date(sunset);
}