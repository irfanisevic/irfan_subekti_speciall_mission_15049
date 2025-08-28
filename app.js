const sections = document.querySelectorAll("section");

function showSections() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach((sec) => {
    const boxTop = sec.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      sec.classList.add("show");
    } else {
      sec.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", showSections);
showSections();
