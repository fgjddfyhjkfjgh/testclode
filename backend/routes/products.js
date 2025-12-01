const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');

const router = express.Router();

// Validation middleware
const productValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be less than 100 characters'),
  body('slug')
    .trim()
    .notEmpty().withMessage('Slug is required')
    .matches(/^[a-z0-9-]+$/).withMessage('Slug must contain only lowercase letters, numbers, and hyphens'),
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category')
    .trim()
    .notEmpty().withMessage('Category is required'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must be less than 1000 characters'),
  body('features')
    .optional()
    .isArray().withMessage('Features must be an array'),
  body('imageUrl')
    .optional()
    .trim(),
  body('available')
    .optional()
    .isBoolean().withMessage('Available must be a boolean')
];

// GET /api/products - Get all products
router.get('/', (req, res) => {
  try {
    const { category, available, limit, offset } = req.query;
    const products = Product.findAll({
      category,
      available: available !== undefined ? available === 'true' : undefined,
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0
    });

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching products'
    });
  }
});

// GET /api/products/categories - Get all categories
router.get('/categories', (req, res) => {
  try {
    const categories = Product.getCategories();
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching categories'
    });
  }
});

// GET /api/products/:idOrSlug - Get single product
router.get('/:idOrSlug', (req, res) => {
  try {
    const { idOrSlug } = req.params;
    let product;

    // Check if it's a numeric ID or a slug
    if (/^\d+$/.test(idOrSlug)) {
      product = Product.findById(parseInt(idOrSlug));
    } else {
      product = Product.findBySlug(idOrSlug);
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching the product'
    });
  }
});

// POST /api/products - Create new product (admin)
router.post('/', productValidation, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  try {
    const product = Product.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({
        success: false,
        message: 'A product with this slug already exists'
      });
    }
    console.error('Error creating product:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while creating the product'
    });
  }
});

// PUT /api/products/:id - Update product (admin)
router.put('/:id', (req, res) => {
  try {
    const product = Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const updated = Product.update(req.params.id, req.body);
    res.json({
      success: true,
      message: 'Product updated successfully',
      data: updated
    });
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({
        success: false,
        message: 'A product with this slug already exists'
      });
    }
    console.error('Error updating product:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while updating the product'
    });
  }
});

// DELETE /api/products/:id - Delete product (admin)
router.delete('/:id', (req, res) => {
  try {
    const result = Product.delete(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while deleting the product'
    });
  }
});

module.exports = router;
