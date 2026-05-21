// Search
function handleSearch(e) {
  e.preventDefault();
  const value = document.getElementById("searchInput").value;
  alert("Searching for: " + value);
}

// Slideshow
function nextSlide() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

const slides = document.querySelectorAll('.hero-slide');
let current = 0;

if (slides.length > 1) {
  setInterval(nextSlide, 5000);
}