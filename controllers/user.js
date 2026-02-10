//Requiring Files
const UserData = require("../models/userData");

//SignUp Form
module.exports.renderSignupForm = (req, res) => {
    res.render("../views/users/signup.ejs"); 
};

//SignUp
module.exports.signup = async (req, res) => {
    try{
        let {username, email, password} = req.body;
        const addUser = new UserData({email, username});
        const registeredUser = await UserData.register(addUser, password);
        req.login(registeredUser, (err) => {
            if(err){
                next(err);
            }
            req.flash("success", "Sucessfully Signed up & Logged in!");
            res.redirect("/listing");
        })
    } catch(err){
        req.flash("error", err.message);
        res.redirect("/signup");
    }
};

//Login Form
module.exports.renderLoginForm = (req, res) => {
    res.render("../views/users/login.ejs"); 
};

//Login
module.exports.login = async (req, res) => {
    req.flash("success", "You are Logged In!");
    let redirectUrl = res.locals.redirectUrl || "/listing";
    res.redirect(redirectUrl);
};

//Logout
module.exports.logout = (req, res, next)=> {
    req.logOut((err) => {
        if(err){
            return next(err);
        }
        req.flash("success", "You are Logged Out!");
        res.redirect("/listing");
    }); 
};