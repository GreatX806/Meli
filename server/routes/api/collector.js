const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const PickupRequest = require('../../models/PickupRequest');
const User = require('../../models/User');

// @route   GET api/collector/requests
// @desc    Get all pickup requests
// @access  Private (collector)
router.get('/requests', auth, async (req, res) => {
  try {
    const pickupRequests = await PickupRequest.find({ status: 'pending' }).sort({
      date: -1,
    });
    res.json(pickupRequests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/collector/requests/:id/accept
// @desc    Accept a pickup request
// @access  Private (collector)
router.put('/requests/:id/accept', auth, async (req, res) => {
  try {
    const pickupRequest = await PickupRequest.findById(req.params.id);

    if (!pickupRequest) {
      return res.status(404).json({ msg: 'Pickup request not found' });
    }

    // Check if the user is a collector
    const user = await User.findById(req.user.id);
    if (user.role !== 'collector') {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    pickupRequest.status = 'accepted';
    pickupRequest.collector = req.user.id;

    await pickupRequest.save();

    res.json(pickupRequest);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
