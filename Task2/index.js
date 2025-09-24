function MaxFirld(list) {
  let MaxS = list[0];
  let MaxE = list[0];
  let start = 0;
  let end = 0;
  let s1 = 0;

  for (let i = 1; i < list.length; i++) {
    if (MaxE > 0) {
      MaxE = MaxE + list[i];
    } else {
      MaxE = list[i];
      s1 = i;
    }

    if (MaxE > MaxS) {
      MaxS = MaxE;
      end = i;
      start = s1;
    }
  }
  const subarray = list.slice(start, end + 1);

  return {
    maxSum: MaxS,
    array: subarray,
    length: subarray.length,
  };
}

//MaxFirld([-2, 1, -3, 4, -1]);
//MaxFirld([-1, 2, 3, -2, 5, -3]);

console.log(
  "Độ dài: " +
    MaxFirld([-2, 1, -3, 4, -1]).length +
    "\nDãy con: [" +
    MaxFirld([-2, 1, -3, 4, -1]).array +
    "]\n"
);

console.log(
  "Độ dài: " +
    MaxFirld([-1, 2, 3, -2, 5, -3]).length +
    "\nDãy con: [" +
    MaxFirld([-1, 2, 3, -2, 5, -3]).array + "]\n"
);
