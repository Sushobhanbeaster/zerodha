require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const { HoldingsModel } = require('./model/HoldingsModel');
const { PositionsModel } = require('./model/PositionsModel');
const { OrdersModel } = require('./model/OrdersModel');

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const app = express();

// Connect to MongoDB
mongoose
  .connect(uri)
  .then(() => console.log('db connected'))
  .catch(err => console.error('db connection failed:', err));

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '..', 'frontend', 'public')));

// Fallback route – serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'index.html'));
});

// Route to fetch all holdings from database
app.get(['/allHoldings', '/allHolding', '/allholdings'], async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route to fetch all positions from database
app.get(['/allPositions', '/allPosition', '/allpositions'], async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route to add position(s) via Thunder Client / POST
app.post('/newPosition', async (req, res) => {
  try {
    const data = req.body;
    if (Array.isArray(data)) {
      const savedPositions = await PositionsModel.insertMany(data);
      return res.status(201).json({ message: 'Positions added successfully!', data: savedPositions });
    } else {
      const newPos = new PositionsModel(data);
      await newPos.save();
      return res.status(201).json({ message: 'Position added successfully!', data: newPos });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route to add a new order (CRUD - Create)
app.post('/newOrder', async (req, res) => {
  try {
    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode || 'BUY',
    });
    await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully!', data: newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route to fetch all orders (CRUD - Read)
app.get('/allOrders', async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({});
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  const dbState = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({ status: 'ok', mongodb: dbState });
});

app.listen(PORT, () => {
  console.log(`port started on ${PORT}`);
});

module.exports = app;
