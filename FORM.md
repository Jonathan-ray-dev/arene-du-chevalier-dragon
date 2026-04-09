```html

<!DOCTYPE html>
<html lang="en">

    <head>

        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="public/assets/css/styles.css">
        <link rel="shortcut icon" href="favicon.ico" type="image/x-icon">
        <meta name="description" content="">
        <title>doccument</title>
        
    </head>

    <body>
        
        <form id="formulaire">

            <div class="formEmail">
                <label for="email">Email :</label>
                <input type="text" id="email" placeholder="Email">
            </div>

            <div class="formPassword">
                <label for="password">Password :</label>
                <input type="password" id="password" placeholder="Mot de passe">
                <span id="password-error" class="error-span"></span>
            </div>

            <button type="submit">Envoyer</button>
            <button type="button">Identifiant ou mot de passe oublié</button>

        </form>

        
        <script src="script.js"></script>
    </body>

</html>

```

```javascript

// ------------------------
// JS
// ------------------------

const form = document.getElementById("formulaire");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
        console.log("Succès ! On peut envoyer les données");
        form.submit();
    }
});

/* Functions */

function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-span");
    errorMessages.forEach(span => span.textContent = "");
}

function showError(id, message) {
    const span = document.getElementById(id + "-error");
    span.textContent = message;
    span.style.color = "red";
}

function validateForm() {
    let isValid = true;

    clearErrors();

    // On récupère les valeurs au moment du submit
    const emailValue = document.getElementById("email").value.trim();
    const passwordValue = document.getElementById("password").value.trim();

    // Vérification email vide
    if (emailValue === "") {
        showError("email", "L'email est obligatoire");
        isValid = false;
    }
    // Vérification format email
    else if (!emailRegex.test(emailValue)) {
        showError("email", "Format d'email invalide");
        isValid = false;
    }

    // Vérification mot de passe vide
    if (passwordValue === "") {
        showError("password", "Le mot de passe est obligatoire");
        isValid = false;
    }
    // Vérification longueur mot de passe
    else if (passwordValue.length < 3) {
        showError("password", "Le mot de passe doit faire au moins 3 caractères");
        isValid = false;
    }

    return isValid;
}

```

<!--

 “Quand on envoie le formulaire, je bloque l’envoi.
J’efface les anciens messages.
Je regarde si l’email et le mot de passe sont corrects.
S’il y a une erreur, je l’affiche.
S’il n’y a aucune erreur, j’envoie le formulaire.” 

-->
