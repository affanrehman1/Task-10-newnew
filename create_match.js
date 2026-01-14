const mongoose = require('mongoose');
const Item = require('./models/Item');
const Notification = require('./models/Notification');
const User = require('./models/User');
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function createMatch() {
    // 1. Register a new user "BikeTrader"
    const user = {
        username: 'BikeTrader_' + Date.now(),
        email: 'biketrade_' + Date.now() + '@test.com',
        password: 'password123'
    };

    try {
        const resAuth = await axios.post(`${API_URL}/auth/signup`, user);
        const token = resAuth.data.token;
        const userId = resAuth.data.user.id;
        console.log('Registered BikeTrader:', userId);

        // 2. Post a Bike seeking an iPhone
        const item = {
            title: 'Racing Bike',
            description: 'High speed racing bike',
            category: 'Sports',
            type: 'barter',
            seeking: 'iPhone', // This matches the user's item title
            owner: userId
        };

        const resItem = await axios.post(`${API_URL}/items`, item, {
            headers: { 'x-auth-token': token }
        });

        console.log('Posted matching item:', resItem.data);
        console.log('Match should now be triggered. Check your notifications!');

    } catch (error) {
        console.error(error);
    }
}

createMatch();
