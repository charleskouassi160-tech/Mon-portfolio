// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const menuOuvert = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", menuOuvert);

    menuToggle.textContent = menuOuvert ? "✕" : "☰";

});

// FERMER LE MENU APRÈS UN CLIC
const liensMenu = document.querySelectorAll(".nav-links a");

liensMenu.forEach(function(lien) {

    lien.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

// ANNÉE AUTOMATIQUE
document.getElementById("annee").textContent = new Date().getFullYear();

// BOUTON RETOUR EN HAUT
const boutonHaut = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        boutonHaut.style.display = "block";
    } else {
        boutonHaut.style.display = "none";
    }

});

boutonHaut.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FORMULAIRE DE CONTACT
const formulaire = document.getElementById("contact-form");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const resultat = document.getElementById("form-result");

    if (nom === "" || email === "" || message === "") {

        resultat.textContent = "Veuillez remplir tous les champs.";

        resultat.style.color = "#f87171";

        return;

    }

    const destinataire = "TON-EMAIL-ICI@example.com";

    const sujet = encodeURIComponent("Message depuis mon portfolio");

    const corps = encodeURIComponent(
        "Nom : " + nom +
        "\nEmail : " + email +
        "\n\nMessage :\n" + message
    );

    const lienEmail = "mailto:" + destinataire +
        "?subject=" + sujet +
        "&body=" + corps;

    resultat.textContent = "Ouverture de votre application email...";

    resultat.style.color = "#38bdf8";

    window.location.href = lienEmail;

});