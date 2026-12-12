const searchBar = document.querySelector(".search-input");
const searchBtn = document.querySelector(".search-btn");
const difficultyDrop = document.querySelector("#difficulty");
const categoryDrop = document.querySelector("#category");

const cards = document.querySelectorAll(".card")

function recipeFiltering(){
    const searchValue = searchBar.value.trim().toLowerCase();

    const selectedCategory = categoryDrop.value;
    const selectedDifficulty = difficultyDrop.value;

    cards.forEach(function(card){
        const recipeCategory = card.dataset.category;
        const recipeDifficulty = card.dataset.difficulty;

        const recipeTitle = card.querySelector(".recipe-title").textContent.toLowerCase();

        const matchesSearch = recipeTitle.includes(searchValue);

        const matchesCategory = 
        selectedCategory === "" ||
        selectedCategory === recipeCategory;

        const matchesDifficulty =
        selectedDifficulty === "" ||
        selectedDifficulty === recipeDifficulty;

        const shouldShow =
        matchesSearch &&
        matchesCategory &&
        matchesDifficulty;

        card.style.display = shouldShow ? "" : "none";

    });

}

searchBtn.addEventListener("click", recipeFiltering);

