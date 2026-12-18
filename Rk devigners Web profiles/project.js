const projectTrack = document.querySelector(".project-track");
const projectPanel = document.querySelectorAll(".project-panel");

const projectPrev = document.getElementById("project-prev");
const projectNext = document.getElementById("project-next");

const projectDots = document.querySelectorAll(".project-dot");

let projectCurrent = 0;

function showProject(index) {

    // Gerakkan project
    projectTrack.style.transform =
        `translateX(-${index * 60}rem)`;

    // Update dot
    projectDots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

// Tampilkan project pertama
showProject(projectCurrent);


// NEXT
projectNext.addEventListener("click", function(e) {
    e.preventDefault();

    if (projectCurrent < projectPanel.length - 1) {
        projectCurrent++;
        showProject(projectCurrent);
    }
});


// PREV
projectPrev.addEventListener("click", function(e) {
    e.preventDefault();

    if (projectCurrent > 0) {
        projectCurrent--;
        showProject(projectCurrent);
    }
});


/* KEYBOARD NAVIGATION */
document.addEventListener("keydown", function(e) {
    // Abaikan jika sedang mengetik di input
    if (
        e.target.matches("input, textarea, select") ||
        e.target.isContentEditable
    ) {
        return;
    }

    // Panah kanan: project berikutnya
    if (e.key === "ArrowRight") {
        e.preventDefault();

        if (projectCurrent < projectPanel.length - 1) {
            projectCurrent++;
            showProject(projectCurrent);
        }
    }

    // Panah kiri: project sebelumnya
    if (e.key === "ArrowLeft") {
        e.preventDefault();

        if (projectCurrent > 0) {
            projectCurrent--;
            showProject(projectCurrent);
        }
    }
});
