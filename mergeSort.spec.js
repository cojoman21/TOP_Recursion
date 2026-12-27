import { mergeSort } from "./mergeSort";

describe("mergeSort", () => {
  test("empty array returns an empty array", () => {
    expect(mergeSort([])).toEqual([]);
  });
  test("array with single element returns the array", () => {
    expect(mergeSort([73])).toEqual([73]);
  });
  test("[1,2,3,4,5] is return the same", () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
  });
  test("[3, 2, 1, 13, 8, 5, 0, 1] is sorted [0, 1, 1, 2, 3, 5, 8, 13]", () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
      0, 1, 1, 2, 3, 5, 8, 13,
    ]);
  });
  test("[105, 79, 100, 110] is sorted [79, 100, 105, 110]", () => {
    expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
  });
});
