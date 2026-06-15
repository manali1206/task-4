const apiKey = "YOUR_API_KEY";

async function getWeather() {

    const city = document.getElementById("cityInput").value;
    const error = document.getElementById("error");

    error.textContent = "";

    if(city === ""){
        error.textContent = "Please enter a city name";
        return;
    }

    try {

        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").textContent =
            `🌡 Temperature: ${data.main.temp} °C`;

        document.getElementById("humidity").textContent =
            `💧 Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").textContent =
            `🌬 Wind Speed: ${data.wind.speed} m/s`;

        document.getElementById("description").textContent =
            `☁ Weather: ${data.weather[0].description}`;

    }
    catch(err){
        error.textContent = err.message;
    }
}