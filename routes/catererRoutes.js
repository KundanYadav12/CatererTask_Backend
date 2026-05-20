const express = require('express');
const router = express.Router();
const {
  getCaterers,
  getCatererById,
  createCaterer
} = require('../controllers/catererController');
const { validateCaterer } = require('../middleware/validation');

router.get('/', getCaterers);
router.get('/:id', getCatererById);
router.post('/', validateCaterer, createCaterer);

module.exports = router;
