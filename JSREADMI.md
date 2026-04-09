# 📘 Mémo JavaScript Complet — DOM / Events / Style / Logique / Fetch / Exercices

> Mon mémo perso JavaScript pour coder plus vite dans VS Code, mieux comprendre ce que je fais, et retrouver rapidement les bases importantes avec des exemples commentés.

---

  // ------------------------
  //            JS
  // ------------------------

# 📚 Sommaire

- [1) Sélectionner des éléments dans le DOM](#1-sélectionner-des-éléments-dans-le-dom)
- [2) Modifier des éléments](#2-modifier-des-éléments)
- [3) Manipuler les classes CSS](#3-manipuler-les-classes-css)
- [4) Modifier le style avec `.style`](#4-modifier-le-style-avec-style)
- [5) Créer et ajouter des éléments](#5-créer-et-ajouter-des-éléments)
- [6) Écouter les actions de l’utilisateur](#6-écouter-les-actions-de-lutilisateur)
- [7) Les événements clavier](#7-les-événements-clavier)
- [8) Les variables](#8-les-variables)
- [9) Les conditions](#9-les-conditions)
- [10) Les boucles](#10-les-boucles)
- [11) Les fonctions](#11-les-fonctions)
- [12) Les tableaux](#12-les-tableaux)
- [13) Les objets](#13-les-objets)
- [14) Les formulaires et les inputs](#14-les-formulaires-et-les-inputs)
- [15) Fetch / JSON / AJAX](#15-fetch--json--ajax)
- [16) Async / Await](#16-async--await)
- [17) Dataset](#17-dataset)
- [18) LocalStorage](#18-localstorage)
- [19) Bonnes habitudes](#19-bonnes-habitudes)
- [20) Erreurs fréquentes à éviter](#20-erreurs-fréquentes-à-éviter)
- [21) Exercices pratiques](#21-exercices-pratiques)
- [22) Pense-bête rapide](#22-pense-bête-rapide)

---

# 1) Sélectionner des éléments dans le DOM

## 📌 Sélectionner un élément par ID

```js
const titre = document.getElementById("titre");
```

### ✅ Explication
- `document` représente la page HTML
- `getElementById("titre")` cherche l’élément qui a l’id `titre`
- on stocke cet élément dans la variable `titre`

### Exemple HTML
```html
<h1 id="titre">Mon titre</h1>
```

### ⚠️ Important
Avec `getElementById()`, on ne met **ni `.` ni `#`**

```js
document.getElementById(".titre"); // ❌ faux
document.getElementById("titre");  // ✅ correct
```

---

## 📌 Sélectionner le premier élément trouvé avec `querySelector`

```js
const h1 = document.querySelector("h1");
const title = document.querySelector(".primaryTitle");
const container = document.querySelector("#container");
```

### ✅ Explication
- `querySelector()` prend un **sélecteur CSS**
- `"h1"` cible une balise
- `".primaryTitle"` cible une classe
- `"#container"` cible un id

---

## 📌 Sélectionner plusieurs éléments

```js
const paragraphes = document.querySelectorAll("p");
const textes = document.querySelectorAll(".text");
```

### ✅ Explication
- `querySelectorAll()` renvoie une **liste d’éléments**
- utile quand on veut travailler sur plusieurs éléments en même temps

### Exemple
```js
paragraphes.forEach((p) => {
  console.log(p);
});
```

---

# 2) Modifier des éléments

## 📌 Modifier le texte

```js
element.innerText = "Nouveau texte";
```

### ✅ Explication
- `innerText` remplace le texte visible à l’intérieur de l’élément
- pratique pour changer un titre, un paragraphe, un bouton, etc.

---

## 📌 Modifier le HTML

```js
element.innerHTML = "<b>Texte en gras</b>";
```

### ✅ Explication
- `innerHTML` permet d’écrire directement du HTML dans un élément
- ici, le texte sera affiché en gras

### ⚠️ Différence importante
```js
element.innerText = "<b>Bonjour</b>";
```
➡ affichera les balises comme du texte

```js
element.innerHTML = "<b>Bonjour</b>";
```
➡ affichera **Bonjour** en gras

---

# 3) Manipuler les classes CSS

## 📌 Ajouter une classe

```js
titre.classList.add("important");
```

### ✅ Explication
- `classList.add()` ajoute une classe CSS à l’élément
- pratique pour appliquer un style déjà défini dans le CSS

---

## 📌 Supprimer une classe

```js
titre.classList.remove("important");
```

### ✅ Explication
- enlève la classe si elle est présente

---

## 📌 Vérifier si une classe existe

```js
if (titre.classList.contains("important")) {
  console.log("Le titre est important !");
}
```

### ✅ Explication
- `contains()` vérifie si l’élément possède déjà cette classe
- utile pour faire une condition

---

## 📌 Toggle

```js
item.classList.toggle("active");
```

### ✅ Explication
- si la classe n’existe pas → elle est ajoutée
- si la classe existe déjà → elle est retirée

### Exemple pratique
```js
selectHeader.addEventListener("click", function () {
  customSelect.classList.toggle("open");
});
```

---

# 4) Modifier le style avec `.style`

## 📌 Exemples simples

```js
document.body.style.backgroundColor = "blue";
element.style.color = "white";
element.style.fontSize = "20px";
element.style.marginTop = "10px";
```

### ✅ Explication
- `.style` permet de modifier directement le CSS en JavaScript
- très utile pour les tests rapides ou les effets interactifs

---

## 📌 Autres propriétés utiles

```js
element.style.backgroundColor = "black";
element.style.padding = "15px";
element.style.border = "1px solid red";
element.style.borderRadius = "8px";
element.style.width = "200px";
element.style.height = "100px";
element.style.display = "flex";
element.style.justifyContent = "center";
element.style.alignItems = "center";
element.style.cursor = "pointer";
element.style.opacity = "0.8";
element.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
element.style.textAlign = "center";
element.style.fontWeight = "bold";
element.style.position = "absolute";
element.style.left = "0";
element.style.top = "0";
```

### ✅ Important
En JavaScript, les propriétés CSS s’écrivent en **camelCase**

- `background-color` → `backgroundColor`
- `font-size` → `fontSize`
- `margin-top` → `marginTop`
- `border-radius` → `borderRadius`

---

# 5) Créer et ajouter des éléments

## 📌 Créer un élément

```js
const card = document.createElement("div");
```

### ✅ Explication
- crée une nouvelle balise `<div>`
- elle existe en mémoire, mais n’est pas encore affichée dans la page

---

## 📌 Ajouter du contenu

```js
card.innerText = "Bonjour";
```

ou

```js
card.innerHTML = "<h2>Produit</h2><p>Description</p>";
```

---

## 📌 Ajouter du style

```js
card.style.border = "1px solid black";
card.style.padding = "10px";
card.style.margin = "10px";
```

---

## 📌 Ajouter l’élément dans la page

```js
container.appendChild(card);
```

### ✅ Explication
- `appendChild()` ajoute l’élément à l’intérieur du parent
- c’est à ce moment-là que l’utilisateur le voit

---

## 📌 Exemple complet

```js
const container = document.querySelector(".container");

const card = document.createElement("div");
card.classList.add("card");
card.innerHTML = "<h2>Titre</h2><p>Description</p>";

container.appendChild(card);
```

---

# 6) Écouter les actions de l’utilisateur

## 📌 Click sur un bouton

```js
const bouton = document.querySelector("button");

bouton.addEventListener("click", function () {
  alert("Bouton cliqué !");
});
```

### ✅ Explication
- `addEventListener()` écoute un événement
- ici l’événement est `"click"`
- quand on clique, la fonction se lance

---

## 📌 Click sur plusieurs boutons avec `for`

```js
const boutons = document.querySelectorAll(".btn");

for (let i = 0; i < boutons.length; i++) {
  boutons[i].addEventListener("click", function () {
    console.log("Un bouton a été cliqué");
  });
}
```

### ✅ Explication
- on boucle sur tous les boutons
- on ajoute un événement `click` à chacun

---

## 📌 Version avec `forEach`

```js
const boutons = document.querySelectorAll(".btn");

boutons.forEach((bouton) => {
  bouton.addEventListener("click", function () {
    console.log("Bouton cliqué");
  });
});
```

---

## 📌 Cliquer en dehors d’un élément

```js
document.addEventListener("click", function (event) {
  if (!customSelect.contains(event.target)) {
    customSelect.classList.remove("open");
  }
});
```

### ✅ Explication
- `event.target` = l’élément cliqué
- `contains()` vérifie si ce clic est à l’intérieur de `customSelect`
- `!` veut dire “non”
- donc si le clic est **en dehors**, on ferme la liste

---

## 📌 Autres événements utiles

```js
element.addEventListener("mouseover", function () {
  console.log("Souris dessus");
});

element.addEventListener("mouseout", function () {
  console.log("Souris sortie");
});

element.addEventListener("input", function () {
  console.log("Texte en cours de saisie");
});

element.addEventListener("change", function () {
  console.log("Valeur changée");
});
```

---

# 7) Les événements clavier

## 📌 Détecter une touche

```js
window.addEventListener("keydown", function (event) {
  console.log(event.key);
});
```

### ✅ Explication
- `keydown` se déclenche quand une touche est enfoncée
- `event.key` donne le nom de la touche

### Exemples de touches
- `"a"`
- `"d"`
- `"Enter"`
- `"Escape"`
- `"ArrowRight"`
- `"ArrowLeft"`

---

## 📌 Déplacement simple

```js
window.addEventListener("keydown", function (event) {
  if (event.key === "d") {
    if (posX < maxX) {
      posX += vitesse;
    }

    if (posX > maxX) {
      posX = maxX;
    }
  }

  personnage.style.left = posX + "px";
  personnage.style.top = posY + "px";
});
```

### ✅ Explication
- si on appuie sur `d`, on avance vers la droite
- `posX` change
- ensuite on applique la nouvelle position à l’élément

---

## 📌 Gérer plusieurs directions

```js
window.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    posX += 10;
  }

  if (event.key === "ArrowLeft") {
    posX -= 10;
  }

  if (event.key === "ArrowDown") {
    posY += 10;
  }

  if (event.key === "ArrowUp") {
    posY -= 10;
  }

  personnage.style.left = posX + "px";
  personnage.style.top = posY + "px";
});
```

---

# 8) Les variables

## 📌 `let`

```js
let score = 0;
score = 10;
```

### ✅ Explication
- `let` sert pour une variable qui peut changer

---

## 📌 `const`

```js
const pays = "France";
```

### ✅ Explication
- `const` sert pour une valeur qui ne doit pas changer

---

## 📌 Exemples

```js
let age = 35;
const prenom = "Jonathan";
let estConnecte = true;
```

---

# 9) Les conditions

## 📌 `if`

```js
if (age >= 18) {
  console.log("Majeur");
}
```

---

## 📌 `if / else`

```js
if (age >= 18) {
  console.log("Majeur");
} else {
  console.log("Mineur");
}
```

---

## 📌 `if / else if / else`

```js
if (note >= 16) {
  console.log("Très bien");
} else if (note >= 10) {
  console.log("Moyen");
} else {
  console.log("Insuffisant");
}
```

---

## 📌 Comparaisons utiles

```js
===  // strictement égal
!==  // strictement différent
>    // supérieur
<    // inférieur
>=   // supérieur ou égal
<=   // inférieur ou égal
```

### Exemple
```js
if (prenom === "Jonathan") {
  console.log("Bonjour Jonathan");
}
```

---

## 📌 ET / OU

```js
if (age >= 18 && pays === "France") {
  console.log("Condition validée");
}
```

```js
if (age < 18 || estAccompagne) {
  console.log("Accès possible");
}
```

---

# 10) Les boucles

## 📌 Boucle `for`

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

### ✅ Explication
- `i = 0` → point de départ
- `i < 5` → condition pour continuer
- `i++` → ajoute 1 à chaque tour

---

## 📌 Boucle sur un tableau

```js
const fruits = ["pomme", "banane", "fraise"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

---

## 📌 `forEach`

```js
fruits.forEach(function (fruit) {
  console.log(fruit);
});
```

### Version courte
```js
fruits.forEach((fruit) => {
  console.log(fruit);
});
```

---

# 11) Les fonctions

## 📌 Fonction simple

```js
function direBonjour() {
  console.log("Bonjour");
}
```

### Appeler la fonction
```js
direBonjour();
```

---

## 📌 Fonction avec paramètre

```js
function direBonjour(prenom) {
  console.log("Bonjour " + prenom);
}
```

```js
direBonjour("Jonathan");
```

---

## 📌 Fonction avec `return`

```js
function addition(a, b) {
  return a + b;
}
```

```js
const resultat = addition(5, 3);
console.log(resultat);
```

---

## 📌 Fonction fléchée

```js
const addition = (a, b) => {
  return a + b;
};
```

### Version courte
```js
const addition = (a, b) => a + b;
```

---

# 12) Les tableaux

## 📌 Créer un tableau

```js
const fruits = ["pomme", "banane", "fraise"];
```

---

## 📌 Lire une valeur

```js
console.log(fruits[0]); // pomme
console.log(fruits[1]); // banane
```

---

## 📌 Ajouter un élément

```js
fruits.push("kiwi");
```

---

## 📌 Supprimer le dernier

```js
fruits.pop();
```

---

## 📌 Supprimer le premier

```js
fruits.shift();
```

---

## 📌 Ajouter au début

```js
fruits.unshift("orange");
```

---

## 📌 Taille du tableau

```js
console.log(fruits.length);
```

---

## 📌 Tableau de grille 1D

```js
let grille = ["", "", "", "", "", "", "", "", ""];

for (let i = 0; i < grille.length; i++) {
  console.log("Case " + i + " test [ " + grille[i] + " ]");
}
```

### ✅ Explication
- on crée un tableau de 9 cases vides
- cela peut servir pour un morpion / tic-tac-toe
- la boucle affiche chaque case avec son index

---

## 📌 Tableau 2D

```js
let grille2D = [
  ["X", "O", ""],
  ["", "O", "X"],
  ["X", "", "X"]
];

for (let i = 0; i < grille2D.length; i++) {
  for (let j = 0; j < grille2D[i].length; j++) {
    console.log("Ligne " + i + " Colonne " + j + " : " + grille2D[i][j]);
  }
}
```

### ✅ Explication
- tableau dans un tableau = grille en 2 dimensions
- `i` parcourt les lignes
- `j` parcourt les colonnes
- utile pour les jeux, plateaux, matrices

---

# 13) Les objets

## 📌 Créer un objet

```js
const user = {
  nom: "Jonathan",
  age: 35,
  ville: "Troyes"
};
```

---

## 📌 Lire une propriété

```js
console.log(user.nom);
console.log(user.age);
```

---

## 📌 Modifier une propriété

```js
user.age = 36;
```

---

## 📌 Ajouter une propriété

```js
user.pays = "France";
```

---

## 📌 Objet avec tableau

```js
const product = {
  name: "Chaussures",
  price: 49.99,
  images: ["img1.jpg", "img2.jpg"]
};

console.log(product.images[0]);
```

---

# 14) Les formulaires et les inputs

## 📌 Lire la valeur d’un input

```js
const input = document.querySelector("input");

console.log(input.value);
```

---

## 📌 Exemple avec bouton

```js
const bouton = document.querySelector("button");
const input = document.querySelector("input");

bouton.addEventListener("click", function () {
  console.log(input.value);
});
```

---

## 📌 Empêcher l’envoi normal d’un formulaire

```js
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Formulaire bloqué");
});
```

### ✅ Explication
- sans `preventDefault()`, la page recharge souvent au submit
- avec `preventDefault()`, on garde le contrôle en JavaScript

---

# 15) Fetch / JSON / AJAX

## 📌 Définition simple

`fetch()` permet d’aller chercher des données.

Souvent :
- un fichier JSON
- une API
- des données envoyées par un serveur

---

## 📌 Fichier JSON

Exemple de nom de fichier :
```txt
users.json
product.json
```

---

## 📌 Exemple simple avec `fetch`

```js
fetch("product.json")
  .then((response) => {
    return response.json();
  })
  .then((datas) => {
    console.log(datas);
  })
  .catch((error) => {
    console.error("Erreur de chargement", error);
  });
```

### ✅ Explication simple
- `fetch("product.json")` → va chercher le fichier
- `response.json()` → transforme la réponse en objet JS
- `datas` → contient les données
- `.catch()` → gère les erreurs

---

## 📌 Version expliquée étape par étape

```js
// ETAPE 1 : on choisit où afficher les produits dans la page
const container = document.getElementById("product-list");

// ETAPE 2 : fetch va chercher le fichier product.json
fetch("product.json")

  // ETAPE 3 : on récupère la réponse brute du serveur
  .then((response) => {
    // response.json() transforme la réponse en objet JavaScript lisible
    return response.json();
  })

  // ETAPE 4 : on récupère les données transformées
  .then((datas) => {
    console.log(datas);

    // ETAPE 5 : on boucle sur chaque produit
    datas.products.forEach((product) => {

        // On veut trouver dans data.categories l'objet qui a le meme ID que le categoryID
        //find parcourt le tableau des categories et s'arrete quand il trouve la bonne.
        constant categoryFound = datas.categories.find( cat => {
            return cat.id === product.categoryId;
        } );

        // On securise si il n'y a pas de categorie
        //condition Ternaire 
        let categeryName = categoryFound ? categoryFound.name : "Catégorie inconnue" ;

      // ETAPE 6 : on crée une carte en mémoire
      const card = document.createElement("div");

      // ETAPE 7 : on ajoute un peu de style
      card.style.border = "1px solid #333";
      card.style.margin = "10px";
      card.style.padding = "15px";

      // ETAPE 8 : on remplit la carte avec les infos du produit
      card.innerHTML = `
        <img src="${product.images[0]}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p> Catégorie : ${categoryName}</p>
        <p>${product.description}</p>
        <p>${product.price} £</p>
        <p>${product.stock}</p>
      `;

      // ETAPE 9 : on ajoute la carte dans la page
      container.appendChild(card);
    });
  })

  // ETAPE 10 : sécurité si erreur de chargement
  .catch((error) => {
    console.error("Erreur de chargement", error);
  });
```

---

## 📌 Ce que fait ce code en résumé

- aller chercher `product.json`
- lire les produits
- créer une carte pour chaque produit
- afficher les cartes dans la page
- éviter que tout casse s’il y a une erreur

---

## 📌 Erreurs à éviter dans `fetch`

```js
.thenn(response => {   // ❌ faux
```

```js
.then(response => {    // ✅ correct
```

```js
return response.jason(); // ❌ faux
```

```js
return response.json();  // ✅ correct
```

```js
container.appenChild(card); // ❌ faux
```

```js
container.appendChild(card); // ✅ correct
```

```js
<img src= ${product.images[0]}" alt=""${product.name}">
```

```js
<img src="${product.images[0]}" alt="${product.name}">
```

---

# 16) Async / Await

## 📌 Version moderne de `fetch()`

```js
async function chargerProduits() {
  try {
    const response = await fetch("product.json");
    const datas = await response.json();
    console.log(datas);
  } catch (error) {
    console.error("Erreur :", error);
  }
}

chargerProduits();
```

### ✅ Explication
- `async` indique qu’on travaille avec de l’asynchrone
- `await` attend le résultat
- `try / catch` remplace souvent les `.then()` / `.catch()`

---

# 17) Dataset

## 📌 Récupérer un attribut `data-*`

### HTML
```html
<button data-id="42">Voir</button>
```

### JS
```js
const bouton = document.querySelector("button");
console.log(bouton.dataset.id);
```

### ✅ Explication
- `data-id="42"` devient `dataset.id`
- utile pour stocker une petite info dans le HTML

---

# 18) LocalStorage

## 📌 Sauvegarder une donnée

```js
localStorage.setItem("prenom", "Jonathan");
```

---

## 📌 Lire une donnée

```js
const prenom = localStorage.getItem("prenom");
console.log(prenom);
```

---

## 📌 Supprimer une donnée

```js
localStorage.removeItem("prenom");
```

---

## 📌 Vider complètement

```js
localStorage.clear();
```

---

## 📌 Exemple utile

```js
const bouton = document.querySelector("button");

bouton.addEventListener("click", function () {
  localStorage.setItem("theme", "dark");
});
```

---

# 19) Bonnes habitudes

## ✅ Toujours
- utiliser des noms de variables clairs
- bien indenter le code
- commenter les parties importantes
- utiliser `console.log()` pour comprendre
- vérifier qu’un élément existe avant de l’utiliser
- tester petit morceau par petit morceau
- ne pas tout faire d’un coup

---

## 📌 Vérifier qu’un élément existe

```js
const bouton = document.querySelector(".btn");

if (bouton) {
  bouton.addEventListener("click", function () {
    console.log("Le bouton existe");
  });
}
```

---

## 📌 Debug simple

```js
console.log("Le script démarre");
console.log(bouton);
console.log(input.value);
console.log(event.target);
```

---

# 20) Erreurs fréquentes à éviter

## ❌ Mauvais `getElementById`

```js
document.getElementById(".titre");
```

## ✅ Correct

```js
document.getElementById("titre");
```

---

## ❌ Oublier `event`

```js
document.addEventListener("click", function () {
  console.log(event.target);
});
```

## ✅ Correct

```js
document.addEventListener("click", function (event) {
  console.log(event.target);
});
```

---

## ❌ Mauvais sélecteur

```js
document.querySelector("titre");
```

## ✅ Correct si classe

```js
document.querySelector(".titre");
```

## ✅ Correct si id

```js
document.querySelector("#titre");
```

---

## ❌ Confondre `innerText` et `innerHTML`

```js
element.innerText = "<b>Bonjour</b>";
```

➡ les balises s’affichent en texte

```js
element.innerHTML = "<b>Bonjour</b>";
```

➡ le texte s’affiche en gras

---

# 21) Exercices pratiques

## Exercice 1 — Accordéon

### ✅ But
Quand on clique sur une question :
- son contenu s’ouvre
- les autres se ferment

---

### HTML
```html
<section class="accordion">

  <div class="accordionItem">
    <button class="accordionHeader">Question 1</button>
    <div class="accordionContent">
      <p>Réponse 1 : voici le contenu du bloc.</p>
    </div>
  </div>

  <div class="accordionItem">
    <button class="accordionHeader">Question 2</button>
    <div class="accordionContent">
      <p>Réponse 2 : voici le contenu du bloc.</p>
    </div>
  </div>

  <div class="accordionItem">
    <button class="accordionHeader">Question 3</button>
    <div class="accordionContent">
      <p>Réponse 3 : voici le contenu du bloc.</p>
    </div>
  </div>

</section>
```

### CSS
```css
.accordion {
  margin: 0 auto;
  max-width: 800px;
}

.accordionItem {
  border: 1px solid black;
  border-radius: 8px;
  margin-bottom: 10px;
  overflow: hidden;
  background-color: rgb(218, 175, 175);
}

.accordionHeader {
  width: 100%;
  padding: 15px 20px;
  border: none;
  background-color: #232323;
  color: white;
  font-size: 18px;
  text-align: left;
  cursor: pointer;
}

.accordionHeader:hover {
  background-color: #484848;
}

.accordionContent {
  padding: 0 20px;
  background-color: #fafafa;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease, padding 0.3s ease;
}

.accordionItem.active .accordionContent {
  max-height: 200px;
  padding: 15px 20px;
}
```

### JS
```js
const headers = document.querySelectorAll(".accordionHeader");

// On boucle sur tous les boutons de l’accordéon
for (let i = 0; i < headers.length; i++) {
  headers[i].addEventListener("click", function () {

    // On récupère le bloc parent du bouton cliqué
    const item = headers[i].parentElement;

    // On ferme tous les autres blocs
    for (let j = 0; j < headers.length; j++) {
      const otherItem = headers[j].parentElement;

      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }
    }

    // On ouvre ou ferme le bloc cliqué
    item.classList.toggle("active");
  });
}
```

---

## Exercice 2 — 3 carrés cliquables

### ✅ But
Quand on clique sur un carré :
- tous les autres se vident
- seul celui qu’on clique devient coloré

### JS
```js
const carreC = document.querySelectorAll(".carreC");

// On boucle sur tous les carrés
for (let i = 0; i < carreC.length; i++) {
  carreC[i].addEventListener("click", function () {

    // On enlève la couleur sur tous les carrés
    for (let j = 0; j < carreC.length; j++) {
      carreC[j].style.backgroundColor = "";
    }

    // On colore uniquement le carré cliqué
    carreC[i].style.backgroundColor = "pink";
  });
}
```

---

## Exercice 3 — Liste déroulante personnalisée

### ✅ But
- cliquer sur le header ouvre/ferme la liste
- cliquer sur une option change le texte
- cliquer ailleurs ferme la liste

---

### HTML
```html
<div class="customSelect">
  <div class="selectHeader">
    <p>Choisissez une couleur</p>
  </div>

  <ul class="selectOptions">
    <li class="selectOption">Rouge</li>
    <li class="selectOption">Vert</li>
    <li class="selectOption">Bleu</li>
  </ul>
</div>
```

### CSS
```css
.customSelect {
  width: 250px;
  position: absolute;
}

.selectHeader {
  background-color: #222;
  color: white;
  padding: 15px;
  border-radius: 8px;
  cursor: pointer;
  user-select: none;
}

.selectOptions {
  list-style: none;
  margin: 0;
  padding: 0;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-top: 5px;
  overflow: hidden;
  display: none;
}

.selectOption {
  padding: 12px 15px;
  cursor: pointer;
}

.selectOption:hover {
  background-color: #f0f0f0;
}

.customSelect.open .selectOptions {
  display: block;
}
```

### JS
```js
const customSelect = document.querySelector(".customSelect");
const selectHeader = document.querySelector(".selectHeader");
const selectOptions = document.querySelectorAll(".selectOption");

// Quand on clique sur le header : on ouvre ou ferme la liste
selectHeader.addEventListener("click", function () {
  customSelect.classList.toggle("open");
});

// On boucle sur les options
for (let i = 0; i < selectOptions.length; i++) {
  selectOptions[i].addEventListener("click", function () {

    // On remplace le texte du header par le texte de l’option cliquée
    selectHeader.textContent = selectOptions[i].textContent;

    // On referme la liste
    customSelect.classList.remove("open");
  });
}

// Si on clique ailleurs sur la page, on ferme la liste
document.addEventListener("click", function (event) {
  if (!customSelect.contains(event.target)) {
    customSelect.classList.remove("open");
  }
});
```

---

## Exercice 4 — Zone de jeu avec un carré qui bouge

### ✅ But
Déplacer un carré rouge dans une zone de jeu avec les touches :
- `z` = haut
- `q` = gauche
- `s` = bas
- `d` = droite

---

### HTML
```html
<h2 class="secondaryTitle">Exercice 6</h2>

<div class="zoneJeu">
  <div class="personnage"></div>
</div>
```

### CSS
```css
.zoneJeu {
  background-color: grey;
  height: 90vh;
  width: 90%;
  margin: 10rem auto;
  position: relative;
}

.personnage {
  height: 100px;
  width: 100px;
  background-color: red;
  position: absolute;
  left: 0;
  top: 0;
}
```

### JS
```js
const zoneJeu = document.querySelector(".zoneJeu");
const personnage = document.querySelector(".personnage");

let posX = 0;
let posY = 0;

const vitesse = 20; // nombre de pixels parcourus à chaque appui

window.addEventListener("keydown", function (event) {

  // On calcule les limites maximales dans la zone
  const maxX = zoneJeu.clientWidth - personnage.clientWidth;
  const maxY = zoneJeu.clientHeight - personnage.clientHeight;

  // Touche D = aller à droite
  if (event.key === "d") {
    if (posX < maxX) {
      posX += vitesse;
    }

    if (posX > maxX) {
      posX = maxX;
    }
  }

  // Touche Q = aller à gauche
  if (event.key === "q") {
    if (posX > 0) {
      posX -= vitesse;
    }

    if (posX < 0) {
      posX = 0;
    }
  }

  // Touche Z = monter
  if (event.key === "z") {
    if (posY > 0) {
      posY -= vitesse;
    }

    if (posY < 0) {
      posY = 0;
    }
  }

  // Touche S = descendre
  if (event.key === "s") {
    if (posY < maxY) {
      posY += vitesse;
    }

    if (posY > maxY) {
      posY = maxY;
    }
  }

  // On applique la nouvelle position au personnage
  personnage.style.left = posX + "px";
  personnage.style.top = posY + "px";
});
```

---

## Exercice 5 — Header transparent qui devient coloré au scroll

### ✅ But
- le header est transparent au début
- quand on descend sous la bannière, il change de couleur

### Logique
- je récupère le header
- je récupère la bannière
- je mesure la hauteur de la bannière
- j’écoute le scroll
- si on dépasse la bannière → j’ajoute une classe
- sinon → je la retire

### JS
```js
const header = document.querySelector("header");
const banner = document.querySelector(".banner");

window.addEventListener("scroll", function () {
  const bannerHeight = banner.offsetHeight;
  const scrollY = window.scrollY;

  if (scrollY > bannerHeight) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
```

### Exemple CSS
```css
header {
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  background-color: transparent;
  transition: background-color 0.3s ease;
}

header.scrolled {
  background-color: rgba(0, 0, 0, 0.85);
}
```

---

# 22) Pense-bête rapide

## 📌 DOM
```js
document.getElementById("id");
document.querySelector(".class");
document.querySelectorAll("p");
```

## 📌 Contenu
```js
element.innerText = "Texte";
element.innerHTML = "<b>Texte</b>";
```

## 📌 Classes
```js
element.classList.add("active");
element.classList.remove("active");
element.classList.toggle("active");
element.classList.contains("active");
```

## 📌 Style
```js
element.style.color = "red";
element.style.backgroundColor = "black";
element.style.fontSize = "20px";
element.style.marginTop = "10px";
element.style.padding = "15px";
element.style.borderRadius = "8px";
```

## 📌 Événements
```js
element.addEventListener("click", function () {});
element.addEventListener("input", function () {});
window.addEventListener("keydown", function (event) {});
```

## 📌 Création DOM
```js
document.createElement("div");
parent.appendChild(element);
```

## 📌 Inputs / formulaire
```js
input.value;
event.preventDefault();
```

## 📌 Tableaux
```js
array.push("valeur");
array.pop();
array.length;
array.forEach((item) => {});
```

## 📌 Conditions
```js
if (condition) {
} else {
}
```

## 📌 Fetch
```js
fetch("data.json")
  .then((response) => response.json())
  .then((datas) => console.log(datas))
  .catch((error) => console.error(error));
```

## 📌 Async / Await
```js
async function charger() {
  try {
    const response = await fetch("data.json");
    const datas = await response.json();
    console.log(datas);
  } catch (error) {
    console.error(error);
  }
}
```

---

# Bonus — Modèle de départ propre

```js
// 1) Sélection des éléments
const bouton = document.querySelector(".btn");
const container = document.querySelector(".container");

// 2) Vérification
if (bouton && container) {

  // 3) Événement
  bouton.addEventListener("click", function () {

    // 4) Action
    const card = document.createElement("div");
    card.innerText = "Nouvel élément";
    container.appendChild(card);
  });
}
```

---

# ✅ Fin du mémo

> But du fichier : retrouver vite les bases JavaScript importantes pendant le code, avec des exemples simples, propres et commentés.