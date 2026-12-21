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

const searchInput = document.querySelector("#search");

const citiesList = document.querySelector("#citiesList");

const forecast = document.querySelector("#forecast");

let cities = [];

// const cities = [{
//     name: "Москва",
//     latitude:55.752,
//     longitude: 37.6178
//     },
//     {
//     name: "Владикавказ",
//     latitude:43.041,
//     longitude:44.6699
//     },
//     {
//     name: "Санкт-Петербург",
//     latitude:59.9386,
//     longitude:30.3141
//     },
// ]

async function findCity(name) {
    const params = new URLSearchParams({
        name: name,
        count: 5,
        language: "ru"
    }) ;

    const response = await fetch("https://geocoding-api.open-meteo.com/v1/search?" + params);

    const data = await response.json();

    return data.results || [];
}

let timer;

searchInput.addEventListener("input", function(){
    clearTimeout(timer);

    const name = searchInput.value;

    if (name.length < 3){
        cities = [];
        renderCities();
        return;
    }

    timer = setTimeout(async function(){
        const result = await findCity(name);

        if(searchInput.value !== name){
            return;
        }
        
        cities = result;

        renderCities();

        if(cities.length === 0){
            message.textContent = "Город не найден";
        }
    }, 500);
})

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
    const city = cities.find(city => city.name === searchInput.value);

    message.textContent = "";

    const data = await getWeatherAPI(city.latitude, city.longitude);
    renderWeather(city, data.current);

    renderForecast(data.daily);
   
}

loadButton.addEventListener("click", loadWeather);

function renderCities(){
    citiesList.innerHTML = "";
    cities.forEach((city)=>{
        const option = document.createElement("option");

        option.value = city.name;

       citiesList.append(option);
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
        ].join(","),

        daily:[
            "temperature_2m_min",
            "temperature_2m_max",
            "weather_code",
            "precipitation_probability_max",
            "sunrise",
            "sunset"
        ].join(","),

        timezone: "auto",
        forecast_days: 7,
        wind_speed_unit: "ms"


    });

    const url = "https://api.open-meteo.com/v1/forecast?" + params;

    const response = await fetch(url);

    const data = await response.json();

    data.daily.time.forEach ((date, index) =>{
        console.log(date);
        console.log((data.daily.temperature_2m_max[index]))
        console.log((data.daily.temperature_2m_min[index]))
        console.log(weatherCodes[data.daily.weather_code[index]])
    })

    return data;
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

function renderForecast(daily){
    forecast.innerHTML = "";
    daily.time.forEach((date, index)=>{
        const card = document.createElement("div");
        const day = document.createElement("h3");
        day.textContent = formatDate(date);
        const max = document.createElement('p');

        max.textContent = "Максимум " + daily.temperature_2m_max[index];

        const min = document.createElement('p');

        min.textContent = "Минимум " + daily.temperature_2m_min[index];

        const info = document.createElement('p');

        info.textContent = weatherCodes[daily.weather_code[index]];

        const prec = document.createElement('p');

        prec.textContent = "Вероятность осадков " + daily.precipitation_probability_max[index]+"%";

        card.append(day, max, min, info, prec);

        forecast.append(card);


    })


    function formatDate(date){
        const day = new Date(date + "T00:00:00");

        return day.toLocaleDateString("ru-RU",{
            weekday: "long",
            day:"numeric",
            month:"long"
        })
    }
}


loadWeather();