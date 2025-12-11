
const {getIndeces} = require("../app");

describe("checking getIndeces function" , () => {
    test('general array', () => { 
        expect(getIndeces([2,3,7,5] , 9)).toEqual([0,2]);
        
    })
})