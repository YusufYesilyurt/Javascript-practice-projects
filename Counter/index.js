let counter = document.getElementById("counter");
let buttonIncrease = document.getElementById("increase");
let buttonDecrease = document.getElementById("decrease");
let buttonReset = document.getElementById("reset");

let count = 0;

buttonIncrease.addEventListener("click", () => {
  count += 1;
  counter.innerHTML = count;
});
buttonDecrease.addEventListener("click", () => {
  count -= 1;
  counter.innerHTML = count;
});
buttonReset.addEventListener("click", () => {
  count = 0;
  counter.innerHTML = count;
});
