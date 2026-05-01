const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
  },
  studentName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  rollNumber: { type: String, required: true },
  isHosteller: { type: Boolean, required: true },
  year: { type: String, required: true },
  department: { type: String, required: true },
  qrCodeHash: {
    type: String,
    required: true,
    unique: true,
  },
  qrCodeImage: {
    type: String,
    required: true,
  },
  attendanceStatus: {
    type: Boolean,
    default: false,
  },
  attendedAt: {
    type: Date,
  },
  scannedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }
}, { timestamps: true });

registrationSchema.index({ user: 1, event: 1 }, { unique: true });

const Registration = mongoose.model('Registration', registrationSchema);
module.exports = Registration;
