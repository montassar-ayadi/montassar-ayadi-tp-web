// ===== Menu hamburger (mobile) =====
const menu = document.getElementById("menu");

document.getElementById("btn-menu").onclick = function () {
    menu.className = menu.className === "ouvert" ? "" : "ouvert";
};

// Le menu se ferme quand on choisit une rubrique
const liens = menu.getElementsByTagName("a");

for (let i = 0; i < liens.length; i++) {
    liens[i].onclick = function () {
        menu.className = "";
    };
}

// Enlève les espaces au début et à la fin d'un texte
function sansEspaces(texte) {
    while (texte.charAt(0) === " ") {
        texte = texte.substring(1);
    }
    while (texte.charAt(texte.length - 1) === " ") {
        texte = texte.substring(0, texte.length - 1);
    }
    return texte;
}

// ===== Formulaire de réservation =====
const formulaire = document.getElementById("form-reservation");

formulaire.onsubmit = function () {
    const nom = sansEspaces(document.getElementById("nom").value);
    const date = document.getElementById("date").value;
    const personnes = Number(document.getElementById("personnes").value);

    const nomValide = nom.length >= 2;
    const dateValide = date !== "";
    // personnes % 1 vaut 0 seulement pour un nombre entier
    const nombreValide = personnes >= 1 && personnes <= 20 && personnes % 1 === 0;

    document.getElementById("erreur-nom").innerHTML =
        nomValide ? "" : "Saisissez votre nom (2 caractères minimum).";
    document.getElementById("erreur-date").innerHTML =
        dateValide ? "" : "Choisissez une date.";
    document.getElementById("erreur-personnes").innerHTML =
        nombreValide ? "" : "Indiquez un nombre entier entre 1 et 20.";

    const confirmation = document.getElementById("confirmation");
    confirmation.innerHTML = "";

    if (nomValide && dateValide && nombreValide) {
        // createTextNode : le nom saisi n'est pas lu comme du HTML
        const texte = "Merci " + nom + " ! Demande pour " + personnes +
            " personne(s) le " + date + " (démonstration, rien n'est envoyé).";
        confirmation.appendChild(document.createTextNode(texte));
        formulaire.reset();
    }

    return false; // on ne recharge pas la page
};
