import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import carRoutes from "./routes/carRoutes.js";


dotenv.config();


const app = express();



app.use(cors());


app.use(express.json());



// API

app.use("/api/cars",carRoutes);



// Test

app.get("/",(req,res)=>{

    res.send("Car Management API Running");

});




// MongoDB

mongoose.connect(process.env.MONGO_URL)

.then(()=>{

console.log("MongoDB Connected");

})

.catch((error)=>{

console.log(error);

});




// Server

app.listen(process.env.PORT,()=>{

console.log(
`Server running on port ${process.env.PORT}`
);

});