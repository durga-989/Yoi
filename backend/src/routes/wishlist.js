const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Wishlist = require('../models/Wishlist');
const authMiddleware = require('../middleware/authjwt');

// GET wishlist for logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.userId }).populate('item');
    res.json({ items: wishlist });
  } catch (err) {
    console.error('GET Wishlist Error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST add item
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { itemId } = req.body;
    if (!itemId || !mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({ message: 'Invalid or missing itemId' });
    }

    const existing = await Wishlist.findOne({ user: req.userId, item: itemId });
    if (existing) return res.json({ success: false, message: 'Item already in wishlist' });

    const newWish = new Wishlist({ user: req.userId, item: itemId });
    await newWish.save();

    res.json({ success: true, message: 'Added to wishlist', wishlist: newWish });
  } catch (err) {
    console.error('POST Wishlist Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: err.message,   // include real error
      stack: err.stack      // helpful for debugging
    });
  }
});

// DELETE wishlist item
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const deleted = await Wishlist.findOneAndDelete({ user: req.userId, item: req.params.id });
    if (!deleted) return res.status(404).json({ success: false, message: 'Item not found in wishlist' });

    res.json({ success: true, message: 'Removed from wishlist' });
  } catch (err) {
    console.error('DELETE Wishlist Error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
