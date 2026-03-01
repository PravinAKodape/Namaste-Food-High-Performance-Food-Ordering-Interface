import { useState , useEffect } from "react";


const useRestaurantFetchData = (resId) =>{

    const [infoRest , setinfoRest] = useState(null);

    useEffect(() =>{fetchData()},[]);

    const fetchData = async () => {
        const result = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.1458004&lng=79.0881546&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`);
        const data = await result.json();
        console.log(data);
        setinfoRest(data);
    }

    return infoRest;
}

export default useRestaurantFetchData;