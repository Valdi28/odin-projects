import { get7DayForecast, getAddress, getCurrentConditions, fetchWeatherAPI } from "./api.js";

function DOMHandler() {
    const obj = {};
    let weatherData;

    let preferredUnit = "C"

    function celsiusToPreferredUnit(celsius) {
        if (preferredUnit == "C") {
            return celsius.toFixed(1) + "ºC"
        } else if (preferredUnit == "F") {
            const fahrenheit = celsius * 9/5 + 32
            return fahrenheit.toFixed(1) + "ºF"
        }
    }

    obj.switchToFarenheit = function (value) {
        if (value == true) {
            preferredUnit = "F"
        } else {
            preferredUnit = "C"
        }

        if (weatherData) {
            obj.renderContent(weatherData)
        }
    }

    obj.searchHandler = function (value) {
        const data = fetchWeatherAPI(value);

        const loading = document.querySelector(".loading")
        loading.classList.remove("hidden")

        data.then(result => {
            weatherData = result;
            
            const content = document.querySelector(".content");
            content.classList.remove("hidden")

            this.renderContent(result)
        })
        .catch(err => {
            this.handleError(err);
            
        })
        .finally(() => {
            loading.classList.add("hidden");
        })

    }

    obj.handleError = function (errorMessage) {
        const content = document.querySelector(".content")
        content.innerHTML = "";

        const error = document.createElement("p");
        error.textContent = "An error ocurred!!! Maybe that location does not exist? " + errorMessage

        content.append(error)
    }

    obj.renderContent = function (data) {
        const content = document.querySelector(".content")
        content.innerHTML = "";

        const address = getAddress(data);
        const sevenDayForecast = get7DayForecast(data);
        const currentConditions = getCurrentConditions(data);
        
        const titleNode = document.createElement("h2");
        titleNode.textContent = `Weather in ${address}`;
        const currentConditionNode = document.createElement("p");
        currentConditionNode.textContent = `Current condition: ${currentConditions.conditions}`

        const currentWeatherTitleNode = document.createElement("h2");
        currentWeatherTitleNode.textContent = "General Overview";

        const currentWeatherNode = document.createElement("div");
        currentWeatherNode.classList.add("current-weather");

        Object.keys(currentConditions).map(item => {
            if (item == "conditions") return
            const tile = document.createElement("div");
            tile.classList.add("tile");
            const property = document.createElement("div")

            property.classList.add("property");

            const unit = document.createElement("div");
            unit.textContent = currentConditions[item];
            unit.classList.add("unit");

            if (item == "temperature") {
                property.textContent = "Temperature"
                unit.textContent = celsiusToPreferredUnit(currentConditions[item])
            } else if (item == "feelsLike") {
                property.textContent = "Feels like"
                unit.textContent = celsiusToPreferredUnit(currentConditions[item])
            } else if (item == "precipProb") {
                property.textContent = "Precipitation probability"
                unit.textContent = currentConditions[item] + "%"
            } else if (item == "windSpeed") {
                property.textContent = "Wind Speed"
                unit.textContent = currentConditions[item] + "Km/h"
            }

            tile.append(property, unit);

            currentWeatherNode.append(tile);
        })

        const weekForecastTitleNode = document.createElement("h2")
        weekForecastTitleNode.textContent = "Week Forecast";
        
        const weekForecastNode = document.createElement("div")
        weekForecastNode.classList.add("week-forecast");

        sevenDayForecast.map((day, index) => {
            const tile = document.createElement("div");
            tile.classList.add("tile");

            const weekday = document.createElement("p");
            weekday.classList.add("weekday");
            weekday.textContent = new Date(day.datetime).toDateString()

            const data = document.createElement("div");
            data.classList.add("data");

            const condition = document.createElement("p");
            condition.textContent = day.conditions
            

            const temperature = document.createElement("p")
            temperature.classList.add("unit");
            temperature.textContent = celsiusToPreferredUnit(day.temp)

            data.append(condition, temperature)
            tile.append(weekday, data)

            weekForecastNode.append(tile)
        })

        content.append(titleNode, currentConditionNode, currentWeatherTitleNode, currentWeatherNode, weekForecastTitleNode, weekForecastNode)
    }

    return obj
}

const handler = DOMHandler();

const searchForm = document.querySelector(".weather-search")
const farenheitToggle = document.querySelector("#farenheit_toggle")

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const searchTerm = e.target.elements.query
    handler.searchHandler(searchTerm.value)
})

farenheitToggle.addEventListener("change", (e) => {
    handler.switchToFarenheit(e.target.checked)
})
