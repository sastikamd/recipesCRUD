const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const recipeController = require('../controllers/recipeController');
const validateRequest = require('../middlewares/validateRequest');

router.post('/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('ingredients').optional().isArray().withMessage('Ingredients must be an array'),
    body('steps').optional().isArray().withMessage('Steps must be an array'),
    body('prepTimeMins').optional().isInt({ min: 0 }),
    body('cookTimeMins').optional().isInt({ min: 0 }),
  ],
  validateRequest,
  recipeController.createRecipe
);

router.get('/', recipeController.getAllRecipes);

router.get('/:id',
  [ param('id').isMongoId().withMessage('Invalid recipe id') ],
  validateRequest,
  recipeController.getRecipeById
);

router.put('/:id',
  [
    param('id').isMongoId().withMessage('Invalid recipe id'),
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('ingredients').optional().isArray().withMessage('Ingredients must be an array'),
  ],
  validateRequest,
  recipeController.updateRecipe
);

router.delete('/:id',
  [ param('id').isMongoId().withMessage('Invalid recipe id') ],
  validateRequest,
  recipeController.deleteRecipe
);

module.exports = router;