const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");

const User = require("./models/User");
const Contact = require("./models/Contact");

const app = express();

// ====================================
// View Engine & Middleware
// ====================================

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));

// ====================================
// Session
// ====================================

app.use(session({
    secret: "treviyaSecretKey",
    resave: false,
    saveUninitialized: false
}));

// Make logged-in user available in all EJS pages

app.use((req, res, next) => {

    res.locals.user = req.session.user || null;

    next();

});

// ====================================
// MongoDB Connection
// ====================================

mongoose.connect("mongodb://127.0.0.1:27017/treviyaDB")
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// ====================================
// GET Routes
// ====================================

app.get("/", (req, res) => {
    res.render("homepage");
});

app.get("/homepage", (req, res) => {
    res.render("homepage");
});

app.get("/product", (req, res) => {
    res.render("product");
});

app.get("/categories", (req, res) => {
    res.render("categories");
});

app.get("/offer", (req, res) => {
    res.render("offer");
});

app.get("/contact", (req, res) => {

    const success = req.query.success;

    res.render("contact", { success });

});

app.get("/cart", (req, res) => {
    res.render("cart");
});

app.get("/checkout", (req, res) => {
    res.render("checkout");
});

app.get("/success", (req, res) => {
    res.render("success");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/register", (req, res) => {
    res.render("register");
});

// ====================================
// Contact Form
// ====================================

app.post("/contact", async (req, res) => {

    try {

        const { name, email, subject, message } = req.body;

        const newMessage = new Contact({

            name,
            email,
            subject,
            message

        });

        await newMessage.save();

        res.redirect("/contact?success=true");

    } catch (err) {

        console.log(err);

        res.send("Failed to send message.");

    }

});

// ====================================
// Register
// ====================================

app.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.send("User already exists!");

        }

        const newUser = new User({

            name,
            email,
            password

        });

        await newUser.save();

        res.redirect("/login");

    } catch (err) {

        console.log(err);

        res.send("Registration Failed");

    }

});

// ====================================
// Login
// ====================================

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({

            email,
            password

        });

        if (!user) {

            return res.send("Invalid Email or Password");

        }

        req.session.user = user;

        res.redirect("/");

    } catch (err) {

        console.log(err);

        res.send("Login Failed");

    }

});

// ====================================
// Logout
// ====================================

app.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/");

    });

});

// ====================================
// Server
// ====================================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server Running on http://localhost:${PORT}`);

});