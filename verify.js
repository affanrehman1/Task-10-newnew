const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function runVerification() {
    try {
        console.log('--- Starting Verification ---');

        // 1. Register User A
        const userA = {
            username: 'UserA_' + Date.now(),
            email: 'usera_' + Date.now() + '@test.com',
            password: 'password123'
        };
        console.log('Registering User A...');
        const resA = await axios.post(`${API_URL}/auth/signup`, userA);
        const tokenA = resA.data.token;
        const idA = resA.data.user.id;
        console.log('User A Registered:', idA);

        // 2. Register User B
        const userB = {
            username: 'UserB_' + Date.now(),
            email: 'userb_' + Date.now() + '@test.com',
            password: 'password123'
        };
        console.log('Registering User B...');
        const resB = await axios.post(`${API_URL}/auth/signup`, userB);
        const tokenB = resB.data.token;
        const idB = resB.data.user.id;
        console.log('User B Registered:', idB);

        // 3. User A posts Item (Has Guitar, Wants Bike)
        console.log('User A posting item...');
        await axios.post(`${API_URL}/items`, {
            title: 'Acoustic Guitar',
            description: 'Nice guitar',
            category: 'Music',
            type: 'barter',
            seeking: 'Bike',
            owner: idA
        }, { headers: { 'x-auth-token': tokenA } });

        // 4. User B posts Item (Has Bike, Wants Guitar)
        console.log('User B posting item...');
        await axios.post(`${API_URL}/items`, {
            title: 'Mountain Bike',
            description: 'Fast bike',
            category: 'Sports',
            type: 'barter',
            seeking: 'Guitar',
            owner: idB
        }, { headers: { 'x-auth-token': tokenB } });

        // Wait for async matching logic (if any)
        await new Promise(r => setTimeout(r, 2000));

        // 5. Check Notifications for User A
        console.log('Checking notifications for User A...');
        const notifsA = await axios.get(`${API_URL}/notifications/${idA}`);
        console.log('User A Notifications:', notifsA.data);

        if (notifsA.data.length > 0 && notifsA.data[0].message.includes('Match found')) {
            console.log('SUCCESS: User A received match notification.');
        } else {
            console.log('FAILURE: User A did not receive match notification.');
        }

        // 6. Check Notifications for User B
        console.log('Checking notifications for User B...');
        const notifsB = await axios.get(`${API_URL}/notifications/${idB}`);
        console.log('User B Notifications:', notifsB.data);

        if (notifsB.data.length > 0 && notifsB.data[0].message.includes('Match found')) {
            console.log('SUCCESS: User B received match notification.');
        } else {
            console.log('FAILURE: User B did not receive match notification.');
        }

    } catch (error) {
        console.error('Verification Failed:', error.response ? error.response.data : error.message);
    }
}

runVerification();
