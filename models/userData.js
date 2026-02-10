const mongoose = require("mongoose");
let passportLocalMongoose = require("passport-local-mongoose");
passportLocalMongoose = passportLocalMongoose.default || passportLocalMongoose;

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
    },
});

userSchema.plugin(passportLocalMongoose);


const UserData = mongoose.model("UserData", userSchema);

module.exports = UserData;