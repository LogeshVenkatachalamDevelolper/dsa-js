const leaderOfArray = (numArr) => {
  let max = numArr[numArr.length - 1];
  const res = [];
  res.unshift(max);
  for (let i = numArr.length - 2; i > -1; i--) {
    if (numArr[i] >= max) {
      max = numArr[i];
      res.unshift(numArr[i]);
    }
  }

  return res;
};

console.log("data ==>", leaderOfArray([16, 17, 4, 3, 5, 2]));
