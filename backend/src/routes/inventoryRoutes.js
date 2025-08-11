// This line is crucial! It creates the 'router' object we need.
const router = require('express').Router();

const {
  getInventory,
  addItem,
  getItemById,
  deleteItem,
  updateItem
} = require('../controllers/inventoryController');

router.get('/', getInventory);
router.post('/add', addItem);
router.get('/:id', getItemById);
router.delete('/:id', deleteItem);
router.post('/update/:id', updateItem);

module.exports = router;

