import RestaurantCard , {withPromotedLabel} from "./RestaurantCard";
import { useEffect, useState } from "react";
import { Shimmer } from 'react-shimmer';
import useOnlineStatus from "../utils/useOnlineStatus";


const Body=()=>{
    const [restaList , setrestaList] = useState([]);
    const [inputvalue , setInputValue] = useState("");
    const [filterValue , setFilterValue] = useState([]);
    const [loading, setLoading] = useState(true); // State to track loading status


    useEffect(()=>{
        fetchData();
    },[]);

    const fetchData = async () => {
            
            const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.1458004&lng=79.0881546&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
            
            const result = await response.json();

            let finalResult = result?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
            console.log("mai " , finalResult);

            setrestaList(finalResult);
            setFilterValue(finalResult);

            setLoading(false); // Set loading to false after data is fetched

    };

    //console.log(restaList);

    const getSelected=(e) => {
       setInputValue(e.target.value);
    };
    
    const getFilter= () =>{
        let filteredText = restaList.filter((restaurant) => {
           return restaurant.info.name.toLowerCase().includes(inputvalue.toLowerCase());
        });
        setFilterValue(filteredText);
        setInputValue("");
        
    };

    const buttonFunction = () => {
        let filteredRating = restaList.filter((restaurant) => restaurant.info.avgRating >4);
        setFilterValue(filteredRating);
    };


    const onlineStatus = useOnlineStatus();
    if (onlineStatus === false) { return <h2 className="about-heading"> You are offline! Please check your connection</h2>}


    const shimmerArray = new Array(20).fill(null); // Adjust the number 10 to however many shimmer placeholders you want

    
    const RestaurantCardPromoted  =  withPromotedLabel(RestaurantCard);

    return (
      <div className="body">
        <div className="search">
          <input
            data-testid="inputBox"
            type="text"
            className="input-text"
            placeholder="Please type text"
            value={inputvalue}
            onChange={getSelected}
          />
          <button type="button" className="btn" onClick={getFilter}>
            Search
          </button>
          <button type="button" className="btn" onClick={buttonFunction}>
            Click me
          </button>
        </div>
        <div className="res-container">
          {loading ? shimmerArray.map((_, index) => (
                    <Shimmer key={index} width={250} height={330} />
                ))
            : filterValue.map((res, index) => 
              res.info.avgRating >= 4.5 ? <RestaurantCardPromoted  key={index} property={res}/> : <RestaurantCard key={index} property={res} />
          )}
        </div>
      </div>
    );
}

export default Body;






// Microservice: Microservices are an architectural style that structures an application as a collection of loosely coupled services. Each service is self-contained and focused 
// on performing a specific business function. These services communicate with each other through APIs, allowing for flexibility, scalability, and easier maintenance.

// Monolith architecture: Monolithic architecture refers to the traditional way of building software where the entire application is developed as a single unit. All
//  components of the application, including the user interface, business logic, and data access layer, are tightly coupled and deployed as a single unit.

// Difference between Monolith and Microservice:

// Monolith: Large, single application with tightly coupled components.
// Microservice: Collection of small, independent services communicating via APIs.
// Monoliths are easier to develop but harder to scale and maintain. Microservices offer scalability, flexibility, and easier maintenance but are more complex to develop and manage.
// useEffect Hook: useEffect is a React Hook used for performing side effects in functional components. It allows you to perform tasks like data fetching, subscriptions, or 
// manually changing the DOM in a React component. It is similar to lifecycle methods in class components.

// Optional Chaining: Optional chaining is a feature in JavaScript that allows you to access properties of an object without worrying if the object or any of its intermediate 
// properties are null or undefined. It's denoted by the ?. syntax.

// Shimmer UI: Shimmer UI is a loading animation technique used to indicate that content is being loaded. It typically involves displaying placeholder content in the form of
//  animated gradients or patterns while the actual content is being fetched or processed.


// Difference between JS expression and JS statement:

// Expression: Produces a value. It can be a variable, a function call, or a combination of values and operators that evaluates to a single value.
// Statement: Performs an action. It can be a variable declaration, a loop, a conditional statement, or a function declaration.