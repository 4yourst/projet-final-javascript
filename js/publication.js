//nouvelle offre
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("#publicationForm");
    
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const formData = {
                propertyType: document.querySelector("#propertyType").value,
                title: document.querySelector("#title").value,
                details: document.querySelector("#details").value,
                photoLink: document.querySelector("#photoLink").value,
                price: parseInt(document.querySelector("#price").value),
                commune: document.querySelector("#commune").value,
                location: document.querySelector("#location").value
            };

            //Valide le formulair
            const errors = validatePropertyForm(formData);

            if (Object.keys(errors).length > 0) {
                displayFormErrors(errors);
                return;
            }

            //nouvelle propriété
            addProperty(formData);

            //message succès
            Swal.fire({
                title: "Très bien!",
                text: "Offre publiée avec succès",
                icon: "success",
                confirmButtonText: "Retour à l'accueil"
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = "index.html";
                }
            });

            // Réinitialise le formulaire
            form.reset();
            displayFormErrors({});
        });
    }
});
