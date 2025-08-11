const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const inventorySchema = new Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  
  // We're now storing a reference to a Category document by its ID
  category: { 
    type: Schema.Types.ObjectId,
    ref: 'Category',  // This tells Mongoose which model this ID refers to
    required: true
  },
  
  // We're now storing a reference to a Location document by its ID
  location: { 
    type: Schema.Types.ObjectId,
    ref: 'Location',  // This tells Mongoose which model this ID refers to
    required: true
  }
}, {
  timestamps: true,
});

const Inventory = mongoose.model('Inventory', inventorySchema);

module.exports = Inventory;

