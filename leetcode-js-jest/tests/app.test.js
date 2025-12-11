
const {getIndeces, findMedianSortedArrays} = require("../app");

describe("checking getIndeces function" , () => {
    test('general array', () => { 
        expect(getIndeces([2,3,7,5] , 9)).toEqual([0,2]);

    })
})

describe("testing findMedianSortedArrays functions" , ()=>{
    test("test example 1" , ()=>{
        let result = findMedianSortedArrays([1,2,3], [4]);
        expect(result).toBe(2.5)
    })

    test("test example 2" , ()=>{
        let result = findMedianSortedArrays([1,3], [4 , 2 , 5]);
        expect(result).toBe(3)
    })

    test("test example 3" , ()=>{
        let result = findMedianSortedArrays([1,3,7], [2 , 4,5,6]);
        expect(result).toBe(4)
    })
})