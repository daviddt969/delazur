// ==================================================
// 1. Sélection des éléments du DOM
// ==================================================

const formulaire = document.querySelector("#formulaire-contact");

const prenom = document.querySelector("#prenom");
const nom = document.querySelector("#nom");
const courriel = document.querySelector("#courriel");
const naissance = document.querySelector("#naissance");
const age = document.querySelector("#age");
const telephone = document.querySelector("#telephone");
const codePostal = document.querySelector("#code-postal");
const note = document.querySelector("#note");
const motDePasse = document.querySelector("#mot-de-passe");

const message = document.querySelector("#message-formulaire");
const affichageNote = document.querySelector("#affichage-note");


// ==================================================
// 2. Configuration des règles de validation
// ==================================================

// Vérifie la structure de l'adresse courriel.
const REGEX_COURRIEL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Vérifie le format du numéro de téléphone.
const REGEX_TELEPHONE = /^\d{3}[- ]?\d{3}[- ]?\d{4}$/;

// Vérifie le format d'un code postal canadien.
const REGEX_CODE_POSTAL =
    /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i;

// Mot de passe attendu pour cet exercice scolaire.
const MOT_DE_PASSE = "Kaput Draconis";


// ==================================================
// 3. Gestion des messages
// ==================================================

// Efface le message et retire les anciennes classes CSS.
function effacerMessage() {

    message.textContent = "";

    message.classList.remove("erreur", "succes");
}


// Affiche un message d'erreur ou de confirmation.
function afficherMessage(texte, classe) {

    // Efface le message précédent.
    effacerMessage();

    // Modifie le contenu du message.
    message.textContent = texte;

    // Ajoute la classe CSS correspondant au résultat.
    message.classList.add(classe);
}


// ==================================================
// 4. Configuration de la date de naissance
// ==================================================

function configurerDateNaissance() {

    const aujourdHui = new Date();

    // Récupère l'année, le mois et le jour actuels.
    const annee = aujourdHui.getFullYear();

    const mois = String(
        aujourdHui.getMonth() + 1
    ).padStart(2, "0");

    const jour = String(
        aujourdHui.getDate()
    ).padStart(2, "0");

    // Construit une date au format AAAA-MM-JJ.
    naissance.max = annee + "-" + mois + "-" + jour;
}


// ==================================================
// 5. Calcul automatique de l'âge
// ==================================================

function calculerAge() {

    // Efface les anciens messages.
    effacerMessage();

    // Vérifie si une date a été sélectionnée.
    if (naissance.value === "") {

        age.value = "";
        return;
    }

    // Récupère la date actuelle et la date de naissance.
    const aujourdHui = new Date();

    const dateNaissance = new Date(
        naissance.value + "T00:00:00"
    );

    // Calcule la différence entre les années.
    let ageCalcule =
        aujourdHui.getFullYear() - dateNaissance.getFullYear();

    // Calcule la différence entre les mois.
    const differenceMois =
        aujourdHui.getMonth() - dateNaissance.getMonth();

    // Retire une année si l'anniversaire n'est pas encore passé.
    if (
        differenceMois < 0 ||
        (
            differenceMois === 0 &&
            aujourdHui.getDate() < dateNaissance.getDate()
        )
    ) {
        ageCalcule = ageCalcule - 1;
    }

    // Vérifie que l'âge respecte les limites du formulaire.
    if (ageCalcule < 0 || ageCalcule > 99) {

        age.value = "";

        afficherMessage(
            "L'âge doit être compris entre 0 et 99 ans.",
            "erreur"
        );

        return;
    }

    // Met à jour automatiquement le champ âge.
    age.value = ageCalcule;
}


// ==================================================
// 6. Affichage dynamique de la note
// ==================================================

function afficherNote() {

    // Affiche la valeur actuelle du curseur.
    affichageNote.textContent = note.value + " / 10";
}


// ==================================================
// 7. Validation du formulaire
// ==================================================

function validerFormulaire(event) {

    // Empêche l'envoi réel et le rechargement de la page.
    event.preventDefault();

    // Efface les anciens messages.
    effacerMessage();


    // --------------------------------------------------
    // Validation du prénom
    // --------------------------------------------------

    if (prenom.value.trim().length < 2) {

        afficherMessage(
            "Veuillez inscrire un prénom valide.",
            "erreur"
        );

        prenom.focus();

        return;
    }


    // --------------------------------------------------
    // Validation du nom
    // --------------------------------------------------

    if (nom.value.trim().length < 2) {

        afficherMessage(
            "Veuillez inscrire un nom valide.",
            "erreur"
        );

        nom.focus();

        return;
    }


    // --------------------------------------------------
    // Validation du courriel
    // --------------------------------------------------

    if (!REGEX_COURRIEL.test(courriel.value)) {

        afficherMessage(
            "Veuillez inscrire un courriel valide.",
            "erreur"
        );

        courriel.focus();

        return;
    }


    // --------------------------------------------------
    // Validation de la date de naissance
    // --------------------------------------------------

    if (naissance.value !== "") {

        const dateNaissance = new Date(
            naissance.value + "T00:00:00"
        );

        const aujourdHui = new Date();

        // Vérifie que la date n'est pas dans le futur.
        if (dateNaissance > aujourdHui) {

            afficherMessage(
                "La date de naissance est invalide.",
                "erreur"
            );

            naissance.focus();

            return;
        }

        // Recalcule l'âge avant la soumission.
        calculerAge();

        // Vérifie que le calcul de l'âge a réussi.
        if (age.value === "") {

            naissance.focus();

            return;
        }
    }


    // --------------------------------------------------
    // Validation de l'âge
    // --------------------------------------------------

    // Le champ est facultatif.
    if (age.value !== "") {

        if (Number(age.value) < 0 || Number(age.value) > 99) {

            afficherMessage(
                "L'âge doit être compris entre 0 et 99 ans.",
                "erreur"
            );

            age.focus();

            return;
        }
    }


    // --------------------------------------------------
    // Validation du numéro de téléphone
    // --------------------------------------------------

    // Vérifie le téléphone seulement s'il est renseigné.
    if (
        telephone.value !== "" &&
        !REGEX_TELEPHONE.test(telephone.value)
    ) {

        afficherMessage(
            "Le téléphone doit respecter le format 418-555-1234.",
            "erreur"
        );

        telephone.focus();

        return;
    }


    // --------------------------------------------------
    // Validation du code postal
    // --------------------------------------------------

    // Vérifie le code postal seulement s'il est renseigné.
    if (
        codePostal.value !== "" &&
        !REGEX_CODE_POSTAL.test(codePostal.value)
    ) {

        afficherMessage(
            "Veuillez inscrire un code postal valide (A1A 1A1).",
            "erreur"
        );

        codePostal.focus();

        return;
    }


    // --------------------------------------------------
    // Validation du mot de passe
    // --------------------------------------------------

    if (motDePasse.value !== MOT_DE_PASSE) {

        afficherMessage(
            "Le mot de passe est incorrect.",
            "erreur"
        );

        motDePasse.focus();

        return;
    }


    // --------------------------------------------------
    // Confirmation de la validation
    // --------------------------------------------------

    // Cette instruction est exécutée si aucune erreur
    // n'a été détectée dans les validations précédentes.

    afficherMessage(
        "Merci " + prenom.value.trim() +
        "! Votre formulaire est valide.",
        "succes"
    );
}


// ==================================================
// 8. Réinitialisation du formulaire
// ==================================================

function reinitialiserFormulaire() {

    // Efface les messages et leurs classes CSS.
    effacerMessage();

    // Rétablit l'affichage de la valeur initiale du curseur.
    affichageNote.textContent = note.defaultValue + " / 10";
}


// ==================================================
// 9. Gestion des événements
// ==================================================

// Validation lors de la soumission du formulaire.
formulaire.addEventListener("submit", validerFormulaire);

// Réinitialisation du formulaire.
formulaire.addEventListener("reset", reinitialiserFormulaire);

// Calcul de l'âge lorsque la date de naissance change.
naissance.addEventListener("change", calculerAge);

// Mise à jour de la note lorsque le curseur est déplacé.
note.addEventListener("input", afficherNote);


// ==================================================
// 10. Initialisation de la page
// ==================================================

// Configure la date maximale de naissance.
configurerDateNaissance();

// Affiche la valeur initiale du curseur.
afficherNote();