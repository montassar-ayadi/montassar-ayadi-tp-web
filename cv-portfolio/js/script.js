// ===== 1. Mode sombre / clair =====
const boutonTheme = document.getElementById("btn-theme");

boutonTheme.onclick = function () {
    if (document.body.className === "sombre") {
        document.body.className = "";
        boutonTheme.innerHTML = "Mode sombre";
    } else {
        document.body.className = "sombre";
        boutonTheme.innerHTML = "Mode clair";
    }
};

// ===== 2. Afficher / masquer les compétences =====
const boutonCompetences = document.getElementById("btn-competences");
const listeCompetences = document.getElementById("liste-competences");

boutonCompetences.onclick = function () {
    if (listeCompetences.style.display === "none") {
        listeCompetences.style.display = "block";
        boutonCompetences.innerHTML = "Masquer les compétences";
    } else {
        listeCompetences.style.display = "none";
        boutonCompetences.innerHTML = "Afficher les compétences";
    }
};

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

// ===== 3. Validation du formulaire de contact =====
const formulaire = document.getElementById("form-contact");

formulaire.onsubmit = function () {
    const nom = document.getElementById("nom");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const retour = document.getElementById("retour-form");

    const adresse = sansEspaces(email.value);
    const arobase = adresse.indexOf("@");
    const point = adresse.lastIndexOf(".");

    const nomValide = sansEspaces(nom.value).length >= 2;
    // Un "@" après au moins un caractère, puis un "." et une extension
    const emailValide = arobase > 0 && point > arobase + 1 &&
        point < adresse.length - 1 && adresse.indexOf(" ") === -1;
    const messageValide = sansEspaces(message.value).length >= 10;

    nom.className = nomValide ? "" : "invalide";
    email.className = emailValide ? "" : "invalide";
    message.className = messageValide ? "" : "invalide";

    if (nomValide && emailValide && messageValide) {
        retour.innerHTML = "Formulaire valide. Merci ! (Démonstration : aucun message n'est réellement envoyé.)";
        formulaire.reset();
    } else {
        retour.innerHTML = "Vérifiez les champs en rouge : nom (2 caractères), e-mail valide, message (10 caractères).";
    }

    return false; // pas de serveur : on ne recharge pas la page
};
