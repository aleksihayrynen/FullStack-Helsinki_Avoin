import axios from 'axios'
const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'
const weatherUrl = import.meta.env.VITE_WEATHER_URL
console.log(weatherUrl)


const getAllCountryNames = () => {
    const request = axios.get(baseUrl)
    return request.then(response => response.data)

}

const getWeather = (lat, lon) => {
    const request = axios.get(weatherUrl, {
        params: {
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,wind_speed_10m',
            wind_speed_unit: 'ms',
            timezone: 'auto'
        }
    })
    return request.then(response => response.data)
}


export default {
    getAllCountryNames: getAllCountryNames,
    getWeather: getWeather
}