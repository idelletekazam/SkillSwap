
const registerForm = document.querySelector(".register-form");

// REGISTRIERUNG PRÜFEN

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.querySelector("#password").value;
        const confirmPassword = document.querySelector("#confirmPassword").value;
        const terms = document.querySelector("#terms").checked;

        const message = document.querySelector("#form-message");

        message.className = "form-message";

        if (password.length < 8) {
            message.textContent = "Dein Passwort muss mindestens 8 Zeichen enthalten.";
            message.classList.add("error");
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Die Passwörter stimmen nicht überein.";
            message.classList.add("error");
            return;
        }

        if (!terms) {
            message.textContent = "Bitte akzeptiere die Nutzungsbedingungen.";
            message.classList.add("error");
            return;
        }

        message.textContent = "Deine Eingaben sind gültig!";
        message.classList.add("success");
    });
}


// PASSWORT ANZEIGEN / VERBERGEN

const passwordButtons = document.querySelectorAll(".password-toggle");

passwordButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId = button.dataset.target;
        const passwordField = document.getElementById(targetId);

        if (!passwordField) return;

        const isHidden = passwordField.type === "password";

        passwordField.type = isHidden ? "text" : "password";

        // Auge wechseln

        if (isHidden) {
            button.innerHTML = `
                <svg viewBox="0 0 24 24" width="21" height="21"
                     fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
            `;
        } else {
            button.innerHTML = `
                <svg viewBox="0 0 24 24" width="21" height="21"
                     fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M3 3l18 18"/>
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                    <path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a13 13 0 0 1-3 3.7"/>
                    <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.3 0 2.5-.3 3.5-.7"/>
                </svg>
            `;
        }

    });

});
