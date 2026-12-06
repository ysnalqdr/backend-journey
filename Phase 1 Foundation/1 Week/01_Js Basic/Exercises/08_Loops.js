//!BELAJAR KONSEP 1: for

for (let i = 1; i <= 3; i++) {
    console.log(i);
}

//!BELAJAR KONSEP 2: variasi batas

for (let i = 1; i <= 4; i++) {
    console.log(i);
}

//!BELAJAR KONSEP 3: mundur

for (let i = 3; i >= 1; i--) {
    console.log(i);
}

//!BELAJAR KONSEP 4: langkah 2

for (let i = 0; i <= 6; i += 2) {
    console.log(i);
}

//!BELAJAR KONSEP 5: while

let j = 1;
while (j <= 3) {
    console.log(j);
    j++;
}

//!BELAJAR KONSEP 6: while yang tidak pernah jalan

let k = 10;
while (k < 5) {
    console.log(k);
    k++;
}

//!BELAJAR KONSEP 7: nested

for (let a = 1; a <= 2; a++) {
    for (let b = 1; b <= 2; b++) {
        console.log(a + "-" + b);
    }
}

//!BELAJAR KONSEP 8: break

for (let i = 1; i <= 10; i++) {
    if (i === 4) break;
    console.log(i);
}

//!BELAJAR KONSEP 9: continue

for (let i = 1; i <= 5; i++) {
    if (i === 3) continue;
    console.log(i);
}
