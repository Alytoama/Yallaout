// PD3 - Hannah Waleed
function calculateBudget() {
    var budgetText = document.getElementById("budget").value;
    var foodText = document.getElementById("food").value;
    var transportText = document.getElementById("transport").value;
    var activitiesText = document.getElementById("activities").value;

    if (budgetText == "" || foodText == "" || transportText == "" || activitiesText == "") {
        document.getElementById("budgetResult").innerHTML = "Please fill in all the boxes.";
        return;
    }

    var budget = Number(budgetText);
    var food = Number(foodText);
    var transport = Number(transportText);
    var activities = Number(activitiesText);

    if (budget < 0 || food < 0 || transport < 0 || activities < 0) {
        document.getElementById("budgetResult").innerHTML = "Costs cannot be negative.";
        return;
    }

    var total = food + transport + activities;
    var remaining = budget - total;

    if (remaining >= 0) {
        document.getElementById("budgetResult").innerHTML =
            "Total expenses: " + total + " EGP<br>Remaining budget: " + remaining + " EGP";
    } else {
        document.getElementById("budgetResult").innerHTML =
            "Total expenses: " + total + " EGP<br>Over budget by: " + Math.abs(remaining) + " EGP";
    }
}
