import { toggleActiveState, isTagActive } from '../components/filter.js';
import { getUniqueIngredients, getUniqueUstensils, getUniqueAppliances } from '../data/search.js';

export function list(dataType) {
    let elements = [];

    switch (dataType) {
        case 'ingredients':
            // Utiliser les ingrédients des recettes filtrées
            elements = getUniqueIngredients();
            break;

        case 'appareils':
            // Utiliser les appareils des recettes filtrées
            elements = getUniqueAppliances();
            break;

        case 'ustensiles':
            // Utiliser les ustensiles des recettes filtrées
            elements = getUniqueUstensils();
            break;

        default:
            console.warn(`Type de données non reconnu: ${dataType}`);
            return [];
    }

    return elements;
}

export function dropdownList(dataType, dropdown, filterValue = '') {
    const ul = dropdown.querySelector('.dropdown-list');
    ul.innerHTML = ''; // Vider la liste avant d'ajouter de nouveaux éléments

    // Récupérer toutes les données
    const data = list(dataType);

    // Filtrer les données si une valeur de filtre est fournie
    const filteredData = filterValue ?
        data.filter(element => element.toLowerCase().includes(filterValue.toLowerCase())) :
        data;

    // Créer les éléments de liste
    filteredData.forEach((element => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="li-text">${element}</span>
            <i class="fa-solid fa-circle-xmark li-remove" onclick="removeTagByElement('${element}')" style="display: none;"></i>
        `;

        // Vérifier si l'élément est déjà actif dans les tags
        if (isTagActive(element)) {
            li.classList.add('active');
            const icon = li.querySelector('.li-remove');
            if (icon) icon.style.display = 'inline-block';
        }

        li.addEventListener("click", (e) => {
            // Éviter le déclenchement si on clique sur l'icône de suppression
            if (!e.target.classList.contains('li-remove')) {
                toggleActiveState(li, dataType, element);
            }
        })

        ul.appendChild(li);
    }));
}