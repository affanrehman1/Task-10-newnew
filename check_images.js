const mongoose = require('mongoose');
const Item = require('./models/Item');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://affan:affan123456789@cluster0.ayvcfps.mongodb.net/?appName=Cluster0');
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

async function checkImages() {
    await connectDB();

    const items = await Item.find({});
    console.log(`Found ${items.length} items.`);

    items.forEach(item => {
        console.log(`Item: ${item.title}`);
        console.log(`Image: ${item.image}`);
        console.log('---');
    });

    process.exit();
}

checkImages();
