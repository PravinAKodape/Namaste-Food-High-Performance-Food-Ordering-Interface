import { Shimmer } from 'react-shimmer';
import { useParams } from "react-router-dom";
import useRestaurantFetchData from '../utils/useRestaurantFetchData';
import RestaurantCatogory from './RestaurantCatogory';
import { useState } from "react";


const RestaurantMenu = () =>{

    const [show , setShow] = useState(null);



    const {resId} = useParams();

    const infoRest = useRestaurantFetchData(resId);
    console.log(infoRest);

    
    if ( infoRest === null ){ return <Shimmer width={900} height={990}/>  }


     const {name , cuisines , costForTwoMessage } = infoRest.data?.cards[2]?.card?.card?.info;
     
     let checkCategory = infoRest.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;

     let getCategogy = checkCategory.filter((c)=>{
        return c.card.card["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory";
     });
     console.log(getCategogy);
    
    return (
        <div className="menu" >
            <div className="card" >
               <h1> {name}</h1>
               <h2 className='recommen'>{`${cuisines.join(' , ')}      :     ${costForTwoMessage}`}</h2>
               {
                getCategogy.map((catogory , index)=>{
                      return <RestaurantCatogory  value ={catogory.card.card} setValue ={() => setShow(index)} showValue={index === show ? true : false} />
                })
               }
            </div>
        </div>
    )
}

export default RestaurantMenu;





// Chapt 7 assignment answer : https://chatgpt.com/share/e257e74a-f95d-41d1-942e-75c0995933ae