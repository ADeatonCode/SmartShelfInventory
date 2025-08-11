const router = require('express').Router();
const {
  getLocations,
  addLocation,
  deleteLocation,
  updateLocation
} = require('../controllers/locationController');

router.get('/', getLocations);
router.post('/add', addLocation);
router.delete('/:id', deleteLocation);
router.post('/update/:id', updateLocation);

module.exports = router;

