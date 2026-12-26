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

const champ = document.getElementById("nouvelle-tache");
const liste = document.getElementById("liste");
const erreur = document.getElementById("erreur");

// localStorage et JSON : demandés par le TP (les tâches restent après rechargement)
let taches = [];
if (localStorage.getItem("taches") !== null) {
    taches = JSON.parse(localStorage.getItem("taches"));
}
let filtre = "toutes";

function creerBouton(texte, action) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.innerHTML = texte;
    bouton.onclick = action;
    return bouton;
}

// Construit la ligne <li> de la tâche numéro i
function creerLigne(i) {
    const ligne = document.createElement("li");
    ligne.className = taches[i].terminee ? "terminee" : "";

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = taches[i].terminee;
    caseACocher.title = "Terminer la tâche";
    caseACocher.onchange = function () {
        taches[i].terminee = caseACocher.checked;
        actualiser();
    };

    const texte = document.createElement("span");
    texte.appendChild(document.createTextNode(taches[i].texte));

    const boutonModifier = creerBouton("Modifier", function () {
        const nouveau = prompt("Modifier la tâche :", taches[i].texte);
        // null = annulation ; une tâche vide est refusée
        if (nouveau !== null && sansEspaces(nouveau) !== "") {
            taches[i].texte = sansEspaces(nouveau);
            actualiser();
        }
    });

    const boutonSupprimer = creerBouton("Supprimer", function () {
        taches.splice(i, 1); // enlève 1 élément à la position i
        actualiser();
    });

    ligne.appendChild(caseACocher);
    ligne.appendChild(texte);
    ligne.appendChild(boutonModifier);
    ligne.appendChild(boutonSupprimer);
    return ligne;
}

function afficher() {
    liste.innerHTML = "";
    let restantes = 0;

    for (let i = 0; i < taches.length; i++) {
        if (!taches[i].terminee) {
            restantes++;
        }
        if (filtre === "toutes" ||
            (filtre === "actives" && !taches[i].terminee) ||
            (filtre === "terminees" && taches[i].terminee)) {
            liste.appendChild(creerLigne(i));
        }
    }

    document.getElementById("compteur").innerHTML = "Tâches restantes : " + restantes;
}

// À appeler après chaque changement
function actualiser() {
    localStorage.setItem("taches", JSON.stringify(taches));
    afficher();
}

// La touche Entrée et le bouton déclenchent tous les deux onsubmit
document.getElementById("form-tache").onsubmit = function () {
    const texte = sansEspaces(champ.value);

    if (texte === "") {
        erreur.innerHTML = "Une tâche ne peut pas être vide.";
    } else {
        erreur.innerHTML = "";
        taches.push({ texte: texte, terminee: false });
        champ.value = "";
        actualiser();
    }

    return false;
};

// ===== Filtres =====
const noms = ["toutes", "actives", "terminees"];

function choisirFiltre(choix) {
    filtre = choix;
    noms.forEach(function (nom) {
        document.getElementById("filtre-" + nom).className = nom === choix ? "actif" : "";
    });
    afficher();
}

noms.forEach(function (nom) {
    document.getElementById("filtre-" + nom).onclick = function () {
        choisirFiltre(nom);
    };
});

afficher();
