const express = require("express");
const connectDB = require("./config/database.js");
require('dotenv').config();

const bookRoute = require('./router/BookRoute');
const studentRoute = require('./router/StudentRoute');
const authorRoute = require('./router/AuthorRoute');
const attendantRoute = require('./router/AttendantRoute');
const app = express();

// middleware
app.use(express.json());

// connect database
connectDB();

// routes
app.use("/api", bookRoute);
app.use("/api", studentRoute);
app.use("/api", authorRoute);
app.use("/api", attendantRoute);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});