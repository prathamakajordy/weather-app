function getWeather() {
    const city = document.getElementById("city").value.trim();

    if (city === "") {
        document.getElementById("result").innerHTML = "<p style='color:red;'>Please enter a city name!</p>";
        return;
    }

    const apiKey = "d67e91c643408449f99d4cc7b6b01cd0";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod === "404") {
                document.getElementById("result").innerHTML = "<p style='color:red;'>City not found!</p>";
                return;
            }

            // Using separate classes for styling
            document.getElementById("result").innerHTML = `
                <h2 class="city-name">${data.name}, ${data.sys.country}</h2>
                <h1 class="temperature">${Math.round(data.main.temp)}°C</h1>
                <p class="description">${data.weather[0].description}</p>
                
                <div class="details">
                    <div class="col">
                        <span>${data.main.humidity}%</span>
                        <p>Humidity</p>
                    </div>
                    <div class="col">
                        <span>${data.wind.speed} m/s</span>
                        <p>Wind Speed</p>
                    </div>
                </div>
            `;
        })
        .catch(() => {
            document.getElementById("result").innerHTML = "<p style='color:red;'>Error fetching data!</p>";
        });
}