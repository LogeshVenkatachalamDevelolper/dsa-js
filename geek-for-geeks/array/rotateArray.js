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

const rotateArray = (numArr, rotateTimes) => {
  reverseArray(numArr);
  // console.log(numArr);

  reverseArray(numArr, numArr.length - rotateTimes);
  // console.log(numArr);

  return numArr;
};

console.log(rotateArray([1, 2, 3], 3));
