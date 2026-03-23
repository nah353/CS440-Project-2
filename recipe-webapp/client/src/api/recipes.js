/**
 * Recipes API Client - Network Layer
 * Communicates with the REST backend endpoints
 */
import { apiGet, apiPost, apiPut, apiDelete } from "./client";

/**
 * Fetches all recipes, optionally filtered by a search query
 * @param {string} q - The search term (optional)
 * @returns {Promise<Array>} List of recipes
 */
export async function fetchRecipes(q = "") {
  try {
    const qs = q ? `?q=${encodeURIComponent(q)}` : "";
    return await apiGet(`/recipes${qs}`);
  } catch (error) {
    console.error("API Error: Failed to fetch recipes", error);
    throw error;
  }
}

/**
 * Fetches a single recipe by its ID
 * @param {number|string} id 
 * @returns {Promise<Object>} The recipe object
 */
export async function getRecipeById(id) {
  try {
    return await apiGet(`/recipes/${id}`);
  } catch (error) {
    console.error(`API Error: Failed to fetch recipe ${id}`, error);
    throw error;
  }
}

/**
 * Sends a POST request to create a new recipe
 * @param {Object} payload - The recipe data (title, ingredients, etc.)
 * @returns {Promise<Object>} The created recipe
 */
export async function createRecipe(payload) {
  try {
    // Ensuring the payload is sent as the body via apiPost
    return await apiPost("/recipes", payload);
  } catch (error) {
    console.error("API Error: Failed to create recipe", error);
    throw error;
  }
}

/**
 * Sends a PUT request to update an existing recipe
 * @param {number|string} id 
 * @param {Object} payload - The updated data
 */
export async function updateRecipe(id, payload) {
  try {
    return await apiPut(`/recipes/${id}`, payload);
  } catch (error) {
    console.error(`API Error: Failed to update recipe ${id}`, error);
    throw error;
  }
}

/**
 * Sends a DELETE request for a specific recipe
 * @param {number|string} id 
 */
export async function deleteRecipe(id) {
  try {
    return await apiDelete(`/recipes/${id}`);
  } catch (error) {
    console.error(`API Error: Failed to delete recipe ${id}`, error);
    throw error;
  }
}