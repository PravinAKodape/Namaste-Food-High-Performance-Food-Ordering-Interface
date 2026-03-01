import { render , fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MockData from "../Mocks/resCardMock.json"
import RestaurantCard from "../RestaurantCard";
import { withPromotedLabel } from "../RestaurantCard";
import {BrowserRouter} from "react-router-dom";


test("should render the RestaurantCard with card inside it", ()=>{

    render( <BrowserRouter> <RestaurantCard property={MockData}/> </BrowserRouter>);   

    const name =  screen.getByText("The Belgian Waffle Co.")

    //assertion
    expect(name).toBeInTheDocument();

   
})


test("should render the RestaurantCard with promoted label inside it", ()=>{

    const RestaurantCardPromoted  =  withPromotedLabel(RestaurantCard);

    render( <BrowserRouter> <RestaurantCardPromoted property={MockData}/> </BrowserRouter>);   

    const name =  screen.getByText("Promoted")

    //assertion
    expect(name).toBeInTheDocument();

   
})


