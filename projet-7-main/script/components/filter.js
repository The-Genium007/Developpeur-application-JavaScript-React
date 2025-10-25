import { search } from '../data/search.js';
import { dropdownList } from '../features/list.js';

// Tableau pour stocker les tags actifs
let tags = []

// Fonction pour déclencher une recherche
function triggerSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchValue = searchInput ? searchInput.value.toLowerCase() : '';
    search(searchValue);

    // Mettre à jour les dropdowns avec les données filtrées
    updateDropdowns();
}

// Fonction pour mettre à jour tous les dropdowns
function updateDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const dataType = dropdown.dataset.type;
        if (dataType) {
            dropdownList(dataType, dropdown);
        }
    });
}

// Fonction pour basculer l'affichage d'un dropdown
export function toggleDropdown(body, arrow) {
    const isShowing = body.classList.contains("show");

    if (!isShowing) {
        // Avant d'ouvrir, mettre à jour la liste avec les données filtrées
        const dropdown = body.closest('.dropdown');
        const dataType = dropdown.dataset.type;
        if (dataType) {
            dropdownList(dataType, dropdown);
        }
    }

    body.classList.toggle("show");
    arrow.style.transform = body.classList.contains("show") ? "rotate(180deg)" : "rotate(0deg)";
}

// Fonction pour fermer tous les autres dropdowns
export function closeOtherDropdowns(currentDropdown) {
    const allDropdowns = document.querySelectorAll('.dropdown');
    allDropdowns.forEach(otherDropdown => {
        if (otherDropdown !== currentDropdown) {
            const otherBody = otherDropdown.querySelector('.dropdown-body');
            const otherArrow = otherDropdown.querySelector('.arrow');

            if (otherBody.classList.contains('show')) {
                otherBody.classList.remove('show');
                otherArrow.style.transform = "rotate(0deg)";
            }
        }
    });
}

// Fonction pour initialiser le champ de recherche d'un dropdown
export function initializeDropdownSearch(dropdown, dataType, dropdownListFunc, debounceFunc) {
    const filterInput = dropdown.querySelector('.filter-search-input');
    if (filterInput) {
        // Supprimer l'ancien event listener en clonant l'élément
        const newFilterInput = filterInput.cloneNode(true);
        filterInput.parentNode.replaceChild(newFilterInput, filterInput);

        // Ajouter le nouvel event listener avec debounce
        const debouncedDropdownList = debounceFunc((searchValue) => {
            dropdownListFunc(dataType, dropdown, searchValue);
        }, 300);

        newFilterInput.addEventListener("input", (e) => {
            const searchValue = e.target.value.toLowerCase();
            debouncedDropdownList(searchValue);
        });

        // Vider le champ de recherche quand le dropdown s'ouvre
        newFilterInput.value = '';
    }
}

// Fonction pour gérer le clic sur un dropdown
export function handleDropdownClick(dropdown, dataType, dropdownListFunc, debounceFunc) {
    const body = dropdown.querySelector('.dropdown-body');
    const arrow = dropdown.querySelector('.arrow');

    // Fermer tous les autres dropdowns
    closeOtherDropdowns(dropdown);

    // Toggle le dropdown actuel
    toggleDropdown(body, arrow);

    // Charger les données et initialiser la recherche si le dropdown s'ouvre
    if (body.classList.contains("show")) {
        dropdownListFunc(dataType, dropdown);
        initializeDropdownSearch(dropdown, dataType, dropdownListFunc, debounceFunc);
    }
}

export function filteTag(dataType, element) {
    // Éviter les doublons
    if (!tags.includes(element)) {
        tags.push(element);
        updateTagsDisplay();
        // Relancer la recherche pour mettre à jour les résultats
        triggerSearch();
    }
}

// Fonction pour actualiser l'affichage des tags
function updateTagsDisplay() {
    const container = document.getElementById("filterTag");

    container.innerHTML = tags.map((tag, index) => `
        <div class="tag">
            <p>${tag}</p>
            <i class="fa-solid fa-xmark xmark" onclick="removeTag(${index})"></i>
        </div>
    `).join('');
}

// Fonction pour supprimer un tag
export function removeTag(index) {
    const tagToRemove = tags[index];
    tags.splice(index, 1);

    // Désactiver visuellement l'élément li correspondant
    if (tagToRemove) {
        updateLiState(tagToRemove, false);
    }

    updateTagsDisplay();

    // Relancer la recherche pour mettre à jour les résultats
    triggerSearch();
}

// Fonction pour mettre à jour l'état visuel d'un élément li
function updateLiState(element, isActive) {
    const allLis = document.querySelectorAll('.dropdown-body li');
    allLis.forEach(li => {
        const textSpan = li.querySelector('.li-text');
        if (textSpan && textSpan.textContent === element) {
            const icon = li.querySelector('.li-remove');
            if (isActive) {
                li.classList.add('active');
                if (icon) icon.style.display = 'inline-block';
            } else {
                li.classList.remove('active');
                if (icon) icon.style.display = 'none';
            }
        }
    });
}

// Rendre la fonction removeTag accessible globalement
window.removeTag = removeTag;

// Fonction pour supprimer un tag par son élément (utilisée depuis le onclick du li)
export function removeTagByElement(element) {
    const tagIndex = tags.findIndex(tag => tag === element);
    if (tagIndex > -1) {
        removeTag(tagIndex);
    }
}

// Rendre la fonction accessible globalement
window.removeTagByElement = removeTagByElement;

// Fonction pour marquer un élément li comme actif
export function toggleActiveState(liElement, dataType, element) {
    const icon = liElement.querySelector('.li-remove');

    // Vérifier si l'élément est déjà actif
    if (liElement.classList.contains('active')) {
        // Si actif, le désactiver et supprimer du tableau tags
        liElement.classList.remove('active');
        if (icon) icon.style.display = 'none';
        const tagIndex = tags.findIndex(tag => tag === element);
        if (tagIndex > -1) {
            tags.splice(tagIndex, 1);
            updateTagsDisplay();
            // Relancer la recherche pour mettre à jour les résultats
            triggerSearch();
        }
    } else {
        // Si inactif, l'activer et ajouter au tableau tags
        liElement.classList.add('active');
        if (icon) icon.style.display = 'inline-block';
        filteTag(dataType, element);
    }
}

// Fonction pour vérifier si un élément est dans les tags actifs
export function isTagActive(element) {
    return tags.includes(element);
}

// Fonction pour obtenir tous les tags actifs
export function getActiveTags() {
    return [...tags]; // Retourner une copie du tableau
}