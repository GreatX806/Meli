const mongoose = require('mongoose');

const PickupRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
  },
  collector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
  },
  wasteType: {
    type: String,
    required: true,
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'completed'],
    default: 'pending',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = PickupRequest = mongoose.model(
  'pickupRequest',
  PickupRequestSchema
);
