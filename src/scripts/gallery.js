const slides = document.querySelectorAll(".gallery-slide");
let current = 0;
let timer;

function show(step) {
  slides[current].classList.remove("is-active");
  current = (current + step + slides.length) % slides.length;
  slides[current].classList.add("is-active");
}

function play() {
  clearInterval(timer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setInterval(() => show(1), 3500);
  }
}

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    show(Number(button.dataset.gallery));
    play();
  });
});

if (slides.length) play();
