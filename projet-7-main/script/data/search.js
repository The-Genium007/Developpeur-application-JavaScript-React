import { recipes } from '../data/recipes.js';
import { getActiveTags } from '../components/filter.js';

// Fonctions de sécurité
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function sanitizeSearchInput(input) {
    if (typeof input !== 'string') return '';

    // Limiter la longueur à 100 caractères
    input = input.slice(0, 100);

    // Supprimer les caractères spéciaux et les scripts potentiels
    return input
        .replace(/[<>]/g, '')
        .replace(/javascript:/gi, '')
        .replace(/data:/gi, '')
        .replace(/on\w+=/gi, '')
        .trim();
}

let dataArray;

// Fonction pour initialiser le dataArray avec toutes les recettes
export function initializeDataArray() {
    dataArray = orderList(recipes);
    return dataArray;
}

// Fonction pour obtenir le dataArray filtré actuel
export function getFilteredDataArray() {
    return dataArray ? [...dataArray] : [];
}

// Fonction pour obtenir tous les ingrédients uniques des recettes actuelles
export function getUniqueIngredients() {
    if (!dataArray) return [];

    const ingredients = new Set();
    dataArray.forEach(recipe => {
        recipe.ingredients.forEach(ing => {
            ingredients.add(ing.ingredient.toLowerCase());
        });
    });

    return Array.from(ingredients).sort();
}

// Fonction pour obtenir tous les ustensiles uniques des recettes actuelles
export function getUniqueUstensils() {
    if (!dataArray) return [];

    const ustensils = new Set();
    dataArray.forEach(recipe => {
        recipe.ustensils.forEach(ustensil => {
            ustensils.add(ustensil.toLowerCase());
        });
    });

    return Array.from(ustensils).sort();
}

// Fonction pour obtenir tous les appareils uniques des recettes actuelles
export function getUniqueAppliances() {
    if (!dataArray) return [];

    const appliances = new Set();
    dataArray.forEach(recipe => {
        appliances.add(recipe.appliance.toLowerCase());
    });

    return Array.from(appliances).sort();
}

export function search(searchValue) {
    const container = document.getElementById("recipesContainer");
    const recipesCounter = document.getElementById("counterRecipes");

    // Sécuriser la valeur de recherche
    const sanitizedSearchValue = sanitizeSearchInput(searchValue);

    // Commencer avec toutes les recettes
    const allRecipes = orderList(recipes);

    // Récupérer les tags actifs
    const activeTags = getActiveTags();

    // Filtrer d'abord par la recherche textuelle
    let filteredArr = allRecipes.filter(el =>
        el.name.toLowerCase().includes(sanitizedSearchValue) ||
        el.description.toLowerCase().includes(sanitizedSearchValue) ||
        el.ingredients.some(ing => ing.ingredient.toLowerCase().includes(sanitizedSearchValue))
    );

    // Ensuite filtrer par les tags actifs si il y en a
    if (activeTags.length > 0) {
        filteredArr = filteredArr.filter(recipe => {
            return activeTags.every(tag => {
                return recipe.ingredients.some(ing =>
                    ing.ingredient.toLowerCase() === tag.toLowerCase()
                ) ||
                    recipe.appliance.toLowerCase() === tag.toLowerCase() ||
                    recipe.ustensils.some(ustensil =>
                        ustensil.toLowerCase() === tag.toLowerCase()
                    );
            });
        });
    }

    // Mettre à jour le dataArray avec les résultats filtrés
    dataArray = filteredArr;

    createRecipesList(filteredArr);

    recipesCounter.textContent = `${filteredArr.length} recettes`; // compteur de recette
}

function orderList(data) {
    const orderedData = data.sort((a, b) => {
        if (a.name.toLowerCase() < b.name.toLowerCase()) {
            return -1;
        }
        if (a.name.toLowerCase() > b.name.toLowerCase()) {
            return 1;
        }
        return 0;
    })
    return orderedData;
}

function createRecipesList(recipesList) {
    const container = document.getElementById("recipesContainer");
    container.innerHTML = ""; // Vider le conteneur avant d'ajouter les nouvelles recettes

    recipesList.forEach(recipe => {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe-card";

        // Sécuriser toutes les données avant l'affichage
        const secureRecipe = {
            image: escapeHtml(recipe.image),
            name: escapeHtml(recipe.name),
            time: parseInt(recipe.time) || 0,
            description: escapeHtml(recipe.description),
            ingredients: recipe.ingredients.map(ing => ({
                ingredient: escapeHtml(ing.ingredient),
                quantity: ing.quantity ? escapeHtml(String(ing.quantity)) : '',
                unit: ing.unit ? escapeHtml(ing.unit).slice(0, 2) : ''
            }))
        };

        recipeCard.innerHTML = `
        <img src="assets/images/recipes/${secureRecipe.image}" 
             alt="${secureRecipe.name}" 
             class="recipe-image"
             onerror="this.style.backgroundColor='#ddd'">
             <p class="recipe-time">${secureRecipe.time}min</p>
             <div class="recipe-content">
             <h3 class="recipe-title">${secureRecipe.name}</h3>
             <p class="recipe-subtitle">recette</p>
             <p class="recipe-description">${secureRecipe.description}</p>
             <p class="recipe-subtitle">ingrédients</p>
             <ul class="ingredients-columns">
               ${secureRecipe.ingredients.map(ing => `<li class="recipe-item">${ing.ingredient}</br><span class="recipe-unit">${ing.quantity}${ing.unit}</span></li>`).join('')}
             </ul>
             
        </div>
        `;
        container.appendChild(recipeCard);
    });
}