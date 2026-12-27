export const fibs = (n) => {
  if (n === 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  const fibSeq = [0, 1];
  for (let i = 2; i <= n; i++) {
    fibSeq.push(fibSeq[i - 1] + fibSeq[i - 2]);
  }

  return fibSeq;
};

export const fibsRec = (n) => {
  if (n === 0) return [];
  if (n === 1) return [0];
  if (n === 2) {
    return [0, 1];
  }

  const fibSeq = fibsRec(n - 1);
  const nextVal = fibSeq[fibSeq.length - 1] + fibSeq[fibSeq.length - 2];

  return [...fibSeq, nextVal];
};
