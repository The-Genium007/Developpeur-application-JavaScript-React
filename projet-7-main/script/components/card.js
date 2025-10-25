export function displayRecipes(recipesToShow) {
    const container = document.getElementById('recipesContainer');

    container.innerHTML = recipesToShow.map(recipe => `
        <div class="recipe-card">
            <img src="imgs/recipes/${recipe.image}" 
                 alt="${recipe.name}" 
                 class="recipe-image"
                 onerror="this.style.backgroundColor='#ddd'">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                <p class="recipe-time">${recipe.time} minutes</p>
                <p class="recipe-description">${recipe.description}</p>
            </div>
        </div>
    `).join('');
}