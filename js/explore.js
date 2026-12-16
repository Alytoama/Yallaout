// PD3 - Lara Yasser
var names = ["Nile-side dining", "Cozy cafe", "Park walks", "Bowling night", "Rooftop dining"];
var areas = ["Zamalek", "Maadi", "Giza", "New Cairo", "Downtown"];
var categories = ["Restaurants", "Cafes", "Outdoor", "Entertainment", "Restaurants"];
var prices = [500, 200, 80, 300, 450];

function showActivities() {
    var search = document.getElementById("searchName").value.toLowerCase();
    var area = document.getElementById("area").value;
    var category = document.getElementById("category").value;
    var maxPriceText = document.getElementById("maxPrice").value;
    var result = "";
    var found = 0;

    for (var i = 0; i < names.length; i++) {
        var nameMatches = names[i].toLowerCase().includes(search);
        var areaMatches = area == "" || areas[i] == area;
        var categoryMatches = category == "" || categories[i] == category;
        var priceMatches = maxPriceText == "" || prices[i] <= Number(maxPriceText);

        if (nameMatches && areaMatches && categoryMatches && priceMatches) {
            result += "<div class='card'><h3>" + names[i] + "</h3><p>" +
                areas[i] + " · " + categories[i] + "</p><p>From " +
                prices[i] + " EGP per person</p></div>";
            found++;
        }
    }

    document.getElementById("activityCount").innerHTML = found + " activities found.";
    if (found == 0) {
        result = "<p>No activities found. Try changing your filters.</p>";
    }
    document.getElementById("activityResult").innerHTML = result;
}

function resetFilters() {
    document.getElementById("searchName").value = "";
    document.getElementById("area").value = "";
    document.getElementById("category").value = "";
    document.getElementById("maxPrice").value = "";
    showActivities();
}

window.onload = showActivities;
