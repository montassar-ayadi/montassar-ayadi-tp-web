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

// Longueur et masse : valeur de chaque unité dans l'unité de base (m et kg)
const unites = {
    longueur: { "Kilomètre (km)": 1000, "Mètre (m)": 1, "Centimètre (cm)": 0.01, "Mile (mi)": 1609.344 },
    masse: { "Tonne (t)": 1000, "Kilogramme (kg)": 1, "Gramme (g)": 0.001, "Livre (lb)": 0.45359237 },
    temperature: { "Celsius (°C)": "C", "Fahrenheit (°F)": "F", "Kelvin (K)": "K" }
};

const categorie = document.getElementById("categorie");
const valeur = document.getElementById("valeur");
const depart = document.getElementById("depart");
const arrivee = document.getElementById("arrivee");
const resultat = document.getElementById("resultat");

// Remplit les deux listes selon la catégorie choisie
function remplirListes() {
    let options = "";
    for (let nom in unites[categorie.value]) {
        options += "<option>" + nom + "</option>";
    }
    depart.innerHTML = options;
    arrivee.innerHTML = options;
    arrivee.selectedIndex = 1;
}

// La température ne se convertit pas par simple multiplication :
// on passe d'abord par les degrés Celsius
function convertirTemperature(nombre, de, vers) {
    let celsius = nombre;
    if (de === "F") {
        celsius = (nombre - 32) * 5 / 9;
    } else if (de === "K") {
        celsius = nombre - 273.15;
    }

    if (vers === "F") {
        return celsius * 9 / 5 + 32;
    }
    if (vers === "K") {
        return celsius + 273.15;
    }
    return celsius;
}

function afficher(message, classe) {
    resultat.innerHTML = message;
    resultat.className = classe;
}

function convertir() {
    let saisie = sansEspaces(valeur.value);

    // Accepte 2,5 comme 2.5
    const virgule = saisie.indexOf(",");
    if (virgule !== -1) {
        saisie = saisie.substring(0, virgule) + "." + saisie.substring(virgule + 1);
    }

    if (saisie === "") {
        afficher("Saisissez une valeur.", "erreur");
    } else if (isNaN(saisie)) {
        afficher("Valeur non numérique.", "erreur");
    } else {
        const nombre = Number(saisie);
        const table = unites[categorie.value];
        let conversion;

        if (categorie.value === "temperature") {
            conversion = convertirTemperature(nombre, table[depart.value], table[arrivee.value]);
        } else {
            conversion = nombre * table[depart.value] / table[arrivee.value];
        }

        // Arrondi à 6 chiffres après la virgule
        conversion = Math.round(conversion * 1000000) / 1000000;
        afficher(conversion + " " + arrivee.value, "");
    }
}

categorie.onchange = function () {
    remplirListes();
    convertir();
};
valeur.onkeyup = convertir;
valeur.onchange = convertir;
depart.onchange = convertir;
arrivee.onchange = convertir;

document.getElementById("btn-inverser").onclick = function () {
    const ancienDepart = depart.value;
    depart.value = arrivee.value;
    arrivee.value = ancienDepart;
    convertir();
};

// La touche Entrée ne doit pas recharger la page
document.getElementById("form-conversion").onsubmit = function () {
    return false;
};

remplirListes();
convertir();
