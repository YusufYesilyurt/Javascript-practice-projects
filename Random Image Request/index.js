const baseUrl = "https://dog.ceo/api/breeds/image/random";
let imageDiv = document.getElementById("image");
const loadingDiv = document.getElementById("loading");

function fetchRandomImage() {
  loadingDiv.style.display = "block";
  imageDiv.innerHTML = "";
  
  fetch(baseUrl)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Url de Hata var.", res.status);
      }
      return res.json();
    })
    .then((res) => {
      loadingDiv.style.display = "none";
      imageDiv.innerHTML = `<img class="dog-image" src="${res.message}" alt="Dog Image not found">`;
    })
    .catch((error) => {
      loadingDiv.style.display = "none";
      console.error("Bir hata oluştu", error);
      imageDiv.innerHTML = `<p style="color: red;">Bir hata oluştu. Lütfen tekrar deneyin.</p>`;
    });
}
