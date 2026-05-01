const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getAllEventsAdmin,
} = require('../controllers/event.controller');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getEvents)
  .post(protect, admin, createEvent);

router.get('/admin/all', protect, admin, getAllEventsAdmin);

router.route('/:id')
  .get(getEventById)
  .put(protect, admin, updateEvent)
  .delete(protect, admin, deleteEvent);

module.exports = router;
