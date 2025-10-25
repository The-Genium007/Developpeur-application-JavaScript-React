import { dropdownList } from './features/list.js'
import { search, initializeDataArray } from './data/search.js'
import { handleDropdownClick } from './components/filter.js';

// Fonction debounce pour optimiser les performances
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Sélectionner tous les headers de dropdown
const toggles = document.querySelectorAll(".dropdown-header");
const searchBar = document.getElementById("searchInput");

// Ajouter l'event listener à chaque header
toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
        const dropdown = toggle.closest('.dropdown');
        const dataType = dropdown.dataset.type;

        // Utiliser la fonction modulaire pour gérer le clic
        handleDropdownClick(dropdown, dataType, dropdownList, debounce);
    });
});

// bar de recherche avec debounce
searchBar.addEventListener("input", debounce((e) => {
    const searchValue = e.target.value.toLowerCase();

    if (searchValue.length >= 3) {
        search(searchValue);
    } else {
        search(""); // Afficher toutes les données via la fonction search
    }
}, 300));

// Initialiser le dataArray avec toutes les recettes
initializeDataArray();

// Initialiser l'affichage
search(""); // initialisation de base