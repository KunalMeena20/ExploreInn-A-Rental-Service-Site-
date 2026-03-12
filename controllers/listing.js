//Requiring Files & Packages
const ListingData = require("../models/listingData");
const ExpressError = require("../utils/ExpressError");
const { geocodeAddress } = require('../utils/geocoding.js');

//Index 
module.exports.index = async (req, res) => {
    let allListing = await ListingData.find({});
    res.render("./listings/index.ejs", {allListing}); 
};

//New Listing
module.exports.newListing = (req, res) => {
    res.render("./listings/new.ejs");
};

//Get Listing
module.exports.getListing = async (req, res) => {
    let {id} = req.params ; 
    let listing = await ListingData.findById(id).populate({path: "review", populate: {path:"author"}}).populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        res.redirect("/listing");
    } else {
        res.render("./listings/get.ejs", {listing});
    }
};

//Create Listing
module.exports.createListing = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const address = req.body.listing.location;
    const { longitude, latitude } = await geocodeAddress(address);
    if(!req.body.listing){
        throw new ExpressError(400, "Send a valid Data");
    }
    let newListing = new ListingData(req.body.listing);
    if(!req.body.listing.title){
        throw new ExpressError(400, "Provide a Title");
    }
    if(!req.body.listing.description){
        throw new ExpressError(400, "Provide a Description");
    }
    if(!req.file){
        throw new ExpressError(400, "Provide an Image");
    }
    if(!req.body.listing.price){
        throw new ExpressError(400, "Provide a Price");
    }
    if(req.body.listing.price < 0){
        throw new ExpressError(400, "Price should not be negative");
    }
    if(!req.body.listing.country){
        throw new ExpressError(400, "Provide a Country");
    }
    if(!req.body.listing.location){
        throw new ExpressError(400, "Provide a City");
    }
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    newListing.geometry = {
        type: 'Point',
        coordinates: [longitude, latitude],
    };
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listing");
};

//Edit Listing
module.exports.editListing = async (req, res) => {
    let {id} = req.params;
    let listing = await ListingData.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listing");
    }
    res.render("./listings/edit.ejs", {listing});
};

//Update Listing
module.exports.updateListing = async (req, res) => {
    let {id} = req.params;
    if(!req.body.listing){
        throw new ExpressError(400, "Send a valid Data");
    }
    if(!req.body.listing.title){
        throw new ExpressError(400, "Provide a Title");
    }
    if(!req.body.listing.description){
        throw new ExpressError(400, "Provide a Description");
    }
    if(!req.body.listing.price){
        throw new ExpressError(400, "Provide a Price");
    }
    if(req.body.listing.price < 0){
        throw new ExpressError(400, "Price should not be negative");
    }
    if(!req.body.listing.country){
        throw new ExpressError(400, "Provide a Country");
    }
    if(!req.body.listing.location){
        throw new ExpressError(400, "Provide a City");
    }
    let listing = await ListingData.findByIdAndUpdate(id, {...req.body.listing}, {runValidators : true});
    if(req.file){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }
    req.flash("success", "Listing is Updated!")
    res.redirect(`/listing/${id}`);
};

//Delete Listing
module.exports.deleteListing = async(req, res) => {
    let {id} = req.params;
    await ListingData.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listing");
};

//Search Route 
module.exports.searchListing = async(req, res) => {
    let {search} = req.query;
    let allListing = await ListingData.find({location: { $regex: search, $options: "i" }});
    res.render("./listings/index.ejs", {allListing});
}