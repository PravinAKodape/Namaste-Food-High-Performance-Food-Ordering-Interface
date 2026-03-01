 import { sum } from "../sum";

 test("Sum function should caluclate sum of two numbers", ()=>{

    const result = sum(1, 2);

    //Assertion
    expect(result).toBe(3);
 })