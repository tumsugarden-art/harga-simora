const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

let prices = [];

// Endpoint untuk update harga
app.post('/update', (req, res) => {
    const { commodity, price } = req.body;
    if (!commodity || !price) {
        return res.status(400).json({ error: 'Commodity and price are required' });
    }
    const newPrice = { commodity, price, time: new Date().toLocaleTimeString() };
    prices.push(newPrice);
    io.emit('priceUpdate', newPrice);
    res.json({ success: true, message: 'Price updated', data: newPrice });
});

io.on('connection', (socket) => {
    console.log('User connected');
    socket.emit('initPrices', prices);
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log(`Server running on port ${PORT}`));
