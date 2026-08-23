import dotenv from "dotenv";
dotenv.config(); 
// console.log("ENV CHECK:", process.env.STRIPE_SECRET_KEY);
import express from "express";
import cors from "cors";
import {connectDB} from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import { connectCloudinary } from "./config/cloudinaryConfig.js";
import cartRoute from "./routes/cartRoute.js";
import orderRoute from "./routes/orderRoute.js";

connectCloudinary();

// app config
const app = express();
const port = process.env.PORT || 4000;

// middleware
app.use(express.urlencoded({ extended: true })); // for x-www-form data in postman.
app.use(express.json());
app.use(cors());

//database
connectDB();

// load env



//api to add image in database and all food routes.
app.use("/api/food",foodRouter)
app.use("/images",express.static("uploads"))  //excess every image on browser any file present inside uploads folder.
app.use("/api/user",userRouter)
app.use("/api/cart",cartRoute)
app.use("/api/order",orderRoute)

// api endpoint
app.get("/", (req, res) => {
    res.send("API Working");
    console.log("working good");
});

// server start
app.listen(port, () => {
    console.log(`Server Started on http://localhost:${port}`);
});

