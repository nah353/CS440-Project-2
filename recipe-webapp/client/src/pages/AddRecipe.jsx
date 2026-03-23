import React, { useState } from 'react';
import { useAppContext } from '../store/appContext';
import { RecipeService } from '../services/recipeService';

/**
 * AddRecipe Page - Presentation Layer
 * Uses AppContext and RecipeService to create new recipes.
 */
const AddRecipe = () => {
  // Use your custom hook to get everything from the Store
  const { currentUser, addRecipe, setPage } = useAppContext();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ingredients: '', 
    instructions: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Prepare the payload
      const payload = {
        ...formData,
        ingredients: formData.ingredients.split(',').map(i => i.trim()),
        createdBy: currentUser?.username || 'Guest'
      };

      // 2. Call the Service to save to the backend (REST)
      const newRecipe = await RecipeService.createRecipe(payload);
      
      // 3. Update the global state so the Home page shows the new recipe immediately
      addRecipe(newRecipe);
      
      // 4. Navigate back home using your context's page state
      setPage("home");
    } catch (error) {
      console.error("Failed to save recipe:", error);
      alert("Error saving recipe. Check your connection!");
    }
  };

  return (
    <div className="add-recipe-container" style={{ padding: '20px' }}>
      <h2>Add a New Recipe ✍️</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="text"
          placeholder="Recipe Title" 
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})} 
          required 
        />
        <textarea 
          placeholder="Description" 
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})} 
        />
        <input 
          type="text"
          placeholder="Ingredients (comma separated)" 
          value={formData.ingredients}
          onChange={(e) => setFormData({...formData, ingredients: e.target.value})} 
          required 
        />
        <textarea 
          placeholder="Instructions" 
          value={formData.instructions}
          onChange={(e) => setFormData({...formData, instructions: e.target.value})} 
          required 
        />
        <button type="submit" className="btn-primary">Save Recipe</button>
        <button type="button" onClick={() => setPage("home")}>Cancel</button>
      </form>
    </div>
  );
};

export default AddRecipe;