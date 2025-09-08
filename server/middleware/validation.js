const { body, param, query, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// User validation rules
const validateUserRegistration = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
  body('firstName').trim().isLength({ min: 1, max: 50 }),
  body('lastName').trim().isLength({ min: 1, max: 50 }),
  body('organizationName').optional().trim().isLength({ min: 1, max: 100 }),
  body('domain').optional().matches(/^[a-zA-Z0-9-]+$/),
  validate
];

const validateUserLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
  validate
];

// Email validation rules
const validateEmailSend = [
  body('to').isArray({ min: 1 }),
  body('to.*').isEmail(),
  body('cc').optional().isArray(),
  body('cc.*').optional().isEmail(),
  body('bcc').optional().isArray(),
  body('bcc.*').optional().isEmail(),
  body('subject').trim().isLength({ min: 1, max: 200 }),
  body('body').trim().isLength({ min: 1 }),
  body('isHtml').optional().isBoolean(),
  validate
];

// Document validation rules
const validateDocumentCreate = [
  body('title').trim().isLength({ min: 1, max: 200 }),
  body('content').optional().isString(),
  body('type').optional().isIn(['document', 'spreadsheet', 'presentation']),
  validate
];

const validateDocumentUpdate = [
  param('id').isUUID(),
  body('title').optional().trim().isLength({ min: 1, max: 200 }),
  body('content').optional().isString(),
  validate
];

// Calendar validation rules
const validateEventCreate = [
  body('title').trim().isLength({ min: 1, max: 200 }),
  body('startTime').isISO8601(),
  body('endTime').isISO8601(),
  body('description').optional().trim().isLength({ max: 1000 }),
  body('location').optional().trim().isLength({ max: 200 }),
  body('attendees').optional().isArray(),
  body('attendees.*').optional().isEmail(),
  validate
];

// File validation rules
const validateFileUpload = [
  body('name').trim().isLength({ min: 1, max: 255 }),
  body('type').isIn(['file', 'folder']),
  body('parentId').optional().isUUID(),
  validate
];

// Organization validation rules
const validateOrganizationUpdate = [
  param('id').isUUID(),
  body('name').optional().trim().isLength({ min: 1, max: 100 }),
  body('settings').optional().isObject(),
  validate
];

// Custom domain validation rules
const validateCustomDomain = [
  body('domain').matches(/^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.[a-zA-Z]{2,}$/),
  body('verificationMethod').optional().isIn(['dns', 'file']),
  validate
];

// Query validation rules
const validatePagination = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  validate
];

const validateDateRange = [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  validate
];

// Security validation rules
const validatePasswordReset = [
  body('email').isEmail().normalizeEmail(),
  validate
];

const validatePasswordUpdate = [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
  validate
];

const validate2FA = [
  body('token').isLength({ min: 6, max: 6 }).isNumeric(),
  validate
];

module.exports = {
  validate,
  validateUserRegistration,
  validateUserLogin,
  validateEmailSend,
  validateDocumentCreate,
  validateDocumentUpdate,
  validateEventCreate,
  validateFileUpload,
  validateOrganizationUpdate,
  validateCustomDomain,
  validatePagination,
  validateDateRange,
  validatePasswordReset,
  validatePasswordUpdate,
  validate2FA
};