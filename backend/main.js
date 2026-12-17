const express = require("express");
const app = express();
require("dotenv").config();
const dbConnection = require("./config/dbConnection.config");

const cors = require("cors");
const authRoutes = require("./routes/auth.route");

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

dbConnection();
app.listen(process.env.PORT, () => {
    console.log(`Server running on ${process.env.PORT}`);
});