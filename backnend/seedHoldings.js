require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { HoldingsModel } = require('./model/HoldingsModel');

const seedHoldings = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB.');

    const filePath = path.join(__dirname, 'data', 'holdings.json');
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const holdingsData = JSON.parse(rawData);

    // Optional: Clear existing holdings to prevent duplicate records
    await HoldingsModel.deleteMany({});
    console.log('Cleared existing holdings.');

    // Insert holdings into MongoDB
    const inserted = await HoldingsModel.insertMany(holdingsData);
    console.log(`Successfully inserted ${inserted.length} holdings into database!`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  } catch (error) {
    console.error('Error inserting holdings:', error);
    process.exit(1);
  }
};

seedHoldings();
