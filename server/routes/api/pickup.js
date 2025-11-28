const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../../middleware/auth');

const PickupRequest = require('../../models/PickupRequest');
const User = require('../../models/User');

// @route   POST api/pickup
// @desc    Create a pickup request
// @access  Private
router.post(
  '/',
  [
    auth,
    [
      check('wasteType', 'Waste type is required').not().isEmpty(),
      check('location', 'Location is required').not().isEmpty(),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await User.findById(req.user.id).select('-password');

      const newPickupRequest = new PickupRequest({
        user: req.user.id,
        wasteType: req.body.wasteType,
        location: req.body.location,
      });

      const pickupRequest = await newPickupRequest.save();

      res.json(pickupRequest);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/pickup
// @desc    Get all pickup requests for a user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const pickupRequests = await PickupRequest.find({ user: req.user.id }).sort({
      date: -1,
    });
    res.json(pickupRequests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
