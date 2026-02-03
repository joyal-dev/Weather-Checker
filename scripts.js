async function checkWeather() {
      const city = document.getElementById("city").value;
      const apiKey = "2ec63b5ca1488a4d3f8c9b1f3cd2c2e5";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

      const response = await fetch(url);
      const data = await response.json();

      const temp = data.main.temp;
      const condition = data.weather[0].main;

      let message = `🌡️ ${temp}°C | ${condition}`;

      if (condition === "Rain" || temp < 15) {
        message += " ❌ Not good for outing";
      } else {
        message += " ✅ Great for outing!";
      }

      document.getElementById("result").innerText = message;
    }