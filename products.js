// =====================================================
// DAFTAR PRODUK — cukup edit file ini untuk tambah/ubah produk
// =====================================================
//
// Cara nambah produk: copy satu blok { ... }, paste di bawahnya, lalu ganti isinya.
//
// kategori  : "kamar" | "dapur" | "perawatan" | "kerja"
// nama      : nama produk (singkat)
// cocok     : lanjutan dari "Cocok buat kamu kalau ..."
// harga     : tulis apa adanya, misal "Rp39.000"
// ig        : link post / reel IG kamu, paste apa adanya dari "Share → Copy link"
//             (contoh: "https://www.instagram.com/reel/ABC123xyz/?igsh=xxxx").
//             Kosongkan ("") kalau belum ada post → yang tampil foto di bawah.
// foto      : (opsional) cadangan kalau belum ada post IG.
//             Path di folder images/ (misal "images/rak-susun.jpg") atau URL foto.
// shopee    : link affiliate Shopee. Kosongkan ("") kalau tidak ada → tombolnya disembunyikan.
// tokopedia : link affiliate Tokopedia. Kosongkan ("") kalau tidak ada → tombolnya disembunyikan.
//
// SEMUA PRODUK DI BAWAH INI CONTOH. Ganti dengan produk asli kamu.

const PRODUCTS = [
  {
    kategori: "kerja",
    nama: "Tas bahu MOSSDOOM Renee Bag",
    cocok: "sering pake baju hitam polos dan mau satu aksen warna",
    harga: "Mulai Rp152.300 (Shopee, dicek 2 Jan, beda tiap warna)",
    ig: "",
    foto: "images/tas-renee-tinggi.jpg",
    shopee: "https://s.shopee.co.id/4qIRWZEOxJ",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Jas hujan transparan Suksestech (Korea style)",
    cocok: "mau outfit tetep keliatan walau lagi hujan",
    harga: "Rp111.319 (Shopee, setelah voucher, cek ukuran)",
    ig: "https://www.instagram.com/reel/DhmhTKsuK5M/",
    foto: "images/jas-hujan.jpg",
    shopee: "https://s.shopee.co.id/4VfYeNCVle",
    tokopedia: "",
  },
  {
    kategori: "kamar",
    nama: "Vacuum bag pakaian",
    cocok: "lemari penuh sama jaket, selimut, dan baju yang jarang dipake",
    harga: "Rp35.820 (Shopee, cek ukuran)",
    ig: "https://www.instagram.com/reel/Dfkwvdnu3mM/",
    foto: "images/vacuum-bag.jpg",
    shopee: "https://s.shopee.co.id/7KyRlbECCf",
    tokopedia: "",
  },
  {
    kategori: "kamar",
    nama: "Pompa galon elektrik (2 lubang + lampu malam)",
    cocok: "males ngangkat galon, apalagi pas haus tengah malam",
    harga: "Rp156.000",
    ig: "https://www.instagram.com/reel/Dfl1LyyuzTW/",
    foto: "images/pompa-galon.jpg",
    shopee: "https://s.shopee.co.id/2VtCfujMkG",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Kipas saku ultra tipis Goojodoq (22 mm)",
    cocok: "gampang gerah pas naik kereta, antre, atau jalan siang",
    harga: "Rp79.900",
    ig: "https://www.instagram.com/reel/Dfl7MBFOjal/",
    foto: "images/kipas-saku.jpg",
    shopee: "https://s.shopee.co.id/6VPLUos0r9",
    tokopedia: "",
  },
  {
    kategori: "kamar",
    nama: "[Contoh] Rak susun serbaguna",
    cocok: "barang di meja atau kolong kasur numpuk terus",
    harga: "Rp—",
    ig: "",
    foto: "",
    shopee: "",
    tokopedia: "",
  },
  {
    kategori: "kamar",
    nama: "[Contoh] Lampu tidur LED",
    cocok: "lampu kamar terlalu terang buat santai malam",
    harga: "Rp—",
    ig: "",
    foto: "",
    shopee: "",
    tokopedia: "",
  },
  {
    kategori: "dapur",
    nama: "[Contoh] Wadah bumbu set",
    cocok: "bumbu di dapur berantakan dan sering ketuker",
    harga: "Rp—",
    ig: "",
    foto: "",
    shopee: "",
    tokopedia: "",
  },
  {
    kategori: "dapur",
    nama: "[Contoh] Spatula silikon",
    cocok: "teflon kamu gampang baret",
    harga: "Rp—",
    ig: "",
    foto: "",
    shopee: "",
    tokopedia: "",
  },
  {
    kategori: "perawatan",
    nama: "[Contoh] Sunscreen basic",
    cocok: "kamu mau mulai skincare tapi gak mau ribet",
    harga: "Rp—",
    ig: "",
    foto: "",
    shopee: "",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "[Contoh] Stand laptop lipat",
    cocok: "leher pegel habis kerja seharian",
    harga: "Rp—",
    ig: "",
    foto: "",
    shopee: "",
    tokopedia: "",
  },
];
