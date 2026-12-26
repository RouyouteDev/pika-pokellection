# Pokellection : Pikachu's
 
Une petite application web pour suivre sa collection de cartes Pokémon **Pikachu**, de 1999 à 2026.
 
On choisit une collection, on coche les cartes qu'on possède, et la progression est conservée dans le navigateur.
 
## Fonctionnalités
 
- **342 cartes** réparties dans **112 collections**, exclusivités japonaises comprises (liste japonaise incomplète)
- Affichage des cartes collection par collection
- Boutons **Add +** et **Remove -** pour marquer les cartes possédées
- Compteur de progression (cartes possédées / cartes de la collection)
- Sauvegarde locale avec `localStorage`, sans compte ni serveur
- Thème sombre aux couleurs de Pikachu, adapté au mobile
 
## Technologies
 
- HTML5
- CSS3 (variables, imbrication native, Grid et Flexbox)
- JavaScript (modules ES), sans framework ni dépendance
- Police [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
 
## 📁 Structure
 
```
.
├── index.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── script.js       # affichage, compteur et sauvegarde
    │   └── references.js   # liste des cartes par collection
    └── img/
        ├── logo.png
        ├── icons/
        └── cards-imgs/     # un dossier par collection
```
 
## ➕ Ajouter une carte
 
1. Dans `references.js`, ajouter `["Nom de la carte", "numéro"]` à la collection voulue.
2. Placer l'image dans `assets/img/cards-imgs/<collection>/`, nommée d'après le numéro en remplaçant `/` par `-` (ex. : `58/102` devient `58-102.png`).
3. Pour une nouvelle collection, ajouter aussi une `<option>` dans `index.html`, avec exactement le même nom.
 
> ⚠️ La liste des cartes est copiée dans `localStorage` à la première visite. Après une modification de `references.js`, il faut pour l'instant supprimer la clé `possessedCards` du navigateur, ce qui **efface la progression**.
 
## 🗺️ À faire

- [x] Prendre en charge les images `.png`
- [ ] Prendre en charge les images `.jpg`
- [ ] Mettre à jour la sauvegarde sans perdre la progression
- [ ] Ajouter les images manquantes
- [ ] Compléter les exclusivités japonaises
 
## 👤 Auteur
 
**Wyatt Grenier** ([@RouyouteDev](https://github.com/RouyouteDev))
 
## ⚖️ Mentions
 
Projet personnel et non officiel, libre d'utilisation. Pokémon, Pikachu et les illustrations des cartes appartiennent à leurs ayants droit (Nintendo, Creatures Inc., GAME FREAK). Ce projet n'est ni affilié ni approuvé par eux.
 
