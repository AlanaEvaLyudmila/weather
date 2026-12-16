const clock = document.querySelector("#clock");
const citySelect = document.querySelector("#city");
const loadButton = document.querySelector("#loadWeather");

const message = document.querySelector("#message");
const weather = document.querySelector("#weather");

const cityName = document.querySelector("#cityName");
const description = document.querySelector('#description');
const temperature = document.querySelector('#temperature');
const feelsLike = document.querySelector('#feelsLike');
const humidity = document.querySelector('#humidity');
const wind = document.querySelector('#wind');


const cities = [{
    name: "Москва",
    latitude:55.752,
    longitude: 37.6178
    },
    {
    name: "Владикавказ",
    latitude:43.041,
    longitude:44.6699
    },
    {
    name: "Санкт-Петербург",
    latitude:59.9386,
    longitude:30.3141
    },
]

const weatherCodes = {
  0: "Ясное небо",
  1: "Преимущественно ясно",
  2: "Переменная облачность",
  3: "Пасмурно",
  45: "Туман",
  48: "Изморозь",
  51: "Слабая морось",
  53: "Умеренная морось",
  55: "Сильная морось",
  56: "Слабая ледяная морось",
  57: "Сильная ледяная морось",
  61: "Небольшой дождь",
  63: "Умеренный дождь",
  65: "Сильный дождь",
  66: "Слабый ледяной дождь",
  67: "Сильный ледяной дождь",
  71: "Небольшой снегопад",
  73: "Умеренный снегопад",
  75: "Сильный снегопад",
  77: "Снежные зерна",
  80: "Небольшой ливень",
  81: "Умеренный ливень",
  82: "Сильный ливень",
  85: "Небольшой ливневый снегопад",
  86: "Сильный ливневый снегопад",
  95: "Гроза",
  96: "Гроза с небольшим градом",
  99: "Гроза с сильным градом"
};

async function loadWeather(){
    const city = cities[citySelect.value];

    const data = await getWeatherAPI(city.latitude, city.longitude);
    renderWeather(city, data);
   
}

loadButton.addEventListener("click", loadWeather);

function renderCities(){
    cities.forEach((city, index)=>{
        const option = document.createElement("option");

        option.value = index;
        option.textContent = city.name;

        citySelect.append(option);
    })
}

renderCities();

function updateClock(){
    const now = new Date();

    clock.textContent = now.toLocaleString("ru-RU");
}

updateClock();

setInterval(updateClock, 1000);

async function getWeatherAPI(latitude, longitude){
    const params = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,
        current:[
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "wind_speed_10m",
            "weather_code"
        ].join(",")
    });

    const url = "https://api.open-meteo.com/v1/forecast?" + params;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data.current);

    return data.current;
}

function renderWeather(city, data){
    weather.hidden = false;

    cityName.textContent = city.name;

    temperature.textContent = "Температура: " + data.temperature_2m + "°C";
    feelsLike.textContent = "Ощущается как: " + data.apparent_temperature + "°C";
    humidity.textContent = "Влажность: " + data.relative_humidity_2m + "%";
    wind.textContent = "Скорость ветра: " + data.wind_speed_10m + " m/s";
    description.textContent = "Погода: " + weatherCodes[data.weather_code];
}


loadWeather();