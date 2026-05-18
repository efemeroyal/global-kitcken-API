const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");
const {
  validateCreateRecipe,
  validateUpdateRecipe,
  validateRecipeId,
  validateGetRecipes
} = require("../middleware/recipeValidation");

router
  .route("/")
  .get(validateGetRecipes, recipeController.getAllRecipes)
  .post(validateCreateRecipe, recipeController.createRecipe);

router
  .route("/:id")
  .get(validateRecipeId, recipeController.getRecipeById)
  .patch(validateUpdateRecipe, recipeController.updateRecipe)
  .delete(validateRecipeId, recipeController.deleteRecipe);

module.exports = router;
