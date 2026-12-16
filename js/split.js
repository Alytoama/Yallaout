// PD3 - Mona Mohamed
function splitBill() {
    var billText = document.getElementById("bill").value;
    var extraText = document.getElementById("extra").value;
    var peopleText = document.getElementById("people").value;

    if (billText == "" || peopleText == "") {
        document.getElementById("splitResult").innerHTML = "Enter the bill and number of people.";
        return;
    }

    var bill = Number(billText);
    var extra = 0;
    if (extraText != "") {
        extra = Number(extraText);
    }
    var people = Number(peopleText);

    if (bill < 0 || extra < 0 || people <= 0 || people % 1 != 0) {
        document.getElementById("splitResult").innerHTML = "Enter valid amounts and a whole number of people.";
        return;
    }

    var total = bill + extra;
    var share = total / people;

    document.getElementById("splitResult").innerHTML =
        "Total shared cost: " + total.toFixed(2) + " EGP<br>Each person pays: " + share.toFixed(2) + " EGP";
}
