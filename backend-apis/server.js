const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/database");

dotenv.config();
connectDB();

const app = express();

app.use("/home", (req, res) => {
    res.send("<h1>Welcome to the home page</h1>");
});

app.use("/about", (req, res) => {
    res.send("<h1>Welcome to the About Us page</h1>");
});

app.use("/contact", (req, res) => {
    res.send("<h1>Welcome to the Contact Us page</h1>");
});

app.use("/", (req, res) => {
    res.send("<h1>Welcome to the backend API</h1>");
});

// app.use("/api/users", userRoutes);
// app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});