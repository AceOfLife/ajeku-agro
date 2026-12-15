const { body } = require('express-validator');

const signupRules = [
  body('name').isString().trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isString().isLength({ min: 6 }).withMessage('Password min 6 chars'),
];

const loginRules = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isString().isLength({ min: 6 }).withMessage('Password min 6 chars'),
];

const updateMeRules = [
  body('name').optional().isString().trim().notEmpty(),
  body('email').optional().isEmail(),
];

const changePasswordRules = [
  body('currentPassword').isString().isLength({ min: 6 }),
  body('newPassword').isString().isLength({ min: 6 }),
];

const createAffiliateRules = [
  body('name').isString().trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isString().isLength({ min: 6 }).withMessage('Password min 6 chars'),
];

const createWorkerRules = [
  body('name').isString().trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isString().isLength({ min: 6 }).withMessage('Password min 6 chars'),
];

const deductReturnRules = [
  body('affiliateProductId').isUUID().withMessage('Valid affiliateProductId required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('quantity must be an integer of at least 1'),
  body('reason').optional().isString().trim(),
];

module.exports = {
  signupRules,
  loginRules,
  updateMeRules,
  changePasswordRules,
  createAffiliateRules,
  createWorkerRules,
  deductReturnRules,
};