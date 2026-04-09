/* =========================
   1. ABSTRACTS
   Variables, mixins, fonctions, placeholders
========================= */


@use 'abstracts/variables' as *;
@use 'abstracts/mixins' as *;
@use 'abstracts/functions' as *;
@use 'abstracts/colors' as *;
@use 'abstracts/placeholders' as *;
@use 'abstracts/typography' as *;


/* =========================
   2. BASE
   Reset, styles globaux, typographie de base
========================= */


@use 'base/reset' as *;
@use 'base/typography' as *;
@use 'base/global' as *;


/* =========================
   3. COMPONENTS
   Composants réutilisables de l’interface
========================= */


@use 'components/buttons/primary' as *;
@use 'components/buttons/secondary' as *;
@use 'components/buttons/icon' as *;

@use 'components/cards/product-card' as *;
@use 'components/cards/testimonial-card' as *;

@use 'components/modals/modal' as *;

@use 'components/alerts' as *;
@use 'components/badges' as *;
@use 'components/breadcrumbs' as *;
@use 'components/carousel' as *;
@use 'components/dropdown' as *;
@use 'components/pagination' as *;


/* =========================
   4. FONTS
   Déclaration et chargement des polices
========================= */


@use 'fonts/fonts' as *;


/* =========================
   5. LAYOUT
   Structure générale du site
========================= */


@use 'layout/header' as *;
@use 'layout/footer' as *;
@use 'layout/grid' as *;
@use 'layout/forms' as *;
@use 'layout/sidebar' as *;


/* =========================
   6. PAGES
   Styles spécifiques à chaque page
========================= */


@use 'pages/home' as *;
@use 'pages/about' as *;
@use 'pages/contact' as *;
@use 'pages/blog' as *;
@use 'pages/404' as *;


/* =========================
   7. THEMES
   Gestion des thèmes clair / sombre
========================= */


@use 'themes/light' as *;
@use 'themes/dark' as *;


/* =========================
   8. UTILS
   Classes utilitaires et helpers
========================= */


@use 'utils/accessibility' as *;
@use 'utils/animations' as *;
@use 'utils/helpers' as *;
@use 'utils/spacing' as *;
@use 'utils/visibility' as *;


/* =========================
   9. VENDORS
   Librairies externes
========================= */


@use 'vendors/bootstrap' as *;
@use 'vendors/normalize' as *;

<!-- Saas auto compilation -->

sass --watch public/assets/scss/main.scss public/assets/css/styles.css







