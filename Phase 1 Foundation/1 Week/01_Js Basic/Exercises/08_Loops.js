// 08_Loops.js
// Hari 4 - loop

// for

for (let i = 0; i < 3; i++) {
    console.log(i);
}

for (let i = 0; i < 3; i++) {
    console.log("kurang dari:", i);
}

for (let i = 0; i <= 3; i++) {
    console.log("kurang atau sama:", i);
}

for (let i = 3; i > 0; i--) {
    console.log("mundur:", i);
}

for (let i = 0; i < 6; i += 2) {
    console.log("langkah 2:", i);
}

let a = 0;

while (a < 3) {
    console.log("while:", a);
    a++;
}

let b = 10;

while (b < 5) {
    console.log("tidak pernah jalan");
}

let c = 3;

while (c) {
    console.log("truthy:", c);
    c--;
}

let d = 0;

do {
    console.log("do:", d);
    d++;
} while (d < 3);

let e = 10;

do {
    console.log("do tetap jalan sekali");
} while (e < 5);

for (let i = 0; i < 6; i++) {
    if (i === 3) {
        break;
    }
    console.log("break:", i);
}

for (let i = 0; i < 6; i++) {
    if (i === 3) {
        continue;
    }
    console.log("continue:", i);
}

let f = 0;

while (f < 5) {
    f++;
    if (f === 3) {
        continue;
    }
    console.log("while continue:", f);
}

for (let i = 1; i <= 2; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log("nested:", i + "-" + j);
    }
}

for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (j === 2) {
            break;
        }
        console.log("break dalam:", i + "-" + j);
    }
}

luar: for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (i === 2 && j === 2) {
            break luar;
        }
        console.log("label:", i + "-" + j);
    }
}

let total = 0;

for (let i = 1; i <= 5; i++) {
    total += i;
}

console.log("total 1 sampai 5:", total);

let hitung = 0;

for (let i = 0; i < 4; i++) {
    hitung++;
}

console.log("jumlah putaran:", hitung);
