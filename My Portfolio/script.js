document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".sidebar a");
    const hamburger = document.getElementById("hamburger");
    const sidebar = document.getElementById("sidebar");
    const closeBtn = document.getElementById("closeBtn");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeLightbox = document.getElementById("closeLightbox");
    const images = document.querySelectorAll(".card img, .certificate img");

    function updateActiveLink() {
        let current = "home";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute("id") || "home";
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    }

    if (hamburger && sidebar && closeBtn) {
        hamburger.addEventListener("click", () => {
            sidebar.classList.add("active");
        });

        closeBtn.addEventListener("click", () => {
            sidebar.classList.remove("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                sidebar.classList.remove("active");
            });
        });
    }

    if (lightbox && lightboxImg && closeLightbox) {
        images.forEach(img => {
            img.addEventListener("click", () => {
                lightbox.style.display = "flex";
                lightboxImg.src = img.src;
            });
        });

        closeLightbox.addEventListener("click", () => {
            lightbox.style.display = "none";
        });

        lightbox.addEventListener("click", (event) => {
            if (event.target !== lightboxImg) {
                lightbox.style.display = "none";
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();
});

function openProject(url) {
    window.open(url, "_blank");
}

const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeModalBtn = document.querySelector(".close-modal");

function openVideo(src) {
    if (!modal || !modalVideo) return;

    modal.style.display = "flex";
    modalVideo.src = src;
    modalVideo.load();
    modalVideo.play();
}

function closeVideo() {
    if (!modal || !modalVideo) return;

    modal.style.display = "none";
    modalVideo.pause();
    modalVideo.src = "";
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeVideo);
}

if (modal) {
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeVideo();
        }
    });
}

