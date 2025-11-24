const {capitalizeTextFirstChar, createArray, random}= require ("../lab1.js");

// suite Test capitalize Text First Character
describe("Test capitalize Text First Character", function () {
// 1-test that the function takes a string it will return type to be a string
    it("should return type to be a string", function () {
    expect(typeof capitalizeTextFirstChar("i'm sandy nabil")).toBe("string");
  });
  //2-test that the function takes a string and return it after capitalize it
  it("should return the string after capitalizing every word's first character", function () {
    expect(capitalizeTextFirstChar("i'm sandy nabil")).toBe("I'm Sandy Nabil");
  });
  //3-test if the function takes number it will throw type error says parameter should be string
  it("should throw an error if the parameter is a number", function () {
    expect(() => capitalizeTextFirstChar(12)).toThrowError(TypeError, "parameters should be string");
  });
});

// suite Test create Array
describe("Test create Array", function () {
  //1-test that the return value of type array
  it("should return type array", function () {
    expect(Array.isArray(createArray(3))).toBe(true);
  });
  //2-test if we pass 2 it will return array of length 2 and test it includes 1
  it("should return array of length 2 and test it includes 1", function () {
    expect(createArray(2)).toEqual([0, 1]);
  });
  //3-test if we pass 3 it will return array of length 3 and test it doesn't include 3
  it("should return array of length 3 and test it doesn't include 3", function () {
    expect(createArray(3)).not.toContain(3);
  });
});

// suite Test random
describe("Test random", function () {
    //1-test that the return value is a number
    it("should return type number", function () {
        expect(typeof random(2, 9)).toBe("number");
    });
    //2-test if we pass 5,7 it will return a number >= 5 and <= 7
    it("should return a number >= 5 and <= 7", function () {
        expect(random(5, 7)).toBeGreaterThanOrEqual(5);
        expect(random(5, 7)).toBeLessThanOrEqual(7);
    });
    //3-test if we pass one parameter it will return NaN
    it("should return NaN if we pass one parameter", function () {
        expect(random(5)).toBeNaN();
    });
})