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

// header compact on scroll

const header = document.querySelector("header");
const documentPane = document.querySelector(".document-pane");
let lastScrollPosition = 0;

function updateHeader(scrollPosition) {
    const delta = scrollPosition - lastScrollPosition;

    if (scrollPosition <= 12) {
        header.classList.remove("is-compact");
    } else if (delta > 3) {
        header.classList.add("is-compact");
    } else if (delta < -3) {
        header.classList.remove("is-compact");
    }

    lastScrollPosition = scrollPosition;
}

documentPane.addEventListener("scroll", () => updateHeader(documentPane.scrollTop), { passive: true });
window.addEventListener("scroll", () => updateHeader(window.scrollY), { passive: true });

document.querySelector(".nav-title").addEventListener("click", (event) => {
    event.preventDefault();
    documentPane.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
    header.classList.remove("is-compact");
});