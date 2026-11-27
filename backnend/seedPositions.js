require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { PositionsModel } = require('./model/PositionsModel');

const seedPositions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB.');

    const filePath = path.join(__dirname, 'data', 'positions.json');
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const positionsData = JSON.parse(rawData);

    // Clear existing positions to avoid duplicates
    await PositionsModel.deleteMany({});
    console.log('Cleared existing positions.');

    // Insert positions into MongoDB
    const inserted = await PositionsModel.insertMany(positionsData);
    console.log(`Successfully inserted ${inserted.length} positions into database!`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  } catch (error) {
    console.error('Error inserting positions:', error);
    process.exit(1);
  }
};

seedPositions();
