import { useRouteError } from "react-router-dom";

const Error =() =>{
    const glich = useRouteError();
    console.log(glich);
    return(
        <div>
            <h1> This is Error page</h1>
            <h2>{glich.status}  {glich.statusText}</h2>
        </div>
    )
}

export default Error;