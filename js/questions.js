
// ==========================================
// 67QUESTION - MATHEMATICS QUESTION BANK
// 40 soal matematika berbasis gambar
// ==========================================

// Membuat gambar SVG langsung di dalam JavaScript.
// Tidak membutuhkan file gambar lokal atau URL eksternal.
function mathImage(lines, options = {}) {
  const width = 800;
  const height = 300;

  const fontSize = options.fontSize || 48;
  const startY = lines.length === 1
    ? 165
    : 105;

  const lineHeight = options.lineHeight || 65;

  const content = lines.map((line, index) => {
    return `
      <text
        x="400"
        y="${startY + index * lineHeight}"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial, sans-serif"
        font-size="${fontSize}"
        font-weight="600"
        fill="#172033"
      >${line}</text>
    `;
  }).join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="${width}"
         height="${height}"
         viewBox="0 0 ${width} ${height}">
      <rect width="800" height="300" rx="20" fill="#ffffff"/>
      <rect x="12" y="12" width="776" height="276"
            rx="14" fill="none" stroke="#dce3ed" stroke-width="3"/>
      ${content}
    </svg>
  `;

  return "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svg);
}

const QUESTIONS = [

  // ==========================================
  // ALJABAR
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Tentukan nilai x!",
    image: mathImage(["3x + 7 = 22"]),
    options: ["3", "4", "5", "6", "7"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah nilai x?",
    image: mathImage(["2(x - 3) = 14"]),
    options: ["7", "8", "9", "10", "11"],
    answer_index: 3
  },

  {
    text: "Perhatikan gambar berikut. Tentukan hasilnya!",
    image: mathImage(["(2x + 3) + (x - 5) = 16"]),
    options: ["4", "5", "6", "7", "8"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah hasil dari x?",
    image: mathImage(["x² - 5x + 6 = 0"]),
    options: ["1 dan 6", "2 dan 3", "3 dan 4", "1 dan 5", "2 dan 4"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Tentukan nilai x!",
    image: mathImage(["|x - 4| = 3"]),
    options: ["1 dan 7", "2 dan 6", "3 dan 5", "4 dan 7", "1 dan 5"],
    answer_index: 0
  },

  // ==========================================
  // GEOMETRI
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Berapakah besar sudut x?",
    image: mathImage(["50°  +  60°  +  x  =  180°"]),
    options: ["50°", "60°", "70°", "80°", "90°"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah luas bangun tersebut?",
    image: mathImage([
      "       12 cm",
      "  ┌────────────┐",
      "5 cm          │",
      "  └────────────┘"
    ], { fontSize: 36, lineHeight: 55 }),
    options: ["50 cm²", "55 cm²", "60 cm²", "65 cm²", "70 cm²"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah keliling persegi tersebut?",
    image: mathImage(["s = 7 cm", "K = 4 × s"], { fontSize: 48 }),
    options: ["21 cm", "24 cm", "28 cm", "32 cm", "35 cm"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Tentukan keliling lingkaran!",
    image: mathImage(["r = 7 cm", "π = 22/7", "K = 2 × π × r"], { fontSize: 42 }),
    options: ["22 cm", "33 cm", "44 cm", "55 cm", "66 cm"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah luas lingkaran?",
    image: mathImage(["r = 7 cm", "π = 22/7", "L = π × r²"], { fontSize: 42 }),
    options: ["144 cm²", "154 cm²", "164 cm²", "174 cm²", "184 cm²"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Berapakah panjang sisi miring segitiga?",
    image: mathImage(["a = 6 cm", "b = 8 cm", "c = ?"], { fontSize: 48 }),
    options: ["8 cm", "9 cm", "10 cm", "11 cm", "12 cm"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah volume kubus?",
    image: mathImage(["s = 4 cm", "V = s³"], { fontSize: 48 }),
    options: ["16 cm³", "32 cm³", "48 cm³", "64 cm³", "80 cm³"],
    answer_index: 3
  },

  {
    text: "Perhatikan gambar berikut. Berapakah volume balok?",
    image: mathImage(["p = 8 cm", "l = 4 cm", "t = 3 cm"], { fontSize: 42 }),
    options: ["72 cm³", "84 cm³", "96 cm³", "108 cm³", "120 cm³"],
    answer_index: 2
  },

  // ==========================================
  // PECAHAN DAN BILANGAN
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Berapakah hasil operasi pecahan tersebut?",
    image: mathImage(["3/4  +  1/8  =  ?"]),
    options: ["5/8", "6/8", "7/8", "8/8", "9/8"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Tentukan hasilnya!",
    image: mathImage(["5/6  -  1/3  =  ?"]),
    options: ["1/6", "1/3", "1/2", "2/3", "5/6"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah hasilnya?",
    image: mathImage(["2³  ×  2²  =  ?"]),
    options: ["16", "24", "32", "48", "64"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Tentukan nilai akar tersebut!",
    image: mathImage(["√225 = ?"]),
    options: ["12", "13", "14", "15", "16"],
    answer_index: 3
  },

  {
    text: "Perhatikan gambar berikut. Berapakah hasilnya?",
    image: mathImage(["(18 + 12) ÷ 5 × 3"]),
    options: ["12", "15", "18", "20", "24"],
    answer_index: 2
  },

  // ==========================================
  // GRAFIK DAN KOORDINAT
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Berapakah gradien garis tersebut?",
    image: mathImage([
      "A (1, 2)",
      "B (3, 6)",
      "m = (y₂ - y₁) / (x₂ - x₁)"
    ], { fontSize: 38 }),
    options: ["1", "2", "3", "4", "5"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Jika x = 3, berapakah nilai y?",
    image: mathImage(["y = 2x + 1", "x = 3"], { fontSize: 48 }),
    options: ["5", "6", "7", "8", "9"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Tentukan nilai x dan y!",
    image: mathImage(["x + y = 10", "x - y = 2"], { fontSize: 48 }),
    options: ["x = 5, y = 5", "x = 6, y = 4", "x = 7, y = 3", "x = 8, y = 2", "x = 9, y = 1"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Berapakah jarak kedua titik tersebut?",
    image: mathImage(["A (0, 0)", "B (3, 4)", "d = ?"], { fontSize: 48 }),
    options: ["3", "4", "5", "6", "7"],
    answer_index: 2
  },

  // ==========================================
  // BARIS DAN DERET
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Tentukan suku ke-10!",
    image: mathImage(["4, 7, 10, 13, ...", "U₁₀ = ?"], { fontSize: 48 }),
    options: ["28", "31", "34", "37", "40"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Berapakah suku ke-6?",
    image: mathImage(["3, 6, 12, 24, ...", "U₆ = ?"], { fontSize: 48 }),
    options: ["48", "72", "96", "120", "144"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah jumlah 5 suku pertama?",
    image: mathImage(["2 + 4 + 6 + 8 + 10 = ?"]),
    options: ["25", "28", "30", "32", "35"],
    answer_index: 2
  },

  // ==========================================
  // STATISTIKA DAN PELUANG
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Tentukan nilai rata-ratanya!",
    image: mathImage(["4, 6, 8, 10, 12", "Mean = ?"], { fontSize: 48 }),
    options: ["6", "7", "8", "9", "10"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Tentukan nilai mediannya!",
    image: mathImage(["3, 7, 8, 10, 12"]),
    options: ["7", "8", "9", "10", "12"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Berapakah peluang mengambil bola merah?",
    image: mathImage(["🔴 🔴 🔴   🔵 🔵 🔵 🔵 🔵", "P(merah) = ?"], { fontSize: 48 }),
    options: ["1/8", "2/8", "3/8", "4/8", "5/8"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah nilai 25% dari 80?",
    image: mathImage(["25% × 80 = ?"]),
    options: ["10", "15", "20", "25", "30"],
    answer_index: 2
  },

  // ==========================================
  // PERBANDINGAN DAN APLIKASI
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Tentukan nilai bagian pertama!",
    image: mathImage(["2 : 3", "Total = 25"], { fontSize: 48 }),
    options: ["8", "10", "12", "15", "18"],
    answer_index: 1
  },

  {
    text: "Perhatikan gambar berikut. Berapakah jarak sebenarnya?",
    image: mathImage(["Skala 1 : 100.000", "Jarak peta = 3 cm"], { fontSize: 48 }),
    options: ["1 km", "2 km", "3 km", "4 km", "5 km"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah kecepatan rata-ratanya?",
    image: mathImage(["Jarak = 120 km", "Waktu = 2 jam"], { fontSize: 48 }),
    options: ["40 km/jam", "50 km/jam", "60 km/jam", "70 km/jam", "80 km/jam"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah harga setelah diskon?",
    image: mathImage(["Harga = Rp150.000", "Diskon = 20%"], { fontSize: 42 }),
    options: ["Rp100.000", "Rp110.000", "Rp120.000", "Rp125.000", "Rp130.000"],
    answer_index: 2
  },

  // ==========================================
  // TRIGONOMETRI DAN FUNGSI
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Berapakah nilai tan 45°?",
    image: mathImage(["tan 45° = ?"]),
    options: ["0", "1/2", "1", "√2", "√3"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Hitung nilai f(4)!",
    image: mathImage(["f(x) = x² - 2x", "f(4) = ?"], { fontSize: 48 }),
    options: ["4", "6", "8", "10", "12"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah nilai logaritmanya?",
    image: mathImage(["log₂ 32 = ?"]),
    options: ["3", "4", "5", "6", "8"],
    answer_index: 2
  },

  // ==========================================
  // MATEMATIKA LANJUTAN
  // ==========================================

  {
    text: "Perhatikan gambar berikut. Tentukan determinan matriks tersebut!",
    image: mathImage([
      "A =",
      "┌ 2   1 ┐",
      "└ 3   4 ┘"
    ], { fontSize: 48 }),
    options: ["3", "4", "5", "6", "8"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah panjang vektor tersebut?",
    image: mathImage(["v = (3, 4)", "|v| = ?"], { fontSize: 48 }),
    options: ["3", "4", "5", "6", "7"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah hasil kombinasi tersebut?",
    image: mathImage(["C(5, 2) = 5! / (2! × 3!)"]),
    options: ["5", "8", "10", "12", "15"],
    answer_index: 2
  },

  {
    text: "Perhatikan gambar berikut. Berapakah hasil dari 4!?",
    image: mathImage(["4! = 4 × 3 × 2 × 1"]),
    options: ["12", "16", "20", "24", "32"],
    answer_index: 3
  }

];
