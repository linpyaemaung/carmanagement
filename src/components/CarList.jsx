import {useEffect,useState} from "react";

import axios from "axios";


function CarList(){


const [cars,setCars]=useState([]);



useEffect(()=>{


axios.get(

"http://localhost:5000/api/cars"

)

.then(res=>{


setCars(res.data);


})

.catch(error=>{


console.log(error);


});


},[]);




return(

<div>


<h2>
Car List
</h2>


{

cars.map(car=>(


<div key={car._id}>


<h3>
{car.brand} {car.model}
</h3>


<p>
Year : {car.year}
</p>


<p>
Price : {car.price}
</p>


<p>
Color : {car.color}
</p>


<hr/>


</div>


))


}


</div>


)


}


export default CarList;