// This file contains all the controller functions for managing inventory items.

// We need our Inventory model.
const Inventory = require('../models/Inventory');

// Function to get ALL inventory items
exports.getInventory = (req, res) => {
  // We use .populate() to replace the category and location IDs with the actual documents.
  Inventory.find()
    .populate('category')
    .populate('location')
    .then(items => res.json(items))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to add a new inventory item
exports.addItem = (req, res) => {
  // We get the data for the new item from the request body.
  const { name, quantity, price, description, category, location } = req.body;

  const newItem = new Inventory({
    name,
    quantity,
    price,
    description,
    category, // This is now a Category ID
    location, // This is now a Location ID
  });

  newItem.save()
    .then(() => res.json('New item added!'))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to get a single inventory item by ID
exports.getItemById = (req, res) => {
  Inventory.findById(req.params.id)
    .populate('category')
    .populate('location')
    .then(item => res.json(item))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to delete a single inventory item by ID
exports.deleteItem = (req, res) => {
  Inventory.findByIdAndDelete(req.params.id)
    .then(() => res.json('Item deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to update a single inventory item by ID
exports.updateItem = (req, res) => {
  Inventory.findById(req.params.id)
    .then(item => {
      item.name = req.body.name;
      item.quantity = Number(req.body.quantity);
      item.price = Number(req.body.price);
      item.description = req.body.description;
      item.category = req.body.category;
      item.location = req.body.location;

      item.save()
        .then(() => res.json('Item updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
};

