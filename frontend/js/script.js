const registerForm = document.querySelector(".register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.querySelector("#password").value;
        const confirmPassword = document.querySelector("#confirm-password").value;
        const terms = document.querySelector("#terms").checked;

        if (password.length < 8) {
            alert("Dein Passwort muss mindestens 8 Zeichen enthalten.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Die Passwörter stimmen nicht überein.");
            return;
        }

        if (!terms) {
            alert("Bitte akzeptiere die Nutzungsbedingungen.");
            return;
        }

        alert("Die Eingaben sind gültig!");
    });
}