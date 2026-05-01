const express = require('express');
const router = express.Router();
const {
  registerForEvent,
  getMyRegistrations,
  getRegistrationById,
  cancelRegistration,
  getEventRegistrations,
  scanQRCode,
} = require('../controllers/registration.controller');
const { protect, admin } = require('../middlewares/authMiddleware');

router.post('/scan/qr', protect, admin, scanQRCode);

router.get('/my', protect, getMyRegistrations);
router.get('/:id', protect, getRegistrationById);

router.post('/:eventId', protect, registerForEvent);
router.delete('/:eventId', protect, cancelRegistration);

router.get('/event/:eventId', protect, admin, getEventRegistrations);

module.exports = router;
