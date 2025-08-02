
let input = document.querySelector('input');
let button = document.querySelector('button');
let weatherCard = document.querySelector('.weather-card');




button.addEventListener('click', () => {

  // Geocoding API to get lat and lon
  fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${input.value}&limit=1&appid=5506071f67e5d4a45c458c795e3f4b4e`)
    .then(res => res.json())
    .then(data => {
      if (input.value == '') {
        weatherCard.style.display = 'block';
        weatherCard.innerHTML = `<h2>Plese Enter Your City Name</h2>`;
        return;
      }else{
        input.value =''
        weatherCard.style.display = 'none'

      }

      // Weather API
      return fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid=5506071f67e5d4a45c458c795e3f4b4e&units=metric`);
    })
    .then(res => res.json())
    .then(weather => {
      weatherCard.style.display = 'block';
      weatherCard.innerHTML = `
        <h2>${weather.name}, ${weather.sys.country}</h2>
        <p>Temperature: ${weather.main.temp}°C</p>
        <p>Weather: ${weather.weather[0].main}</p>
        <p>Humidity: ${weather.main.humidity}%</p>
      `;
    })
    .catch(error => {
      weatherCard.style.display = 'block';
      console.error(error);
    });
});










// fetch(`https://api.openweathermap.org/geo/1.0/direct?q=Dhaka&limit=1&appid=5506071f67e5d4a45c458c795e3f4b4e
// `)

// .then((res)=>res.json())
// .then((data)=>{

// fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid=5506071f67e5d4a45c458c795e3f4b4e&units=metric`)

// .then((res)=>res.json())
// .then((weatherdata)=>console.log(weatherdata))
// .catch((err)=>console.log(err))




// })
// .catch((err)=>console.log(err))

