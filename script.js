const menuIcon = document.getElementById('menu-icon');
const navMenu = document.getElementById('nav-menu');
const closeIcon = document.getElementById('close-icon');

// Toggle the main menu on mobile
menuIcon.addEventListener('click', () => {
    navMenu.classList.add('active');
});

closeIcon.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

// Dropdown functionality for Products
const dropdown = document.querySelector('.dropdown');
const dropdownMenu = dropdown.querySelector('.dropdown-menu');

dropdown.addEventListener('click', (e) => {
    // e.preventDefault(); // Prevent navigating to #
    dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
});
// about slider mission

let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    const slider = document.querySelector('.slider');
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Initialize the first slide
showSlide(currentSlide);
