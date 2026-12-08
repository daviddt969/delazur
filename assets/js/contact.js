// Récupération du formulaire de contact
const formulaire = document.querySelector("#formulaire-contact");

// Gestion de la soumission du formulaire
formulaire.addEventListener("submit", function (event) {

    // Empêcher l'envoi réel du formulaire
    event.preventDefault();

    // Afficher un message de confirmation
    alert("Merci! Votre formulaire a été soumis avec succès.");

});