import {useState} from "react";

import axios from "axios";


function AddCar(){


const [car,setCar]=useState({

brand:"",
model:"",
year:"",
price:"",
color:""

});



const handleChange=(e)=>{


setCar({

...car,

[e.target.name]:e.target.value

});


};




const addCar=async(e)=>{


e.preventDefault();


try{


await axios.post(

"http://localhost:5000/api/cars",

car

);



alert("Car Added");



}

catch(error){


console.log(
"Axios Error",
error
);


}


};




return(

<form onSubmit={addCar}>


<input
name="brand"
placeholder="Brand"
onChange={handleChange}
/>


<input
name="model"
placeholder="Model"
onChange={handleChange}
/>


<input
name="year"
placeholder="Year"
onChange={handleChange}
/>


<input
name="price"
placeholder="Price"
onChange={handleChange}
/>


<input
name="color"
placeholder="Color"
onChange={handleChange}
/>


<button>
Add Car
</button>


</form>


)


}


export default AddCar;