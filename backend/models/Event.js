const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  eventDate: {
    type: Date,
    required: true,
  },
  startTime: {
    type: String,
    required: true,
  },
  endTime: {
    type: String,
    required: true,
  },
  venue: {
    type: String,
    required: true,
  },
  totalCapacity: {
    type: Number,
    required: true,
  },
  availableSeats: {
    type: Number,
    required: true,
  },
  tags: {
    type: [String],
    default: [],
  },
  emoji: {
    type: String,
    default: '🎉',
  },
  color: {
    type: String,
    default: '#3B82F6',
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  isCancelled: {
    type: Boolean,
    default: false,
  },
  cancelledAt: {
    type: Date,
  }
}, { timestamps: true });

eventSchema.index({ eventDate: 1 });

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;
