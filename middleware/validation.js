const { body, validationResult } = require('express-validator');

const validateCaterer = [
  body('name').notEmpty().withMessage('Name is required'),
  body('location').notEmpty().withMessage('Location is required'),
  body('pricePerPlate').isNumeric().withMessage('Price per plate must be a number'),
  body('cuisines').isArray({ min: 1 }).withMessage('At least one cuisine is required'),
  body('rating').isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateCaterer };
