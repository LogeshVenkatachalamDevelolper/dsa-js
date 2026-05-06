const generateAllSubArray = (arr) => {
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j <= arr.length; j++) {
      res.push(arr.slice(i, j));
    }
  }
  return res;
};

console.log("generate all subarray ==>", generateAllSubArray([1, 2, 3]));
