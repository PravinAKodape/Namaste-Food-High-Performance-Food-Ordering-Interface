import { useDispatch } from "react-redux";
import { IMG_CDN_URL } from "../utils/constant";
import { addItem } from "../utils/cartSlice";


const ItemList = ({list }) =>{
    
    const dispatch = useDispatch();

    const handleItem = (item) => {
           dispatch(addItem(item));
    }

        return (
            <div>
                 
                      {list.map(item =>{
                        return <div className="list-grid">
                                 <div>
                                     <h4 className="list-head"> {item.card.info.name} Rs.{(item.card.info.price || item.card.info.defaultPrice)/100}</h4>
                                     <p className="list-disc">{item.card.info.description}</p>
                                       
                                 </div>
                                 <div className="list-photo">
                                 <img src={IMG_CDN_URL + item.card.info.imageId} alt="this is photo" className="list-image"/>
                                 <button className="list-btn" onClick={()=> handleItem(item)}>ADD</button>
                                 </div>
                        </div>
                      })}
                  
                
            </div>
        )
    }
    
export default ItemList;