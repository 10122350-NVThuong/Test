function Binary_Search(list, target) {
  let start = 0;
  let end = list.length - 1;

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (list[mid] == target) {
      return mid + 1;
    } else if (list[mid] < target) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }
  return -1;
}

console.log(Binary_Search([1, 3, 5, 7], 7));
console.log(Binary_Search([3, 9, 11, 19, 33, 45], 7));
console.log(Binary_Search([3, 9, 11, 19, 33, 45], 11));
