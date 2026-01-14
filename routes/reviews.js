const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Review = require('../models/Review');
const User = require('../models/User');
const Item = require('../models/Item');

// Get reviews for a user
router.get('/user/:userId', async (req, res) => {
    try {
        const reviews = await Review.find({ targetUser: req.params.userId })
            .populate('author', 'username')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Add a review for a user
router.post('/user/:userId', auth, async (req, res) => {
    const { rating, comment } = req.body;

    try {
        const user = await User.findById(req.params.userId);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        if (req.params.userId === req.user.id) {
            return res.status(400).json({ msg: 'Cannot review yourself' });
        }

        const newReview = new Review({
            targetUser: req.params.userId,
            author: req.user.id,
            rating,
            comment
        });

        const review = await newReview.save();
        await review.populate('author', 'username');

        res.json(review);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get reviews for an item
router.get('/item/:itemId', async (req, res) => {
    try {
        const reviews = await Review.find({ targetItem: req.params.itemId })
            .populate('author', 'username')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Add a review for an item
router.post('/item/:itemId', auth, async (req, res) => {
    const { rating, comment } = req.body;

    try {
        const item = await Item.findById(req.params.itemId);
        if (!item) {
            return res.status(404).json({ msg: 'Item not found' });
        }

        // Optional: Prevent reviewing own item?
        // if (item.owner.toString() === req.user.id) {
        //     return res.status(400).json({ msg: 'Cannot review your own item' });
        // }

        const newReview = new Review({
            targetItem: req.params.itemId,
            author: req.user.id,
            rating,
            comment
        });

        const review = await newReview.save();
        await review.populate('author', 'username');

        res.json(review);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
