AOS.init({
  duration: 1000,
  once: true
});
//navbar scrolling js//
let lastScrollTop = 0
let navbar = document.querySelector(".navbar")

window.onscroll = function () {
  let currentScroll = window.pageYOffset || document.documentElement.scrollTop
  if (currentScroll > lastScrollTop) {
    navbar.style.display = "none"
  } else {
    navbar.style.display = "block"
  }
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll
}

