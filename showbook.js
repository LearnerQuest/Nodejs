const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const session = require('express-session');
const bcrypt = require('bcrypt');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/showbook', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
