// Elements
const header = document.getElementById("header");
const logo = document.querySelector(".logo");
const logoIcon = document.querySelector(".logo-icon");
const hamburgerMenu = document.getElementById("hamburger-menu");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-links .link");
const cartBtn = document.querySelector(".cart-btn");
const productCounter = document.querySelector(".total-product-text");
const amazingProposalTime = document.querySelector(".amazing-proposal-time");
const textTime = document.querySelectorAll(".text-time");
const amazingOfferDiv = document.querySelector(".amazing-offer-div");
const amazingOfferImages = document.querySelectorAll(".amazing-offer-div img");

// Add animation to logo on page load
setInterval(() => {
  logo.classList.add("logo-animation");
  setTimeout(() => {
    logo.classList.remove("logo-animation");
  }, 300);
}, 4000);

const body = document.body;
// Toggle mobile menu
hamburgerMenu.addEventListener("click", () => {
  hamburgerMenu.classList.toggle("active");
  navMenu.classList.toggle("active");
  // Prevent body scrolling when menu is open
  if (navMenu.classList.contains("active")) {
    body.style.overflow = "hidden";
  } else {
    body.style.overflow = "auto";
  }
});

// Close menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburgerMenu.classList.remove("active");
    navMenu.classList.remove("active");
    body.style.overflow = "auto";
  });
});

// Time left on the amazing offer
const onedey = 24 * 60 * 60 * 1000; //Convert one dey to milliseconds
const oneHour = 60 * 60 * 1000; //Convert one hour to milliseconds
const oneMinute = 60 * 1000; //Convert one minute to milliseconds

const counter = () => {
  const newDate = new Date("21 june 2026").getTime();
  const currentDate = new Date().getTime();
  const diffrentTime = newDate - currentDate;

  // const dey = Math.floor(diffrentTime / onedey);
  const hour = Math.floor((diffrentTime % onedey) / oneHour);
  const min = Math.floor((diffrentTime % oneHour) / oneMinute);
  const seconde = Math.floor((diffrentTime % oneMinute) / 1000);

  const values = [hour, min, seconde]; //dey,
  textTime.forEach(
    (time, index) => (time.innerHTML = formatNumber(values[index]))
  );
};
const formatNumber = (time) => {
  if (time < 10) {
    return "0" + time;
  } else {
    return time;
  }
};
setInterval(counter, 1000);

// amazingOfferDiv :: scrollbar
amazingOfferImages.forEach((img) => {
  img.setAttribute("draggable", "false");
});

let isDown = false;
let startX = null;
let scrollLeft = null;

amazingOfferDiv.addEventListener("mousedown", (e) => {
  isDown = true;
  amazingOfferDiv.classList.add("active");
  startX = e.pageX - amazingOfferDiv.offsetLeft;
  scrollLeft = amazingOfferDiv.scrollLeft;
});

amazingOfferDiv.addEventListener("mouseleave", () => {
  isDown = false;
  amazingOfferDiv.classList.remove("active");
});

amazingOfferDiv.addEventListener("mouseup", () => {
  isDown = false;
  amazingOfferDiv.classList.remove("active");
});

amazingOfferDiv.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - amazingOfferDiv.offsetLeft;
  const walk = (x - startX) * 2; // سرعت drag
  amazingOfferDiv.scrollLeft = scrollLeft - walk;
});

//  Swiper Slider
const swiper = new Swiper(".myMainSwiper", {
  direction: "horizontal",
  loop: true,
  speed: 800,
  grabCursor: true,

  autoplay: {
    delay: 3000,
  },

  // pagination: {
  //   el: ".swiper-pagination",
  //   clickable: true,
  //   dynamicBullets: true,
  // },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  scrollbar: {
    el: ".swiper-scrollbar",
    draggable: true,
  },

  effect: "slide",

  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 5,
    },
    480: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 1,
      spaceBetween: 15,
    },
    1024: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
  },

  parallax: true,
  preloadImages: false,
  lazy: {
    loadPrevNext: true,
  },
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
