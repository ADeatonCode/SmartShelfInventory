// This file contains all the controller functions for managing categories.

const Category = require('../models/Categories.js');

// Function to get all categories
exports.getCategories = (req, res) => {
  Category.find()
    .then(categories => res.json(categories))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to add a new category
exports.addCategory = (req, res) => {
  const { name, description } = req.body;
  const newCategory = new Category({ name, description });

  newCategory.save()
    .then(() => res.json('New category added!'))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to delete a category by ID
exports.deleteCategory = (req, res) => {
  Category.findByIdAndDelete(req.params.id)
    .then(() => res.json('Category deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to update a category by ID
exports.updateCategory = (req, res) => {
  Category.findById(req.params.id)
    .then(category => {
      category.name = req.body.name;
      category.description = req.body.description;
      category.save()
        .then(() => res.json('Category updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
};

