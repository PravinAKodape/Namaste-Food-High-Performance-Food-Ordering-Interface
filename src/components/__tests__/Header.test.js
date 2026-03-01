import { render , fireEvent, screen } from "@testing-library/react";
import Header from "../Header";
import "@testing-library/jest-dom"
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import {BrowserRouter} from "react-router-dom";


test("should render the Header with Log In button", ()=>{

    render( <BrowserRouter> <Provider store={appStore}> <Header/> </Provider>) </BrowserRouter> );   

    const loginButton = screen.getByRole("button");

    //const loginButton = screen.getByRole("button" , { name: "log In" });       if there are multiple button to find specific button we use this
    //const loginButton= screen.getByText("Log In")

    //assertion
    expect(loginButton).toBeInTheDocument();

   
})



test("should render the Header with cart", ()=>{

    render( <BrowserRouter> <Provider store={appStore}> <Header/> </Provider>) </BrowserRouter> );   

    const cartItem =  screen.getByText("Cart: 0")
    //const cartItem =  screen.getByText(/Cart/)   using regex it check onlu cart is there or not


    //assertion
    expect(cartItem).toBeInTheDocument();

   
})

test("should change log In to Log Out when clicked ", ()=>{

    render( <BrowserRouter> <Provider store={appStore}> <Header/> </Provider>) </BrowserRouter> );   

    const LoggedIn =  screen.getByText("Log In")

    fireEvent.click(LoggedIn)   // we are firing an click event on log in button

    const LoggedOut = screen.getByText("Log Out")


    //assertion
    expect(LoggedOut).toBeInTheDocument();

   
})