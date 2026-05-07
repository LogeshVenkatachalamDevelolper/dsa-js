export const reverseArray = (numArr, start = 0, end = numArr.length - 1) => {
  // console.log(start, end);
  let left = start;
  let right = end;

  while (left < right) {
    [numArr[left], numArr[right]] = [numArr[right], numArr[left]];

    left++;
    right--;
  }

  return numArr;
};

console.log("reverseArray ===>", reverseArray([1, 2, 3]));
