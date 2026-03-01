import { render , screen } from "@testing-library/react";
import Contact from "../Contact";
import "@testing-library/jest-dom"



describe("This is to group same kind of test cases so to make it convinient of other", ()=>{

    beforeAll(()=>{ console.log(" Before all test this will run once") });
    beforeEach(()=>{ console.log(" Before each test this will means 2 times") });

    afterAll(()=>{console.log(" after all test this will run once") });
    afterEach(()=>{console.log(" after all test this will run means 2 times") });

    test("should render the contact component", ()=>{

        render(<Contact/>)
    
        const heading = screen.getByRole("heading")
    
        //assertion
        expect(heading).toBeInTheDocument();
    })
    
    
    test("should render button inside the contact component", ()=>{
    
        render(<Contact/>)
    
        const button = screen.getByRole("button")
    
        //assertion
        expect(button).toBeInTheDocument();
    })

})



describe("This is to group same kind of test cases ", ()=>{

    test("should render text inside the contact component", ()=>{

        render(<Contact/>)
    
        const Submit= screen.getByText("Submit")
    
        //assertion
        expect(Submit).toBeInTheDocument();
    })
    
    test("should render placeholder inside the contact component", ()=>{
    
        render(<Contact/>)
    
        const placeholder = screen.getByPlaceholderText("Name")
    
        //assertion
        expect(placeholder).toBeInTheDocument();
    })

})


// we can write "it" instead of "test" . Both are same thing

it("should load 2 input box inside the contact component", ()=>{

    render(<Contact/>)
     
    //Quering
    const input = screen.getAllByRole("textbox")

    //console.log(input);

    //assertion
    expect(input.length).toBe(2);
    // expect(input.length).not.toBe(3);
})



// console.log
// Before all test this will run once


// console.log
// Before each test this will means 2 times


// console.log
// after all test this will run means 2 times


// console.log
// Before each test this will means 2 times


// console.log
// after all test this will run means 2 times


// console.log
// after all test this will run once

