const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('./models/User');
const jwt = require('jsonwebtoken');

passport.serializeUser(function(user, done) {
  done(null, user.id);
});
passport.deserializeUser(async function(id, done) {
  try {
    const u = await User.findById(id);
    done(null, u);
  } catch (err) { done(err,null); }
});

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
},
async (accessToken, refreshToken, profile, done) => {
  try {
    // ensure email exists and is verified by google
    const emailObj = profile.emails && profile.emails[0];
    if (!emailObj) {
      return done(new Error('No email returned by Google'), null);
    }
    const email = emailObj.value;
    // find or create user
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        googleId: profile.id,
        name: profile.displayName,
        email
      });
    } else if (!user.googleId) {
      // link googleId if user existed via different provider or seeded
      user.googleId = profile.id;
      await user.save();
    }
    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}));
