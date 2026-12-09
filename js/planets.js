const planetBoxes = document.querySelectorAll(".planet-box");
const alignButton = document.querySelector(".align");

alignButton.addEventListener("click", () => {
  planetBoxes.forEach(planetBox => {
    planetBox.style.animationDuration = "14s";
  })
});
