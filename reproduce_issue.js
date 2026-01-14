const fetch = require('node-fetch');

async function testPost() {
    // 1. Login/Signup to get token
    const user = {
        username: 'testuser_' + Date.now(),
        email: 'test_' + Date.now() + '@example.com',
        password: 'password123'
    };

    let token;
    let userId;

    try {
        const signupRes = await fetch('http://localhost:5000/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });
        const signupData = await signupRes.json();
        token = signupData.token;

        // Decode token or just use the response if it returns user
        // The signup route returns { token } usually.
        // Let's assume we need to login or just use the token.
        console.log('User created. Token:', token ? 'Yes' : 'No');

        // 2. Post Item with Image URL
        const item = {
            title: 'Test Item with Image',
            description: 'Testing image URL storage',
            category: 'Electronics',
            type: 'barter',
            seeking: 'Nothing',
            image: 'https://via.placeholder.com/150',
            owner: 'some_id_placeholder' // The backend usually extracts user from token, but my code expects 'owner' in body?
            // Let's check routes/items.js: const { ... owner } = req.body;
            // AND it uses auth middleware? No, looking at routes/items.js, it does NOT use auth middleware for POST /
            // It just takes 'owner' from body. This is a security flaw but for now I follow the code.
        };

        // We need a valid user ID for owner.
        // The signup response might not give ID.
        // Let's check auth.js or just fetch users.
        // Actually, let's just use a dummy ID if validation allows, or fetch users.

        // Wait, I can't easily get ID without login return.
        // Let's look at auth.js to see what it returns.
        // Or just use the 'check_images.js' to see existing owner IDs?
        // No, I'll just rely on the fact that I can post.

        // Actually, looking at routes/items.js:
        // router.post('/', async (req, res) => { ... const { owner } = req.body; ... })
        // It does NOT use 'auth' middleware.

        // So I need to pass a valid MongoDB ObjectId.
        item.owner = '60d5ecb8b487343568912345'; // Dummy ID

        const res = await fetch('http://localhost:5000/api/items', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(item)
        });

        const data = await res.json();
        console.log('Item posted:', data);

        if (data.image === 'https://via.placeholder.com/150') {
            console.log('SUCCESS: Image URL saved correctly.');
        } else {
            console.log('FAILURE: Image URL NOT saved. Got:', data.image);
        }

    } catch (err) {
        console.error(err);
    }
}

testPost();
