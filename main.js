async function getWeather() {
      const city = document.getElementById("cityInput").value;

      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        document.getElementById("temp").innerText = "";
        document.getElementById("wind").innerText = "";
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
      const res = await fetch(weatherUrl);
      const data = await res.json();

      const weather = data.current_weather;

      document.getElementById("location").innerText = `${name}, ${country}`;
      document.getElementById("temp").innerText = `Temperatura: ${weather.temperature}°C`;
      document.getElementById("wind").innerText = `Shamol-tezligi: ${weather.windspeed} km/s`;
    }