const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusTest = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast() {
    const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&latitude=30.27&longitude=-97.74&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=3`

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
}

forecastBtn.addEventlistener("click", getForecast);
