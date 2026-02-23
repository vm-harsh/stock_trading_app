require('dotenv').config();
const express = require('express');
const connectDB = require('./db/db');

const app = express();
app.use(express.json());


app.listen(process.env.PORT, () => {
  connectDB();
  console.log(`Server running on port ${process.env.PORT}`);
});
