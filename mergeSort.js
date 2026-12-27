export const mergeSort = (arr) => {
  if (arr.length <= 1) return [...arr];

  const leftHalf = mergeSort(arr.slice(0, Math.floor(arr.length / 2)));
  const rightHalf = mergeSort(arr.slice(Math.floor(arr.length / 2)));

  const sorted = merge(leftHalf, rightHalf);
  return sorted;
};

const merge = (left, right) => {
  const sorted = [];

  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      sorted.push(left[i]);
      i++;
    } else {
      sorted.push(right[j]);
      j++;
    }
  }

  return [...sorted, ...left.slice(i), ...right.slice(j)];
};
