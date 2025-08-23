const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const resultDiv = document.getElementById("result");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query !== "") {
    getRecipe(query);
  }
});

async function getRecipe(query) {
  resultDiv.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    if (data.meals) {
      const meal = data.meals[0];

      resultDiv.innerHTML = `
        <div class="recipe">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
          <h2>${meal.strMeal}</h2>
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <p><strong>Instructions:</strong></p>
          <p>${meal.strInstructions}</p>
        </div>
      `;
    } else {
      resultDiv.innerHTML = "<p>No recipe found. Try another search.</p>";
    }
  } catch (error) {
    resultDiv.innerHTML = "<p>Error fetching recipe. Please try again.</p>";
    console.error("Error:", error);
  }
}
