const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const auth = require('../middleware/auth');

// Get all requests
router.get('/', async (req, res) => {
  try {
    const filters = {};
    if (req.query.category) filters.category = req.query.category;
    if (req.query.urgency) filters.urgency = req.query.urgency;
    if (req.query.status) filters.status = req.query.status;

    const requests = await Request.find(filters).populate('creator', ['name', 'trustScore']).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
});

// Create a request
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, tags, category, urgency } = req.body;
    const newRequest = new Request({
      title, description, tags, category, urgency,
      creator: req.user.id
    });
    const request = await newRequest.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
});

// Update request (offer help, mark solved)
router.put('/:id', auth, async (req, res) => {
  try {
    let request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ msg: 'Request not found' });

    if (req.body.status) request.status = req.body.status;
    if (req.body.addHelper) {
      if (!request.helpers.includes(req.user.id)) {
        request.helpers.push(req.user.id);
      }
    }

    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
