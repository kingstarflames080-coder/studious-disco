
let chosenService = "";
let chosenPrice = 0;

function selectService(service, price) {

    chosenService = service;
    chosenPrice = price;

    document.getElementById("selectedService").innerText =
        "Selected service: " + service +
        (price > 0 ? " - KSh " + price.toLocaleString() :
        " - Price to be confirmed");

    alert(service + " selected successfully!");
}

function sendWhatsApp() {

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;

    if (name.trim() === "" || phone.trim() === "") {
        alert("Please enter your name and phone number.");
        return;
    }

    if (chosenService === "") {
        alert("Please select a service first.");
        return;
    }

    let businessNumber = "254701953608";

    let message =
        "Hello, my name is " + name +
        ". My phone number is " + phone +
        ". I am interested in " + chosenService +
        ". Price shown: " +
        (chosenPrice > 0 ?
        "KSh " + chosenPrice.toLocaleString() :
        "Please provide a quotation.");

    let whatsappLink =
        "https://wa.me/" + businessNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappLink, "_blank");
}
