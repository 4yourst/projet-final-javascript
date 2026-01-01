// Données par défaut de propriétés
const defaultProperties = [
    {
        id: 1,
        type: "Studio",
        title: "Studio Mbadon",
        details: "Bien situé...",
        photoLink: "img/mbadon.png",
        price: 150000,
        commune: "Cocody",
        location: "Angré 8ème tranche"
    },
    {
        id: 2,
        type: "Appartement",
        title: "3 pièces Angré 8e tranche",
        details: "Bien situé et avec beaucoup d'avantages...",
        photoLink: "img/tranche.png",
        price: 800000,
        commune: "Cocody",
        location: "Angré 8ème tranche"
    },
    {
        id: 3,
        type: "Studio",
        title: "reiciendis consectetur nulla",
        details: "Nemo nesciunt rerum magni impedit doloremeque ab dolo. Cupiditate dicta iste. Facere eos magnam quo...",
        photoLink: "img/nulla.png",
        price: 300000,
        commune: "Plateau",
        location: "Plateau"
    }
];

/**
 * Initialise le localStorage avec les propriétés par défaut si vide
 */
function initializeProperties() {
    if (!localStorage.getItem("properties")) {
        localStorage.setItem("properties", JSON.stringify(defaultProperties));
    }
}

/**
 * Récupère toutes les propriétés du localStorage
 */
function getProperties() {
    const properties = localStorage.getItem("properties");
    return properties ? JSON.parse(properties) : [];
}

/**
 * Sauvegarde les propriétés dans localStorage
 */
function saveProperties(properties) {
    localStorage.setItem("properties", JSON.stringify(properties));
}

/**
 * Ajoute une nouvelle propriété
 */
function addProperty(property) {
    const properties = getProperties();
    // Génère un ID unique
    property.id = Math.max(...properties.map(p => p.id), 0) + 1;
    properties.unshift(property);
    saveProperties(properties);
    return property;
}

/**
 * Met à jour une propriété existante
 */
function updateProperty(id, updatedData) {
    const properties = getProperties();
    const index = properties.findIndex(p => p.id === id);
    if (index !== -1) {
        properties[index] = { ...properties[index], ...updatedData };
        saveProperties(properties);
        return properties[index];
    }
    return null;
}

/**
 * Supprime une propriété
 */
function deleteProperty(id) {
    let properties = getProperties();
    properties = properties.filter(p => p.id !== id);
    saveProperties(properties);
}

/**
 * Récupère une propriété par son ID
 */
function getPropertyById(id) {
    const properties = getProperties();
    return properties.find(p => p.id === id);
}

/**
 * Met à jour le compteur d'offres sur la page
 */
function updateOffersCount() {
    const count = getProperties().length;
    const counters = document.querySelectorAll("#offersCount");
    counters.forEach(counter => {
        counter.textContent = count;
    });
}

/**
 * Affiche les propriétés sur la page d'accueil
 */
function displayPropertiesOnHome() {
    const container = document.querySelector("#propertiesContainer");
    if (!container) return;

    const properties = getProperties();
    container.innerHTML = "";

    properties.forEach(property => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer";
        card.innerHTML = `
            <img src="${property.photoLink}" alt="${property.title}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="text-lg font-bold text-gray-800 mb-2">${property.title}</h3>
                <p class="text-gray-600 text-sm mb-3 line-clamp-2">${property.details}</p>
                <div class="flex justify-between items-center">
                    <span class="text-blue-600 font-bold text-lg">${property.price.toLocaleString()} FCFA</span>
                    <div class="space-x-2">
                        <button onclick="editProperty(${property.id})" class="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition">
                            Modifier
                        </button>
                        <button onclick="deletePropertyWithConfirmation(${property.id})" class="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition">
                            Supprimer
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    updateOffersCount();
}

/**
 * Affiche les propriétés dans la barre latérale
 */
function displayPropertiesInSidebar() {
    const sidebar = document.querySelector("#sidebarProperties");
    if (!sidebar) return;

    const properties = getProperties();
    sidebar.innerHTML = "";

    properties.forEach(property => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-lg shadow-md overflow-hidden p-4";
        card.innerHTML = `
            <h4 class="font-bold text-gray-800 mb-1">${property.title}</h4>
            <p class="text-gray-600 text-sm mb-2 line-clamp-2">${property.details}</p>
            <p class="text-blue-600 font-bold mb-3">Prix: ${property.price.toLocaleString()} FCFA</p>
            <div class="flex gap-2">
                <button onclick="editProperty(${property.id})" class="flex-1 bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition">
                    Modifier
                </button>
                <button onclick="deletePropertyWithConfirmation(${property.id})" class="flex-1 bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition">
                    Supprimer
                </button>
            </div>
        `;
        sidebar.appendChild(card);
    });

    updateOffersCount();
}

/**
 * Redirige vers la page de modification
 */
function editProperty(id) {
    sessionStorage.setItem("editPropertyId", id);
    window.location.href = "modification.html";
}

/**
 * Supprime une propriété avec confirmation
 */
function deletePropertyWithConfirmation(id) {
    const property = getPropertyById(id);
    if (!property) return;

    Swal.fire({
        title: 'Êtes-vous sûr?',
        text: `Voulez-vous vraiment supprimer "${property.title}"?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Oui, supprimer!',
        cancelButtonText: 'Annuler'
    }).then((result) => {
        if (result.isConfirmed) {
            deleteProperty(id);
            Swal.fire(
                'Supprimé!',
                'La propriété a été supprimée.',
                'success'
            );
            // Recharger la page actuelle
            location.reload();
        }
    });
}

/**
 * Valide un formulaire et retourne les erreurs
 */
function validatePropertyForm(formData) {
    const errors = {};

    if (!formData.propertyType || formData.propertyType.trim() === "") {
        errors.propertyType = "Le type de bien est obligatoire";
    }
    if (!formData.title || formData.title.trim() === "") {
        errors.title = "Le titre de l'offre est obligatoire";
    }
    if (!formData.details || formData.details.trim() === "") {
        errors.details = "Les détails du bien sont obligatoires";
    }
    if (!formData.photoLink || formData.photoLink.trim() === "") {
        errors.photoLink = "Le lien de la photo est obligatoire";
    }
    if (!formData.price || isNaN(formData.price) || formData.price <= 0) {
        errors.price = "Le prix doit être un nombre valide et positif";
    }
    if (!formData.commune || formData.commune.trim() === "") {
        errors.commune = "La commune est obligatoire";
    }
    if (!formData.location || formData.location.trim() === "") {
        errors.location = "L'emplacement est obligatoire";
    }

    return errors;
}

/**
 * Affiche les erreurs de validation sur le formulaire
 */
function displayFormErrors(errors) {
    // Réinitialise tous les messages d'erreur
    document.querySelectorAll("[id$='Error']").forEach(el => {
        el.textContent = "";
    });

    // Affiche les nouveaux erreurs
    Object.keys(errors).forEach(field => {
        const errorElement = document.querySelector(`#${field}Error`);
        if (errorElement) {
            errorElement.textContent = errors[field];
        }
    });
}

/**
 * Initialise la page
 */
document.addEventListener("DOMContentLoaded", function() {
    initializeProperties();
    displayPropertiesOnHome();
    displayPropertiesInSidebar();
});
