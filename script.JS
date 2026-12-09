const recipeCards = document.querySelectorAll(".card");

const searchInput = document.querySelector(".search-input");

const searchButton = document.querySelector(".search-btn");

const categoryDropdown = document.querySelector("#category");
const difficultyDropdown = document.querySelector("#difficulty");


function filterRecipes() {
    const searchValue = searchInput.value.trim().toLowerCase();

    const selectedCategory = categoryDropdown.value;
    const selectedDifficulty = difficultyDropdown.value;

    recipeCards.forEach(function(card) {

        const recipeCategory = card.dataset.category;
        const recipeDifficulty = card.dataset.difficulty;

        const recipeTitle = card.querySelector(".recipe-title").textContent;

        const normalizedTitle = recipeTitle.toLowerCase();

        const matchesSearch = normalizedTitle.includes(searchValue);
        const matchesCategory = 
        selectedCategory === "" ||
        recipeCategory === selectedCategory;

        const matchesDifficulty =
        selectedDifficulty === "" ||
        recipeDifficulty === selectedDifficulty;


        const shouldShow =
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty;

        card.style.display = shouldShow ? "" : "none";
    });
}


searchButton.addEventListener("click", filterRecipes);

categoryDropdown.addEventListener("change", filterRecipes);

difficultyDropdown.addEventListener("change", filterRecipes);
