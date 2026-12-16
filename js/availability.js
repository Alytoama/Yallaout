// PD3 - Adam Abousen
var friendNames = [];
var friendTimes = [];

function addAvailability() {
    var name = document.getElementById("friend").value;
    var time = document.getElementById("slot").value;

    if (name == "" || time == "") {
        document.getElementById("availabilityMessage").innerHTML = "Enter a name and choose a time.";
        return;
    }

    // Do not add the same friend to the same time twice.
    for (var i = 0; i < friendNames.length; i++) {
        if (friendNames[i].toLowerCase() == name.toLowerCase() && friendTimes[i] == time) {
            document.getElementById("availabilityMessage").innerHTML = "This friend was already added to that time.";
            return;
        }
    }

    friendNames.push(name);
    friendTimes.push(time);
    document.getElementById("availabilityMessage").innerHTML = "Availability added!";
    document.getElementById("friend").value = "";
    document.getElementById("slot").value = "";
    showAvailability();
}

function showAvailability() {
    var listText = "";
    var uniqueTimes = [];
    var counts = [];

    for (var i = 0; i < friendTimes.length; i++) {
        if (uniqueTimes.indexOf(friendTimes[i]) == -1) {
            uniqueTimes.push(friendTimes[i]);
            counts.push(0);
        }
    }

    for (var i = 0; i < friendTimes.length; i++) {
        var position = uniqueTimes.indexOf(friendTimes[i]);
        counts[position]++;
        listText += friendNames[i] + " is available: " + friendTimes[i] + "<br>";
    }

    document.getElementById("availabilityList").innerHTML = listText;

    var highest = 0;
    for (var i = 0; i < counts.length; i++) {
        if (counts[i] > highest) {
            highest = counts[i];
        }
    }

    var bestText = "Most popular time: ";
    for (var i = 0; i < counts.length; i++) {
        if (counts[i] == highest) {
            bestText += uniqueTimes[i] + " (" + counts[i] + " friends) ";
        }
    }
    document.getElementById("bestTime").innerHTML = bestText;
}
