let time = 10;

let timer = document.getElementById("timer");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {

    let x = setInterval(function () {

        timer.textContent = time;

        time--;

        if (time < 0) {
            clearInterval(x);
            timer.textContent = "Time Up!";
        }

    }, 1000);

});