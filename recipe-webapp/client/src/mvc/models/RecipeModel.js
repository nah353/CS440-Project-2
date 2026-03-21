export function normalizeRecipe(raw = {}) {
  return {
    id: raw.id || raw._id || null,
    title: String(raw.title || "").trim(),
    description: raw.description || "",
    ingredients: Array.isArray(raw.ingredients) ? raw.ingredients : (raw.ingredients ? String(raw.ingredients).split('\n') : []),
    instructions: raw.instructions || "",
    image: raw.image || null,
    createdBy: raw.createdBy || raw.username || null,
    difficulty: raw.difficulty || "easy"
  };
}

export function normalizeRecipes(list = []) {
  return (list || []).map(normalizeRecipe);
}
