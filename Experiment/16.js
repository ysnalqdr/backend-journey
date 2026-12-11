function luar() {
    let rahasia = 42;      // <- baris ini

    return function dalam() {
        console.log(rahasia);
    };
}
const simpan = luar ();
simpan();