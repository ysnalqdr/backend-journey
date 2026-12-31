// check_system.js
// Periksa kesehatan repo Backend Journey.
//
// Jalankan: node check_system.js
// Exit 1 kalau ada masalah kritis.

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = __dirname;
const errors = [];
const warnings = [];
const oks = [];

const ok = (m) => oks.push(m);
const warn = (m) => warnings.push(m);
const err = (m) => errors.push(m);

const read = (p) => {
    try {
        return fs.readFileSync(path.join(ROOT, p), "utf8");
    } catch {
        return "";
    }
};

const exists = (p) => fs.existsSync(path.join(ROOT, p));

// kumpulkan semua file dengan ekstensi tertentu
function walk(dir, ext, out = []) {
    let entries;
    try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
        return out;
    }
    for (const e of entries) {
        if (e.name === "node_modules" || e.name === ".git") continue;
        const full = path.join(dir, e.name);
        if (e.isDirectory()) {
            walk(full, ext, out);
        } else if (e.name.endsWith(ext)) {
            out.push(full);
        }
    }
    return out;
}

const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");

// ---------- 1. Semua file .js sintaks valid ----------
const jsFiles = walk(ROOT, ".js");
let syntaxBad = 0;
for (const f of jsFiles) {
    try {
        execSync(`node --check "${f}"`, { stdio: "pipe" });
    } catch {
        err(`sintaks rusak: ${rel(f)}`);
        syntaxBad++;
    }
}
if (syntaxBad === 0) ok(`sintaks: ${jsFiles.length} file .js valid`);

// ---------- 2. Penjaga anti-bocor ----------
// CATATAN 2026-12-06: 09_Challenge.js dikeluarkan dari daftar.
// Penjaga `sudahMenjawab` dibuat saat file itu masih berisi jawaban yang bisa
// tercetak. Sekarang formatnya memakai "// Jawaban:" di dalam blok — tidak ada
// output yang membocorkan jawaban, jadi penjaga tidak diperlukan lagi.
const GUARDS = {
    "Working Skills/Reading/reading_01.js": "sudahMenjawab",
    "Working Skills/Review/review_01.js": "sudahReview",
    "Working Skills/Debug/debug_01.js": "sudahLapor",
};

for (const [file, flag] of Object.entries(GUARDS)) {
    if (!exists(file)) {
        err(`hilang: ${file}`);
        continue;
    }
    const src = read(file);
    // CATATAN 2026-12-02: dulu pemeriksaan ini menuntut `= false;` — padahal learner
    // DIPERINTAH mengubahnya jadi `true` setelah selesai. Jadi menyelesaikan latihan
    // justru memicu error "penjaga hilang". Diuji saat debug-01 selesai.
    // Yang benar: penjaga harus ADA, nilainya boleh false (belum) atau true (selesai).
    const adaFalse = src.includes(`const ${flag} = false;`);
    const adaTrue = src.includes(`const ${flag} = true;`);
    if (!adaFalse && !adaTrue) {
        err(`penjaga hilang di ${path.basename(file)} (butuh ${flag})`);
    } else {
        ok(`penjaga aktif: ${path.basename(file)} (${adaTrue ? "selesai" : "belum"})`);
    }
}

// ---------- 3. File latihan punya kunci ----------
const LATIHAN = [
    ["Working Skills/Reading/01_Total Pembayaran.md", "Working Skills/Kunci/Reading 01.md"],
    ["Working Skills/Reading/02_Simulasi Stok.md", "Working Skills/Kunci/Reading 02.md"],
    ["Working Skills/Review/01_Kode Review.md", "Working Skills/Kunci/Review 01.md"],
    ["Working Skills/Docs/01_Cari Sendiri di MDN.md", "Working Skills/Kunci/Docs 01.md"],
    ["Working Skills/Debug/01_Stok Berkurang Dua Kali.md", "Working Skills/Kunci/Debug 01.md"],
];

for (const [soal, kunci] of LATIHAN) {
    if (!exists(soal)) {
        err(`soal hilang: ${soal}`);
    } else if (!exists(kunci)) {
        err(`kunci hilang untuk ${path.basename(soal)}`);
    } else {
        ok(`soal + kunci: ${path.basename(soal, ".md")}`);
    }
}

// ---------- 3b. Setiap re-check punya .md dan .js berpasangan ----------
{
    const rdir = path.join(ROOT, "Recheck");
    if (!fs.existsSync(rdir)) {
        err("folder Recheck/ tidak ada");
    } else {
        const names = fs.readdirSync(rdir).filter((f) => f.endsWith(".md") && f !== "README.md");
        const jsNames = fs.readdirSync(rdir).filter((f) => f.endsWith(".js"));
        const pairs = [];

        for (const md of names) {
            const base = md.replace(/\.md$/, "");
            const js = base + "_recheck.js";
            if (!jsNames.includes(js)) {
                err(`re-check ${md} tidak punya ${js}`);
            } else {
                pairs.push(base);
            }
        }

        if (pairs.length) {
            ok(`re-check: ${pairs.length} sesi lengkap (.md + .js)`);
        } else if (names.length === 0) {
            warn("belum ada sesi re-check");
        }
    }
}

// ---------- 4. Referensi file di dokumen tidak menggantung ----------
const FUTURE = new Set(["API-CONTRACT.md", "ONBOARDING.md"]);
const DOCS = ["README.md", "PLAN.md", "SKILLS.md", "Working Skills/README.md"];
const REF = /`([A-Za-z0-9_/.\- ]+\.(?:md|js|png))`/g;

const seen = new Set();
const missing = [];

for (const d of DOCS) {
    if (!exists(d)) continue;
    const src = read(d);
    let m;
    while ((m = REF.exec(src)) !== null) {
        let ref = m[1].trim();

        // buang awalan perintah: "node x.js", "python x.py", "git x"
        ref = ref.replace(/^(node|python3?|npx|git|npm)\s+/i, "").trim();

        if (seen.has(ref)) continue;
        if (ref.startsWith("NN_")) continue;
        if (/\bYYYY\b/.test(ref)) continue;
        if (FUTURE.has(path.basename(ref))) continue;
        seen.add(ref);

        if (exists(ref)) continue;
        const base = path.basename(ref);
        const found = walk(ROOT, path.extname(ref)).some((f) => path.basename(f) === base);
        if (!found) missing.push(`${ref} (dari ${d})`);
    }
}

if (missing.length) {
    missing.forEach((m) => warn(`referensi tidak ketemu: ${m}`));
} else {
    ok(`referensi dokumen: ${seen.size} file dirujuk, semua ada`);
}

// ---------- 5. Template tidak duplikat ----------
if (exists("_templates")) {
    err("_templates/ masih ada — template sudah dipindah ke Working Skills/Templates/");
} else {
    ok("template: satu lokasi saja");
}

// ---------- 6. SKILLS.md punya bagian Working Skills ----------
const skills = read("SKILLS.md");
if (!skills.includes("## Working Skills")) {
    err("SKILLS.md tidak punya bagian Working Skills");
} else {
    ok("SKILLS.md: bagian Working Skills ada");
}

// ---------- 7. Aturan tinggal di Docs/System/ATURAN.md sejak 2026-12-07 ----------
const readme = read("Docs/System/ATURAN.md");
if (!readme.includes("## Session Protocol")) {
    err("README.md tidak punya Session Protocol");
} else {
    ok("README.md: Session Protocol ada");
}

// ---------- 8. Bug log 9 kolom ----------
const catatanFiles = walk(path.join(ROOT, "Phase 1 Foundation"), ".md")
    .filter((f) => path.basename(f) === "Catatan.md");

for (const c of catatanFiles) {
    const src = fs.readFileSync(c, "utf8");
    if (!src.includes("## Bug log")) continue;
    const seg = src.split("## Bug log")[1].split("## Gate Log")[0];
    if (!seg.includes("Dugaan penyebab")) {
        err(`bug log ${path.basename(path.dirname(c))}: tidak ada kolom 'Dugaan penyebab'`);
    } else {
        ok(`bug log: ${path.basename(path.dirname(c))} format benar`);
    }
}

// ---------- 9. Explain back terisi ----------
for (const c of catatanFiles) {
    const src = fs.readFileSync(c, "utf8");
    if (!src.includes("## Explain back")) continue;
    const seg = src.split("## Explain back")[1].split("##")[0].trim();
    if (seg.startsWith("<") || seg.length < 20) {
        warn(`explain back kosong: ${path.basename(path.dirname(c))}`);
    } else {
        ok(`explain back terisi: ${path.basename(path.dirname(c))}`);
    }
}

// ---------- 10. Re-check jatuh tempo ----------
const today = new Date();
today.setHours(0, 0, 0, 0);

const rq = read("REVIEW_QUEUE.md");
const overdue = [];
let pending = 0;

for (const line of rq.split("\n")) {
    const m = line.match(
        /^\|\s*(.+?)\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|\s*\**(\d{4}-\d{2}-\d{2})\**\s*\|(.*)\|$/
    );
    if (!m) continue;
    const [, konsep, , due, rest] = m;
    if (konsep.trim().toLowerCase() === "concept") continue;

    const cells = rest.split("|");
    if (cells.length < 2) continue;
    if (cells[0].trim()) continue; // sudah direview

    pending++;
    const d = new Date(due + "T00:00:00");
    if (d < today) overdue.push(`${konsep.trim()} (jatuh tempo ${due})`);
}

if (overdue.length) {
    overdue.forEach((o) => warn(`re-check terlewat: ${o}`));
} else {
    ok(`review queue: ${pending} item menunggu, tidak ada yang terlewat`);
}

// ---------- 10b. Item antrean berbentuk daftar juga dipantau ----------
{
    const daftar = [];
    const reItem = /^\*\*(.+?)\*\*\s*·\s*(?:muncul\s*)?(\d{4}-\d{2}-\d{2})\s*→\s*jatuh tempo\s*(\d{4}-\d{2}-\d{2})/;

    for (const line of rq.split(/\r?\n/)) {
        const m = line.match(reItem);
        if (!m) continue;
        const [, konsep, muncul, due] = m;
        // lewati kalau baris itu sudah menyebut PASS
        if (/PASS/i.test(line)) continue;
        const d = new Date(due + "T00:00:00");
        if (d < today) {
            daftar.push(`${konsep.trim()} (jatuh tempo ${due})`);
        }
    }

    if (daftar.length) {
        daftar.forEach((o) => warn(`re-check terlewat: ${o}`));
    } else {
        ok("antrean daftar: tidak ada yang terlewat");
    }
}

// ---------- 11. Setiap .js latihan punya .md pendamping ----------
// CATATAN 2026-12-01: dulu pemeriksaan ini hanya menanyakan "ada .md apa pun di folder
// ini?". Akibatnya satu README.md membuat SEMUA .js di folder itu dianggap punya
// pendamping. Diuji: `Working Skills/Debug/tanpa_md.js` tidak tertangkap.
//
// Konvensi nama yang sebenarnya: nomor yang dicocokkan, bukan nama.
//   debug_01.js              <-> 01_Stok Berkurang Dua Kali.md
//   pattern_drill_03.js      <-> 03_Hasil.md
//   reading_01.js            <-> 01_Total Pembayaran.md
// Jadi: ambil nomor dari nama .js, cari .md yang diawali nomor itu.
const wsDir = path.join(ROOT, "Working Skills");
if (fs.existsSync(wsDir)) {
    const orphans = [];
    for (const js of walk(wsDir, ".js")) {
        const dir = path.dirname(js);
        const base = path.basename(js, ".js");
        const isi = fs.readdirSync(dir);
        const md = isi.filter((f) => f.toLowerCase().endsWith(".md"));

        // nomor di nama file: debug_01 -> 01, pattern_drill_03 -> 03
        const nomor = (base.match(/(\d+)/) || [])[1];
        const adaPasanganNomor = nomor
            ? md.some((f) => f.startsWith(nomor + "_") || f.startsWith(nomor + " "))
            : false;
        // nama sama persis juga diterima
        const adaPasanganNama = md.some((f) => f.toLowerCase() === (base + ".md").toLowerCase());
        // README.md hanya mewakili kalau file ini satu-satunya .js di folder
        const hanyaSatu = isi.filter((f) => f.endsWith(".js")).length === 1;
        const adaReadme = md.some((f) => f.toLowerCase() === "readme.md");

        if (!adaPasanganNomor && !adaPasanganNama && !(hanyaSatu && adaReadme)) {
            orphans.push(rel(js) + " (butuh " + (nomor ? nomor + "_*.md" : base + ".md") + ")");
        }
    }
    if (orphans.length) {
        orphans.forEach((o) => err(`file .js tanpa .md pendamping: ${o}`));
    } else {
        ok("working skills: setiap .js punya .md");
    }
}

// ---------- 12. Jumlah aturan README ----------
// CATATAN 2026-12-04: learner meminta aturan DIBEKUKAN di 63. Sebelumnya pemeriksaan ini
// hanya memastikan jumlahnya >= 30 — jadi menambah aturan ke-64 lolos tanpa peringatan.
// "Beku" yang tidak ditegakkan sama saja dengan tulisan.
// Aturan baru sekarang harus lewat Docs/System/IMPROVEMENTS.md dulu.
const BATAS_ATURAN = 63;
const mainRules = (readme.match(/^\d+\. /gm) || []).length;
const subRules = (readme.match(/^\d+[a-g]\. /gm) || []).length;
if (mainRules < 30) {
    warn(`aturan README hanya ${mainRules}, seharusnya ≥ 30`);
} else if (mainRules > BATAS_ATURAN) {
    warn(`aturan README ${mainRules}, melewati batas ${BATAS_ATURAN}. ` +
        `Aturan baru harus lewat Docs/System/IMPROVEMENTS.md dulu (3× baru naik).`);
} else {
    ok(`aturan README: ${mainRules} utama + ${subRules} sub = ${mainRules + subRules} ` +
        `(batas ${BATAS_ATURAN})`);
}

// ---------- 13. Gate log ada isinya ----------
// CATATAN 2026-12-29: dulu file tanpa "## Gate Log" dilewati tanpa suara.
// Akibatnya 02_Function Scope lulus 8 konsep dengan 0 entri Gate Log — aturan 22
// dilanggar berhari-hari dan check_system.js tidak pernah berbunyi.
// Sekarang: topik yang sudah punya konsep dicentang wajib punya Gate Log.
for (const c of catatanFiles) {
    const src = fs.readFileSync(c, "utf8");

    if (!src.includes("## Gate Log")) {
        const adaKonsep = (src.match(/^- \[[x]\] Konsep/gm) || []).length;
        if (adaKonsep > 0) {
            warn(`gate log hilang: ${path.basename(path.dirname(c))} — ${adaKonsep} konsep selesai tanpa Gate Log (aturan 22)`);
        }
        continue;
    }

    // CATATAN 2026-12-30: dulu tabel dihitung dari SELURUH file, bukan dari
    // dalam "## Gate Log". Akibatnya 02_Function Scope dilaporkan "41 entri"
    // padahal Gate Log-nya 20 — 21 baris tabel lain ikut terhitung.
    // Sekarang hanya bagian setelah "## Gate Log" yang dihitung.
    const seg = src.split("## Gate Log")[1] || "";
    const tabel = (seg.match(/^\|\s*\d+\s*\|/gm) || []).length;
    const daftar = (seg.match(/^\*\*#\d+\*\*/gm) || []).length;
    const n = Math.max(tabel, daftar);

    if (n === 0) {
        warn(`gate log kosong: ${path.basename(path.dirname(c))}`);
    } else {
        ok(`gate log: ${n} entri`);
    }
}

// ---------- 14. Commit 7 hari terakhir ----------
let commitCount = 0;
try {
    const out = execSync("git log --oneline --since=\"7 days ago\"", {
        cwd: ROOT,
        encoding: "utf8",
        stdio: "pipe",
    });
    commitCount = out.split("\n").filter((l) => l.trim()).length;
} catch {
    commitCount = 0;
}

if (commitCount === 0) {
    warn("tidak ada commit dalam 7 hari terakhir");
} else {
    ok(`commit 7 hari terakhir: ${commitCount}`);
}

// ---------- 15. Working tree bersih ----------
let dirty = "";
try {
    dirty = execSync("git status --porcelain", {
        cwd: ROOT,
        encoding: "utf8",
        stdio: "pipe",
    }).trim();
} catch {
    dirty = "";
}

if (dirty) {
    const n = dirty.split("\n").length;
    warn(`working tree belum bersih (${n} file)`);
} else {
    ok("working tree bersih");
}

// ---------- 16. Tabel markdown ----------
{
    const isRow = (l) => l.trim().startsWith("|") && l.trim().endsWith("|");
    const isSep = (l) => /^\|[\s:|-]+\|$/.test(l.trim()) && l.includes("-");
    const isFence = (l) => /^\s*(```|~~~)/.test(l);

    // hitung kolom, hormati pipe yang di-escape (\|)
    const ncol = (line) => {
        let s = line.trim();
        if (s.startsWith("|")) s = s.slice(1);
        if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
        let n = 1;
        for (let i = 0; i < s.length; i++) {
            if (s[i] === "\\" && s[i + 1] === "|") {
                i++;
                continue;
            }
            if (s[i] === "|") n++;
        }
        return n;
    };

    const badCols = [];
    const tooWide = [];
    let tableCount = 0;

    for (const f of walk(ROOT, ".md")) {
        const lines = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n").split("\n");
        let fence = false;
        let i = 0;

        while (i < lines.length) {
            if (isFence(lines[i])) {
                fence = !fence;
                i++;
                continue;
            }
            if (fence) {
                i++;
                continue;
            }

            if (isRow(lines[i])) {
                const block = [];
                const at = i + 1;
                while (i < lines.length && isRow(lines[i])) {
                    block.push(lines[i]);
                    i++;
                }
                if (block.length < 2 || !isSep(block[1])) continue;

                tableCount++;
                const want = ncol(block[0]);
                block.forEach((row, k) => {
                    const got = ncol(row);
                    if (got !== want) {
                        badCols.push(`${rel(f)}:${at + k} kolom ${got} vs ${want}`);
                    }
                });

                const w = Math.max(...block.map((l) => l.length));
                if (w > 100) tooWide.push(`${rel(f)}:${at} (${w} char)`);
            } else {
                i++;
            }
        }
    }

    if (badCols.length) {
        badCols.slice(0, 5).forEach((b) => err(`tabel tidak konsisten: ${b}`));
    } else {
        ok(`tabel markdown: ${tableCount} tabel, kolom konsisten`);
    }

    if (tooWide.length) {
        tooWide.slice(0, 3).forEach((t) => warn(`tabel terlalu lebar: ${t}`));
        if (tooWide.length > 3) warn(`... dan ${tooWide.length - 3} tabel lebar lainnya`);
    } else {
        ok("tabel: semua muat di lebar editor");
    }
}

// ---------- 17. Tidak ada pemisah ==== di file latihan ----------
{
    const bad = [];
    // Aturan #26 berlaku untuk file latihan dan re-check, bukan dokumentasi markdown
    // (markdown pakai --- sebagai garis bagian, itu standar).
    const targets = [...walk(ROOT, ".js")].filter((f) => {
        const r = rel(f);
        if (r.startsWith("Documents/")) return false;
        if (r.startsWith("check_system") || r.startsWith("format_tables") ||
            r.startsWith("verify_tables") || r.startsWith("working_skills")) return false;
        return true;
    });

    for (const f of targets) {
        const lines = fs.readFileSync(f, "utf8").split(/\r?\n/);
        lines.forEach((line, i) => {
            // garis pemisah di dalam file .js: 3+ karakter = - * _ berdiri sendiri
            if (/^\s*\/\/\s*[=\-*_]{3,}\s*$/.test(line)) {
                bad.push(`${rel(f)}:${i + 1}`);
            }
        });
    }

    if (bad.length) {
        bad.slice(0, 5).forEach((b) => err(`garis pemisah dilarang: ${b}`));
        if (bad.length > 5) err(`... dan ${bad.length - 5} lainnya`);
    } else {
        ok("tidak ada garis pemisah ==== di file .js");
    }
}

// ---------- 18. Pertanyaan tidak membocorkan jawaban ----------
{
    // Aturan 27b. Berlaku untuk file soal di Working Skills dan Recheck.
    // Yang dicari: kalimat tanya yang menyebut nilai salah, perbandingan,
    // atau pertanyaan ya/tidak pada hal yang sedang diuji.
    const POLA = [
        [/kenapa bukan/i, "bocor negatif (kenapa bukan)"],
        [/mengapa bukan/i, "bocor negatif (mengapa bukan)"],
        [/kenapa tidak (sampai|masuk|jalan|tercetak|error)/i, "bocor negatif (kenapa tidak)"],
        [/kenapa beda|kenapa berbeda|mengapa berbeda/i, "bocor perbandingan"],
        [/apakah (kode ini |program ini )?(error|salah|jalan)/i, "bocor ya atau tidak"],
        [/apakah sesuai (keinginan|harapan)/i, "bocor ya atau tidak"],
    ];

    const soalDirs = ["Working Skills/Reading", "Working Skills/Review", "Working Skills/Docs", "Working Skills/Debug", "Recheck"];
    const temuan = [];

    for (const d of soalDirs) {
        const dir = path.join(ROOT, d);
        if (!fs.existsSync(dir)) continue;
        for (const f of fs.readdirSync(dir)) {
            if (!f.endsWith(".md") || f === "README.md") continue;
            const p = path.join(dir, f);
            const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
            lines.forEach((line, i) => {
                // lewati baris yang menandai kesalahan dengan sengaja (koreksi)
                if (/koreksi|salah:|contoh salah|dilarang/i.test(line)) return;
                for (const [re, label] of POLA) {
                    if (re.test(line)) temuan.push(`${d}/${f}:${i + 1} ${label}`);
                }
            });
        }
    }

    if (temuan.length) {
        temuan.slice(0, 6).forEach((t) => warn(`pertanyaan bocor: ${t}`));
        if (temuan.length > 6) warn(`... dan ${temuan.length - 6} lainnya`);
    } else {
        ok("pertanyaan bebas bocoran (aturan 27b)");
    }
}

// ---------- 19. Setiap jawaban punya catatan keyakinan ----------
{
    // Aturan 40. Entri Gate Log baru wajib menyebut yakin atau ragu.
    const c = path.join(ROOT, "Phase 1 Foundation/1 Week/01_Js Basic/Catatan.md");
    const src = fs.readFileSync(c, "utf8");
    const blok = src.split("## Gate Log")[1] || "";
    const entri = blok.split(/\*\*#\d+\*\*/).slice(1);

    // hanya periksa entri setelah aturan 40 berlaku (2026-11-14 ke atas)
    const baru = entri.filter((e) => /2026-11-1[4-9]|2026-1[2]-\d\d/.test(e.slice(0, 300)));
    const tanpaKeyakinan = baru.filter((e) => !/yakin|ragu/i.test(e.slice(0, 400)));

    if (baru.length === 0) {
        ok("keyakinan: belum ada entri baru setelah aturan 40");
    } else if (tanpaKeyakinan.length) {
        warn(`keyakinan belum dicatat di ${tanpaKeyakinan.length} entri Gate Log baru`);
    } else {
        ok(`keyakinan tercatat di ${baru.length} entri Gate Log baru`);
    }
}

// ---------- 20. Antrean re-check memakai interval yang benar ----------
{
    const isi = read("REVIEW_QUEUE.md");
    const daftar = [];
    const reItem = /^\*\*(.+?)\*\*\s*·\s*(?:muncul\s*)?(\d{4}-\d{2}-\d{2})\s*→\s*(?:jatuh tempo\s*)?(\d{4}-\d{2}-\d{2})/;

    for (const line of isi.split(/\r?\n/)) {
        const m = line.match(reItem);
        if (!m) continue;
        const [, konsep, muncul, due] = m;
        const selisih = Math.round(
            (new Date(due + "T00:00:00") - new Date(muncul + "T00:00:00")) / 86400000
        );
        if (selisih < 1 || selisih > 14) {
            daftar.push(`${konsep.trim()} (${selisih} hari)`);
        }
    }

    if (daftar.length) {
        daftar.forEach((d) => warn(`interval re-check di luar 1-14 hari: ${d}`));
    } else {
        ok("interval re-check dalam rentang 1-14 hari");
    }
}

// ---------- 21. Working Skills ditagih setiap sesi ----------
{
    // Aturan 41. Status dibaca dari Working Skills/status.json.
    const f = path.join(ROOT, "Working Skills/status.json");

    if (!fs.existsSync(f)) {
        err("Working Skills/status.json tidak ada");
    } else {
        const data = JSON.parse(fs.readFileSync(f, "utf8"));
        const semua = data.blok || [];
        const belum = semua.filter((b) => b.status === "belum");
        const sedang = semua.filter((b) => b.status === "sedang");
        const selesai = semua.filter((b) => b.status === "selesai");

        // setiap blok wajib punya soal dan kunci yang benar-benar ada
        const hilang = [];
        for (const b of semua) {
            if (!fs.existsSync(path.join(ROOT, b.soal))) hilang.push(b.id + " soal");
            if (!fs.existsSync(path.join(ROOT, b.kunci))) hilang.push(b.id + " kunci");
        }

        // CATATAN 2026-12-04: dulu pemeriksaan ini berhenti di "semua selesai" dan
        // menganggap beres. Padahal "selesai" cuma berarti pernah dikerjakan sekali.
        // reading-01 sudah 19 hari tidak disentuh dan tidak ada yang memberi tahu.
        // Sekarang blok selesai yang lewat tanggal re-check dihitung sebagai peringatan.
        const hariIni = new Date();
        hariIni.setHours(0, 0, 0, 0);
        const telat = selesai
            .filter((b) => b.recheck_berikut)
            .map((b) => {
                const t = new Date(b.recheck_berikut + "T00:00:00");
                return { ...b, lewat: Math.round((hariIni - t) / 86400000) };
            })
            .filter((b) => b.lewat >= 0)
            .sort((a, b) => b.lewat - a.lewat);

        if (hilang.length) {
            hilang.forEach((h) => err(`Working Skills: file hilang (${h})`));
        } else if (selesai.length === 0) {
            warn(`Working Skills: 0 dari ${semua.length} blok pernah dikerjakan. Jalankan node working_skills.js`);
        } else if (belum.length || sedang.length) {
            warn(`Working Skills: ${belum.length + sedang.length} blok menunggu, ${selesai.length} selesai`);
        } else if (telat.length) {
            warn(`Working Skills: ${telat.length} blok lewat re-check ` +
                `(paling lama: ${telat[0].id}, ${telat[0].lewat} hari). ` +
                `Uji ulang dengan soal berbeda.`);
            ok(`Working Skills: ${selesai.length} dari ${semua.length} blok selesai`);
        } else {
            ok(`Working Skills: ${selesai.length} dari ${semua.length} blok selesai, ` +
                `semua re-check dalam tanggal`);
        }

        // blok yang tertunda lebih dari 7 hari
        const kini = new Date();
        kini.setHours(0, 0, 0, 0);
        const tertunda = semua
            .filter((b) => b.status !== "selesai" && b.terakhir)
            .map((b) => ({
                nama: b.nama,
                umur: Math.round((kini - new Date(b.terakhir + "T00:00:00")) / 86400000),
            }))
            .filter((b) => b.umur > 7);

        if (tertunda.length) {
            tertunda.forEach((b) => warn(`Working Skills tertunda ${b.umur} hari: ${b.nama}`));
        }
    }
}


// ---------- 22. Pattern drill utuh dan kuncinya sah ----------
{
    const f = "Working Skills/Pattern Drill/pattern_drill_01.js";
    if (!exists(f)) {
        warn("pattern drill 01 belum ada");
    } else {
        const src = read(f);
        const nPotongan = (src.match(/^\s{4}\/\/ \d+$/gm) || []).length;
        const kunciBlok = src.split("const kunci = [")[1] || "";
        const kunciIsi = kunciBlok.split("];")[0] || "";
        const nKunci = (kunciIsi.match(/^\s*\d+,/gm) || []).length;
        const nJawab = ((src.split("const jawab = [")[1] || "").split("];")[0].match(/null,/g) || []).length;

        const sah = (kunciIsi.match(/^\s*(\d+),/gm) || []).map((m) => parseInt(m, 10));
        const diLuar = sah.filter((v) => v < 0 || v > 7);

        if (nPotongan !== 20) warn(`pattern drill: ${nPotongan} potongan, seharusnya 20`);
        else if (nKunci !== 20) warn(`pattern drill: ${nKunci} kunci, seharusnya 20`);
        else if (nJawab !== 20) warn(`pattern drill: ${nJawab} slot jawab, seharusnya 20`);
        else if (diLuar.length) warn(`pattern drill: kunci di luar 0-7: ${diLuar.join(",")}`);
        else ok(`pattern drill utuh: 20 potongan, 20 kunci, kunci sah 0-7`);
    }
}

// ---------- 23. Level VERIFY dan EXPLAIN ada ----------
{
    const enam = ["EASY", "MEDIUM", "HARD", "WRITE", "VERIFY", "EXPLAIN"];
    const files = walk(path.join(ROOT, "Phase 1 Foundation"), ".js")
        .filter((f) => f.includes("Exercises") && /^\d\d_/.test(path.basename(f)));

    // Penanda level: "//!GERBANG: EASY" (format 2026-12-06).
    // Format lama "=== EASY ===" masih diterima supaya file yang belum
    // dimigrasi tidak langsung dianggap gagal.
    const punyaLevel = (src, lv) =>
        src.includes(`//!GERBANG: ${lv}`) || src.includes(`=== ${lv} ===`);

    const lengkap = files.filter((f) => {
        const src = fs.readFileSync(f, "utf8");
        return enam.every((lv) => punyaLevel(src, lv));
    });

    if (lengkap.length === 0) {
        warn("belum ada file latihan dengan enam level (aturan 45)");
    } else {
        ok(`enam level: ${lengkap.length} file (${lengkap.map((f) => path.basename(f)).join(", ")})`);
    }
}

// ---------- 24. Semua blok Working Skills punya file soal ----------
{
    const d = JSON.parse(read("Working Skills/status.json"));
    const hilang = d.blok.filter((b) => !exists(b.soal));
    const kunciHilang = d.blok.filter((b) => b.kunci && !exists(b.kunci));

    if (hilang.length) {
        hilang.forEach((b) => err(`blok ${b.id}: file soal tidak ada (${b.soal})`));
    } else if (kunciHilang.length) {
        kunciHilang.forEach((b) => err(`blok ${b.id}: file kunci tidak ada (${b.kunci})`));
    } else {
        ok(`blok Working Skills: ${d.blok.length} blok, semua file ada`);
    }
}


// ---------- 25. File latihan yang error harus bertanda SENGAJA-ERROR ----------
{
    const dir = "Phase 1 Foundation/1 Week/01_Js Basic/Exercises";
    const files = fs.existsSync(path.join(ROOT, dir))
        ? fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".js"))
        : [];

    const gagalTakBertanda = [];
    const bertanda = [];

    for (const f of files) {
        const full = path.join(ROOT, dir, f);
        const src = fs.readFileSync(full, "utf8");
        const bertandaError = src.includes("SENGAJA-ERROR");

        let error = false;
        try {
            execSync(`node "${full}"`, {
                timeout: 15000,
                stdio: ["ignore", "ignore", "ignore"],
            });
        } catch {
            error = true;
        }

        if (error && !bertandaError) gagalTakBertanda.push(f);
        if (error && bertandaError) bertanda.push(f);
    }

    if (gagalTakBertanda.length) {
        gagalTakBertanda.forEach((f) =>
            warn(`${f} error saat dijalankan tanpa tanda SENGAJA-ERROR`));
    } else {
        ok(`file latihan: ${files.length} file, ${bertanda.length} sengaja error dan bertanda`);
    }
}


// ---------- 26. Setiap level VERIFY punya jawaban dan kunci ----------
{
    const dir = "Phase 1 Foundation/1 Week/01_Js Basic/Exercises";
    const files = fs.existsSync(path.join(ROOT, dir))
        ? fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".js"))
        : [];

    const bermasalah = [];
    let diperiksa = 0;

    for (const f of files) {
        const src = fs.readFileSync(path.join(ROOT, dir, f), "utf8");
        if (!src.includes("//!GERBANG: VERIFY") && !src.includes("=== VERIFY ===")) continue;
        diperiksa++;

        // blok VERIFY: dari penanda VERIFY sampai penanda EXPLAIN
        const potong = (penanda) => {
            const i = src.indexOf(penanda);
            return i < 0 ? -1 : i;
        };
        const awalV = src.includes("//!GERBANG: VERIFY")
            ? potong("//!GERBANG: VERIFY")
            : potong("=== VERIFY ===");
        const akhirV = src.includes("//!GERBANG: EXPLAIN")
            ? potong("//!GERBANG: EXPLAIN")
            : (src.includes("=== EXPLAIN ===") ? potong("=== EXPLAIN ===") : src.length);
        const blokVerify = src.slice(awalV, akhirV);

        // harus ada kode yang bisa dijalankan (console.log atau periksa)
        if (!/console\.log\(|periksa\(/.test(blokVerify)) {
            bermasalah.push(`${f}: VERIFY tanpa kode yang dijalankan`);
        }
        // KUNCI tidak boleh null. Jawaban learner boleh null — itu justru
        // yang diharapkan: latihan dikerjakan, bukan dibaca.
        // Periksa argumen ketiga periksa(...), yaitu kuncinya.
        const panggilan = blokVerify.match(/periksa\([^)]*\)/g) || [];
        const kunciNull = panggilan.filter((p) => {
            const arg = p.split(",").slice(2, 3).join(",").trim();
            return /^null/.test(arg) || arg === "";
        });
        if (panggilan.length > 0 && kunciNull.length === panggilan.length) {
            bermasalah.push(`${f}: VERIFY tanpa kunci`);
        }
    }

    if (diperiksa === 0) {
        warn("belum ada level VERIFY di file latihan");
    } else if (bermasalah.length) {
        bermasalah.forEach((m) => warn(m));
    } else {
        ok(`level VERIFY: ${diperiksa} file, semua ada jawaban dan penjaga`);
    }
}

// ---------- 27. Setiap level EXPLAIN punya tugas ----------
// CATATAN 2026-12-06: dulu pemeriksaan ini menuntut baris
//   // Tulis komentarmu di Working Skills/Review/XX.md
// Learner menolak: "buat apa aku tanya? ribet beda file". Tugasnya sudah ada
// di file .js itu sendiri — penunjuk ke file lain hanya menyuruh pindah tempat.
//
// Sekarang yang diperiksa: blok EXPLAIN punya daftar tugas bernomor.
{
    const dirs = [
        "Phase 1 Foundation/1 Week/01_Js Basic/Exercises",
        "Phase 1 Foundation/1 Week/02_Function Scope/Exercises",
    ];

    const hilang = [];
    let diperiksa = 0;

    for (const dir of dirs) {
        const full = path.join(ROOT, dir);
        if (!fs.existsSync(full)) continue;
        for (const f of fs.readdirSync(full).filter((x) => x.endsWith(".js"))) {
            const src = fs.readFileSync(path.join(full, f), "utf8");
            const i = src.indexOf("//!GERBANG: EXPLAIN");
            if (i < 0) continue;
            diperiksa++;

            const blok = src.slice(i);
            // harus ada "Tugas:" dan minimal dua butir bernomor
            const adaTugas = /\/\/\s*Tugas:/.test(blok);
            const butir = (blok.match(/^\/\/\s*\d+\.\s+\S/gm) || []).length;
            if (!adaTugas || butir < 2) {
                hilang.push(`${f}: EXPLAIN tanpa daftar tugas (${butir} butir)`);
            }
        }
    }

    if (diperiksa === 0) {
        warn("belum ada level EXPLAIN di file latihan");
    } else if (hilang.length) {
        hilang.forEach((h) => warn(h));
    } else {
        ok(`level EXPLAIN: ${diperiksa} file, semua punya daftar tugas`);
    }
}

// ---------- 28. Nomor aturan README berurutan ----------
{
    // CATATAN 2026-12-01: dulu regex-nya /^(\d+)\. \*\*/gm — hanya menangkap aturan
    // yang tebalnya pakai **. Aturan #17 tidak pakai **, jadi dilewati dan memicu
    // peringatan palsu "lompat #16 lalu #18". Sekarang ** tidak lagi diwajibkan.
    const nos = [...readme.matchAll(/^(\d+)\. /gm)].map((m) => parseInt(m[1], 10));
    let masalah = null;

    // CATATAN 2026-12-01: dulu hanya memeriksa nomor yang TURUN (nos[i] < nos[i-1]).
    // Akibatnya nomor GANDA (29, 29) dan nomor LOMPAT (29, 31) lolos tanpa peringatan.
    // Sekarang diperiksa tiga hal: turun, ganda, dan lompat.
    for (let i = 1; i < nos.length; i++) {
        if (nos[i] === nos[i - 1]) {
            masalah = `nomor ganda: #${nos[i]} muncul dua kali`;
            break;
        }
        if (nos[i] < nos[i - 1]) {
            masalah = `nomor turun: #${nos[i - 1]} lalu #${nos[i]}`;
            break;
        }
        if (nos[i] !== nos[i - 1] + 1) {
            masalah = `nomor lompat: #${nos[i - 1]} lalu #${nos[i]}`;
            break;
        }
    }

    if (masalah) warn(`nomor aturan README tidak berurutan: ${masalah}`);
    else ok(`nomor aturan README berurutan (${nos.length} aturan bernomor)`);
}


// ---------- 29. Utang terbuka dilaporkan setiap sesi ----------
{
    const src = read("REVIEW_QUEUE.md");
    const blok = (src.split("## Terbuka")[1] || "").split("## Selesai")[0];

    // baris tabel: | Item | Jenis | Muncul | Jatuh tempo | Status |
    const baris = blok
        .split("\n")
        .filter((l) => l.trim().startsWith("|"))
        .map((l) => l.split("|").map((c) => c.trim()))
        .filter((c) => c.length >= 6)
        .filter((c) => c[1] && c[1] !== "Item" && !/^-+$/.test(c[1]));

    const hari = new Date();
    hari.setHours(0, 0, 0, 0);

    const mendesak = baris.filter((c) => {
        const m = (c[4] || "").match(/(\d{4}-\d{2}-\d{2})/);
        if (!m) return false;
        const t = new Date(m[1]);
        t.setHours(0, 0, 0, 0);
        return t <= hari;
    });

    if (baris.length === 0) {
        ok("utang: tidak ada yang terbuka");
    } else if (mendesak.length) {
        mendesak.forEach((c) => warn("utang jatuh tempo: " + c[1]));
        ok("utang: " + baris.length + " terbuka, " + mendesak.length + " jatuh tempo");
    } else {
        ok("utang: " + baris.length + " terbuka, tidak ada yang jatuh tempo");
    }
}

// ---------- 30. Jumlah commit hari ini tidak melewati alarm ----------
{
    // Ambil semua tanggal commit, filter di JS.
    // Catatan 2026-11-18: `git log --since=<hari ini>` mengembalikan kosong
    // di Windows, jadi cara itu tidak bisa dipakai.
    let log = "";
    try {
        log = execSync("git log --date=format:%Y-%m-%d --pretty=format:%ad", {
            encoding: "utf8",
        });
    } catch {
        log = "";
    }

    const hariIni = new Date().toLocaleDateString("en-CA");
    const n = log.trim() ? log.trim().split("\n").filter((d) => d === hariIni).length : 0;

    // Aturan #52 (diganti 2026-11-25): satu artefak satu commit, standar 5 artefak sehari.
    // Alarm bukan pada jumlah commit, tapi pada commit yang tidak sepadan dengan artefak.
    // Di atas 12 commit sehari hampir pasti ada artefak yang dipecah tanpa alasan.
    if (n > 12) {
        warn("commit hari ini: " + n + " (alarm > 12, aturan 52 — artefak dipecah?)");
    } else if (n > 0 && n < 3) {
        warn("commit hari ini: " + n + " (di bawah 3, aturan 53 — tulis alasannya di TRAIN_LOG)");
    } else {
        ok("commit hari ini: " + n + ", wajar");
    }
}

// ---------- 30b. Rasio baris kode dan catatan ----------
// Ditambahkan 2026-12-30. Sistem menagih catatan (Gate Log, bug log, explain
// back, re-check) tapi tidak pernah menagih KODE. Hasilnya 7 hari terakhir:
// 309 baris .js vs 3.346 baris .md — rasio 10,8x. Pemeriksaan ini membalik
// insentifnya: kalau catatan jauh melebihi kode, sistem yang berbunyi.
{
    let out = "";
    try {
        out = execSync("git log --since=7.days --numstat --format=", {
            cwd: ROOT,
            encoding: "utf8",
        });
    } catch {
        out = "";
    }

    let js = 0;
    let md = 0;
    for (const line of out.split("\n")) {
        const p = line.split("\t");
        if (p.length !== 3) continue;
        const n = parseInt(p[0], 10);
        if (Number.isNaN(n)) continue;
        if (p[2].endsWith(".js")) js += n;
        else if (p[2].endsWith(".md")) md += n;
    }

    if (js + md === 0) {
        ok("rasio kode: belum ada perubahan 7 hari terakhir");
    } else {
        const rasio = js === 0 ? Infinity : md / js;
        const teks = "rasio 7 hari: .js " + js + " baris, .md " + md + " baris";
        if (rasio > 2) {
            const kali = rasio === Infinity ? "tanpa kode" : rasio.toFixed(1) + "x";
            warn(teks + " — " + kali + " catatan. Kode dulu, catat kemudian.");
        } else {
            ok(teks + " — " + rasio.toFixed(1) + "x, wajar");
        }
    }
}

// ---------- 30c. Blok selesai wajib punya jawaban tertulis ----------
// Ditambahkan 2026-12-31. `working_skills.js --selesai` hanya mengubah
// status.json — tidak memeriksa apakah jawaban learner ada di file. Akibatnya
// reading-02 dan reading-03 berstatus "selesai" tanpa jawaban tertulis;
// jawabannya hanya ada di obrolan dan di TRAIN_LOG.
//
// Bukti jawaban yang sah: salah satu dari
//   - file <nomor>_Hasil.md di folder blok
//   - penanda jawaban di file soal ("Jawaban learner", "Jawabanku",
//     "Komentarku", "Jawaban 2026", "Hasil 2026", "Re-check 2026",
//     "Catatan proses")
{
    const f = "Working Skills/status.json";
    if (exists(f)) {
        const data = JSON.parse(read(f));
        const selesai = (data.blok || []).filter((b) => b.status === "selesai");
        const penanda = [
            "Jawaban learner", "Jawabanku", "Komentarku",
            "Jawaban 2026", "Hasil 2026", "Re-check 2026", "Catatan proses",
        ];
        const tanpa = [];

        for (const b of selesai) {
            const soal = path.join(ROOT, b.soal);
            const dir = path.dirname(soal);
            let ada = false;

            try {
                const isi = fs.readFileSync(soal, "utf8");
                if (penanda.some((p) => isi.includes(p))) ada = true;
            } catch {
                // file soal hilang — sudah dilaporkan pemeriksaan lain
            }

            if (!ada) {
                // Nomor blok: reading-03 -> 03. Harus <nomor>_Hasil.md,
                // bukan sembarang *_Hasil.md — kalau tidak, 01_Hasil.md di
                // folder yang sama membuat blok lain ikut lolos.
                const nomor = (b.id.match(/(\d+)\s*$/) || [])[1];
                try {
                    const files = fs.readdirSync(dir);
                    if (nomor && files.includes(nomor + "_Hasil.md")) ada = true;
                } catch {
                    // folder hilang
                }
            }

            if (!ada) tanpa.push(b.id);
        }

        if (tanpa.length) {
            tanpa.forEach((id) => warn(`blok selesai tanpa jawaban tertulis: ${id}`));
        } else if (selesai.length) {
            ok(`jawaban blok: ${selesai.length} blok selesai, semua punya jawaban tertulis`);
        }
    }
}

// ---------- 31. Soal tidak memakai bahan yang belum diajarkan ----------
{
    const skills = read("SKILLS.md");

    // cari baris array dasar di tabel konsep, ambil nomor minggunya.
    // CATATAN 2026-12-01: dulu regex-nya /Array & method/, dan kolom yang dibaca
    // adalah kolom Status (indeks 1), bukan Minggu (indeks 2). Dua bug:
    //   1. baris "Array & method" itu map/filter/reduce (minggu 3), bukan array dasar
    //   2. angka pertama yang ditemukan adalah Status, bukan Minggu
    // Perbaikan: cari "Array dasar", dan ambil kolom Minggu secara eksplisit.
    const barisArray = skills.split("\n").find((l) => /Array dasar/.test(l));
    let mingguArray = 99;
    if (barisArray) {
        const kolom = barisArray.split("|").map((c) => c.trim());
        // kolom: [0]="" [1]=Konsep [2]=Status [3]=Minggu
        const m = (kolom[3] || "").match(/^\d+$/);
        if (m) mingguArray = parseInt(m[0], 10);
    }

    // kalau array sudah lewat (minggu sekarang >= minggu array), tidak perlu dicek
    const mingguSekarang = 1;
    if (mingguArray <= mingguSekarang) {
        ok("bahan soal: array sudah diajarkan, tidak perlu dicek");
    } else {
        // file soal yang lahir di minggu 1
        // Pattern Drill dikecualikan: isinya potongan kode sebagai TEKS soal
        // (di dalam template literal), bukan kode yang dijalankan learner.
        const kandidat = walk(path.join(ROOT, "Recheck"), ".js")
            .concat(walk(path.join(ROOT, "Working Skills"), ".js"))
            .filter((f) => !rel(f).includes("Pattern Drill"));

        const pelanggar = [];
        for (const f of kandidat) {
            const src = fs.readFileSync(f, "utf8");
            // hanya periksa file soal, bukan file hasil/kunci
            if (!/soal|recheck|drill|reading|review|debug/i.test(path.basename(f))) continue;
            // lewati file yang sudah diterima learner sebagai bahan di luar jadwal
            if (src.includes("BAHAN-DILUAR-JADWAL")) continue;

            const pakaiIndeks = /\[i\]/.test(src);
            const pakaiLength = /\.length/.test(src);
            const pakaiPush = /\.push\(/.test(src);
            const pakaiArray = /=\s*\[/.test(src);

            if (pakaiIndeks || pakaiLength || pakaiPush || pakaiArray) {
                pelanggar.push(rel(f));
            }
        }

        if (pelanggar.length) {
            pelanggar.forEach((f) => warn("soal pakai array padahal array minggu " +
                mingguArray + ": " + f));
        } else {
            ok("bahan soal: tidak ada yang memakai array di luar jadwal");
        }
    }
}

// ---------- 32. Program yang benar-benar bisa dijalankan ----------
// Ditambahkan 2026-12-04 atas permintaan learner.
//
// Alasan: 33 hari belajar, 7.284 baris kode, tapi SEMUA masih file latihan.
// Belum ada satu program pun yang menerima input dan menyimpan data.
// Latihan mengajarkan sintaks; program mengajarkan cara kerja.
//
// Yang dihitung: file .js di folder Program/ yang:
//   - memakai process.argv (menerima input dari pengguna)
//   - memakai fs (menyimpan atau membaca data)
// Keduanya wajib, karena itu yang membedakan "program" dari "latihan".
{
    const progDir = path.join(ROOT, "Program");

    if (!fs.existsSync(progDir)) {
        warn("Program/: belum ada folder program. Latihan saja tidak cukup.");
    } else {
        const files = walk(progDir, ".js");
        const nyata = [];

        for (const f of files) {
            const src = fs.readFileSync(f, "utf8");
            const adaInput = /process\.argv/.test(src);
            const adaSimpan = /require\(["']fs["']\)/.test(src);
            if (adaInput && adaSimpan) nyata.push(rel(f));
        }

        if (nyata.length === 0) {
            warn("Program/: belum ada program yang menerima input DAN menyimpan data");
        } else {
            ok(`Program/: ${nyata.length} program yang menerima input dan menyimpan data`);
            nyata.forEach((f) => ok(`  program: ${f}`));
        }
    }
}

// ---------- 33. Konsep status 3+ wajib punya bukti ----------
// Ditambahkan 2026-12-04.
//
// SKILLS.md sudah lama menulis aturan: "status 3 ke atas wajib punya bukti di kolom
// Bukti. Tanpa bukti, status maksimal 2." Tapi aturan itu TIDAK PERNAH ditegakkan.
// Akibatnya seluruh tabel Working Skills berstatus 0 padahal 8 blok sudah selesai,
// dan tidak ada yang memberi tahu selama berminggu-minggu.
//
// Aturan yang tidak ditegakkan sama saja dengan tulisan.
{
    const skills = read("SKILLS.md");

    // semua baris tabel yang punya angka status >= 3
    const baris = skills.split("\n").filter((l) => l.trim().startsWith("|"));
    const tinggi = [];

    for (const l of baris) {
        const sel = l.split("|").map((c) => c.trim());
        if (sel.length < 4) continue;
        const nama = sel[1];
        const status = parseInt(sel[2], 10);
        if (isNaN(status) || status < 3) continue;
        if (!nama || nama === "Konsep" || /^-+$/.test(nama)) continue;
        tinggi.push({ nama, status });
    }

    // bagian bukti: cari blok setelah "**Bukti"
    const adaBukti = /## Bukti|Aturan bukti|Bukti Working Skills/i.test(skills);

    if (tinggi.length === 0) {
        warn("SKILLS.md: tidak ada konsep berstatus 3+, jadi aturan bukti belum bisa diuji");
    } else if (!adaBukti) {
        warn(`SKILLS.md: ${tinggi.length} konsep berstatus 3+, tapi tidak ada bagian Bukti`);
    } else {
        ok(`SKILLS.md: ${tinggi.length} konsep berstatus 3+, bagian bukti ada`);
    }
}

// ---------- 34. File latihan tidak membocorkan jawaban ----------
// Ditambahkan 2026-12-06.
//
// Sebelum Bank Soal dibuat, file latihan menyimpan jawaban sebagai komentar:
//   // Trace: 0+1, 1+2, 3+3, 6+4, 10+5 = 15
//   const jawab = 15;
// Komentar itu membocorkan jawaban SEBELUM learner menjawab. Latihannya bukan
// latihan lagi, tapi membaca.
//
// Sekarang jawaban tinggal di "Bank Soal/*.md". File .js hanya boleh berisi
// label soal + kode + "const jawab".
{
    const exDirs = walk(path.join(ROOT, "Phase 1 Foundation"), ".js")
        .filter((f) => f.includes("Exercises"));
    const POLA_BOCOR = [
        // "// Jawaban:" SAH — itu tempat learner menulis jawaban (format 2026-12-06).
        // Termasuk kalau sudah terisi: itu pekerjaan learner, bukan bocoran.
        // Komentar di dalam blok juga SAH — itu penanda soal.
        // Yang dilarang: komentar yang MEMBOCORKAN jawaban sebelum dijawab.
        [/^\s*\/\/\s*Trace\s*:/i, "komentar Trace:"],
        [/^\s*\/\/\s*Benar[.:]/i, "komentar Benar:"],
        [/^\s*\/\/\s*Jawaban pertamaku/i, "jawaban lama"],
    ];
    const temuan = [];
    for (const f of exDirs) {
        const lines = fs.readFileSync(f, "utf8").split(/\r?\n/);
        lines.forEach((l, i) => {
            if (/SENGAJA-ERROR/.test(l)) return;
            for (const [re, label] of POLA_BOCOR) {
                if (re.test(l)) {
                    temuan.push(`${rel(f)}:${i + 1} ${label}`);
                    break;
                }
            }
        });
    }
    if (temuan.length) {
        temuan.slice(0, 5).forEach((t) => warn(`jawaban bocor di file latihan: ${t}`));
        if (temuan.length > 5) warn(`... dan ${temuan.length - 5} lainnya`);
    } else {
        ok(`kebocoran jawaban: ${exDirs.length} file latihan bersih`);
    }
}

// ---------- 35. Nomor file latihan tidak ganda ----------
// Ditambahkan 2026-12-06.
// Dulu "13_While.js" dan "13_WhileBuild.js" membuat urutan ambigu.
{
    const folder = new Map();
    for (const f of walk(path.join(ROOT, "Phase 1 Foundation"), ".js")) {
        if (!f.includes("Exercises")) continue;
        const base = path.basename(f);
        const m = base.match(/^(\d+)_/);
        if (!m) continue;
        const dir = path.dirname(f);
        if (!folder.has(dir)) folder.set(dir, new Map());
        const peta = folder.get(dir);
        const nomor = m[1];
        if (!peta.has(nomor)) peta.set(nomor, []);
        peta.get(nomor).push(base);
    }
    const ganda = [];
    for (const [dir, peta] of folder) {
        for (const [nomor, files] of peta) {
            if (files.length > 1) ganda.push(`${nomor} dipakai ${files.join(" + ")}`);
        }
    }
    if (ganda.length) {
        ganda.forEach((g) => warn(`nomor file ganda: ${g}`));
    } else {
        ok("nomor file latihan: tidak ada yang ganda");
    }
}

// ---------- 36. Folder Exercises yang kosong dilaporkan ----------
// Ditambahkan 2026-12-06, diubah 2026-12-06 (versi kedua).
//
// Versi pertama melaporkan SEMUA folder kosong: "47 folder". Itu benar tapi
// tidak berguna — 47 dari 48 folder memang belum waktunya diisi, dan
// peringatan yang selalu berbunyi akan diabaikan.
//
// Versi kedua hanya melaporkan folder yang JADWALNYA SUDAH LEWAT, dihitung
// dari tanggal mulai di PLAN.md. Jadi angkanya kecil dan bisa ditindak.
{
    // tanggal mulai dari PLAN.md: "**Mulai:** 9 November 2026"
    const BULAN = { januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5, juli: 6, agustus: 7, september: 8, oktober: 9, november: 10, desember: 11 };
    let mingguKe = null;
    try {
        const plan = read("PLAN.md");
        const m = plan.match(/\*\*Mulai:\*\*\s*(\d{1,2})\s+(\w+)\s+(\d{4})/i);
        if (m) {
            const mulai = new Date(parseInt(m[3], 10), BULAN[m[2].toLowerCase()], parseInt(m[1], 10));
            const hari = Math.floor((Date.now() - mulai.getTime()) / 86400000);
            mingguKe = Math.floor(hari / 7) + 1;
        }
    } catch { /* PLAN.md tidak ada: lewati */ }

    if (mingguKe === null) {
        warn("folder Exercises: tidak bisa dihitung, PLAN.md tidak punya tanggal mulai");
    } else {
        // Nomor folder "N Week" adalah minggu DI DALAM fase, bukan minggu global.
        //   Phase 1 minggu 1-12, Phase 2 13-24, Phase 3 25-36, Phase 4 37-48.
        //   "2 Week" di Phase 1 = minggu global 5.
        const OFFSET = {
            "Phase 1 Foundation": 0,
            "Phase 2 Second Language": 12,
            "Phase 3 Project": 24,
            "Phase 4 Preparation": 36,
        };
        const telat = [];
        for (const [ph, offset] of Object.entries(OFFSET)) {
            const dir = path.join(ROOT, ph);
            if (!fs.existsSync(dir)) continue;
            const adaIsi = new Set(
                walk(dir, ".js").filter((f) => f.includes("Exercises")).map((f) => path.dirname(f))
            );
            for (const minggu of fs.readdirSync(dir)) {
                const mDir = path.join(dir, minggu);
                if (!fs.statSync(mDir).isDirectory()) continue;
                const nomorFase = parseInt(minggu, 10);
                if (isNaN(nomorFase)) continue;
                const nomorGlobal = offset + (nomorFase - 1) * 4 + 1;
                if (nomorGlobal > mingguKe) continue;
                for (const topik of fs.readdirSync(mDir)) {
                    const ex = path.join(mDir, topik, "Exercises");
                    if (fs.existsSync(ex) && !adaIsi.has(ex)) {
                        telat.push({ minggu: nomorGlobal, nama: rel(ex) });
                    }
                }
            }
        }

        if (telat.length === 0) {
            ok(`folder Exercises: semua yang jatuh tempo sudah terisi (minggu ${mingguKe})`);
        } else {
            telat.sort((a, b) => a.minggu - b.minggu);
            telat.slice(0, 3).forEach((t) =>
                warn(`Exercises kosong, jadwal minggu ${t.minggu} sudah lewat: ${t.nama}`)
            );
            if (telat.length > 3) {
                warn(`... dan ${telat.length - 3} folder lain yang juga sudah jatuh tempo`);
            }
        }
    }
}

// ---------- 37. File .md di akar topik harus bernomor ----------
// Ditambahkan 2026-12-06.
// "Day2.5_Repair.md", "Day3_Review.md", dan "Day4_While.md" tidak punya pola
// yang sama. Yang diizinkan di akar topik hanya: Catatan.md, README.md, dan
// file bernomor "NN_Nama.md".
{
    const pelanggaran = [];
    const topikDirs = [];
    for (const ph of ["Phase 1 Foundation", "Phase 2 Second Language", "Phase 3 Project", "Phase 4 Preparation"]) {
        const dir = path.join(ROOT, ph);
        if (!fs.existsSync(dir)) continue;
        for (const minggu of fs.readdirSync(dir)) {
            const mDir = path.join(dir, minggu);
            if (!fs.statSync(mDir).isDirectory()) continue;
            for (const topik of fs.readdirSync(mDir)) {
                const tDir = path.join(mDir, topik);
                if (fs.statSync(tDir).isDirectory()) topikDirs.push(tDir);
            }
        }
    }
    for (const tDir of topikDirs) {
        for (const f of fs.readdirSync(tDir)) {
            if (!f.endsWith(".md")) continue;
            if (f === "Catatan.md" || f === "README.md") continue;
            if (/^\d\d_/.test(f)) continue;
            pelanggaran.push(rel(path.join(tDir, f)));
        }
    }
    if (pelanggaran.length) {
        pelanggaran.slice(0, 5).forEach((p) => warn(`file .md tanpa nomor: ${p}`));
        if (pelanggaran.length > 5) warn(`... dan ${pelanggaran.length - 5} lainnya`);
    } else {
        ok("nama file .md di akar topik: beraturan");
    }
}

// ---------- 38. File latihan tidak mengulang blok pemeriksaan ----------
// Ditambahkan 2026-12-06.
//
// Learner menunjuk file latihan dan bilang "terlihat AI banget". Yang dia lihat
// bukan headernya — tapi blok if/else yang sama diulang sepuluh kali:
//
//   if (jawab === null) { ... } else if (jawab === hitung) { ... } else { ... }
//
// Itu penanda paling jelas bahwa file dihasilkan mesin, dan lebih penting:
// kode yang diulang 10x adalah bug menunggu terjadi. Satu blok salah, sepuluh
// tempat harus diperbaiki.
//
// Aturan: satu file boleh punya paling banyak 2 pemeriksaan tertulis langsung.
// Lebih dari itu wajib lewat fungsi periksa().
{
    const files = walk(path.join(ROOT, "Phase 1 Foundation"), ".js")
        .filter((f) => f.includes("Exercises"));
    const temuan = [];
    for (const f of files) {
        const src = fs.readFileSync(f, "utf8");
        const langsung = (src.match(/if \(jawab\w* === null/g) || []).length;
        if (langsung > 2) {
            temuan.push(`${rel(f)} (${langsung} blok pemeriksaan tertulis langsung)`);
        }
    }
    if (temuan.length) {
        temuan.forEach((t) => warn(`pemeriksaan diulang, wajib pakai periksa(): ${t}`));
    } else {
        ok(`duplikasi pemeriksaan: ${files.length} file latihan bersih`);
    }
}

// ---------- 39. File .js tidak boleh kosong ----------
// Ditambahkan 2026-12-06.
//
// `19_Function Scope.js` dikosongkan learner untuk ditulis ulang, tapi
// `check_system.js` tetap bilang "49 file .js valid" — karena `node --check`
// pada file kosong tidak menemukan apa pun untuk dilaporkan.
//
// File kosong bukan file valid. Dia file yang belum ada isinya.
{
    const kosong = [];
    for (const f of walk(ROOT, ".js")) {
        if (fs.statSync(f).size < 20) kosong.push(rel(f));
    }
    if (kosong.length) {
        kosong.forEach((k) => warn(`file .js kosong: ${k}`));
    } else {
        ok("tidak ada file .js kosong");
    }
}

// ---------- Laporan ----------
const line = "=".repeat(64);
console.log(line);
console.log("  BACKEND JOURNEY — PEMERIKSAAN SISTEM");
console.log(line);

if (oks.length) {
    console.log(`\nLULUS (${oks.length})`);
    oks.forEach((m) => console.log(`  ok   ${m}`));
}

if (warnings.length) {
    console.log(`\nPERHATIAN (${warnings.length})`);
    warnings.forEach((m) => console.log(`  !    ${m}`));
}

if (errors.length) {
    console.log(`\nGAGAL (${errors.length})`);
    errors.forEach((m) => console.log(`  X    ${m}`));
}

const total = oks.length + warnings.length + errors.length;
const score = total ? Math.round((oks.length / total) * 100) : 0;

console.log();
console.log(`Skor: ${oks.length}/${total} pemeriksaan lulus (${score}%)`);
console.log();

process.exit(errors.length ? 1 : 0);
