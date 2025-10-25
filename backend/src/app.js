require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const listings = require('./routes/listings');

const app = express();
app.use(express.json());
app.use('/api/listings', listings);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true }).then(()=>{
  console.log("MongoDB connected");
  const port = process.env.PORT || 4000;
  app.listen(port, ()=> console.log("Server running on", port));
});
