//Requiring Packages & Files
const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const {isLoggedIn, isOwner} = require("../middlewares.js");
const {index, newListing, getListing, createListing, editListing, updateListing, deleteListing, searchListing} = require("../controllers/listing.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

//Index Route 
router.get("/", wrapAsync(index));

//New Route 
router.get("/new", isLoggedIn, newListing);

//Search Route
router.get("/search", wrapAsync(searchListing));

//Get Route 
router.get("/:id", wrapAsync(getListing));

//Create Route
router.post("/", isLoggedIn, upload.single("listing[image]"), wrapAsync(createListing));

//Edit Route 
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(editListing));

//Update Route
router.put("/:id", isLoggedIn, isOwner, upload.single("listing[image]"), wrapAsync(updateListing));

//Delete Route 
router.delete("/:id", isLoggedIn, isOwner,wrapAsync(deleteListing));

module.exports = router;