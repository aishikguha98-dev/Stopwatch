let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function updateTime() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  document.getElementById("time").innerText =
    String(hours).padStart(2, '0') + ":" +
    String(minutes).padStart(2, '0') + ":" +
    String(seconds).padStart(2, '0');
}

function start() {
  if (timer === null) {
    timer = setInterval(updateTime, 1000);
  }
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  seconds = minutes = hours = 0;
  document.getElementById("time").innerText = "00:00:00";
}