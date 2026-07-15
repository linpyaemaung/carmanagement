import mongoose from "mongoose";


const carSchema = new mongoose.Schema({

brand:{
type:String,
required:true
},


model:{
type:String,
required:true
},


year:Number,


price:Number,


color:String


});



export default mongoose.model(
"Car",
carSchema
);