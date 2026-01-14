const mongoose = require('mongoose');
const Item = require('./models/Item');
const Notification = require('./models/Notification');
const User = require('./models/User');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://affan:affan123456789@cluster0.ayvcfps.mongodb.net/?appName=Cluster0');
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

async function debugMatch() {
    await connectDB();

    // 1. Find the iPhone 17 item
    const iphone = await Item.findOne({ title: { $regex: 'iphone', $options: 'i' } });
    if (!iphone) {
        console.log('iPhone 17 item not found!');
        process.exit();
    }
    console.log(`Found Item: ${iphone.title}, Seeking: ${iphone.seeking}, Owner: ${iphone.owner}`);

    // 2. Find potential matches (Items that are 'Bike')
    const bikes = await Item.find({ title: { $regex: 'bike', $options: 'i' } });
    console.log(`Found ${bikes.length} Bikes.`);

    bikes.forEach(bike => {
        console.log(`- Bike: ${bike.title}, Seeking: ${bike.seeking}`);

        // Check match logic manually
        const iphoneWantsBike = bike.title.toLowerCase().includes(iphone.seeking.toLowerCase());
        const bikeWantsIphone = iphone.title.toLowerCase().includes(bike.seeking.toLowerCase());

        console.log(`  > Does iPhone want this Bike? ${iphoneWantsBike}`);
        console.log(`  > Does Bike want iPhone? ${bikeWantsIphone}`);

        if (iphoneWantsBike && bikeWantsIphone) {
            console.log('  *** MATCH SHOULD HAPPEN ***');
        } else {
            console.log('  *** NO MATCH ***');
        }
    });

    process.exit();
}

debugMatch();
