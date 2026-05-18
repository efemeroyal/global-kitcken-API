const recipeService = require("../services/recipeService");
const asyncWrapper = require("../middleware/asyncWrapper");

/**
 * GET /recipes
 * Optional query params: ?category=Dinner&limit=10&page=1
 */
const getAllRecipes = asyncWrapper(async (req, res) => {
  const { category, limit, page } = req.query;
  const result = await recipeService.getAllRecipes(
    category,
    limit ? parseInt(limit) : undefined,
    page ? parseInt(page) : undefined
  );
  
  // Build response based on whether pagination was used
  const response = {
    success: true,
    count: result.data.length,
    data: result.data
  };
  
  if (result.page && result.pages) {
    response.pagination = {
      page: result.page,
      pages: result.pages,
      total: result.total
    };
  }
  
  res.status(200).json(response);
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
