// Menu burger responsive
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

if (burger) {
  burger.addEventListener("click", () => {
    if (nav) {
      nav.classList.toggle("active");
    }
  });
}
