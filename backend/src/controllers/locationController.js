// This file contains all the controller functions for managing locations.

const Location = require('../models/Locations.js');

// Function to get all locations
exports.getLocations = (req, res) => {
  Location.find()
    .then(locations => res.json(locations))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to add a new location
exports.addLocation = (req, res) => {
  const { name, description } = req.body;
  const newLocation = new Location({ name, description });

  newLocation.save()
    .then(() => res.json('New location added!'))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to delete a location by ID
exports.deleteLocation = (req, res) => {
  Location.findByIdAndDelete(req.params.id)
    .then(() => res.json('Location deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
};

// Function to update a location by ID
exports.updateLocation = (req, res) => {
  Location.findById(req.params.id)
    .then(location => {
      location.name = req.body.name;
      location.description = req.body.description;
      location.save()
        .then(() => res.json('Location updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
};

