function buatPesananW7 () {
    const nama = "variable_local";

return function () {
    function dalam () {
        console.log(nama);
    }
    dalam();
};
}
const alias = buatPesananW7();
alias();