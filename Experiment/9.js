function buatAkun (nama) {
    const profil = {
        nama: nama,
        status: "aktif"
    };
    return profil;
};
console.log(buatAkun("yasin"));