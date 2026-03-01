import ItemList from "./ItemList";
import { useState } from "react";

const RestaurantCatogory = ({value , setValue , showValue , }) =>{


const showDetail =()=>{
    setValue();
}

console.log(value);
    return (
        <div className="recommendation">
               <div className="item-title" onClick={ showDetail}> 
                   <span>{value.title} ({value.itemCards.length}) </span>
                   <span> 🔽</span>
               </div>
               {showValue && <ItemList list={value.itemCards} data-testid="items-menu" />}
            
        </div>
    )
}

export default RestaurantCatogory;