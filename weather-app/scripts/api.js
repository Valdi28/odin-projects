async function fetchWeatherAPI(location) {

    const request = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?unitGroup=metric`)
    const data = await request.json();

    return data


}

function get7DayForecast(data) {
    const returnedArray = []

    data.days.map((day, index) => {
        if (index > 6) return

        const dayObj = {}
        dayObj.datetime = day.datetime;
        dayObj.temp = day.temp;
        dayObj.conditions = day.conditions

        returnedArray.push(dayObj);
    })

    return returnedArray;
}

function getCurrentConditions(data) {
    const dataObj = {};

    dataObj.temperature = data.currentConditions.temp
    dataObj.feelsLike = data.currentConditions.feelslike
    dataObj.precipProb = data.currentConditions.precipprob
    dataObj.windSpeed = data.currentConditions.windspeed
    dataObj.conditions = data.currentConditions.conditions

    return dataObj
}

function getAddress(data) {
    return data.resolvedAddress
}

export { get7DayForecast, getAddress, getCurrentConditions, fetchWeatherAPI }