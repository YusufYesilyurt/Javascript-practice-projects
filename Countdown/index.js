const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const timerContainer = document.getElementById("timerContainer");
const newYearContainer = document.getElementById("newYearContainer");

function getNextNewYearDate() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  return new Date(`January 1,${nextYear} 00:00:00`);
}
function updatePageTitle() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  document.title = `${nextYear} için geri sayım`;
}

let newYearDate = getNextNewYearDate();
updatePageTitle();

function updateCountdown() {
  const now = new Date();
  const distance = newYearDate.getTime() - now.getTime();

  if (distance <= 0) {
    showHappyNewYear();
    return;
  }
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  daysEl.innerText = days;
  hoursEl.innerText = hours;
  minutesEl.innerText = minutes;
  secondsEl.innerText = seconds;
}

function showHappyNewYear() {
  timerContainer.classList.add("none");
  newYearContainer.classList.remove("none");
  setTimeout(() => {
    newYearDate = getNextNewYearDate();
    updatePageTitle();
    timerContainer.classList.remove("none");
    newYearContainer.classList.add("none");
    updateCountdown();
  }, 40000);
}
updateCountdown();
setInterval(updateCountdown, 1000);
