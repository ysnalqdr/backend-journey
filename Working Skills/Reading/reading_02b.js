// reading_02b.js
// Re-check untuk reading-02. Level 2, loop dengan break dan continue.
//
// JANGAN dijalankan sebelum menjawab pertanyaan di
// "Working Skills/Reading/02b_Simulasi Bensin.md".

const sudahMenjawab = false;   // ubah jadi true SETELAH menjawab

if (!sudahMenjawab) {
    console.log("STOP.");
    console.log("Jawab dulu pertanyaan di 02b_Simulasi Bensin.md.");
    console.log("Baru ubah sudahMenjawab jadi true.");
} else {

    // kode yang harus dibaca

    const bensinAwal = 12;
    const batasHemat = 5;

    let bensin = bensinAwal;
    let hariKehabisan = 0;
    let totalTerpakai = 0;

    for (let i = 1; i <= 5; i++) {
        const kebutuhan = i + 1;

        if (bensin <= 0) {
            break;
        }

        if (kebutuhan > bensin) {
            totalTerpakai += bensin;
            bensin = 0;
            hariKehabisan = i;
            continue;
        }

        bensin -= kebutuhan;
        totalTerpakai += kebutuhan;

        if (bensin < batasHemat) {
            console.log(`hari ${i}: bensin menipis, sisa ${bensin}`);
        }
    }

    console.log(`bensin akhir  : ${bensin}`);
    console.log(`total terpakai: ${totalTerpakai}`);
    console.log(`hari habis    : ${hariKehabisan}`);
}
