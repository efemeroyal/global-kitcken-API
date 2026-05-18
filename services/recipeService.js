const Recipe = require('../models/recipeModel');

/**
 * Fetch all recipes, with optional category filter and pagination.
 * @param {string|undefined} category - optional category to match
 * @param {number|undefined} limit - optional items per page
 * @param {number|undefined} page - optional page number (1-indexed)
 * @returns {Promise<{data: Recipe[], total: number, page?: number, pages?: number}>}
 */
const getAllRecipes = async (category, limit, page) => {
  const filter = category ? { category } : {};
  
  // If pagination is not requested, return all results
  if (!limit || !page) {
    const recipes = await Recipe.find(filter).sort({ createdAt: -1 });
    return {
      data: recipes,
      total: recipes.length
    };
  }
  
  // Calculate pagination
  const skip = (page - 1) * limit;
  const total = await Recipe.countDocuments(filter);
  const pages = Math.ceil(total / limit);
  
  const recipes = await Recipe.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);
  
  return {
    data: recipes,
    total,
    page,
    pages
  };
};

/**
 * Fetch a single recipe by its ID.
 * @param {string} recipeId
 * @returns {Promise<Recipe|null>}
 */
const getRecipeById = async (recipeId) => {
  return Recipe.findById(recipeId);
};

/**
 * Create a new recipe after validating business rules.
 * @param {object} recipeData
 * @returns {Promise<Recipe>}
 */
const createRecipe = async (recipeData) => {
  validateCookingTime(recipeData.cookingTime);
  const recipe = new Recipe(recipeData);
  return recipe.save();
};

/**
 * Update specific fields of a recipe.
 * @param {string} recipeId
 * @param {object} updateData - partial fields to update
 * @returns {Promise<Recipe|null>}
 */
const updateRecipe = async (recipeId, updateData) => {
  if (updateData.cookingTime !== undefined) {
    validateCookingTime(updateData.cookingTime);
  }
  return Recipe.findByIdAndUpdate(recipeId, updateData, {
    new: true,            // return the updated document
    runValidators: true,  // enforce schema validation on update
  });
};

/**
 * Delete a recipe by ID.
 * @param {string} recipeId
 * @returns {Promise<Recipe|null>}
 */
const deleteRecipe = async (recipeId) => {
  return Recipe.findByIdAndDelete(recipeId);
};

// ─── Private Helpers ──────────────────────────────────────────────────────────

const validateCookingTime = (cookingTime) => {
  if (typeof cookingTime !== 'number' || cookingTime <= 0) {
    const error = new Error('Cooking time must be a positive number (in minutes)');
    error.statusCode = 400;
    throw error;
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
