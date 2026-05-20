const upBtn = document.getElementById("upBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    upBtn.classList.add("show");
  } else {
    upBtn.classList.remove("show");
  }
});

upBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
