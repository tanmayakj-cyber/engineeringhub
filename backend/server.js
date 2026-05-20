const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();


// CONNECT DATABASE
connectDB();


// MIDDLEWARE
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));
// ROUTES
app.use("/api/users", userRoutes);
app.use("/api/resources", resourceRoutes);


// TEST ROUTE
app.get("/", (req, res) => {
    res.send("API Running Successfully");
});


// SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});