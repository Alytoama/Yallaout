// PD3 - Yassin Saleh
var suggestions = [];
var voteCounts = [];
var voterNames = [];

function addSuggestion() {
    var suggestion = document.getElementById("suggestion").value;

    if (suggestion.trim() == "") {
        document.getElementById("suggestionMessage").innerHTML = "Please enter an activity.";
        return;
    }

    if (suggestions.indexOf(suggestion) != -1) {
        document.getElementById("suggestionMessage").innerHTML = "This suggestion already exists.";
        return;
    }

    suggestions.push(suggestion);
    voteCounts.push(0);
    document.getElementById("suggestion").value = "";
    document.getElementById("suggestionMessage").innerHTML = "Suggestion added.";
    updateVotingList();
}

function updateVotingList() {
    var options = "<option value=''>Choose an activity</option>";
    var results = "";

    for (var i = 0; i < suggestions.length; i++) {
        options += "<option value='" + i + "'>" + suggestions[i] + "</option>";
        results += "<p>" + suggestions[i] + " — " + voteCounts[i] + " votes</p>";
    }

    document.getElementById("voteChoice").innerHTML = options;
    document.getElementById("voteResults").innerHTML = results;
}

function castVote() {
    var name = document.getElementById("voterName").value;
    var choice = document.getElementById("voteChoice").value;

    if (name.trim() == "" || choice == "") {
        document.getElementById("voteMessage").innerHTML = "Enter your name and select an option.";
        return;
    }

    for (var i = 0; i < voterNames.length; i++) {
        if (voterNames[i].toLowerCase() == name.toLowerCase()) {
            document.getElementById("voteMessage").innerHTML = "This person has already voted.";
            return;
        }
    }

    voterNames.push(name);
    voteCounts[Number(choice)]++;
    document.getElementById("voteMessage").innerHTML = "Your vote has been counted.";
    document.getElementById("voterName").value = "";
    updateVotingList();
}
