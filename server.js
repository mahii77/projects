require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());

app.use("/api/users",
require("./routes/userRoutes"));

app.use(require("./middleware/errorMiddleware"));

app.listen(5000,()=>{
    console.log("Server running");
});