PROJET FINAL JAVASCRIPT
Application de gestion de biens immobiliers : babiBNB
🎯 Contexte
Vous devez développer une petite application web permettant de gérer des offres de biens
immobiliers (appartements, studios, maisons, etc.).
L’application doit être réalisée uniquement en HTML, Tailwind CSS et JavaScript
L’objectif est de manipuler le DOM, gérer des formulaires, et simuler une petite gestion de
données côté client.
📄 Pages à réaliser
1⃣ Page d’accueil – Liste des biens immobiliers
Cette page affiche toutes les offres disponibles sous forme de cartes.
Chaque carte doit contenir :
• Le titre du bien
• Une image du bien
• Une courte description
• Le prix mensuel (FCFA)
📌 En haut de la page :
• Le nombre total d’offres
• Un bouton « Publier une offre » permettant d’accéder à la page de publication
2⃣ Page de publication d’un bien immobilier
Cette page permet d’ajouter une nouvelle offre via un formulaire.
Le formulaire doit contenir :
• Type de bien (select)
• Titre de l’offre
• Détails du bien (textarea)
• Lien de la photo
• Prix par mois (FCFA)
• Commune
• Emplacement
• Bouton « Publier l’offre »
📌 Après publication :
• L’offre doit apparaître dans la liste des biens sur la page d’accueil
3⃣ Page de modification d’un bien immobilier
Cette page permet de modifier les informations d’un bien existant.
• Le formulaire doit être prérempli avec les données du bien sélectionné
• L’étudiant doit pouvoir modifier :
o Type de bien (select)
o Titre de l’offre
o Détails du bien (textarea)
o Lien de la photo
o Prix par mois (FCFA)
o Commune
o Emplacement
• Un bouton « Modifier l’offre » permet d’enregistrer les changements
📌 Après modification :
• Les informations mises à jour doivent apparaître sur la page d’accueil
🧠 Contraintes techniques
• JavaScript pur
• Données stockées : localStorage
• Interface stylisée avec Tailwind CSS
• Code clair, bien structuré et commenté
⭐ Bonus (facultatif)
• Confirmation avant suppression d’un bien
• Vérification des champs obligatoires du formulaire
• Gestion des erreurs simples (champ vide, prix non valide)
📦 Livrables attendus
• Déployer le projet sur Vercel et déposer le lien dans Moodle
• Utilisation de Tailwind CSS
• Le projet doit être fonctionnel et présentable