import RestaurantMenu from "../Restaurantmenu";
import {act} from "react-dom/test-utils";
import { render , fireEvent, screen } from "@testing-library/react";
import MockData from "../Mocks/restaMenu.json";

import Header from "../Header";
import Cart from "../Cart";
import "@testing-library/jest-dom"
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import {BrowserRouter} from "react-router-dom";


global.fetch = jest.fn(() => {
    return Promise.resolve({
            json: ()=>{
                return Promise.resolve(MockData)
            }
        }
    )
})

test("should render resta menu with items " , async ()=>{

    await act( async()=> render(
        <BrowserRouter> <Provider store={appStore}> 
        <Header/> <RestaurantMenu/> <Cart/>
        </Provider>
        </BrowserRouter> 
    ) );

    const itemCategory  = screen.getByText("Pasta (7)");

    fireEvent.click(itemCategory)

    const itemsAfterClickButton = screen.getAllByRole("button" , {name:"ADD"})

    fireEvent.click(itemsAfterClickButton[0])

    const itemsInCart = screen.getByText("Cart: 1")

    fireEvent.click(itemsInCart)

    const clearCartButton = screen.getByText("Clear cart")

    fireEvent.click(clearCartButton)

    const finalText = screen.getByText("Cart is empty. Add items to the cart")


    expect(finalText).toBeInTheDocument();


})