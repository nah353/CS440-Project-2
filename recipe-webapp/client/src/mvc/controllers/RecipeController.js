import * as RecipesAPI from "../../api/recipes";

const RecipeController = {
  async fetchAll(q = "") {
    return RecipesAPI.fetchRecipes(q);
  },

  async getById(id) {
    return RecipesAPI.getRecipeById(id);
  },

  async create(payload) {
    return RecipesAPI.createRecipe(payload);
  },

  async update(id, payload) {
    return RecipesAPI.updateRecipe(id, payload);
  },

  async delete(id) {
    return RecipesAPI.deleteRecipe(id);
  }
};

export default RecipeController;
