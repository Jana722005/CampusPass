const Registration = require('../models/Registration');
const Event = require('../models/Event');
const qrcode = require('qrcode');
const crypto = require('crypto');

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { studentName, phoneNumber, rollNumber, isHosteller, year, department } = req.body;

    const existingRegistration = await Registration.findOne({ user: req.user._id, event: eventId });
    if (existingRegistration) {
      return res.status(400).json({ message: 'You are already registered for this event' });
    }

    const event = await Event.findOneAndUpdate(
      { _id: eventId, availableSeats: { $gt: 0 }, isCancelled: false },
      { $inc: { availableSeats: -1 } },
      { new: true }
    );

    if (!event) {
      return res.status(400).json({ message: 'Event is full or does not exist' });
    }

    const uuid = crypto.randomUUID();
    const qrCodeHash = `CP-${req.user._id}-${eventId}-${uuid}`;

    const qrCodeImage = await qrcode.toDataURL(qrCodeHash);

    const registration = await Registration.create({
      user: req.user._id,
      event: eventId,
      studentName,
      phoneNumber,
      rollNumber,
      isHosteller,
      year,
      department,
      qrCodeHash,
      qrCodeImage,
    });

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user._id })
      .populate('event')
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRegistrationById = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate('event');
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }
    if (req.user.role !== 'ADMIN' && registration.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cancelRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;

    const registration = await Registration.findOneAndDelete({ user: req.user._id, event: eventId });
    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    await Event.findByIdAndUpdate(eventId, { $inc: { availableSeats: 1 } });

    res.json({ message: 'Registration cancelled' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEventRegistrations = async (req, res) => {
  try {
    const { eventId } = req.params;
    const registrations = await Registration.find({ event: eventId }).populate('user', 'fullName collegeEmail avatar');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const scanQRCode = async (req, res) => {
  try {
    const { qrCodeHash } = req.body;

    const registration = await Registration.findOne({ qrCodeHash }).populate('user', 'fullName collegeEmail');
    
    if (!registration) {
      return res.status(404).json({ message: 'Invalid QR Code' });
    }

    if (registration.attendanceStatus) {
      return res.status(400).json({ 
        message: 'QR Code already scanned', 
        user: registration.user, 
        attendedAt: registration.attendedAt 
      });
    }

    registration.attendanceStatus = true;
    registration.attendedAt = new Date();
    registration.scannedBy = req.user._id;

    await registration.save();

    res.json({ 
      message: 'Attendance marked successfully', 
      user: registration.user 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerForEvent,
  getMyRegistrations,
  getRegistrationById,
  cancelRegistration,
  getEventRegistrations,
  scanQRCode,
};
