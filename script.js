let weather = {
    apiKey : "0d97128da82d3a89cfd7b0cdb6a0153f",
    fetchWeather: function(city){
        fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city +"&units=metric&appid=" + this.apiKey)
        .then(response => response.json()) //then = a promise response=data
        .then (data =>{
            console.log(data)
            this.displayWeather(data);
        } )
    },
    displayWeather: function(data){ //weatherInfo = data
        const {name} = data; //destructuring
        // const name = data.name;
        const {icon, description} = data.weather[0];
        const {temp, humidity} = data.main;
        const {speed} = data.wind;

        // filling my html with information
        const cityName = document.querySelector(".city");
        cityName.innerHTML = "Weather in " + name;

        const temperature = document.getElementById("temp");
        temperature.innerHTML = temp + "°C"; 

        const iconImg = document.querySelector(".icon");
        iconImg.src = "https://openweathermap.org/img/wn/" + icon + ".png";

        const descriptionInfo = document.querySelector(".description");
        descriptionInfo.innerHTML = description; 

        const humidityInfo = document.querySelector(".humidity");
        humidityInfo.innerHTML = "Humidity: " + humidity + "%"; 

        const windSpeed = document.querySelector(".wind");
        windSpeed.innerHTML = "Wind Speed: " + speed + " km/h"; 

        //dynamic background
        document.body.style.backgroundImage = "url('https://source.unsplash.com/1600x900/?" + name + "')";
    }
}

//Default weather
weather.fetchWeather("lebanon");

//name of the country and the button
const country = document.querySelector(".search-bar"); //country's input
const searchBtn = document.querySelector(".bi");  // button 

//searching event
searchBtn.addEventListener("click", ()=>{
    weather.fetchWeather(country.value);
});


// Get the input field
var searchBar = document.querySelector(".search-bar");

// Execute a function when the user presses a key on the keyboard
searchBar.addEventListener("keypress", (e) => {
  // If the user presses the "Enter" key on the keyboard
  if (e.key === "Enter") {
    // Cancel the default action, if needed
    e.preventDefault();
    // Trigger the button element with a click
    searchBtn.click();
  }
});
