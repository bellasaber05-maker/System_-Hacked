let progress = 0;
let timeLeft = 8;

const progressBar = document.getElementById("progress");
const percentage = document.getElementById("percentage");
const timer = document.getElementById("timer");

const progressInterval = setInterval(() => {

    progress += 2;

    if (progress > 100) {
        progress = 100;
    }

    progressBar.style.width = progress + "%";
    percentage.textContent = progress + "%";

}, 150);


const countdown = setInterval(() => {

    timeLeft--;

    timer.textContent = timeLeft;

    if (timeLeft <= 0) {

        clearInterval(countdown);
        clearInterval(progressInterval);

        document.getElementById("scareScreen").style.display = "none";

        document.getElementById("finalScreen").style.display = "flex";

    }

}, 1000);