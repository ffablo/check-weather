const cities = ["Nairobi","Mombasa", "Nyeri", "Thika", "Kisii", "Laikipi", "Embakasi","Githurai", "Muranga", "Juja","Kajiado"];
 
function showSuggestions(input){
    const suggestionBox = document.getElementById("Suggestions");
    suggestionBox.innerHTML = "";


    if (input.length === 0) 
        return;
     const matches = cities.filter(function(city){
        return city.toLowerCase().includes(input.toLowerCase());
    });
    matches.forEach(function(match){
        const div =document.createElement("div");
        div.textContent = match;
        div.onclick = function(){
            document.getElementById("cityInput").value = match;
            suggestionBox.innerHTML = "";

        };
        suggestionBox.appendChild(div);
    });
};


async function getWeather() {
    const cityInput = document.getElementById("cityInput").value;
    const apiKey = "00efd4ee91b621a37913ad546b3af9ef";
    const Display = document.getElementById("weatherResult");

    if (!cityInput){
        Display.textContent = "Please enter city name !!"
        return;
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=${apiKey}&units=metric`;

    try{
        const response = await fetch(url);
        if (!response.ok){
            throw new Error("data not found");
        }
        const data = await response.json();
        const temp = data.main.temp;
        const desc = data.weather[0].description;

        Display.textContent = `🌥️The current temperature in ${cityInput} is ${temp}°C ~ ${desc}🌦️`;

    }
    catch(error){
       alert(Display.textContent = "😒🤷‍♂️UNABLE TO FETCH DATA!!!");
    }
}