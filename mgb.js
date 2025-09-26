const mongoose = require('mongoose');

// MongoDB URI
const mongo_uri = process.env.MONGO_URI || "";

// Connect to MongoDB
mongoose.connect(mongo_uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Fetch all collections
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();

    // Filter collections starting with 'stock_stat' and remove prefix
    const tickerNames = collections
      .filter(collection => collection.name.startsWith('stock_stat'))
      .map(collection => collection.name.replace('stock_stat_', '')); // Remove the prefix

    console.log('Ticker names:', tickerNames);

    // Close the connection
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
