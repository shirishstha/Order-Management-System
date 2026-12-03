//external module
const express = require('express');
const dotenv = require('dotenv');
const cors = require("cors");
const cookieParser = require("cookie-parser");

//local module
const authrouter = require('./routes/authRoute');
const productrouter = require('./routes/productRoute');
const connectDB = require('./utils/db');
const orderrouter = require('./routes/orderRoute');
const adminrouter = require('./routes/adminRoute');

//initialization of dotenv and app 
dotenv.config();
const app = express();

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json());
app.use(cookieParser());

//mongodb connection
connectDB();

//routes
app.use("/api/auth", authrouter);
app.use("/api/products", productrouter);
app.use("/api/order", orderrouter);
app.use("/api/admin", adminrouter);


PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Your app is running on http://localhost:${PORT}`);
})
