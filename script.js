let currentLight = "red";

const redLight = document.getElementById("red");
const yellowLight = document.getElementById("yellow");
const greenLight = document.getElementById("green");
const button = document.getElementById("nextBtn");

function updateLight() {

    // Remove all active classes
    redLight.classList.remove("active-red");
    yellowLight.classList.remove("active-yellow");
    greenLight.classList.remove("active-green");

    if (currentLight === "red") {
        redLight.classList.add("active-red");
    }
    else if (currentLight === "green") {
        greenLight.classList.add("active-green");
    }
    else {
        yellowLight.classList.add("active-yellow");
    }
}

button.addEventListener("click", function () {

    if (currentLight === "red") {
        currentLight = "green";
    }
    else if (currentLight === "green") {
        currentLight = "yellow";
    }
    else {
        currentLight = "red";
    }

    updateLight();
});

// Show red light first
updateLight();
