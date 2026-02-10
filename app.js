const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

//Requiring Environment variables
if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

//Requiring Packages & Files
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");   
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError");
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const UserData = require("./models/userData");

const MONGO_USERNAME = encodeURIComponent(process.env.MONGO_USERNAME);
const MONGO_PASSWORD = encodeURIComponent(process.env.MONGO_PASSWORD);
const MONGO_CLUSTER = encodeURIComponent(process.env.MONGO_CLUSTER);
const MONGODB_URI = `mongodb+srv://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_CLUSTER}/?appName=Cluster0`;

//Listening to Request
app.listen(8080, () => {
    console.log("Server is Online.");
});

main()
    .then((res) => {
        console.log("Server is connected to DB.");
    })
    .catch((err) => {
        console.log("There is an issue while connecting to DB.", err);
    })

//Building a connection b/w MongoDB and Express Server
async function main() {
    await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
});
    
};

//Joining the views folder 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Joining the public folder for static files
app.use(express.static(path.join(__dirname, "public")))

//Parsing the URL Encoded Data
app.use(express.urlencoded({extended: true}));

//For using Method-Override 
app.use(methodOverride("_method"));

//For using EJS-Mate 
app.engine("ejs", ejsMate);

const store = MongoStore.create({
    mongoUrl: MONGODB_URI,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", () => {
    console.log("Error in MONGO SESSION STORE", err);
})

const sessionOptions = {
    store,
    secret : process.env.SECRET,
    resave :  false,
    saveUninitialized : true,
    cookie : {
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge:  7 * 24 * 60 * 60 * 1000,
        httpOnly : true
    },
};

//For using Sessions 
app.use(session(sessionOptions));

//For using Flash 
app.use(flash());

//Middleware for using Passport
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(UserData.authenticate()));
passport.serializeUser(UserData.serializeUser());
passport.deserializeUser(UserData.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

//For using listing routes
app.use("/listing", listingRouter);

//For using review routes
app.use("/listing/:id/reviews", reviewRouter);

//For using user routes
app.use("/", userRouter); 

//Remaining Route
app.use((req, res, next) => {
    throw new ExpressError(404, "Page not Found..") ;
})

//Error handling Middleware
app.use((err, req, res, next) => {
    let {status = 500, message = "Something went Wrong"} = err;
    res.status(status).render("error.ejs", {message});
})