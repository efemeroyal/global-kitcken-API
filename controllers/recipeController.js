const recipeService = require("../services/recipeService");
const asyncWrapper = require("../middleware/asyncWrapper");

/**
 * GET /recipes
 * Optional query param: ?category=Dinner
 */
const getAllRecipes = asyncWrapper(async (req, res) => {
  const { category } = req.query;
  const recipes = await recipeService.getAllRecipes(category);
  res.status(200).json({ success: true, count: recipes.length, data: recipes });
});

/**
 * GET /recipes/:id
 */
const getRecipeById = asyncWrapper(async (req, res, next) => {
  const recipe = await recipeService.getRecipeById(req.params.id);
  if (!recipe) {
    const error = new Error(`Recipe not found with id: ${req.params.id}`);
    error.statusCode = 404;
    return next(error);
  }
  res.status(200).json({ success: true, data: recipe });
});

/**
 * POST /recipes
 */
const createRecipe = asyncWrapper(async (req, res) => {
  const recipe = await recipeService.createRecipe(req.body);
  res.status(201).json({ success: true, data: recipe });
});

/**
 * PATCH /recipes/:id
 */
const updateRecipe = asyncWrapper(async (req, res, next) => {
  const recipe = await recipeService.updateRecipe(req.params.id, req.body);
  if (!recipe) {
    const error = new Error(`Recipe not found with id: ${req.params.id}`);
    error.statusCode = 404;
    return next(error);
  }
  res.status(200).json({ success: true, data: recipe });
});

/**
 * DELETE /recipes/:id
 */
const deleteRecipe = asyncWrapper(async (req, res, next) => {
  const recipe = await recipeService.deleteRecipe(req.params.id);
  if (!recipe) {
    const error = new Error(`Recipe not found with id: ${req.params.id}`);
    error.statusCode = 404;
    return next(error);
  }
  res
    .status(200)
    .json({ success: true, message: "Recipe deleted successfully" });
});

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
