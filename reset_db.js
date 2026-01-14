const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Item = require('./models/Item');
const Notification = require('./models/Notification');
const connectDB = require('./config/db');

dotenv.config();

const resetDB = async () => {
    try {
        await connectDB();

        console.log('Deleting all users...');
        await User.deleteMany({});

        console.log('Deleting all items...');
        await Item.deleteMany({});

        console.log('Deleting all notifications...');
        await Notification.deleteMany({});

        console.log('Database reset successfully.');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

resetDB();
