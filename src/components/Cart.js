import ItemList from "./ItemList";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";


const Cart = () => {

  let cartItems = useSelector((store) => store.cart.item);
   console.log(cartItems);

   const dispatch = useDispatch();

   
   const cartDelete = () => {
    dispatch(clearCart());
    
}


    return(<>
          <div className="cart-head">
              <h1>Cart :</h1>
               <button type="button" onClick={cartDelete} > Clear cart</button>
          </div>
          <div className="about-heading">
           {cartItems.length == 0 ? <p className="cart-para"> Cart is empty. Add items to the cart</p> : <ItemList list ={cartItems}/>}
          </div>
    </>
        
    )
};

export default Cart;