//Requiring Files
const ListingData = require("../models/listingData");
const ExpressError = require("../utils/ExpressError");
const ReviewData = require("../models/reviewData");

//Adding Review
module.exports.addReview = async (req, res) => {
    let {id} = req.params;
    let listing = await ListingData.findById(id);
    if(!req.body.review){
        throw new ExpressError(400, "Send a valid Data");
    }
    if(!req.body.review.rating){
        throw new ExpressError(400, "Provide a valid Rating");
    }
    if(!req.body.review.comment){
        throw new ExpressError(400, "Provide a valid Comment");
    }
    let addReviewData = new ReviewData(req.body.review);
    addReviewData.author = req.user._id;
    listing.review.push(addReviewData);

    await addReviewData.save();
    await listing.save()
    req.flash("success", "New Review Created!");
    res.redirect(`/listing/${id}`)
};

//Deleting Review
module.exports.deleteReview = async (req, res) => {
    let {id, reviewId} = req.params;
    await ReviewData.findByIdAndDelete(reviewId);
    await ListingData.findByIdAndUpdate(id, {$pull: {review: reviewId}});
    req.flash("success", "Review Deleted!");
    res.redirect(`/listing/${id}`);
};