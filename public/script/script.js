const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const User = require("./models/User");

const app = express();
const PORT = 5000;

// ======================
// MongoDB Connection
// ======================

mongoose.connect("mongodb://127.0.0.1:27017/treviyaDB")
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Failed");
    console.log(err);
});

// ======================
// Middlewares
// ======================

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Static Folder
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");

// ======================
// Routes
// ======================

// Home
app.get("/", (req, res) => {
    res.render("homepage");
});

// Products
app.get("/product", (req, res) => {
    res.render("product");
});

// Categories
app.get("/categories", (req, res) => {
    res.render("categories");
});

// Offers
app.get("/offer", (req, res) => {
    res.render("offer");
});

// Contact
app.get("/contact", (req, res) => {
    res.render("contact");
});

// Cart
app.get("/cart", (req, res) => {
    res.render("cart");
});

// Checkout
app.get("/checkout", (req, res) => {
    res.render("checkout");
});

// Success Page
app.get("/success", (req, res) => {
    res.render("success");
});

// Login Page
app.get("/login", (req, res) => {
    res.render("login");
});

// Register Page
app.get("/register", (req, res) => {
    res.render("register");
});

// About Page
app.get("/about", (req, res) => {
    res.render("about");
});

// ======================
// Register User
// ======================

app.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("User already exists!");
        }

        const newUser = new User({
            name: name,
            email: email,
            password: password
        });

        await newUser.save();

        res.redirect("/login");

    } catch (err) {

        console.log(err);
        res.send("Registration Failed");

    }

});

// ======================
// Login User
// ======================

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email: email,
            password: password
        });

        if (!user) {
            return res.send("Invalid Email or Password");
        }

        res.redirect("/");

    } catch (err) {

        console.log(err);
        res.send("Login Failed");

    }

});

// ======================
// Start Server
// ======================

app.listen(PORT, () => {
    console.log(`🚀 Server Running at http://localhost:${PORT}`);
});