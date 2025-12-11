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

// const x = getIndeces(nums , target);
// console.log(x);

let nums1 = [1,2];
let nums2 = [3,4];
let nums3 = [1,3];
let nums4 = [2];
// merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.

// findMedianSortedArrays function
var findMedianSortedArrays = function(nums1, nums2) {
  let merge = nums1.concat(nums2);
  merge = merge.sort(function(a,b) {return a-b});
  let flen = merge.length;
  let halfflen = Math.floor(flen/2);
  console.log(merge);
  console.log(flen , halfflen , (flen)%2);
  
  let median;
  if((flen)%2 === 0){
    median = (merge[halfflen-1] + merge[halfflen])/2
  } else {
    median = merge[halfflen]
  }
  return median
};

console.log(findMedianSortedArrays(nums1,nums2));


module.exports = {getIndeces , findMedianSortedArrays}
