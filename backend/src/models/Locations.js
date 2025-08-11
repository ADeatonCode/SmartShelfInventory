const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const locationSchema = new Schema({
  name: { type: String, required: true, unique: true }, // The name of the location (e.g., "Warehouse A")
  description: { type: String }, // An optional description for the location
}, {
  timestamps: true,
});

const Location = mongoose.model('Location', locationSchema);

module.exports = Location;

