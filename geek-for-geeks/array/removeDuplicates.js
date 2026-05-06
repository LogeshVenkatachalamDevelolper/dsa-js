// const removeDuplicate = (numArr, way) => {
//   if (!Array.isArray(numArr)) {
//     return [];
//   }

//   if (numArr.length < 2) {
//     return numArr;
//   }

//   if (way === "set") {
//     return [...new Set(numArr)];
//   }

//   let pointer1 = 0;
//   let pointer2 = 1;

//   while (pointer2 < numArr.length) {
//     if (numArr[pointer1] === numArr[pointer2]) {
//       numArr[pointer1] = numArr[pointer2];
//       pointer1++;
//     }

//     pointer2++;
//   }

//   return numArr.slice(pointer1);
// };

// console.log(removeDuplicate([2, 3, 3, 2]));

function removeDuplicates(arr) {
  const n = arr.length;
  if (n <= 1) return n;

  // Start from the second element
  let idx = 1;
  for (let i = 1; i < n; i++) {
    if (arr[i] !== arr[i - 1]) {
      arr[idx++] = arr[i];
    }
  }

  return idx;
}

// Driver code
const arr = [1, 2, 2, 3, 4, 4, 4, 5, 5];
const newSize = removeDuplicates(arr);

console.log(arr.slice(0, newSize).join(" "));
