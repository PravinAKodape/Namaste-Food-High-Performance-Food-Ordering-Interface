import { useState } from "react";

const User = ({name}) =>{
   const [count , setCount] = useState(0);
   const [count1 , setCount1] = useState(1);

    return (
        <div className="user-crad">
             <h2> Name : {name} </h2>
             <h3> Location : Sakoli </h3>
             <h4> Contact : pravink1605@gmail.com </h4>
             <h5>Count : {count}</h5>
             <h5>Count1 : {count1}</h5>
        </div>
    )
}

export default User;