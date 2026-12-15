const router = require('express').Router();
const { param } = require('express-validator');
const ctrl = require('../controllers/affiliate.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');
const {
  createAffiliateRules,
  createWorkerRules,
  deductReturnRules,
} = require('../validators/auth.validator');
const paymentCtrl = require('../controllers/payment.controller');
const {
  createRules: paymentCreateRules,
  updateRules: paymentUpdateRules,
  idRule: paymentIdRule,
  listRules: paymentListRules,
} = require('../validators/payment.validator');
const verificationCtrl = require('../controllers/verification.controller');
const {
  listRules: verificationListRules,
} = require('../validators/verification.validator');

router.use(authenticate, authorize('admin'));

// Affiliates
router.post('/affiliates', createAffiliateRules, validate, ctrl.createAffiliate);
router.get('/affiliates', ctrl.listAffiliates);
router.get(
  '/affiliates/:id/balance',
  [param('id').isUUID()],
  validate,
  ctrl.getAffiliateBalance
);
router.delete('/affiliates/:id', ctrl.deleteAffiliate);

// Workers — admin can create / toggle / delete on behalf of any affiliate
router.post(
  '/affiliates/:affiliateId/workers',
  [param('affiliateId').isUUID(), ...createWorkerRules],
  validate,
  ctrl.adminCreateWorker
);
router.patch(
  '/workers/:workerId/toggle',
  [param('workerId').isUUID()],
  validate,
  ctrl.adminToggleWorker
);
router.delete(
  '/workers/:workerId',
  [param('workerId').isUUID()],
  validate,
  ctrl.adminDeleteWorker
);

// Payments
router.post('/payments', paymentCreateRules, validate, paymentCtrl.adminCreatePayment);
router.get('/payments', paymentListRules, validate, paymentCtrl.adminListPayments);
router.get('/payments/:id', paymentIdRule, validate, paymentCtrl.adminGetPayment);
router.patch('/payments/:id', paymentUpdateRules, validate, paymentCtrl.adminUpdatePayment);
router.delete('/payments/:id', paymentIdRule, validate, paymentCtrl.adminDeletePayment);
router.post('/payments/:id/restore', paymentIdRule, validate, paymentCtrl.adminRestorePayment);

// Verifications (admin)
router.get(
  '/verifications',
  verificationListRules,
  validate,
  verificationCtrl.adminListVerifications
);
router.get(
  '/verification-report',
  verificationListRules,
  validate,
  verificationCtrl.adminReport
);

// Returns — admin deducts affiliate stock and views return history
router.post('/returns/deduct', deductReturnRules, validate, ctrl.adminDeductReturn);
router.get('/returns', ctrl.adminListReturns);

module.exports = router;