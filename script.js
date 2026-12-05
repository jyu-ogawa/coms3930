// Implemented heavily through the use of Gemini

const toggleButton = document.getElementById('dark-mode-toggle');
const htmlElement = document.documentElement;

// Check for saved user preference in localStorage or system settings
const currentTheme = localStorage.getItem('theme') || 
                     (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

htmlElement.setAttribute('data-theme', currentTheme);
updateButtonText(currentTheme);

toggleButton.addEventListener('click', () => {
    let theme = htmlElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateButtonText(newTheme);
});

function updateButtonText(theme) {
    toggleButton.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}


// slideshow gallery mod4

let slideIndex = 1;
const slides = document.querySelectorAll(".slide-container .slide");
const thumbnails = document.querySelectorAll(".slide-container .demo");

if (slides.length > 0) {
  showSlides(slideIndex);
}

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  if (slides.length === 0) return;

  slideIndex = ((n - 1 + slides.length) % slides.length) + 1;

  slides.forEach((slide, index) => {
    slide.style.display = index === slideIndex - 1 ? "block" : "none";
  });
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.classList.toggle("active", index === slideIndex - 1);
  });
}