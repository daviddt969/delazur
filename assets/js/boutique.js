

"use strict";

// ---------- Références aux éléments de la page ----------
const boutonPanier = document.querySelector(".bouton-panier");
const modalePanier = document.querySelector("#panier");
const boutonFermer = modalePanier.querySelector(".panier__fermer");
const listePanier = modalePanier.querySelector("[data-panier-liste]");
const messageVide = modalePanier.querySelector("[data-panier-vide]");
const compteurs = document.querySelectorAll("[data-compteur]");
const annonce = document.querySelector("[data-annonce]");
const boutonsAjouter = document.querySelectorAll(".bouton-ajouter");
const annoncePanier = document.querySelector("[data-annonce-panier]");

// ---------- État du panier ----------

let panier = [];
let prochainId = 1;


// Ajoute un article au panier à partir des attributs data-* du bouton cliqué.

function ajouterAuPanier(bouton) {
    const article = {
        id: prochainId,
        nom: bouton.dataset.nom,
        type: bouton.dataset.type,
        prix: Number(bouton.dataset.prix)
    };

    prochainId++;
    panier.push(article);

    afficherPanier();
    annoncer(`${article.nom}, ${article.type}, ajouté au panier.`);
}

/**
 * Retire du panier l'article dont l'identifiant est donné.
 */
function retirerDuPanier(id) {
    const article = panier.find((item) => item.id === id);

    panier = panier.filter((item) => item.id !== id);

    afficherPanier();

    if (article) {
        annoncer(`${article.nom}, ${article.type}, retiré du panier.`);
    }

    // Après un retrait, on garde le focus dans la modale (accessibilité)
    boutonFermer.focus();
}

/**
 * Reconstruit la liste du panier et met à jour les compteurs.
 */
function afficherPanier() {
    // On vide la liste avant de la reconstruire
    listePanier.replaceChildren();

    panier.forEach((article) => {
        listePanier.append(creerElementArticle(article));
    });

    // Message « panier vide » seulement s'il n'y a aucun article
    messageVide.hidden = panier.length > 0;

    mettreAJourCompteurs();
}

/**
Crée l'élément <li> qui représente un article dans le panier.
*/
function creerElementArticle(article) {
    const item = document.createElement("li");
    item.classList.add("panier__item");

    const nom = document.createElement("h4");
    nom.classList.add("panier__item-nom");
    nom.textContent = article.nom;

    const details = document.createElement("p");
    details.classList.add("panier__item-details");

    const type = document.createElement("span");
    type.classList.add("panier__item-type");
    type.textContent = article.type;

    const prix = document.createElement("span");
    prix.classList.add("panier__item-prix");
    prix.textContent = `${article.prix}$`;

    const boutonRetirer = document.createElement("button");
    boutonRetirer.type = "button";
    boutonRetirer.classList.add("panier__retirer");
    boutonRetirer.textContent = "Retirer du panier";
    boutonRetirer.setAttribute(
    "aria-label",
    `Retirer du panier : ${article.nom}, ${article.type}`
    );
    boutonRetirer.addEventListener("click", () => retirerDuPanier(article.id));

    details.append(type, prix, boutonRetirer);
    item.append(nom, details);

    return item;
}

/**
 * Met à jour les compteurs (icône du panier et modale).
 * Le compteur est caché quand le panier est vide.
 */
function mettreAJourCompteurs() {
    compteurs.forEach((compteur) => {
        compteur.textContent = panier.length;
        compteur.hidden = panier.length === 0;
    });

    boutonPanier.setAttribute(
        "aria-label",
        `Ouvrir le panier d'achat, ${panier.length} article(s)`
    );
}


// Transmet un message aux lecteurs d'écran (zone aria-live).

function annoncer(message) {
    if (modalePanier.open) {
        annoncePanier.textContent = message;
    } else {
        annonce.textContent = message;
    }
}

// ---------- Écouteurs d'événements ----------

boutonsAjouter.forEach((bouton) => {
    bouton.addEventListener("click", () => ajouterAuPanier(bouton));
});

// showModal() garde le focus dans la modale et permet de la fermer avec Échap
boutonPanier.addEventListener("click", () => {
    modalePanier.showModal();
});

boutonFermer.addEventListener("click", () => {
    modalePanier.close();
});

// Clic à l'extérieur de la boîte blanche (sur le fond) : on ferme la modale.

modalePanier.addEventListener("click", (evenement) => {
    const boite = modalePanier.getBoundingClientRect();
    const dansLaBoite =
        evenement.clientX >= boite.left &&
        evenement.clientX <= boite.right &&
        evenement.clientY >= boite.top &&
        evenement.clientY <= boite.bottom;

    if (evenement.target === modalePanier && !dansLaBoite) {
        modalePanier.close();
    }
});

// Au chargement : panier vide, compteurs cachés
afficherPanier();
