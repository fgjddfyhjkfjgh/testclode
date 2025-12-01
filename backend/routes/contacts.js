const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');

const router = express.Router();

// Validation middleware
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be less than 100 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('boardStyle')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Board style must be less than 50 characters'),
  body('experience')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Experience must be less than 50 characters'),
  body('message')
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Message must be less than 2000 characters')
];

// POST /api/contacts - Create new contact submission
router.post('/', contactValidation, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  try {
    const contact = Contact.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
      data: contact
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your request'
    });
  }
});

// GET /api/contacts - Get all contacts (admin)
router.get('/', (req, res) => {
  try {
    const { status, limit, offset } = req.query;
    const contacts = Contact.findAll({
      status,
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0
    });
    const total = Contact.count();

    res.json({
      success: true,
      data: contacts,
      meta: {
        total,
        limit: parseInt(limit) || 50,
        offset: parseInt(offset) || 0
      }
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching contacts'
    });
  }
});

// GET /api/contacts/:id - Get single contact
router.get('/:id', (req, res) => {
  try {
    const contact = Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching the contact'
    });
  }
});

// PATCH /api/contacts/:id/status - Update contact status
router.patch('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'read', 'replied', 'archived'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatuses.join(', ')}`
      });
    }

    const contact = Contact.updateStatus(req.params.id, status);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while updating the contact'
    });
  }
});

// DELETE /api/contacts/:id - Delete contact
router.delete('/:id', (req, res) => {
  try {
    const result = Contact.delete(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    res.json({
      success: true,
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while deleting the contact'
    });
  }
});

module.exports = router;
