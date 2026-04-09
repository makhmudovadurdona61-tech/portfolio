const form = document.querySelector('form');
console.log(form);
const input = document.querySelector('input');
console.log(input);

form.addEventListener('submit', e => {
  e.preventDefault();
  getWeatherDate(input.value);
});

function getWeatherDate(value) {
  fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=644f6ce0ca9e401ebb891832211707&q=${value ? value : "namangan"}&days=7&aqi=yes&alerts=yes`) 
.then(res => res.json())
.then(data => showData(data))
.catch(err => console.error(err));
}

getWeatherDate();

const countrs = document.querySelector('.main_container h1');
console.log(countrs);
const img = document.querySelector('.main_left img');
console.log(img);
const temps = document.querySelector('.main_right h1');
console.log(temps);
const estate = document.querySelectorAll('.main_right p') [0];
console.log(estate);
const country = document.querySelectorAll('.main_right p') [1];
console.log(country);
const town = document.querySelectorAll('.main_right p') [2];
console.log(town);
const zone = document.querySelectorAll('.main_right p') [3];
console.log(zone);
const lastUpdated = document.querySelector('.main_right i');
console.log(lastUpdated);

function showData(data){
  console.log(data);
  countrs.innerHTML = data.location.country;
  img.src = data.current.condition.icon
  temps.innerHTML = data.current.temp_c;
  estate.innerHTML = data.current.condition.text;
  country.innerHTML = data.location.name;
  town.innerHTML = data.location.region;
  zone.innerHTML = data.location.tz_id;
  lastUpdated.innerHTML = data.current.last_updated;
}