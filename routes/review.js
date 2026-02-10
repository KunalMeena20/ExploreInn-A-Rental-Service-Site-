//Requiring Packages & Files
const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync");
const {isLoggedIn, isAuthor} = require("../middlewares.js")
const {addReview, deleteReview} = require("../controllers/review.js")

//Adding Review
router.post("/", isLoggedIn, wrapAsync(addReview));

//Deleting Review
router.delete("/:reviewId", isLoggedIn, isAuthor, wrapAsync(deleteReview));

module.exports = router;