// Gère la page de modification d'une offre existante
document.addEventListener("DOMContentLoaded", function() {
    // Récupère l'ID de la propriété à modifier depuis sessionStorage
    const propertyId = parseInt(sessionStorage.getItem("editPropertyId"));
    
    if (!propertyId) {
        // Si pas d'ID, affiche un message d'erreur et redirige
        Swal.fire({
            title: "Erreur",
            text: "Aucune propriété à modifier",
            icon: "error",
            confirmButtonText: "Retour"
        }).then(() => {
            window.location.href = "index.html";
        });
        return;
    }

    // Récupère la propriété
    const property = getPropertyById(propertyId);
    
    if (!property) {
        Swal.fire({
            title: "Erreur",
            text: "La propriété n'existe pas",
            icon: "error",
            confirmButtonText: "Retour"
        }).then(() => {
            window.location.href = "index.html";
        });
        return;
    }

    // Préremplit le formulaire avec les données existantes
    document.querySelector("#formTitle").textContent = `MODIFIER UNE OFFRE : ${property.title.toUpperCase()}`;
    document.querySelector("#propertyType").value = property.type;
    document.querySelector("#title").value = property.title;
    document.querySelector("#details").value = property.details;
    document.querySelector("#photoLink").value = property.photoLink;
    document.querySelector("#price").value = property.price;
    document.querySelector("#commune").value = property.commune;
    document.querySelector("#location").value = property.location;

    // Gère la soumission du formulaire
    const form = document.querySelector("#modificationForm");
    
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            // Récupère les valeurs du formulaire
            const formData = {
                propertyType: document.querySelector("#propertyType").value,
                title: document.querySelector("#title").value,
                details: document.querySelector("#details").value,
                photoLink: document.querySelector("#photoLink").value,
                price: parseInt(document.querySelector("#price").value),
                commune: document.querySelector("#commune").value,
                location: document.querySelector("#location").value
            };

            // Valide le formulaire
            const errors = validatePropertyForm(formData);

            if (Object.keys(errors).length > 0) {
                displayFormErrors(errors);
                return;
            }

            // Met à jour la propriété
            updateProperty(propertyId, {
                type: formData.propertyType,
                title: formData.title,
                details: formData.details,
                photoLink: formData.photoLink,
                price: formData.price,
                commune: formData.commune,
                location: formData.location
            });

            // Affiche un message de succès
            Swal.fire({
                title: "Très bien!",
                text: "Offre modifiée avec succès",
                icon: "success",
                confirmButtonText: "Retour à l'accueil"
            }).then((result) => {
                if (result.isConfirmed) {
                    sessionStorage.removeItem("editPropertyId");
                    window.location.href = "index.html";
                }
            });
        });

        // Ajoute un bouton de suppression avant le formulaire (optionnel mais utile)
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition mb-4";
        deleteBtn.textContent = "Supprimer l'offre";
        deleteBtn.addEventListener("click", function() {
            deletePropertyWithConfirmation(propertyId);
        });
        form.parentElement.insertBefore(deleteBtn, form);
    }
});
