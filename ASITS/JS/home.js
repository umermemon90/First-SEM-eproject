//hero slide ka js//

let slides = document.querySelectorAll('.hero-slide');
let currentIndex = 0;
let interval = setInterval(nextSlide, 4000); 

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

// Buttons click ka js//
document.querySelector('.next').addEventListener('click', () => {
  nextSlide();
  resetInterval();
});
document.querySelector('.prev').addEventListener('click', () => {
  prevSlide();
  resetInterval();
});


function resetInterval() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 4000);
}
