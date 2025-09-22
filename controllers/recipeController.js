const Recipe = require('../models/recipe.model');

exports.createRecipe = async (req, res, next) => {
  try {
    const payload = req.body;
    const recipe = new Recipe(payload);
    await recipe.save();
    return res.status(201).json({ success: true, data: recipe });
  } catch (err) {
    next(err);
  }
};

exports.getAllRecipes = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, tag } = req.query;
    const query = {};
    if (tag) query.tags = tag;

    const skip = (Math.max(1, Number(page)) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Recipe.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Recipe.countDocuments(query)
    ]);

    return res.json({
      success: true,
      data: items,
      meta: {
        page: Number(page),
        limit: Number(limit),
        total
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getRecipeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found' });
    return res.json({ success: true, data: recipe });
  } catch (err) {
    next(err);
  }
};

exports.updateRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = req.body;
    const recipe = await Recipe.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found' });
    return res.json({ success: true, data: recipe });
  } catch (err) {
    next(err);
  }
};

exports.deleteRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;
    const recipe = await Recipe.findByIdAndDelete(id);
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found' });
    return res.json({ success: true, message: 'Recipe deleted successfully' });
  } catch (err) {
    next(err);
  }
};