const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Get all items
router.get('/', async (req, res) => {
    try {
        const items = await Item.find().populate('owner', 'username email');
        res.json(items);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get single item by ID
router.get('/:id', async (req, res) => {
    try {
        const item = await Item.findById(req.params.id).populate('owner', 'username email');
        if (!item) {
            return res.status(404).json({ msg: 'Item not found' });
        }
        res.json(item);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Item not found' });
        }
        res.status(500).send('Server Error');
    }
});

// Add new item
router.post('/', async (req, res) => {
    const { title, description, image, category, type, seeking, price, owner } = req.body;

    try {
        const newItem = new Item({
            title,
            description,
            image,
            category,
            type,
            seeking,
            price,
            owner
        });

        const item = await newItem.save();

        // Matching Logic
        if (type === 'barter' && seeking) {
            // Find items that match what I am seeking
            // i.e. items whose TITLE contains my SEEKING string
            const potentialMatches = await Item.find({
                title: { $regex: seeking, $options: 'i' },
                owner: { $ne: owner }, // Not my own item
                type: 'barter' // They must also be looking to barter
            });

            potentialMatches.forEach(async (match) => {
                // Check if I have what they want
                // i.e. my TITLE contains their SEEKING string

                if (match.seeking && title.toLowerCase().includes(match.seeking.toLowerCase())) {
                    // Notify me (Owner of new item)
                    // Message: Trade MY item for THEIR item
                    await new Notification({
                        recipient: owner,
                        message: `Swap Alert! Trade your "${title}" for their "${match.title}".`,
                        matchedItemId: match._id
                    }).save();

                    // Notify them (Owner of existing item)
                    // Message: Trade THEIR item for MY item
                    await new Notification({
                        recipient: match.owner,
                        message: `Swap Alert! Trade your "${match.title}" for their "${title}".`,
                        matchedItemId: item._id
                    }).save();
                }
            });
        }

        res.json(item);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete item
router.delete('/:id', async (req, res) => {
    try {
        await Item.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Item removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
