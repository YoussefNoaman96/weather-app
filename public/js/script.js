const getWeatherBtn = document.getElementById('getWeather');
const locationF = document.getElementById('location-text');
const forecastF = document.getElementById('forecast-text');
const errorF = document.getElementById('error-text');
const results = document.getElementById('results');
const latitudeF = document.getElementById('latitude-text');
const longitudeF = document.getElementById('longitude-text');
const input = document.getElementById('address');
const items = document.querySelectorAll('.result-item');

const WeatherFunction = async () => {
    try {
        const address = document.getElementById('address').value;
        const res = await fetch('/Weather?address=' + address);
        const data = await res.json();
        console.log(data);

        results.style.display = 'block'; 
        if (data.error) {
            errorF.innerText = data.error;
           
            items.forEach(item => item.style.display = 'none');
        } else {
            items.forEach(item => item.style.display = 'flex');

            locationF.innerText = data.location;
            forecastF.innerText = data.forecast;
            latitudeF.innerText = data.latitude;
            longitudeF.innerText = data.longitude;

            errorF.innerText = "";
        }
    } catch(e) {
        console.log(e);
    }
}

getWeatherBtn.addEventListener('click', async () => {
    const address = input.value;
    if (!address) return; 

    const topBar = document.createElement('div');
    topBar.classList.add('top-bar');

    input.parentElement.insertBefore(topBar, input);
    topBar.appendChild(input);
    topBar.appendChild(getWeatherBtn);

    getWeatherBtn.innerHTML = `<div class="loader"></div>`;
    getWeatherBtn.disabled = true;

    try {
        await WeatherFunction();
    } catch (e) {
        console.log(e);
    }

    const card = document.querySelector('.weather-card');
    card.insertBefore(input, card.children[1]);
    card.insertBefore(getWeatherBtn, card.children[2]);

    getWeatherBtn.innerHTML = "Get Weather";
    getWeatherBtn.disabled = false;
    input.value = ""; 
});