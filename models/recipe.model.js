const mongoose = require('mongoose');

const IngredientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  quantity: { type: String, default: '' }
});

const RecipeSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  ingredients: { type: [IngredientSchema], default: [] },
  steps: { type: [String], default: [] },
  prepTimeMins: { type: Number, default: 0 },
  cookTimeMins: { type: Number, default: 0 },
  servings: { type: Number, default: 1 },
  tags: { type: [String], default: [] },
}, {
  timestamps: true
});

module.exports = mongoose.model('Recipe', RecipeSchema);