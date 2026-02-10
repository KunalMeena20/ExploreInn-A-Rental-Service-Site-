const mongoose = require("mongoose");
const ReviewData = require("./reviewData");

const listingDataSchema = new mongoose.Schema({
    title : {
        type : String,
        required: true,
    },
    description : {
        type : String,
        required : true,
    },
    image : {
        url : String,
        filename: String,
    },
    price : {
        type : Number,
        required : true,
        min: [0, 'Price should not be negative'],
    },
    location : {
        type : String,
        required : true,
    },
    country : {
        type : String,
        required : true,
    },
    review : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "ReviewData",
        } 
    ],
    owner: {
        type : mongoose.Schema.Types.ObjectId,
        ref : "UserData",
    },
    geometry: {
        type: {
            type: String,
            enum: ['Point'], 
            required: true,
        },
        coordinates: {
            type: [Number],   // Array of numbers [longitude, latitude]
            required: true,
        },
    },
});

listingDataSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await ReviewData.deleteMany({_id : { $in : listing.review}});
    };
});

const ListingData = mongoose.model("ListingData", listingDataSchema);

module.exports = ListingData;