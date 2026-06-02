function refreshWeather(response){
    console.log(response.data);
    let temperatureElement=document.querySelector("#temperature");
    temperatureElement.innerHTML=Math.round(response.data.temperature.current) +"°c";
    let descriptionElement=document.querySelector("#description");
    descriptionElement.innerHTML=(response.data.condition.description);
    let humidityElement=document.querySelector("#humidity");
    humidityElement.innerHTML=`${response.data.temperature.humidity}%`;
    let speedElement=document.querySelector("#speed");
    speedElement.innerHTML=`${response.data.wind.speed}km/h`;
    let date=new Date(response.data.time*1000);
    let timeElement=document.querySelector("#time");
    timeElement.innerHTML=formatDate(date);
    let iconElement=document.querySelector("#icon");
     iconElement.innerHTML= `<img src="${response.data.condition.icon_url}"/>`;
 
    
}


function formatDate(date){
    let minutes=date.getMinutes();
    let hours=date.getHours();
        minutes = minutes.toString().padStart(2, "0");
    hours = hours.toString().padStart(2, "0");

    let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let day=days[date.getDay()];
    return`${day} ${hours}:${minutes}`;


}


function searchCity(city){
    let apiKey="o08a4413d9b143ctb6884e5248b4ccaf";
    let apiUrl=`https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
    axios.get(apiUrl).then(refreshWeather);

}

function handleSearchSubmit(event){
    event.preventDefault();
    let searchInput=document.querySelector("#search-form-input");
    let cityElement=document.querySelector("#city");
    cityElement.innerHTML =searchInput.value;
    searchCity(searchInput.value);
}
let searchFormElement=document.querySelector("#search-form");
searchFormElement.addEventListener("submit",handleSearchSubmit);