require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const session = require('express-session');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');


const authRoutes = require('./src/routes/auth');
const apiRoutes = require('./src/routes/api');

const app = express();
const PORT = process.env.PORT || 5000;



app.use(bodyParser.json());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

//images
app.use('/images', express.static(path.join(__dirname, 'src/images')));


// connect mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=>console.log('MongoDB connected'))
  .catch(err=>console.error(err));

// passport setup
require('./src/passport-setup');

app.use(session({
  secret: process.env.JWT_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// routes
app.use('/auth', authRoutes);
app.use('/api', apiRoutes);

// health
app.get('/', (req, res) => res.send('JustDial clone backend running'));

app.listen(PORT, ()=>console.log(`Server listening ${PORT}`));

// wishlist 
const wishlistRoutes = require('./src/routes/wishlist');
app.use('/api/wishlist', wishlistRoutes);

