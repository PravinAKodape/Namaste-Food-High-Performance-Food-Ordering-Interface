import { HeaderImage } from "../utils/constant";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useContext , useState } from "react";
import { useSelector } from "react-redux";


const Header = () =>{

  const [ login, setLogIn ] = useState("Log In");

  const onlineStatus = useOnlineStatus();

  let cartItems = useSelector((store) =>{ return store.cart.item});

  const userValues = useContext(UserContext);
  //console.log(userValues);

  const getFilter =() => { 
        { login === "Log In" ? setLogIn("Log Out") : setLogIn("Log In") }
  };

    return <div className="header">

              <div className="logo-container">
              <img src={HeaderImage} className='logo' />
              </div>

               <div className="nav-items">
                   <ul>
                     <li> {onlineStatus ? " Online 🟢" : "Offline 🔴" }</li>
                     <li><Link to="/">Home</Link></li>
                     <li><Link to="/about">About Us</Link></li>
                     <li><Link to="/contact">Contact Us</Link></li>
                     <li><Link to="/instamart">Instamart</Link></li>
                     <li><Link to="/cart">Cart: {cartItems.length}</Link></li>
                     <li><Link to="/login"><button type="button" className="head-btn" onClick={getFilter}>{login}</button></Link></li>
                     <li> User: {userValues.userName} </li>

                   </ul>
               </div>
    </div>
}

export default Header;