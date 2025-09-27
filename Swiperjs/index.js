const swiper1 = new Swiper(".mySwiper1", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: " .mySwiper1 .swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".mySwiper1 .swiper-button-next",
    prevEl: ".mySwiper1 .swiper-button-prev",
  },
});

const swiper2 = new Swiper(".mySwiper2", {
  effect: "cards",
  grabCursor: true,
});