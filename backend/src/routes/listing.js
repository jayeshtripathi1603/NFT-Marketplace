const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');

router.get('/', async (req, res) => {
  const activeOnly = req.query.active === 'true';
  const filter = activeOnly ? { active: true } : {};
  const items = await Listing.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json(items);
});

router.post('/sync', async (req, res) => {
  const data = req.body;
  await Listing.findOneAndUpdate({ listingId: data.listingId }, data, { upsert: true, new: true });
  res.json({ ok: true });
});

module.exports = router;
