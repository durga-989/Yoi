const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router = express.Router();

const CLIENT_URL = process.env.FRONTEND_URL || "http://localhost:3000";
const JWT_SECRET = process.env.JWT_SECRET || "secret";

// Google login
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Callback from Google
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/auth/failure", session: true }),
  (req, res) => {
    const payload = {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
    };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
    res.redirect(`${CLIENT_URL}/auth/success#token=${token}`);
  }
);

// Failure route
router.get("/failure", (req, res) => res.send("OAuth failed"));

// Logout
router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect(CLIENT_URL);
  });
});

module.exports = router;
