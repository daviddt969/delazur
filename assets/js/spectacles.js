// ==================================================
// 1. Sélection des éléments du DOM
// ==================================================

const modale = document.querySelector(".modale-infolettre");
const ouvrir = document.querySelector(".ouvrir-infolettre");
const formulaire = document.querySelector("#formulaire-infolettre");
const courriel = document.querySelector("#courriel");
const messageCourriel = document.querySelector("#message-courriel");
const confirmation = document.querySelector("#confirmation-infolettre");
const croix = document.querySelector(".croix-infolettre");
const fermer = confirmation.querySelector("button");


// ==================================================
// 2. Ouverture de la fenêtre modale
// ==================================================

function ouvrirModale() {

  // Réinitialise les champs du formulaire.
  formulaire.reset();

  // Affiche le formulaire et masque la confirmation.
  formulaire.hidden = false;
  confirmation.hidden = true;

  // Supprime les anciens messages d'erreur.
  messageCourriel.textContent = "";

  // Supprime l'état d'erreur du champ.
  courriel.removeAttribute("aria-invalid");

  // Ouvre la fenêtre modale.
  modale.showModal();

  // Place le focus sur le champ de saisie.
  courriel.focus();
}


// ==================================================
// 3. Fermeture de la fenêtre modale
// ==================================================

function fermerModale() {

  // Ferme la fenêtre modale.
  modale.close();
}


// ==================================================
// 4. Validation du courriel
// ==================================================

function validerCourriel() {

  // Vérifie si le champ est vide.
  if (courriel.value.trim() === "") {

    messageCourriel.textContent =
      "Veuillez entrer votre adresse courriel.";

    courriel.setAttribute("aria-invalid", "true");

    courriel.focus();

    return false;
  }

  // Vérifie le format du courriel selon les règles HTML.
  if (!courriel.checkValidity()) {

    messageCourriel.textContent =
      "Veuillez entrer une adresse courriel valide.";

    courriel.setAttribute("aria-invalid", "true");

    courriel.focus();

    return false;
  }

  // Supprime les erreurs lorsque le courriel est valide.
  messageCourriel.textContent = "";

  courriel.removeAttribute("aria-invalid");

  return true;
}


// ==================================================
// 5. Soumission du formulaire
// ==================================================

function soumettreFormulaire(evenement) {

  // Empêche le rechargement de la page.
  evenement.preventDefault();

  // Interrompt la fonction si le courriel est invalide.
  if (!validerCourriel()) {
    return;
  }

  // Masque le formulaire.
  formulaire.hidden = true;

  // Affiche le message de confirmation.
  confirmation.hidden = false;

  // Déplace le focus sur le bouton de fermeture.
  fermer.focus();
}


// ==================================================
// 6. Suppression du message d'erreur
// ==================================================

function effacerErreur() {

  // Supprime l'ancien message pendant la saisie.
  messageCourriel.textContent = "";

  // Retire l'indication d'erreur pour les lecteurs d'écran.
  courriel.removeAttribute("aria-invalid");
}


// ==================================================
// 7. Rétablissement du focus
// ==================================================

function restaurerFocus() {

  // Replace le focus sur le bouton qui a ouvert la modale.
  ouvrir.focus();
}


// ==================================================
// 8. Configuration de la validation
// ==================================================

// Désactive les messages natifs du navigateur uniquement
// lorsque JavaScript est disponible.
//
// Permet d'utiliser nos propres messages accessibles.
formulaire.noValidate = true;


// ==================================================
// 9. Gestionnaires d'événements
// ==================================================

// Ouverture de la fenêtre.
ouvrir.addEventListener("click", ouvrirModale);

// Fermeture avec la croix.
croix.addEventListener("click", fermerModale);

// Fermeture avec le bouton de confirmation.
fermer.addEventListener("click", fermerModale);

// Soumission du formulaire.
formulaire.addEventListener("submit", soumettreFormulaire);

// Modification du courriel.
courriel.addEventListener("input", effacerErreur);

// Rétablissement du focus après toute fermeture,
// y compris lorsque l'utilisateur appuie sur Échap.
modale.addEventListener("close", restaurerFocus);
