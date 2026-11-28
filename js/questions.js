
const QUESTIONS = [
  // 1
  {
    text: "Perhatikan gambar rangkaian berikut. Komponen utama yang berfungsi sebagai pengendali mikrokontroler adalah...",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
    options: [
      "Resistor",
      "Kapasitor",
      "Mikrokontroler",
      "Dioda",
      "Transformator"
    ],
    answer_index: 2
  },

  // 2
  {
    text: "Apa fungsi utama dari PLC (Programmable Logic Controller) dalam sistem industri?",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85",
    options: [
      "Mengolah makanan",
      "Mengendalikan proses otomatis",
      "Menghasilkan energi listrik",
      "Mendinginkan mesin",
      "Menyimpan bahan bakar"
    ],
    answer_index: 1
  },

  // 3
  {
    text: "Satuan hambatan listrik adalah...",
    image: null,
    options: [
      "Volt",
      "Ampere",
      "Watt",
      "Ohm",
      "Joule"
    ],
    answer_index: 3
  },

  // 4
  {
    text: "Komponen pada gambar digunakan untuk mengukur besaran listrik. Nama alat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85",
    options: [
      "Termometer",
      "Multimeter",
      "Barometer",
      "Tachometer",
      "Higrometer"
    ],
    answer_index: 1
  },

  // 5
  {
    text: "Jika tegangan 12 V diberikan pada hambatan 4 Ω, berapakah arus yang mengalir?",
    image: null,
    options: [
      "2 A",
      "3 A",
      "4 A",
      "6 A",
      "8 A"
    ],
    answer_index: 1
  },

  // 6
  {
    text: "Benda pada gambar merupakan salah satu jenis sensor yang digunakan untuk mendeteksi keberadaan objek tanpa menyentuhnya. Sensor tersebut disebut...",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85",
    options: [
      "Sensor induktif",
      "Sensor suhu",
      "Sensor tekanan",
      "Sensor suara",
      "Sensor kelembapan"
    ],
    answer_index: 0
  },

  // 7
  {
    text: "Apa fungsi kontaktor dalam rangkaian kontrol motor listrik?",
    image: null,
    options: [
      "Mengukur suhu motor",
      "Menghubungkan dan memutus rangkaian daya",
      "Mengubah AC menjadi DC",
      "Menyimpan energi listrik",
      "Mengatur tekanan udara"
    ],
    answer_index: 1
  },

  // 8
  {
    text: "Gambar berikut menunjukkan perangkat yang mengubah energi listrik menjadi energi gerak. Perangkat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1565608438257-fac3c27beb36?auto=format&fit=crop&w=900&q=85",
    options: [
      "Generator",
      "Transformator",
      "Motor listrik",
      "Resistor",
      "Relay"
    ],
    answer_index: 2
  },

  // 9
  {
    text: "Bilangan biner 1100 jika dikonversi ke desimal bernilai...",
    image: null,
    options: [
      "10",
      "11",
      "12",
      "13",
      "14"
    ],
    answer_index: 2
  },

  // 10
  {
    text: "Komponen pada gambar memiliki tiga terminal utama: Gate, Drain, dan Source. Komponen tersebut adalah...",
    image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=900&q=85",
    options: [
      "MOSFET",
      "Kapasitor",
      "Induktor",
      "Transformator",
      "Sekring"
    ],
    answer_index: 0
  },

  // 11
  {
    text: "Apa kepanjangan dari HMI dalam sistem otomasi industri?",
    image: null,
    options: [
      "Human Machine Interface",
      "High Motor Installation",
      "Hardware Machine Integration",
      "Human Module Input",
      "High Management Interface"
    ],
    answer_index: 0
  },

  // 12
  {
    text: "Perangkat pada gambar digunakan untuk mengatur kecepatan motor AC. Nama perangkat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85",
    options: [
      "Inverter / VFD",
      "Termostat",
      "Rectifier",
      "Fuse",
      "Push button"
    ],
    answer_index: 0
  },

  // 13
  {
    text: "Sebuah lampu memiliki daya 60 watt dan menyala selama 5 jam. Energi listrik yang digunakan adalah...",
    image: null,
    options: [
      "100 Wh",
      "200 Wh",
      "250 Wh",
      "300 Wh",
      "350 Wh"
    ],
    answer_index: 3
  },

  // 14
  {
    text: "Gambar berikut memperlihatkan sistem yang menggunakan udara bertekanan untuk menghasilkan gerakan. Sistem ini disebut...",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85",
    options: [
      "Hidrolik",
      "Pneumatik",
      "Elektronik",
      "Mekatronika",
      "Termal"
    ],
    answer_index: 1
  },

  // 15
  {
    text: "Pada rangkaian listrik seri, jika salah satu lampu terputus, maka...",
    image: null,
    options: [
      "Lampu lainnya tetap menyala normal",
      "Semua lampu akan padam",
      "Tegangan menjadi nol di sumber",
      "Arus menjadi semakin besar",
      "Hambatan total menjadi nol"
    ],
    answer_index: 1
  },

  // 16
  {
    text: "Perangkat pada gambar merupakan alat untuk mengukur suhu tanpa kontak langsung. Alat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=900&q=85",
    options: [
      "Amperemeter",
      "Termometer inframerah",
      "Voltmeter",
      "Manometer",
      "Lux meter"
    ],
    answer_index: 1
  },

  // 17
  {
    text: "Hasil dari 15 × 8 − 20 adalah...",
    image: null,
    options: [
      "80",
      "90",
      "100",
      "110",
      "120"
    ],
    answer_index: 2
  },

  // 18
  {
    text: "Gambar tersebut menunjukkan panel surya. Energi yang diubah panel surya menjadi energi listrik berasal dari...",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85",
    options: [
      "Angin",
      "Air",
      "Matahari",
      "Batu bara",
      "Panas bumi"
    ],
    answer_index: 2
  },

  // 19
  {
    text: "Apa fungsi utama transformator?",
    image: null,
    options: [
      "Mengubah frekuensi listrik",
      "Menaikkan atau menurunkan tegangan AC",
      "Mengubah energi listrik menjadi cahaya",
      "Mengukur arus listrik",
      "Menyimpan muatan listrik"
    ],
    answer_index: 1
  },

  // 20
  {
    text: "Perangkat pada gambar merupakan komponen pengaman yang akan memutus aliran listrik ketika terjadi arus berlebih. Komponen tersebut adalah...",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85",
    options: [
      "MCB",
      "Kapasitor",
      "Relay waktu",
      "Potensiometer",
      "Dioda"
    ],
    answer_index: 0
  },

  // 21
  {
    text: "Nilai akar kuadrat dari 196 adalah...",
    image: null,
    options: [
      "12",
      "13",
      "14",
      "15",
      "16"
    ],
    answer_index: 2
  },

  // 22
  {
    text: "Gambar berikut menunjukkan sebuah robot yang digunakan dalam lingkungan industri. Salah satu kegunaan robot industri adalah...",
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=85",
    options: [
      "Menggantikan seluruh jaringan listrik",
      "Melakukan pekerjaan otomatis dan berulang",
      "Menghasilkan bahan bakar",
      "Mengatur cuaca",
      "Mengubah gelombang radio menjadi suara"
    ],
    answer_index: 1
  },

  // 23
  {
    text: "Dalam sistem kontrol, sensor berfungsi sebagai...",
    image: null,
    options: [
      "Pemberi informasi kondisi suatu objek atau proses",
      "Sumber utama energi listrik",
      "Pengganti semua aktuator",
      "Penyimpan program PLC",
      "Pengaman mekanis saja"
    ],
    answer_index: 0
  },

  // 24
  {
    text: "Perangkat pada gambar digunakan untuk menghubungkan komputer dengan jaringan kabel. Perangkat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
    options: [
      "Router atau perangkat jaringan",
      "Motor servo",
      "Kontaktor",
      "Transformator",
      "Kompresor"
    ],
    answer_index: 0
  },

  // 25
  {
    text: "Apa fungsi utama relay dalam rangkaian kontrol?",
    image: null,
    options: [
      "Mengukur kecepatan",
      "Mengendalikan kontak menggunakan elektromagnet",
      "Mengubah tekanan udara",
      "Menghasilkan energi mekanik",
      "Menyaring air"
    ],
    answer_index: 1
  },

  // 26
  {
    text: "Gambar berikut memperlihatkan sebuah komponen yang memiliki banyak pin dan digunakan pada rangkaian elektronik. Komponen tersebut kemungkinan merupakan...",
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=900&q=85",
    options: [
      "Integrated Circuit (IC)",
      "Sekring",
      "Saklar tunggal",
      "Lampu pijar",
      "Baterai"
    ],
    answer_index: 0
  },

  // 27
  {
    text: "Satuan frekuensi dalam Sistem Internasional adalah...",
    image: null,
    options: [
      "Newton",
      "Hertz",
      "Pascal",
      "Watt",
      "Coulomb"
    ],
    answer_index: 1
  },

  // 28
  {
    text: "Gambar berikut menunjukkan sebuah turbin angin. Energi utama yang dimanfaatkan alat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=85",
    options: [
      "Energi angin",
      "Energi nuklir",
      "Energi kimia",
      "Energi suara",
      "Energi magnet"
    ],
    answer_index: 0
  },

  // 29
  {
    text: "Jika sebuah motor berputar 1.500 RPM, maka RPM merupakan satuan untuk menyatakan...",
    image: null,
    options: [
      "Tegangan",
      "Arus",
      "Kecepatan putaran",
      "Daya",
      "Hambatan"
    ],
    answer_index: 2
  },

  // 30
  {
    text: "Perangkat pada gambar merupakan alat yang digunakan untuk mengukur tekanan fluida. Alat tersebut disebut...",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85",
    options: [
      "Manometer",
      "Voltmeter",
      "Lux meter",
      "Ohmmeter",
      "Termometer"
    ],
    answer_index: 0
  },

  // 31
  {
    text: "Apa kepanjangan dari CPU?",
    image: null,
    options: [
      "Central Processing Unit",
      "Computer Personal Utility",
      "Central Program User",
      "Control Processing Utility",
      "Computer Power Unit"
    ],
    answer_index: 0
  },

  // 32
  {
    text: "Gambar berikut memperlihatkan komponen untuk menyimpan energi listrik sementara dalam medan listrik. Komponen tersebut adalah...",
    image: "https://images.unsplash.com/photo-1592664474505-51c549ad15c5?auto=format&fit=crop&w=900&q=85",
    options: [
      "Resistor",
      "Kapasitor",
      "Transistor",
      "Dioda",
      "Induktor"
    ],
    answer_index: 1
  },

  // 33
  {
    text: "Dalam pemrograman PLC, ladder diagram memiliki bentuk dasar yang menyerupai...",
    image: null,
    options: [
      "Tangga",
      "Lingkaran",
      "Peta",
      "Grafik batang",
      "Pohon"
    ],
    answer_index: 0
  },

  // 34
  {
    text: "Gambar berikut menunjukkan sebuah papan rangkaian mikrokontroler yang populer untuk pembelajaran elektronika. Papan tersebut dikenal sebagai...",
    image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=900&q=85",
    options: [
      "Arduino",
      "Router",
      "Hard disk",
      "Power supply",
      "Monitor"
    ],
    answer_index: 0
  },

  // 35
  {
    text: "Sebuah benda bergerak sejauh 120 meter dalam waktu 20 detik. Kecepatan rata-ratanya adalah...",
    image: null,
    options: [
      "4 m/s",
      "5 m/s",
      "6 m/s",
      "8 m/s",
      "10 m/s"
    ],
    answer_index: 2
  },

  // 36
  {
    text: "Perangkat pada gambar digunakan sebagai sumber tegangan DC untuk rangkaian elektronik. Nama perangkat tersebut adalah...",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=85",
    options: [
      "Power supply",
      "Kompresor",
      "Generator angin",
      "Sensor proximity",
      "Kontaktor"
    ],
    answer_index: 0
  },

  // 37
  {
    text: "Apa tujuan penggunaan emergency stop pada mesin industri?",
    image: null,
    options: [
      "Mempercepat putaran mesin",
      "Menghentikan mesin dalam kondisi darurat",
      "Menaikkan tegangan motor",
      "Mengatur suhu ruangan",
      "Mengaktifkan mode otomatis"
    ],
    answer_index: 1
  },

  // 38
  {
    text: "Gambar berikut memperlihatkan sistem konveyor. Fungsi utama konveyor di lingkungan industri adalah...",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85",
    options: [
      "Mengangkut barang dari satu titik ke titik lain",
      "Mengukur kelembapan udara",
      "Menyimpan program komputer",
      "Mengubah tegangan AC menjadi DC",
      "Menghasilkan udara bertekanan"
    ],
    answer_index: 0
  },

  // 39
  {
    text: "Jika sebuah resistor memiliki kode warna gelang pertama merah dan gelang kedua ungu, dua angka pertama nilainya adalah...",
    image: null,
    options: [
      "17",
      "27",
      "37",
      "47",
      "57"
    ],
    answer_index: 1
  },

  // 40
  {
    text: "Gambar berikut menunjukkan sebuah alat untuk mengukur intensitas cahaya. Alat tersebut disebut...",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",
    options: [
      "Lux meter",
      "Amperemeter",
      "Manometer",
      "Tachometer",
      "Ohmmeter"
    ],
    answer_index: 0
  }
];
