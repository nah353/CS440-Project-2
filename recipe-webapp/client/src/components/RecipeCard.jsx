import React from "react";
import { RecipeService } from "../services/recipeService";

/**
 * RecipeCard Component - Presentation Layer
 * Displays a recipe summary and provides actions based on user permissions.
 */
export default function RecipeCard({ recipe, onSelect, onEdit, currentUser }) {
  if (!recipe) return null;

  // Use the Service Layer to check if the current user can manage this recipe
  const canEdit = RecipeService.canManageRecipe(currentUser, recipe);

  return (
    <div 
      className="card" 
      onClick={() => onSelect(recipe)}
      style={{ cursor: "pointer", overflow: 'hidden', padding: 0 }}
    >
      {recipe.image && (
        <div style={{
          width: '100%',
          height: '180px',
          overflow: 'hidden',
          background: 'var(--bg-dark)'
        }}>
          <img 
            src={recipe.image} 
            alt={recipe.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>
      )}
      <div className="card-content" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3>{recipe.title}</h3>
          
          {/* Architecture Win: UI logic driven by the Service Layer */}
          {canEdit && onEdit && (
            <button 
              className="btn-small" 
              onClick={(e) => {
                e.stopPropagation(); // Prevents clicking the card background
                onEdit(recipe);
              }}
              style={{ padding: '4px 8px', fontSize: '12px' }}
            >
              Edit
            </button>
          )}
        </div>

        <p className="muted">
          {recipe.description || "No description provided for this delicious recipe."}
        </p>
        
        <p className="small" style={{ marginBottom: '8px' }}>
          Created by: {recipe.createdBy || "Unknown"}
        </p>
        
        <span className="small">
          {recipe.ingredients?.length ?? 0} Ingredients
        </span>
      </div>
    </div>
  );
}