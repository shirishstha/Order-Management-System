//external module
const express = require('express');
const dotenv = require('dotenv');

//local module
const authrouter = require('./routes/authRoute');
const productrouter = require('./routes/productRoute');
const connectDB = require('./utils/db');
const orderrouter = require('./routes/orderRoute');

//initialization of dotenv and app 
dotenv.config();
const app = express();


app.use(express.json());

//mongodb connection
connectDB();

//routes
app.use("/api/auth", authrouter);
app.use("/api/products", productrouter);
app.use("/api/order", orderrouter);


PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Your app is running on http://localhost:${PORT}`);
})
