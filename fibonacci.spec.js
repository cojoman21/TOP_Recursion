import { fibs, fibsRec } from "./fibonacci";

describe("fibonacci", () => {
  test.skip("[fibs] fibonacci 0 is []", () => {
    expect(fibs(0)).toEqual([]);
  });

  test.skip("[fibs] fibonacci 1 is [0]", () => {
    expect(fibs(1)).toEqual([0]);
  });

  test.skip("[fibs] fibonacci 2 is [0,1]", () => {
    expect(fibs(2)).toEqual([0, 1]);
  });

  test.skip("[fibs] fibonacci 3 is [0,1,1]", () => {
    expect(fibs(3)).toEqual([0, 1, 1]);
  });

  test.skip("[fibs] fibonacci 8 sequence is [0, 1, 1, 2, 3, 5, 8, 13]", () => {
    expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });

  test("[fibsRec] fibonacci 0 is []", () => {
    expect(fibsRec(0)).toEqual([]);
  });

  test("[fibsRec] fibonacci 1 is [0]", () => {
    expect(fibsRec(1)).toEqual([0]);
  });

  test("[fibs] fibonacci 2 is [0,1]", () => {
    expect(fibsRec(2)).toEqual([0, 1]);
  });

  test("[fibs] fibonacci 3 is [0,1,1]", () => {
    expect(fibsRec(3)).toEqual([0, 1, 1]);
  });

  test("[fibsRec] fibonacci 8 sequence is [0, 1, 1, 2, 3, 5, 8, 13]", () => {
    expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });
});
