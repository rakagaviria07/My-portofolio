const slides = document.querySelector(".slide-track");
const slide = document.querySelectorAll(".slide");

const prev = document.getElementById("prev");
const next = document.getElementById("next");

const aboutDots = document.querySelectorAll(".about-dot");

let currentSlide = 0;

function showSlide(index) {
    slides.style.transform =
        `translateX(-${index * 70}rem)`;

    aboutDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

showSlide(currentSlide);

next.addEventListener("click", function(e) {
    e.preventDefault();

    if (currentSlide < slide.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
});

prev.addEventListener("click", function(e) {
    e.preventDefault();

    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
});


/* KEYBOARD NAVIGATION — ABOUT */
document.addEventListener("keydown", function(e) {
    // Jangan mengganggu saat sedang mengetik
    if (
        e.target.matches("input, textarea, select") ||
        e.target.isContentEditable
    ) {
        return;
    }

    // Panah kanan: slide berikutnya
    if (e.key === "ArrowRight") {
        e.preventDefault();

        if (currentSlide < slide.length - 1) {
            currentSlide++;
            showSlide(currentSlide);
        }
    }

    // Panah kiri: slide sebelumnya
    if (e.key === "ArrowLeft") {
        e.preventDefault();

        if (currentSlide > 0) {
            currentSlide--;
            showSlide(currentSlide);
        }
    }
});
