import { Link } from "react-router-dom";

function MealCard({ meal }) {
  return (
    <div className="meal-card">
      <Link to={`/meal/${meal.idMeal}`}>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
      </Link>

      <h3>
        <Link to={`/meal/${meal.idMeal}`}>
          {meal.strMeal}
        </Link>
      </h3>
    </div>
  );
}

export default MealCard;

