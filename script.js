// Menu para celulares
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Fecha o menu ao clicar em um link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Atualiza o ano automaticamente
const ano = document.getElementById("ano");
ano.textContent = new Date().getFullYear();