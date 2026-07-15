import express from "express";

import Car from "../models/Car.js";


const router = express.Router();



// GET ALL CAR

router.get("/",async(req,res)=>{


try{


const cars = await Car.find();


res.json(cars);


}

catch(error){


res.status(500).json(error);


}


});





// ADD CAR

router.post("/",async(req,res)=>{


try{


const car = new Car(req.body);


const savedCar = await car.save();


res.json(savedCar);


}

catch(error){


res.status(500).json(error);


}


});





// DELETE CAR

router.delete("/:id",async(req,res)=>{


try{


await Car.findByIdAndDelete(
req.params.id
);


res.json({

message:"Car Deleted"

});


}

catch(error){


res.status(500).json(error);


}


});



export default router;