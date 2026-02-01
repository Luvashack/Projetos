const city = document.getElementById("search-city");
const btn = document.getElementById("btn");

const cityName = document.getElementById("cityName");

const weather = document.getElementById("weather-value");
const temp = document.getElementById("temp-value");
const feel = document.getElementById("feels-value");
const humidity = document.getElementById("humidity-value");
const wind = document.getElementById("wind-value");

const weatherIcon = document.getElementById("weather-icon");
const result = document.querySelector("#result");

// ESCONDE AO CARREGAR A PÁGINA
result.classList.add("hidden");

const searchWeather = async () => {

  if (!city.value.trim()) return;

  try {
    const apiKey = "8a60b2de14f7a17c7a11706b2cfcd87c";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=${apiKey}&units=metric&lang=pt_br`;

    const response = await fetch(url);

    if (!response.ok) {
      alert("Cidade não encontrada");
      return;
    }

    const api = await response.json();

    cityName.textContent = `${api.name}`;
    weather.textContent = `${api.weather[0].description}`;
    temp.textContent = `Temp: ${api.main.temp} °C`;
    feel.textContent = `Feels: ${api.main.feels_like} °C`;
    humidity.textContent = `Humidity: ${api.main.humidity}mm`;
    wind.textContent = `Wind: ${api.wind.speed} Km/h`;

    const iconCode = api.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.style.display = "block";

    // MOSTRA OS RESULTADOS
    result.classList.remove("hidden");
    result.classList.add("show");

  } catch (error) {
    console.error(error);
  }
};

btn.addEventListener("click", searchWeather);