// farklı selectors lar
let redButton = document.getElementById("btn-red");
let blueButton = document.getElementsByClassName("btn-blue")[0];
let greenButton = document.querySelector(".btn-green");

redButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "red";
  localStorage.setItem("background", "red");
});
blueButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "blue";
  localStorage.setItem("background", "blue");
});
greenButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "green";
  localStorage.setItem("background", "green");
});

function backgroundInStorage() {
  if (localStorage.getItem("background") != "") {
    document.body.style.backgroundColor = localStorage.getItem("background");
  } else {
    return true;
  }
}
backgroundInStorage();
