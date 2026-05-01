const Event = require('../models/Event');

const getEvents = async (req, res) => {
  try {
    const events = await Event.find({ isCancelled: false }).sort({ eventDate: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const { title, description, eventDate, startTime, endTime, venue, totalCapacity, tags, emoji, color } = req.body;

    const event = await Event.create({
      title,
      description,
      eventDate,
      startTime,
      endTime,
      venue,
      totalCapacity,
      availableSeats: totalCapacity,
      tags,
      emoji,
      color,
      createdBy: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      event.title = req.body.title || event.title;
      event.description = req.body.description || event.description;
      event.eventDate = req.body.eventDate || event.eventDate;
      event.startTime = req.body.startTime || event.startTime;
      event.endTime = req.body.endTime || event.endTime;
      event.venue = req.body.venue || event.venue;
      event.tags = req.body.tags || event.tags;
      event.emoji = req.body.emoji || event.emoji;
      event.color = req.body.color || event.color;

      const updatedEvent = await event.save();
      res.json(updatedEvent);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      event.isCancelled = true;
      event.cancelledAt = new Date();
      await event.save();
      res.json({ message: 'Event cancelled' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllEventsAdmin = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getAllEventsAdmin,
};
