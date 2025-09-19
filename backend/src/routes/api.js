const express = require('express');
const DomainItem = require('../models/DomainItem');
const authJwt = require('../middleware/authJwt');
const router = express.Router();

const Wishlist = require('../models/Wishlist');
const User = require('../models/User');

// ✅ GET domains list (available domains) in fixed order
router.get('/domains', async (req, res) => {
  try {
    // define the fixed order
    const orderedDomains = [
      'restaurants',
      'hotels',
      'hospitals',
      'education',
      'driving-schools',
      'pg-hostels',
      'gyms',
      'beauty-spa'
    ];

    // fetch distinct domains from DB
    const dbDomains = await DomainItem.distinct('domain');

    // keep only the ones present in DB, in the right order
    const domains = orderedDomains.filter(d => dbDomains.includes(d));

    return res.json({ domains });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching domains' });
  }
});

// ✅ GET list by domain, e.g., /api/items/restaurants
router.get('/items/:domain', async (req, res) => {
  try {
    const domain = req.params.domain;
    const items = await DomainItem.find({ domain }).limit(100);
    return res.json({ items });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching items' });
  }
});

// ✅ GET item details by id
router.get('/item/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const item = await DomainItem.findById(id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json({ item });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching item' });
  }
});

// ✅ POST place an order (requires auth)
router.post('/order', authJwt, async (req, res) => {
  try {
    const { itemId, menuItemId, quantity } = req.body;
    // This is just a demo stub
    return res.json({
      success: true,
      message: 'Order placed (demo)',
      data: { itemId, menuItemId, quantity, user: req.user }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error placing order' });
  }
});

// Add item to wishlist
router.post('/wishlist', authJwt, async (req, res) => {
  try {
    const { itemId } = req.body;
    const userId = req.userId;   // ✅ use req.userId

    // Prevent duplicates
    const existing = await Wishlist.findOne({ user: userId, item: itemId });
    if (existing) return res.json({ message: 'Item already in wishlist' });

    const wishlistItem = await Wishlist.create({ user: userId, item: itemId });
    res.json({ success: true, wishlistItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
