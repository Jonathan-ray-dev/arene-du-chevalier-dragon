# 📘 Mémo SCSS complet — version corrigée

> Mémo SCSS structuré, corrigé et prêt à être copié dans VS Code ou dans un fichier Markdown avec un sommaire fonctionnel.

---

# 📚 Sommaire

* [1) Cest quoi le SCSS](#1-cest-quoi-le-scss)
* [2) Pourquoi utiliser SCSS](#2-pourquoi-utiliser-scss)
* [3) Comment ecrire du SCSS](#3-comment-ecrire-du-scss)
* [4) Les variables](#4-les-variables)
* [5) Liste de variables utiles pretes a lemploi](#5-liste-de-variables-utiles-pretes-a-lemploi)
* [6) Limbrication nesting](#6-limbrication-nesting)
* [7) Le parent selector](#7-le-parent-selector)
* [8) Les partials et lorganisation des fichiers](#8-les-partials-et-lorganisation-des-fichiers)
* [9) Use forward et import](#9-use-forward-et-import)
* [10) Les mixins](#10-les-mixins)
* [11) Les parametres dans les mixins](#11-les-parametres-dans-les-mixins)
* [12) Content dans les mixins](#12-content-dans-les-mixins)
* [13) Les placeholders et extend](#13-les-placeholders-et-extend)
* [14) Les fonctions SCSS](#14-les-fonctions-scss)
* [15) Les operateurs](#15-les-operateurs)
* [16) Les conditions if else](#16-les-conditions-if-else)
* [17) Les boucles for each while](#17-les-boucles-for-each-while)
* [18) Les listes](#18-les-listes)
* [19) Les maps](#19-les-maps)
* [20) Les couleurs en SCSS](#20-les-couleurs-en-scss)
* [21) Les media queries et le responsive](#21-les-media-queries-et-le-responsive)
* [22) Exemple de systeme responsive propre](#22-exemple-de-systeme-responsive-propre)
* [23) Les selecteurs utiles en SCSS](#23-les-selecteurs-utiles-en-scss)
* [24) Les animations et transitions](#24-les-animations-et-transitions)
* [25) Les calculs utiles calc tailles espacements](#25-les-calculs-utiles-calc-tailles-espacements)
* [26) Architecture SCSS conseillee](#26-architecture-scss-conseillee)
* [27) Exemple complet variables mixins composant](#27-exemple-complet-variables-mixins-composant)
* [28) Bonnes habitudes](#28-bonnes-habitudes)
* [29) Erreurs frequentes a eviter](#29-erreurs-frequentes-a-eviter)
* [30) Exercices pratiques](#30-exercices-pratiques)
* [31) Pense-bete rapide](#31-pense-bete-rapide)
* [32) Bonus modele de depart propre](#32-bonus-modele-de-depart-propre)

---

# 1) Cest quoi le SCSS

SCSS est une version amelioree du CSS.

Il permet decrire du style plus proprement grace a :

* des variables
* des mixins
* des fonctions
* de limbrication
* des boucles
* des conditions
* une meilleure organisation des fichiers

## Important

Le navigateur ne lit pas directement le SCSS.

Le fichier `.scss` doit etre **compile** en fichier `.css`.

---

# 2) Pourquoi utiliser SCSS

## Avantages

* eviter de repeter les memes couleurs partout
* centraliser les tailles, espacements, polices, breakpoints
* ecrire du code plus propre et plus lisible
* creer des systemes reutilisables
* gagner du temps sur les gros projets
* mieux organiser les composants

## Exemple simple

Au lieu de repeter :

```scss
color: #111;
border: 1px solid #111;
background-color: #111;
```

On peut faire :

```scss
$dark: #111;

color: $dark;
border: 1px solid $dark;
background-color: $dark;
```

---

# 3) Comment ecrire du SCSS

## Fichier SCSS

Exemple :

```scss
style.scss
```

## Compilation

Le SCSS est transforme en CSS.

Exemple logique :

```scss
style.scss -> style.css
```

## SCSS ressemble au CSS

Tu peux ecrire du CSS normal dans un fichier SCSS.

```scss
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
```

## Explication

Tout code CSS valide est aussi valide en SCSS.

---

# 4) Les variables

## Creer une variable

```scss
$primary: #6c5ce7;
```

## Explication

* en SCSS, une variable commence par `$`
* elle stocke une valeur reutilisable
* tres utile pour les couleurs, tailles, espacements, z-index, breakpoints

## Utiliser une variable

```scss
$primary: #6c5ce7;

button {
  background-color: $primary;
}
```

## Plusieurs variables

```scss
$text-color: #222;
$bg-color: #f5f5f5;
$radius: 12px;
$spacing: 20px;
```

## Exemple

```scss
.card {
  background-color: $bg-color;
  color: $text-color;
  border-radius: $radius;
  padding: $spacing;
}
```

---

# 5) Liste de variables utiles pretes a lemploi

## Couleurs principales

```scss
$white: #ffffff;
$black: #000000;

$text-color: #222222;
$text-light: #666666;
$text-muted: #999999;

$primary: #6c5ce7;
$primary-hover: #5a4bd1;
$secondary: #00b894;
$accent: #fdcb6e;

$success: #2ecc71;
$warning: #f39c12;
$danger: #e74c3c;
$info: #3498db;

$bg-body: #f7f7f7;
$bg-section: #ffffff;
$bg-dark: #1f1f1f;
$border-color: #dddddd;
```

## Typographie

```scss
$font-main: "Inter", sans-serif;
$font-title: "Poppins", sans-serif;
$font-mono: "Courier New", monospace;

$font-size-xs: 12px;
$font-size-sm: 14px;
$font-size-base: 16px;
$font-size-md: 18px;
$font-size-lg: 20px;
$font-size-xl: 24px;
$font-size-2xl: 32px;
$font-size-3xl: 40px;

$font-weight-light: 300;
$font-weight-regular: 400;
$font-weight-medium: 500;
$font-weight-bold: 700;
```

## Espacements

```scss
$space-0: 0;
$space-1: 4px;
$space-2: 8px;
$space-3: 12px;
$space-4: 16px;
$space-5: 20px;
$space-6: 24px;
$space-8: 32px;
$space-10: 40px;
$space-12: 48px;
$space-16: 64px;
```

## Border radius

```scss
$radius-sm: 4px;
$radius-md: 8px;
$radius-lg: 12px;
$radius-xl: 20px;
$radius-round: 999px;
```

## Ombres

```scss
$shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.08);
$shadow-md: 0 4px 12px rgba(0, 0, 0, 0.12);
$shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.18);
```

## Transitions

```scss
$transition-fast: 0.2s ease;
$transition-base: 0.3s ease;
$transition-slow: 0.5s ease;
```

## Z-index

```scss
$z-base: 1;
$z-dropdown: 100;
$z-sticky: 500;
$z-fixed: 1000;
$z-modal: 2000;
$z-tooltip: 3000;
```

## Largeurs de conteneur

```scss
$container-sm: 540px;
$container-md: 720px;
$container-lg: 960px;
$container-xl: 1140px;
$container-xxl: 1320px;
```

## Breakpoints

```scss
$mobile: 480px;
$tablet: 768px;
$laptop: 1024px;
$desktop: 1200px;
$wide: 1440px;
```

---

# 6) Limbrication nesting

## Exemple simple

```scss
.card {
  background-color: white;
  padding: 20px;

  h2 {
    font-size: 24px;
    margin-bottom: 10px;
  }

  p {
    color: #666;
  }
}
```

## Explication

* les styles de `h2` et `p` sont imbriques dans `.card`
* cela evite de repeter `.card h2` et `.card p`

## CSS compile

```css
.card {
  background-color: white;
  padding: 20px;
}

.card h2 {
  font-size: 24px;
  margin-bottom: 10px;
}

.card p {
  color: #666;
}
```

## Imbrication plus profonde

```scss
.nav {
  ul {
    display: flex;

    li {
      list-style: none;

      a {
        text-decoration: none;
        color: black;
      }
    }
  }
}
```

## Important

Ne pas imbriquer trop profondement sinon le code devient lourd et difficile a maintenir.

---

# 7) Le parent selector

## Exemple hover

```scss
.button {
  background-color: blue;
  color: white;

  &:hover {
    background-color: darkblue;
  }
}
```

## Explication

`&` represente le parent actuel.

Ici `&:hover` veut dire `.button:hover`.

## Exemple avec modifier

```scss
.card {
  padding: 20px;
  border-radius: 10px;

  &--dark {
    background-color: #222;
    color: white;
  }

  &--light {
    background-color: white;
    color: #222;
  }
}
```

## CSS compile

```css
.card--dark {
  background-color: #222;
  color: white;
}

.card--light {
  background-color: white;
  color: #222;
}
```

## Exemple avec BEM

```scss
.card {
  &__title {
    font-size: 24px;
  }

  &__text {
    color: #666;
  }

  &--featured {
    border: 2px solid gold;
  }
}
```

---

# 8) Les partials et lorganisation des fichiers

## Cest quoi un partial

Un partial est un fichier SCSS partiel quon decoupe pour mieux organiser le projet.

Exemples :

```scss
_variables.scss
_mixins.scss
_buttons.scss
_header.scss
_footer.scss
```

## Important

On met souvent un `_` au debut pour indiquer que cest un fichier partiel.

## Exemple dorganisation

```scss
scss/
  abstracts/
    _variables.scss
    _mixins.scss
    _functions.scss
  base/
    _reset.scss
    _typography.scss
    _global.scss
  layout/
    _header.scss
    _footer.scss
    _grid.scss
  components/
    _button.scss
    _card.scss
    _modal.scss
  pages/
    _home.scss
    _contact.scss
  style.scss
```

---

# 9) Use forward et import

## Ancienne methode

```scss
@import "variables";
@import "mixins";
@import "button";
```

## Important

`@import` est une ancienne methode. Aujourdhui on prefere `@use` et `@forward`.

## Utiliser use

```scss
@use "abstracts/variables" as v;

body {
  color: v.$text-color;
}
```

## Explication

* `@use` charge un fichier
* `as v` cree un alias
* ensuite on accede aux variables avec `v.$nom-variable`

## Utiliser forward

Fichier `_index.scss` :

```scss
@forward "variables";
@forward "mixins";
@forward "functions";
```

Puis dans un autre fichier :

```scss
@use "abstracts/index" as a;

body {
  color: a.$text-color;
}
```

## Explication

`@forward` sert a regrouper plusieurs fichiers.

Cest pratique pour centraliser les imports.

---

# 10) Les mixins

## Definition simple

Un mixin permet de reutiliser un bloc de styles.

## Creer un mixin

```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

## Utiliser un mixin

```scss
.box {
  @include flex-center;
}
```

## CSS compile

```css
.box {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

## Exemple pratique

```scss
@mixin button-base {
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease;
}

.button {
  @include button-base;
  background-color: #6c5ce7;
  color: white;
}
```

---

# 11) Les parametres dans les mixins

## Mixin avec parametres

```scss
@mixin size($width, $height) {
  width: $width;
  height: $height;
}
```

Utilisation :

```scss
.image {
  @include size(200px, 120px);
}
```

## Parametre avec valeur par defaut

```scss
@mixin rounded($radius: 10px) {
  border-radius: $radius;
}
```

Utilisation :

```scss
.card {
  @include rounded;
}

.avatar {
  @include rounded(50%);
}
```

## Exemple complet

```scss
@mixin button($bg, $color, $radius: 8px) {
  background-color: $bg;
  color: $color;
  border: none;
  border-radius: $radius;
  padding: 12px 20px;
  cursor: pointer;
}

.btn-primary {
  @include button(#6c5ce7, white);
}

.btn-danger {
  @include button(#e74c3c, white, 12px);
}
```

---

# 12) Content dans les mixins

## Definition

`@content` permet dinjecter du code dans un mixin.

## Exemple

```scss
@mixin respond-to($size) {
  @if $size == tablet {
    @media (max-width: 768px) {
      @content;
    }
  }
}
```

Utilisation :

```scss
.card {
  padding: 30px;

  @include respond-to(tablet) {
    padding: 15px;
  }
}
```

## Explication

* le mixin cree la structure
* `@content` injecte les styles a linterieur

---

# 13) Les placeholders et extend

## Placeholder

```scss
%card-base {
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

## Utiliser extend

```scss
.product-card {
  @extend %card-base;
  background-color: white;
}

.profile-card {
  @extend %card-base;
  background-color: #f9f9f9;
}
```

## Explication

* `%card-base` ne genere pas de CSS tout seul
* il sert de base reutilisable
* `@extend` permet dheriter de ces styles

## Important

`@extend` peut produire du CSS fusionne parfois surprenant.

Sur beaucoup de projets, on prefere souvent les mixins pour garder un meilleur controle.

---

# 14) Les fonctions SCSS

## Creer une fonction

```scss
@function px-to-rem($px) {
  @return calc($px / 16px) * 1rem;
}
```

Utilisation :

```scss
.title {
  font-size: px-to-rem(32px);
}
```

## Exemple simple sans calc

```scss
@function half($value) {
  @return $value / 2;
}
```

Utilisation :

```scss
.box {
  width: half(200px);
}
```

## Fonction utile pour les espacements

```scss
@function space($multiplier) {
  @return $multiplier * 8px;
}
```

Utilisation :

```scss
.card {
  padding: space(3);
  margin-bottom: space(2);
}
```

---

# 15) Les operateurs

## Addition

```scss
.box {
  width: 100px + 50px;
}
```

## Soustraction

```scss
.box {
  width: 300px - 50px;
}
```

## Multiplication

```scss
.box {
  padding: 5px * 2;
}
```

## Division

```scss
.box {
  margin: 20px / 2;
}
```

## Important

Les calculs en SCSS peuvent parfois dependre du contexte.

Quand tu veux laisser le calcul au navigateur, utilise `calc()`.

```scss
.box {
  width: calc(100% - 40px);
}
```

---

# 16) Les conditions if else

## Exemple simple

```scss
$theme: dark;

body {
  @if $theme == dark {
    background-color: #111;
    color: white;
  } @else {
    background-color: white;
    color: #111;
  }
}
```

## Exemple dans un mixin

```scss
@mixin theme($mode) {
  @if $mode == dark {
    background-color: #222;
    color: white;
  } @else if $mode == light {
    background-color: white;
    color: #222;
  } @else {
    background-color: grey;
    color: black;
  }
}
```

Utilisation :

```scss
.card {
  @include theme(dark);
}
```

---

# 17) Les boucles for each while

## Boucle for

```scss
@for $i from 1 through 5 {
  .mt-#{$i} {
    margin-top: $i * 10px;
  }
}
```

## CSS genere

```css
.mt-1 { margin-top: 10px; }
.mt-2 { margin-top: 20px; }
.mt-3 { margin-top: 30px; }
.mt-4 { margin-top: 40px; }
.mt-5 { margin-top: 50px; }
```

## Explication

`#{$i}` permet dinjecter une variable dans le nom de classe.

## Boucle each

```scss
$colors: primary, success, danger;

@each $color in $colors {
  .text-#{$color} {
    color: $color;
  }
}
```

## Important

Cet exemple est surtout pour comprendre la syntaxe.

Dans un vrai projet, on prefere souvent une map couleur/valeur.

## Boucle while

```scss
$i: 1;

@while $i <= 3 {
  .p-#{$i} {
    padding: $i * 5px;
  }

  $i: $i + 1;
}
```

---

# 18) Les listes

## Creer une liste

```scss
$sizes: 12px, 16px, 20px, 24px;
```

## Lire une valeur

```scss
.example {
  font-size: nth($sizes, 2);
}
```

## Explication

`nth($sizes, 2)` recupere le 2e element.

Ici : `16px`.

## Boucler sur une liste

```scss
$spaces: 8px, 16px, 24px, 32px;

@each $space in $spaces {
  .gap-#{$space} {
    gap: $space;
  }
}
```

## Attention

Generer des classes avec des valeurs brutes comme `8px` dans le nom nest pas toujours propre.

Souvent on prefere une map.

---

# 19) Les maps

## Definition

Une map est un objet cle / valeur.

## Creer une map

```scss
$colors: (
  primary: #6c5ce7,
  success: #2ecc71,
  danger: #e74c3c
);
```

## Lire une valeur

```scss
.button {
  background-color: map-get($colors, primary);
}
```

## Boucler sur une map

```scss
$colors: (
  primary: #6c5ce7,
  success: #2ecc71,
  danger: #e74c3c
);

@each $name, $value in $colors {
  .btn-#{$name} {
    background-color: $value;
    color: white;
  }
}
```

## CSS genere

```css
.btn-primary {
  background-color: #6c5ce7;
  color: white;
}

.btn-success {
  background-color: #2ecc71;
  color: white;
}

.btn-danger {
  background-color: #e74c3c;
  color: white;
}
```

---

# 20) Les couleurs en SCSS

## Fonctions utiles

```scss
lighten($color, 10%);
darken($color, 10%);
rgba($color, 0.5);
mix($color1, $color2, 50%);
```

## Exemple

```scss
$primary: #6c5ce7;

.button {
  background-color: $primary;

  &:hover {
    background-color: darken($primary, 10%);
  }
}
```

## Important

Selon les versions recentes de Sass, certaines fonctions historiques sont moins recommandees dans certains contextes.

Mais pour un memo dapprentissage, elles restent tres utiles a connaitre.

## Transparence

```scss
.overlay {
  background-color: rgba(#000000, 0.5);
}
```

## Melanger des couleurs

```scss
.box {
  background-color: mix(red, blue, 50%);
}
```

---

# 21) Les media queries et le responsive

## Media query simple

```scss
.container {
  width: 1200px;

  @media (max-width: 768px) {
    width: 100%;
  }
}
```

## Variables de breakpoints

```scss
$tablet: 768px;
$desktop: 1200px;
```

## Exemple

```scss
.section {
  padding: 40px;

  @media (max-width: $tablet) {
    padding: 20px;
  }
}
```

## Mixin responsive pratique

```scss
@mixin respond($breakpoint) {
  @if $breakpoint == mobile {
    @media (max-width: 480px) {
      @content;
    }
  } @else if $breakpoint == tablet {
    @media (max-width: 768px) {
      @content;
    }
  } @else if $breakpoint == laptop {
    @media (max-width: 1024px) {
      @content;
    }
  } @else if $breakpoint == desktop {
    @media (max-width: 1200px) {
      @content;
    }
  }
}
```

Utilisation :

```scss
.card {
  padding: 30px;

  @include respond(tablet) {
    padding: 15px;
  }
}
```

---

# 22) Exemple de systeme responsive propre

```scss
$mobile: 480px;
$tablet: 768px;
$laptop: 1024px;

@mixin respond($size) {
  @if $size == mobile {
    @media (max-width: $mobile) {
      @content;
    }
  } @else if $size == tablet {
    @media (max-width: $tablet) {
      @content;
    }
  } @else if $size == laptop {
    @media (max-width: $laptop) {
      @content;
    }
  }
}

.hero {
  padding: 80px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @include respond(laptop) {
    gap: 20px;
  }

  @include respond(tablet) {
    flex-direction: column;
    padding: 40px 20px;
    text-align: center;
  }

  @include respond(mobile) {
    padding: 25px 15px;
  }
}
```

---

# 23) Les selecteurs utiles en SCSS

## Pseudo-classes

```scss
.button {
  &:hover {
    background-color: black;
  }

  &:focus {
    outline: 2px solid blue;
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
```

## Pseudo-elements

```scss
.title {
  &::before {
    content: "★ ";
  }

  &::after {
    content: "";
    display: block;
    width: 60px;
    height: 3px;
    background-color: black;
  }
}
```

## Selection denfants

```scss
.list {
  li:first-child {
    font-weight: bold;
  }

  li:last-child {
    color: red;
  }

  li:nth-child(2) {
    color: blue;
  }
}
```

---

# 24) Les animations et transitions

## Transition simple

```scss
.button {
  transition: background-color 0.3s ease, transform 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
}
```

## Keyframes

```scss
@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
```

Utilisation :

```scss
.card {
  animation: fadeIn 0.5s ease;
}
```

## Exemple avec variable

```scss
$transition-base: 0.3s ease;

.card {
  transition: all $transition-base;
}
```

---

# 25) Les calculs utiles calc tailles espacements

## Largeur calculee

```scss
.sidebar {
  width: 300px;
}

.content {
  width: calc(100% - 300px);
}
```

## Utiliser SCSS avec calc

```scss
$sidebar-width: 280px;

.main {
  width: calc(100% - #{$sidebar-width});
}
```

## Explication

`#{$sidebar-width}` injecte la variable dans `calc()`.

## Fonction utile pour les rem

```scss
@function rem($px) {
  @return calc($px / 16px) * 1rem;
}
```

Utilisation :

```scss
.title {
  font-size: rem(32px);
}
```

---

# 26) Architecture SCSS conseillee

## Exemple simple pour un petit projet

```scss
scss/
  _variables.scss
  _mixins.scss
  _global.scss
  _button.scss
  _card.scss
  style.scss
```

## Exemple plus propre pour un gros projet

```scss
scss/
  abstracts/
    _variables.scss
    _mixins.scss
    _functions.scss
  base/
    _reset.scss
    _base.scss
    _typography.scss
  layout/
    _header.scss
    _footer.scss
    _sidebar.scss
  components/
    _buttons.scss
    _cards.scss
    _forms.scss
    _modal.scss
  pages/
    _home.scss
    _about.scss
    _contact.scss
  utilities/
    _helpers.scss
    _spacing.scss
  style.scss
```

---

# 27) Exemple complet variables mixins composant

## variables.scss

```scss
$primary: #6c5ce7;
$text-color: #222;
$white: #fff;
$radius-md: 10px;
$transition-base: 0.3s ease;
$tablet: 768px;
```

## mixins.scss

```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

@mixin respond-tablet {
  @media (max-width: 768px) {
    @content;
  }
}
```

## button.scss

```scss
@use "variables" as v;
@use "mixins" as m;

.button {
  @include m.flex-center;
  background-color: v.$primary;
  color: v.$white;
  border: none;
  border-radius: v.$radius-md;
  padding: 12px 20px;
  cursor: pointer;
  transition: v.$transition-base;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }

  @include m.respond-tablet {
    width: 100%;
  }
}
```

---

# 28) Bonnes habitudes

## Toujours

* utiliser des variables pour les couleurs, tailles, espacements
* creer des mixins pour les blocs reutilisables
* eviter limbrication trop profonde
* decouper le projet en plusieurs fichiers
* utiliser une convention de nommage claire
* garder les breakpoints centralises
* commenter les parties importantes
* faire simple avant de faire complique

## Bon exemple

```scss
$primary: #6c5ce7;
$radius-md: 8px;

.button {
  background-color: $primary;
  border-radius: $radius-md;

  &:hover {
    opacity: 0.9;
  }
}
```

## Mauvais exemple

```scss
.button {
  background-color: #6c5ce7;
  border-radius: 8px;
}

.card .box .content .title span a:hover {
  color: red;
}
```

## Pourquoi cest mauvais

* valeurs codees en dur
* selecteur trop profond
* difficile a maintenir

---

# 29) Erreurs frequentes a eviter

## Oublier le dollar des variables

```scss
primary: #6c5ce7;
```

Correct :

```scss
$primary: #6c5ce7;
```

## Confondre SCSS et CSS dans les fichiers

```scss
$primary: #6c5ce7

.button {
  color: $primary
}
```

Correct :

```scss
$primary: #6c5ce7;

.button {
  color: $primary;
}
```

## Imbrication trop profonde

```scss
.header {
  .nav {
    ul {
      li {
        a {
          span {
            color: red;
          }
        }
      }
    }
  }
}
```

Mieux :

```scss
.header-link {
  color: red;
}
```

## Repeter les breakpoints partout

```scss
.card {
  @media (max-width: 768px) {
    padding: 10px;
  }
}

.button {
  @media (max-width: 768px) {
    width: 100%;
  }
}
```

Mieux :

```scss
$tablet: 768px;

@mixin respond-tablet {
  @media (max-width: $tablet) {
    @content;
  }
}
```

## Utiliser extend partout sans reflechir

```scss
.button-primary {
  @extend .button;
}
```

## Probleme

Selon les cas, ca peut fusionner des selecteurs dune maniere non voulue.

## Souvent plus sur

```scss
@mixin button-base {
  padding: 12px 20px;
  border-radius: 8px;
}
```

---

# 30) Exercices pratiques

## Exercice 1 — Carte produit reutilisable

### But

Creer un composant `.productCard` avec :

* fond blanc
* ombre
* radius
* image
* titre
* prix
* hover leger

### SCSS

```scss
$product-bg: #fff;
$text-color: #222;
$price-color: #00b894;
$radius-lg: 14px;
$shadow-md: 0 6px 16px rgba(0, 0, 0, 0.12);
$transition-base: 0.3s ease;

.productCard {
  background-color: $product-bg;
  border-radius: $radius-lg;
  box-shadow: $shadow-md;
  overflow: hidden;
  transition: transform $transition-base, box-shadow $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.16);
  }

  &__image {
    width: 100%;
    display: block;
  }

  &__content {
    padding: 20px;
  }

  &__title {
    font-size: 20px;
    color: $text-color;
    margin-bottom: 10px;
  }

  &__price {
    color: $price-color;
    font-weight: 700;
  }
}
```

## Exercice 2 — Boutons avec map de couleurs

### But

Creer automatiquement plusieurs classes :

* `.btn-primary`
* `.btn-success`
* `.btn-danger`

### SCSS

```scss
$button-colors: (
  primary: #6c5ce7,
  success: #2ecc71,
  danger: #e74c3c
);

@each $name, $value in $button-colors {
  .btn-#{$name} {
    background-color: $value;
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    cursor: pointer;

    &:hover {
      opacity: 0.9;
    }
  }
}
```

## Exercice 3 — Responsive avec mixin

### But

Faire une `.grid` en 3 colonnes desktop, 2 colonnes tablette, 1 colonne mobile.

### SCSS

```scss
$mobile: 480px;
$tablet: 768px;

@mixin respond($size) {
  @if $size == mobile {
    @media (max-width: $mobile) {
      @content;
    }
  } @else if $size == tablet {
    @media (max-width: $tablet) {
      @content;
    }
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @include respond(tablet) {
    grid-template-columns: repeat(2, 1fr);
  }

  @include respond(mobile) {
    grid-template-columns: 1fr;
  }
}
```

## Exercice 4 — Generer des utilitaires despacement

### But

Creer automatiquement :

* `.mt-1`
* `.mt-2`
* `.mt-3`
* `.mt-4`
* `.mt-5`

### SCSS

```scss
@for $i from 1 through 5 {
  .mt-#{$i} {
    margin-top: $i * 8px;
  }
}
```

## Exercice 5 — Theme clair sombre

### But

Creer deux classes :

* `.theme-light`
* `.theme-dark`

### SCSS

```scss
$light-bg: #ffffff;
$light-text: #222222;

$dark-bg: #121212;
$dark-text: #ffffff;

.theme-light {
  background-color: $light-bg;
  color: $light-text;
}

.theme-dark {
  background-color: $dark-bg;
  color: $dark-text;
}
```

---

# 31) Pense-bete rapide

## Variables

```scss
$primary: #6c5ce7;
$text-color: #222;
$radius-md: 8px;
```

## Imbrication

```scss
.card {
  h2 {
    font-size: 24px;
  }
}
```

## Parent selector

```scss
.button {
  &:hover {
    opacity: 0.8;
  }
}
```

## Mixin

```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

## Include

```scss
.box {
  @include flex-center;
}
```

## Placeholder

```scss
%card-base {
  padding: 20px;
  border-radius: 12px;
}
```

## Extend

```scss
.card {
  @extend %card-base;
}
```

## Fonction

```scss
@function rem($px) {
  @return calc($px / 16px) * 1rem;
}
```

## Condition

```scss
@if $theme == dark {
  color: white;
} @else {
  color: black;
}
```

## Boucle

```scss
@for $i from 1 through 5 {
  .p-#{$i} {
    padding: $i * 10px;
  }
}
```

## Map

```scss
$colors: (
  primary: #6c5ce7,
  danger: #e74c3c
);
```

## Map get

```scss
color: map-get($colors, primary);
```

## Media query

```scss
@media (max-width: 768px) {
  .box {
    width: 100%;
  }
}
```

## Use

```scss
@use "abstracts/variables" as v;
```

---

# 32) Bonus modele de depart propre

```scss
// 1) Variables
$primary: #6c5ce7;
$text-color: #222;
$white: #fff;
$radius-md: 10px;
$transition-base: 0.3s ease;
$tablet: 768px;

// 2) Mixin responsive
@mixin respond-tablet {
  @media (max-width: $tablet) {
    @content;
  }
}

// 3) Mixin flex
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

// 4) Composant
.button {
  @include flex-center;
  background-color: $primary;
  color: $white;
  border: none;
  border-radius: $radius-md;
  padding: 12px 20px;
  cursor: pointer;
  transition: $transition-base;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }

  @include respond-tablet {
    width: 100%;
  }
}
```
