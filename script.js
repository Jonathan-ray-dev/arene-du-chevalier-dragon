/* L'arène du Chevalier-Dragon */

const form = document.querySelector(".formulaire");
const nomDuHeros = document.getElementById("nom");
const nomAffiche = document.querySelector(".nom-affiche");
const radiosClasse = document.querySelectorAll('input[name="classe"]');
const personnage = document.getElementById("personnage");
const puissance = document.getElementById("puissance");
const valeurPuissance = document.getElementById("valeurPuissance");
const energieMagique = document.getElementById("energie-magique");
const arene = document.querySelector(".arene");
const barreDeVieEnnemie = document.querySelector(".barre-de-vie-dragon");
const bouclier = document.getElementById("bouclier");
const bouclierImage = document.getElementById("bouclier-image");
const btnAttaquer = document.getElementById("btn-attaquer");
const messageCombat = document.getElementById("message-combat");
const barreDeVieContainer = document.querySelector(".barre-de-vie-container");
const zoneDeLoot = document.querySelector(".zone-de-loot");
const dragon = document.getElementById("dragon");

let vieDragon = 100;


/* Écoute le submit du formulaire */
form.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors();

    if (validateForm()) {
        vieDragon = 100;
        mettreAJourBarreDeVieEnnemie();

        arene.style.display = "flex";
        form.style.display = "none";
        barreDeVieContainer.style.display = "block";
        btnAttaquer.style.display = "block";
        messageCombat.textContent = "";
    }
});


/* Récupération et affichage du nom du héros */
nomDuHeros.addEventListener("input", function () {
    nomAffiche.textContent = nomDuHeros.value.trim() || "Nom du héros";
});

/* Puissance du héros */
puissance.addEventListener("input", function () {
    valeurPuissance.textContent = puissance.value;
});

/* Gestion des erreurs */
function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-span");
    errorMessages.forEach(span => span.textContent = "");
};

/* Gestion de l'energie magique */

energieMagique.addEventListener("change", function () {
    personnage.style.filter = `drop-shadow(0 0 8px ${energieMagique.value}) drop-shadow(0 0 16px ${energieMagique.value})`;
});

/* Bouclier  */
bouclier.addEventListener("change", function () {
    if (bouclier.checked) {
        bouclierImage.style.display = "block";
    } else {
        bouclierImage.style.display = "none";
    }
});

/* BTN attaque */
btnAttaquer.addEventListener("click", function () {
    let degats = Number(puissance.value);
    vieDragon -= degats;

    if (vieDragon < 0) {
        vieDragon = 0;
    }

    mettreAJourBarreDeVieEnnemie();

    if (vieDragon === 0) {
        finDuCombat();
    }
});

/* Gestion de la barre de vie ennemie*/
function mettreAJourBarreDeVieEnnemie() {
    barreDeVieEnnemie.style.width = vieDragon + "%";
}


function showError(id, message) {
    const span = document.getElementById(id);
    span.textContent = message;
    span.style.color = "red";
};

/* Fonction fin de combat */
function finDuCombat() {
    btnAttaquer.style.display = "none";
    messageCombat.textContent = "VICTOIRE !";

    dragon.style.opacity = "0.4";
}

/* Validation du formulaire */
function validateForm() {
    let isValid = true;

    const nomValue = nomDuHeros.value.trim();
    const classeDuHeros = document.querySelector('input[name="classe"]:checked');

    if (nomValue.length < 3) {
        showError("nom-error", "3 lettres minimum pour le nom du personnage !");
        isValid = false;
    }

    if (!classeDuHeros) {
        showError("classe-error", "Aucune classe sélectionnée.");
        isValid = false;
    }

    return isValid;
};

/* Choix de la classe */
radiosClasse.forEach(radio => {
    radio.addEventListener("change", function () {
        if (this.value === "guerrier") {
            personnage.src = "public/assets/img/guerrier-3.png";
        } else if (this.value === "mage") {
            personnage.src = "public/assets/img/mage-2.png";
        } else if (this.value === "archer") {
            personnage.src = "public/assets/img/archer-2.png";
        }
    });
});


