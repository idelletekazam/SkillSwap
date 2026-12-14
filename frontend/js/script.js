
const registerForm = document.querySelector(".register-form");

// REGISTRIERUNG PRÜFEN

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.querySelector("#password").value;
        const confirmPassword = document.querySelector("#confirmPassword").value;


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

// PROFIL BEARBEITEN

const editProfileButton = document.querySelector("#edit-profile-button");
const profileEditForm = document.querySelector("#profile-edit-form");

if (editProfileButton && profileEditForm) {

    editProfileButton.addEventListener("click", function () {

        profileEditForm.hidden = !profileEditForm.hidden;

        if (profileEditForm.hidden) {
            editProfileButton.textContent = "Profil bearbeiten";
        } else {
            editProfileButton.textContent = "Abbrechen";
        }

    });

}

const profileForm = document.querySelector("#profile-edit-form");

if (profileForm) {
    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#profile-name").value;
        const location = document.querySelector("#profile-location").value;
        const about = document.querySelector("#profile-about").value;
        const offeredSkills = document.querySelector("#offered-skills").value;
        const wantedSkills = document.querySelector("#wanted-skills").value;

        document.querySelector("#display-name").textContent = name;
        document.querySelector("#display-location").textContent = location;
        document.querySelector("#display-about").textContent = about;

        const offeredContainer = document.querySelector("#display-offered-skills");
        const wantedContainer = document.querySelector("#display-wanted-skills");

        offeredContainer.replaceChildren();
        wantedContainer.replaceChildren();

        offeredSkills.split(",").filter(skill => skill.trim()).forEach(skill => {
            const tag = document.createElement("span");
            tag.textContent = skill.trim();
            offeredContainer.appendChild(tag);
        });

        wantedSkills.split(",").filter(skill => skill.trim()).forEach(skill => {
            const tag = document.createElement("span");
            tag.textContent = skill.trim();
            wantedContainer.appendChild(tag);
        });

        profileForm.hidden = true;
        document.querySelector("#edit-profile-button").textContent = "Profil bearbeiten";
    });
}

// PROFILBILD POPUP

const openImageModal = document.querySelector("#open-image-modal");
const imageModal = document.querySelector("#image-modal");
const closeImageModal = document.querySelector("#close-image-modal");

const profileImageInput = document.querySelector("#profile-image");
const displayPicture = document.querySelector("#display-picture");
const imagePreview = document.querySelector("#image-preview");

const saveImageButton = document.querySelector("#save-profile-image");
const cancelImageButton = document.querySelector("#cancel-image");
const selectedFileText = document.querySelector("#selected-file");

let selectedImageUrl = null;

if (
    openImageModal &&
    imageModal &&
    closeImageModal &&
    profileImageInput &&
    displayPicture &&
    imagePreview &&
    saveImageButton &&
    cancelImageButton &&
    selectedFileText
) {
    function closeImagePopup() {
        imageModal.hidden = true;

        if (selectedImageUrl) {
            URL.revokeObjectURL(selectedImageUrl);
            selectedImageUrl = null;
        }

        profileImageInput.value = "";
        imagePreview.src = displayPicture.src;
        selectedFileText.textContent = "Noch kein Bild ausgewählt";
        saveImageButton.disabled = true;
    }

    openImageModal.addEventListener("click", function () {
        imageModal.hidden = false;
        imagePreview.src = displayPicture.src;
    });

    closeImageModal.addEventListener("click", closeImagePopup);
    cancelImageButton.addEventListener("click", closeImagePopup);

    imageModal.addEventListener("click", function (event) {
        if (event.target === imageModal) {
            closeImagePopup();
        }
    });

    profileImageInput.addEventListener("change", function () {
        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Bitte wähle eine Bilddatei aus.");
            this.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Das Bild darf maximal 5 MB groß sein.");
            this.value = "";
            return;
        }

        if (selectedImageUrl) {
            URL.revokeObjectURL(selectedImageUrl);
        }

        selectedImageUrl = URL.createObjectURL(file);

        imagePreview.src = selectedImageUrl;
        selectedFileText.textContent = file.name;
        saveImageButton.disabled = false;
    });

    saveImageButton.addEventListener("click", function () {
        if (!selectedImageUrl) return;

        displayPicture.src = selectedImageUrl;

        // URL bleibt erhalten, solange das Profilbild angezeigt wird.
        selectedImageUrl = null;

        closeImagePopup();
    });
}
