
    function searchtemp() {
      const city = document.getElementById("cityname").value;
      if (!city) {
        document.getElementById("error").innerHTML = "⚠️ Please enter a city name.";
        document.getElementById("result").innerHTML = "";
        return;
      }

      document.getElementById("error").innerHTML = "";
      document.getElementById("result").innerHTML = "⏳ Fetching weather...";


      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(response => response.json())
        .then(geoData => {
          if (!geoData.results || geoData.results.length === 0) {
            document.getElementById("error").innerHTML = "❌ City not found!";
            document.getElementById("result").innerHTML = "";

            return;
          }

          const latitude = geoData.results[0].latitude;
          const longitude = geoData.results[0].longitude;


          const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

          return fetch(weatherUrl);
        })
        .then(response => response ? response.json() : null)
        .then(weatherData => {
          if (!weatherData || !weatherData.current_weather) return;

          document.getElementById("result").innerHTML = `
            🌍 <strong>City:</strong> ${city} <br>
            🌡️ <strong>Temperature:</strong> ${weatherData.current_weather.temperature} °C <br>
            💨 <strong>Wind Speed:</strong> ${weatherData.current_weather.windspeed} km/h <br>
            🧭 <strong>Wind Direction:</strong> ${weatherData.current_weather.winddirection}° <br>
            ⏰ <strong>Time:</strong> ${weatherData.current_weather.time} <br>
        `;
        })
        .catch(error => {
          document.getElementById("error").innerHTML = "⚠️ Error fetching data!";
          document.getElementById("result").innerHTML = "";
          console.log("Error:", error);
        });
    }
