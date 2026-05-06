function printAlternates(numArr) {
  for (let i = 0; i < numArr.length; i = i + 2) {
    console.log(numArr[i]);
  }
}

printAlternates([1, 2, 3, 4]);
