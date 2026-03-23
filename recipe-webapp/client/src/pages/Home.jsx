import React, { useEffect, useState } from 'react';
import { RecipeService } from '../services/recipeService';
import RecipeCard from '../components/RecipeCard';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Using your Service Layer!
        const data = await RecipeService.listRecipes();
        setRecipes(data);
      } catch (error) {
        console.error("Failed to load recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <div>Loading some tasty recipes... 🥘</div>;

  return (
    <div className="home-container">
      <h1>My Recipe Collection</h1>
      <div className="recipe-grid">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Home;