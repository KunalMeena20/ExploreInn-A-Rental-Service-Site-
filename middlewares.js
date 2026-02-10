const ListingData = require("./models/listingData");
const ReviewData = require("./models/reviewData");

module.exports.isLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged In to make any changes.");
        return res.redirect("/login");
    };
    next();
}

module.exports.saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async(req, res, next) => {
    let {id} = req.params;
    let listing = await ListingData.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not the owner of this listing.");    
        return res.redirect(`/listing/${id}`);
    }
    next();
}

module.exports.isAuthor = async(req, res, next) => {
    let {id, reviewId} = req.params;
    let review = await ReviewData.findById(reviewId);
    if(!review.author._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not the author of this review.");    
        return res.redirect(`/listing/${id}`);
    }
    next();
}