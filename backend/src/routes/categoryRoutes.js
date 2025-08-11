const router = require('express').Router();
const {
  getCategories,
  addCategory,
  deleteCategory,
  updateCategory
} = require('../controllers/categoryController');

router.get('/', getCategories);
router.post('/add', addCategory);
router.delete('/:id', deleteCategory);
router.post('/update/:id', updateCategory);

module.exports = router;

