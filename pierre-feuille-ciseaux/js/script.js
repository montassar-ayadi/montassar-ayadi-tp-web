const choixPossibles = ["pierre", "feuille", "ciseaux"];
// Chaque nom bat la valeur qui lui correspond
const bat = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };
const scoreGagnant = 5;

const resultat = document.getElementById("resultat");
const historique = document.getElementById("historique");

let scoreJoueur = 0;
let scoreOrdi = 0;

function afficherScores() {
    document.getElementById("score-joueur").innerHTML = scoreJoueur;
    document.getElementById("score-ordi").innerHTML = scoreOrdi;
}

function activerChoix(actif) {
    choixPossibles.forEach(function (choix) {
        document.getElementById("btn-" + choix).disabled = !actif;
    });
}

// Un nouvel élément à chaque message : l'animation CSS recommence
function afficherResultat(message) {
    const texte = document.createElement("span");
    texte.className = "animation";
    texte.innerHTML = message;
    resultat.innerHTML = "";
    resultat.appendChild(texte);
}

function jouer(joueur) {
    const ordi = choixPossibles[Math.floor(Math.random() * choixPossibles.length)];
    let issue;

    if (joueur === ordi) {
        issue = "Égalité";
    } else if (bat[joueur] === ordi) {
        issue = "Gagné";
        scoreJoueur++;
    } else {
        issue = "Perdu";
        scoreOrdi++;
    }

    const message = issue + " ! Vous : " + joueur + ", ordinateur : " + ordi + ".";
    afficherScores();

    // La dernière manche est ajoutée en haut de la liste
    const manche = document.createElement("li");
    manche.innerHTML = message;
    historique.insertBefore(manche, historique.firstChild);

    if (scoreJoueur === scoreGagnant) {
        afficherResultat("Bravo, vous remportez la partie !");
        activerChoix(false);
    } else if (scoreOrdi === scoreGagnant) {
        afficherResultat("L'ordinateur remporte la partie.");
        activerChoix(false);
    } else {
        afficherResultat(message);
    }
}

choixPossibles.forEach(function (choix) {
    document.getElementById("btn-" + choix).onclick = function () {
        jouer(choix);
    };
});

document.getElementById("btn-reset").onclick = function () {
    scoreJoueur = 0;
    scoreOrdi = 0;
    afficherScores();
    historique.innerHTML = "";
    activerChoix(true);
    afficherResultat("À vous de jouer !");
};
