const button = document.querySelector(".button");

button.addEventListener("click", () => {
  button.style.transform = "rotate(-360deg)";
  button.addEventListener("transitionend", () => {
    step6.scrollIntoView({ behavior: "smooth" });
    button.style.transform = "rotate(0deg)"
  });
});