// console.log("Начало")

// setTimeout(function(){
//     console.log(10 + 20);
// }, 10000);

// console.log("Конец");

// console.log(1);

// setTimeout(() => console.log(2), 0);

// console.log(3);

// setTimeout(()=>console.log(4), 1000);

// console.log(5);


// function showTimer(){
//     console.log("Добро пожаловать");
// }

// const timer = setTimeout(showTimer(), 3000);

// clearTimeout(timer);

// let count = 0;

// const interval = setInterval(()=>{
//     count++;
//     console.log(count);

//     if (count===10){
//         clearInterval(interval);
//     }
// }, 1000);

// const now = new Date();

// console.log(now);

// console.log(now.getDate());

// console.log(now.toLocaleString("ru-RU"));


const clock = document.querySelector("#clock");

function updateClock(){
    const now = new Date();

    clock.textContent = now.toLocaleString("ru-RU");
}

updateClock();

setInterval(updateClock, 1000);


// function getTemperature(){
//     setTimeout(()=> {return 25}, 2000);
// }

// const temperature = getTemperature();

// console.log(temperature);


// const promise = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve(25);
//     }, 5000);
// });

// promise.then(function(result){
//     console.log("Температура:", result);
// })


function getWeather(city){
    return new Promise(function(resolve, reject){
        setTimeout(()=>{
            if(city ==="Москва"){
                resolve({
                    city: "Москва", 
                    temperature: 16,
                    humidity: 65,
                    wind: 4
                })
            }
            else{
                reject(new Error("Город не найден"))
            }
        }, 2000);
    })
}

// getWeather("Владикавказ").then((data)=>{
//     console.log(data.city);
//     console.log(data.humidity);
// })
// .catch((error)=>{
//     console.log(error.message)
// })
// .finally(()=>{
//     console.log("Запрос завершен");
// })

async function showWeather() {
    try{
        const data = await getWeather("Москва");
        console.log(data);
    }
    catch(error){
        console.log(error.message);
    }
    finally{
        console.log("Запрос завершен");
    }
}

showWeather();



async function getWeatherAPI(){
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=43.041&longitude=44.6699&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,wind_speed_10m,snowfall");

    const data = await response.json();

    console.log(data.current.temperature_2m);
}

getWeatherAPI();