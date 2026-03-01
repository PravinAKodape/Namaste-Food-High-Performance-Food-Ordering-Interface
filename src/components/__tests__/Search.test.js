import { render , fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Body from "../Body";
import MockData from "../Mocks/mockRestListData.json";
import {act} from "react-dom/test-utils"
import {BrowserRouter} from "react-router-dom";


global.fetch = jest.fn(() => {
    return Promise.resolve({
            json: ()=>{
                return Promise.resolve(MockData)
            }
        }
    )
})


test("should render the RestaurantCard with card inside it", async ()=>{

    await act(async ()=> render( <BrowserRouter> <Body/> </BrowserRouter> ));  
    // we have to wrap in the act whenever async call or state update like useState()

    const cardsBeforeSearch = screen.getAllByTestId("cardloaded");

    expect(cardsBeforeSearch.length).toBe(20);

    const searchButton = screen.getByRole("button" , { name: "Search"});

    //assertion
    //expect(searchButton).toBeInTheDocument();

    const inputBox = screen.getByTestId("inputBox");

    fireEvent.change(inputBox , { target : { value : "theobroma"}})
    fireEvent.click(searchButton)

    const cardsAfterSearch = screen.getAllByTestId("cardloaded");
    
    expect(cardsAfterSearch.length).toBe(1);
})

test("should render the top rated restaurents", async ()=>{

    await act(async ()=> render( <BrowserRouter> <Body/> </BrowserRouter> ));  
    // we have to wrap in the act whenever async call or state update like useState()

    const cardsBeforeSearch = screen.getAllByTestId("cardloaded");

    expect(cardsBeforeSearch.length).toBe(20);

    const searchButton = screen.getByRole("button" , { name: "Click me"});

    fireEvent.click(searchButton)

    const cardsAfterSearch = screen.getAllByTestId("cardloaded");
    
    expect(cardsAfterSearch.length).toBe(18);
})
