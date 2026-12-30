function buatSalam(pembuka) {
    return function (nama) {
        return pembuka + ", " + nama;
    };
}

const salam = buatSalam();
console.log(salam());
