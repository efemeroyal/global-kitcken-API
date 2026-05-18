const { body, param, query, validationResult } = require("express-validator");

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      details: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

/**
 * Validation rules for creating a recipe
 */
const validateCreateRecipe = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters")
    .isLength({ max: 200 })
    .withMessage("Title must not exceed 200 characters")
    .escape(),

  body("ingredients")
    .isArray({ min: 1 })
    .withMessage("Ingredients must be an array with at least 1 item")
    .custom((arr) =>
      arr.every((item) => typeof item === "string" && item.trim().length > 0),
    )
    .withMessage("Each ingredient must be a non-empty string"),

  body("ingredients.*").trim().escape(),

  body("instructions")
    .trim()
    .notEmpty()
    .withMessage("Instructions are required")
    .isLength({ min: 10 })
    .withMessage("Instructions must be at least 10 characters")
    .isLength({ max: 5000 })
    .withMessage("Instructions must not exceed 5000 characters")
    .escape(),

  body("cookingTime")
    .isInt({ min: 1 })
    .withMessage("Cooking time must be a positive integer (in minutes)"),

  body("difficulty")
    .trim()
    .isIn(["Easy", "Medium", "Hard"])
    .withMessage("Difficulty must be Easy, Medium, or Hard")
    .escape(),

  body("category")
    .trim()
    .isIn([
      "Breakfast",
      "Lunch",
      "Dinner",
      "Dessert",
      "Snack",
      "Appetizer",
      "Soup",
      "Salad",
      "Beverage",
      "Other",
    ])
    .withMessage("Invalid category"),

  handleValidationErrors,
];

/**
 * Validation rules for updating a recipe
 */
const validateUpdateRecipe = [
  param("id").isMongoId().withMessage("Invalid recipe ID format"),

  body("title")
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters")
    .isLength({ max: 200 })
    .withMessage("Title must not exceed 200 characters")
    .escape(),

  body("ingredients")
    .optional()
    .isArray({ min: 1 })
    .withMessage("Ingredients must be an array with at least 1 item")
    .custom((arr) =>
      arr.every((item) => typeof item === "string" && item.trim().length > 0),
    )
    .withMessage("Each ingredient must be a non-empty string"),

  body("ingredients.*").optional().trim().escape(),

  body("instructions")
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage("Instructions must be at least 10 characters")
    .isLength({ max: 5000 })
    .withMessage("Instructions must not exceed 5000 characters")
    .escape(),

  body("cookingTime")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Cooking time must be a positive integer (in minutes)"),

  body("difficulty")
    .optional()
    .trim()
    .isIn(["Easy", "Medium", "Hard"])
    .withMessage("Difficulty must be Easy, Medium, or Hard")
    .escape(),

  body("category")
    .optional()
    .trim()
    .isIn([
      "Breakfast",
      "Lunch",
      "Dinner",
      "Dessert",
      "Snack",
      "Appetizer",
      "Soup",
      "Salad",
      "Beverage",
      "Other",
    ])
    .withMessage("Invalid category"),

  handleValidationErrors,
];

/**
 * Validation rules for getting a recipe by ID
 */
const validateRecipeId = [
  param("id").isMongoId().withMessage("Invalid recipe ID format"),

  handleValidationErrors,
];

/**
 * Validation rules for querying recipes with optional category filter and pagination
 */
const validateGetRecipes = [
  query("category")
    .optional()
    .trim()
    .isIn([
      "Breakfast",
      "Lunch",
      "Dinner",
      "Dessert",
      "Snack",
      "Appetizer",
      "Soup",
      "Salad",
      "Beverage",
      "Other",
    ])
    .withMessage("Invalid category"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be an integer between 1 and 100"),

  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  // Custom validation: page requires limit and vice versa
  query()
    .custom((value) => {
      const { limit, page } = value;
      if ((limit && !page) || (!limit && page)) {
        throw new Error("Both 'limit' and 'page' must be provided together for pagination");
      }
      return true;
    }),

  handleValidationErrors,
];

module.exports = {
  validateCreateRecipe,
  validateUpdateRecipe,
  validateRecipeId,
  validateGetRecipes,
};
