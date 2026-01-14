const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:5000/api';

async function verifyUpload() {
    try {
        console.log('--- Verifying Image Upload ---');

        // 1. Register User
        const user = {
            username: 'Uploader_' + Date.now(),
            email: 'uploader_' + Date.now() + '@test.com',
            password: 'password123'
        };
        const resAuth = await axios.post(`${API_URL}/auth/signup`, user);
        const token = resAuth.data.token;
        const userId = resAuth.data.user.id;
        console.log('User Registered:', userId);

        // 2. Create a dummy image file
        const imagePath = path.join(__dirname, 'test_image.txt');
        fs.writeFileSync(imagePath, 'This is a test image content');

        // 3. Upload Item with Image
        const form = new FormData();
        form.append('title', 'Item with Image');
        form.append('description', 'This item has an image');
        form.append('category', 'Electronics');
        form.append('type', 'rent');
        form.append('owner', userId);
        form.append('image', fs.createReadStream(imagePath), 'test_image.txt');

        const resItem = await axios.post(`${API_URL}/items`, form, {
            headers: {
                'x-auth-token': token,
                ...form.getHeaders()
            }
        });

        console.log('Item Uploaded:', resItem.data);

        if (resItem.data.image && resItem.data.image.includes('/uploads/')) {
            console.log('SUCCESS: Image path saved correctly:', resItem.data.image);
        } else {
            console.log('FAILURE: Image path missing or incorrect.');
        }

        // Cleanup
        fs.unlinkSync(imagePath);

    } catch (error) {
        console.error('Verification Failed:', error.response ? error.response.data : error.message);
    }
}

verifyUpload();
