const navbar = document.querySelector(".navbar");
const backTopBtn = document.querySelector(".back-top");
const navbarToggleBtn = document.querySelector(".navbar-toggler");

// navbar, and back to top button show/hide on scroll
function showHideNavbarBackBtn() {
  if (window.scrollY >= 200) {
    navbar.classList.add("bg-main-transparent");
  } else {
    navbar.classList.remove("bg-main-transparent");
  }

  if (window.scrollY >= 1000) {
    backTopBtn.classList.remove("hide");
  } else {
    backTopBtn.classList.add("hide");
  }
}
document.addEventListener("scroll", showHideNavbarBackBtn);

// back to top button
backTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});

// testimonials carousel
document.addEventListener("DOMContentLoaded", () => {
  showHideNavbarBackBtn();
  document.querySelector(".own-carousel__container").ownCarousel({
    itemPerRow: 3,
    itemWidth: 33,
    autoplay: 3000,
    responsive: {
      1200: [2, 49],
      992: [1, 100],
    },
  });

  responsive();
});

// disable all forms
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
});
