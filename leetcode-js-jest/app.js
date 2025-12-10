// two sum
const nums = [2,7,11,15];
const target = 17;

function getIndeces (nums , target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const a = target - nums[i];
        if(map.has(a)){
            return [map.get(a) , i]
        }

        map.set(nums[i] , i);
    }
}

const x = getIndeces(nums , target);
console.log(x);

module.exports = {getIndeces}
