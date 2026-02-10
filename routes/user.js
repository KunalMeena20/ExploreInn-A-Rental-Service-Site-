//Requiring Packages & Files
const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router();
const UserData = require("../models/userData");
const passport = require("passport");
const {saveRedirectUrl} = require("../middlewares");
const {renderSignupForm, signup, renderLoginForm, login, logout} = require("../controllers/user.js");

// Get SignUp Route
router.get("/signup", renderSignupForm);

// Post SignUp Route 
router.post("/signup", wrapAsync(signup));

//Get Login Route
router.get("/login", renderLoginForm);

//Post Login Route
router.post("/login", saveRedirectUrl,
    passport.authenticate("local", {failureRedirect : "/login", failureFlash: true,}),
    wrapAsync(login));

//Logout Route
router.get("/logout", logout);

module.exports = router;