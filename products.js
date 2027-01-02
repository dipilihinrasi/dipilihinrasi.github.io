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
    nama: "Tas bahu Rainsmore denim look",
    cocok: "sering pake outfit hitam atau krem dan mau tas kecil bergesper",
    harga: "Rp124.000",
    ig: "",
    foto: "images/tas-rainsmore.jpg",
    shopee: "https://s.shopee.co.id/2gDyTvW4hc",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Tas hobo JTG Noona Bag",
    cocok: "sering pake baju hitam polos dan mau tas cokelat yang ukurannya besar",
    harga: "Rp108.661",
    ig: "",
    foto: "images/tas-noona.jpg",
    shopee: "https://s.shopee.co.id/50bt4NgIis",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Tas bahu Latmap Soft 001",
    cocok: "suka outfit serba hitam dan mau tas yang talinya bisa diatur",
    harga: "Rp156.999",
    ig: "",
    foto: "images/tas-latmap.jpg",
    shopee: "https://s.shopee.co.id/6L7GcF0rxu",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Tas Slempang Melly",
    cocok: "sering pake outfit krem atau hitam dan mau aksen warna camel",
    harga: "Rp350.000",
    ig: "",
    foto: "images/tas-melly.jpg",
    shopee: "https://s.shopee.co.id/5VY9YoWINq",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Tas bahu Jims Honey Deva Bag",
    cocok: "mau satu tas kecil yang bisa ditenteng, di bahu, atau diselempang",
    harga: "Rp209.000",
    ig: "",
    foto: "images/tas-deva.jpg",
    shopee: "https://s.shopee.co.id/7fcdvfroiG",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Tas bahu LUNERA Grace Bag",
    cocok: "bosan tas hitam dan mau coba maroon",
    harga: "Rp235.000",
    ig: "",
    foto: "images/tas-grace.jpg",
    shopee: "https://s.shopee.co.id/7fcdeGNJ2r",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Tas bahu MOSSDOOM Renee Bag",
    cocok: "sering pake baju hitam polos dan mau satu aksen warna",
    harga: "Mulai Rp152.300",
    ig: "",
    foto: "images/tas-renee-tinggi.jpg",
    shopee: "https://s.shopee.co.id/4qIRWZEOxJ",
    tokopedia: "",
  },
  {
    kategori: "kerja",
    nama: "Jas hujan transparan Suksestech (Korea style)",
    cocok: "mau outfit tetep keliatan walau lagi hujan",
    harga: "Rp111.319",
    ig: "https://www.instagram.com/reel/DhmhTKsuK5M/",
    foto: "images/jas-hujan.jpg",
    shopee: "https://s.shopee.co.id/4VfYeNCVle",
    tokopedia: "",
  },
  {
    kategori: "kamar",
    nama: "Vacuum bag pakaian",
    cocok: "lemari penuh sama jaket, selimut, dan baju yang jarang dipake",
    harga: "Rp35.820",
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
];
