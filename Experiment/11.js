function buatSapa() {
    console.log("woii");
    return function () {
        console.log("Nani");
    };
}

const sapa = buatSapa();
console.log(typeof sapa);
sapa();
