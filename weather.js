// Вставте свій ключ з https://home.openweathermap.org/api_keys
const API_KEY = 'e30fbec004d4f59b16e0154a053e0c3e';

const button = document.getElementById('getWeather');
const weatherDiv = document.getElementById('weather');

button.addEventListener('click', () => {
  const city = document.getElementById('city').value.trim() || 'London';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ua`;

  weatherDiv.textContent = 'Завантаження...';

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error('Помилка: ' + response.status);
      return response.json();
    })
    .then(data => {
      const temp = data.main.temp;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;

      weatherDiv.innerHTML = `
        <h3>Погода в місті ${data.name}</h3>
        <p>Температура: ${temp} °C</p>
        <p>Вологість: ${humidity} %</p>
        <p>Швидкість вітру: ${wind} м/с</p>
      `;
    })
    .catch(err => {
      weatherDiv.textContent = err.message;
    });
});
