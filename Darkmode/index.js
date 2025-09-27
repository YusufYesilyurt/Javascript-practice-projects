let body = document.querySelector("body");
let h1 = document.querySelector("h1");

function darkMode() {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    return (h1.innerHTML = "Dark Mode");
  } else {
    return (h1.innerHTML = "Light Mode");
  }
}
