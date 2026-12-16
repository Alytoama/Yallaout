// PD3 - Aly Toama
function getWeather() {
    var city = document.getElementById("city").value;
    var latitude;
    var longitude;

    if (city == "") {
        document.getElementById("weatherResult").innerHTML = "Please choose a city.";
        return;
    }

    if (city == "Cairo") {
        latitude = 30.04;
        longitude = 31.23;
    } else if (city == "Alexandria") {
        latitude = 31.20;
        longitude = 29.91;
    } else {
        latitude = 30.01;
        longitude = 31.20;
    }

    document.getElementById("weatherResult").innerHTML = "Loading weather...";

    var url = "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitude + "&longitude=" + longitude +
        "&current=temperature_2m,weather_code";

    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var temperature = data.current.temperature_2m;
            var code = data.current.weather_code;
            var condition = "Cloudy";

            if (code == 0 || code == 1) {
                condition = "Clear";
            } else if (code >= 51) {
                condition = "Rainy";
            }

            document.getElementById("weatherResult").innerHTML =
                city + ": " + temperature + "°C — " + condition + ".";

            if (condition == "Rainy" || temperature > 35) {
                document.getElementById("recommendation").innerHTML =
                    "Recommendation: Choose indoor activities such as cafes or bowling.";
            } else {
                document.getElementById("recommendation").innerHTML =
                    "Recommendation: Try outdoor cafes, park walks or rooftop dining.";
            }
        })
        .catch(function() {
            document.getElementById("weatherResult").innerHTML =
                "Weather data could not be loaded. Please try again.";
            document.getElementById("recommendation").innerHTML = "";
        });
}
