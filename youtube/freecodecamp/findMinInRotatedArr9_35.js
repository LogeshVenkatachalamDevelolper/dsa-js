const findMinInRotatedArr = (arr) => {
  let left = 0;
  let right = arr.length - 1;
  let smallestNumber = 0;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[right] <= arr[left]) {
      left = mid + 1;
      smallestNumber = arr[mid];
    } else {
      right = mid - 1;
      smallestNumber = arr[mid];
    }
  }
  return smallestNumber;
};

console.log(findMinInRotatedArr([4, 5, 5, 6, 1, 2, 3]));
