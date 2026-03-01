import { IMG_CDN_URL } from "../utils/constant";
import { Link } from "react-router-dom";

const RestaurantCard =({property})=>{

    console.log(property);
    
    return(
    <Link to= {"/restaurants/" + property.info.id } className="res-click">
       <div className="res-card" data-testid="cardloaded">
           <img className="res-logo"
            alt="ye hai khana logo" 
            src={IMG_CDN_URL + property.info.cloudinaryImageId}
             />
            <div className="headings">
            <h4>{property.info.name}</h4>
            <h5>{property.info.cuisines.join(", ")}</h5>
            <h5>{property.info.avgRating} star</h5>
            <h5>{property.info.sla.slaString}</h5> 
            </div>
       </div>
    </Link>
    )


};


//Higher order component
// input - RestaurantCard  output - promotedCard

const withPromotedLabel = (Card) =>{


    return (props) =>{

        return (
            <div>
                <label className="promote">Promoted</label>
                <Card {...props}/>
            </div>
        );

    }
}

export default RestaurantCard;

export {withPromotedLabel};

