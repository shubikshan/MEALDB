import axios from "axios";
import { useEffect, useState } from "react";
import MealCard from "../Components/MealCard";
import { PrefetchPageLinks } from "react-router-dom";

function Meals() {
  const [meals, setMeals] = useState([]);
  const [letter, setLetter] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");

  const fetchMealsByLetter = async (ltr) => {
    if (!ltr) return;

    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${ltr}`
    );

    setMeals(res.data.meals || []);
  };

  const fetchMealsByCategory = async (cat) => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
    );

    setMeals(res.data.meals || []);
  };

  const fetchMealsByArea = async (ar) => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${ar}`
    );

    setMeals(res.data.meals || []);
  };

  useEffect(() => {
    fetchMealsByLetter("a");
  }, []);

  return (
    <div>
      <h1>Meals</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by first letter"
          maxLength="1"
          value={letter}
          onChange={(e) => setLetter(e.target.value)}
        />

        <button onClick={() => fetchMealsByLetter(letter)}>
          Search Letter
        </button>

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button onClick={() => fetchMealsByCategory(category)}>
          Search Category
        </button>

        <input
          type="text"
          placeholder="Area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />

        <button onClick={() => fetchMealsByArea(area)}>
          Search Area
        </button>
      </div>

      <div className="meal-grid">
        {meals.map((meal) => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}

export default Meals;