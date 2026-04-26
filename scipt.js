function getMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}console.log(getMax([1, 5, 3, 9, 2]));      
console.log(getMax([10, 20, 5, 7]));       
console.log(getMax([-3, -10, -1, -50]));  
console.log(getMax([100]));                