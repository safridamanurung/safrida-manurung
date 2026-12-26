// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

// TUTUP MENU SETELAH LINK DIKLIK
document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// FORMULIR PENDAFTARAN DEMO
const registrationForm =
    document.getElementById("registrationForm");

const formMessage =
    document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const study = document.getElementById("study").value;

    if (!name || !email || !phone || !study) {
        formMessage.style.color = "red";
        formMessage.textContent =
            "Mohon lengkapi seluruh formulir.";
        return;
    }

    formMessage.style.color = "#258653";
    formMessage.textContent =
        "Terima kasih, " + name +
        "! Simulasi pendaftaran berhasil diisi.";

    registrationForm.reset();
});

// ANIMASI SAAT SCROLL
const animatedElements = document.querySelectorAll(
    ".program-card, .news-card, .process-item, .contact-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity .6s ease, transform .6s ease";
        observer.observe(element);
    });
}