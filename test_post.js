const http = require('http');

const data = JSON.stringify({
    title: 'TestNodeHTTP',
    description: 'Testing native http module',
    image: 'https://via.placeholder.com/150',
    category: 'Other',
    type: 'barter',
    seeking: 'Nothing',
    owner: '60d5ecb8b487343568912345'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/items',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let responseBody = '';

    res.on('data', (chunk) => {
        responseBody += chunk;
    });

    res.on('end', () => {
        console.log('Status:', res.statusCode);
        console.log('Body:', responseBody);
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.write(data);
req.end();
