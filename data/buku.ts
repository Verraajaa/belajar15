export type Buku = {
  id: number;
  judul: string;
  penulis: string;
  penerbit: string;
  tahun: number;
  kategori: string;
  deskripsi: string;
  stok: number;
};

const buku: Buku[] = [
  {
    id: 1,
    judul: "Laskar Pelangi",
    penulis: "Andrea Hirata",
    penerbit: "Bentang Pustaka",
    tahun: 2005,
    kategori: "Novel",
    deskripsi: "Kisah perjuangan anak-anak Belitung dalam meraih pendidikan dan cita-cita.",
    stok: 5,
  },
  {
    id: 2,
    judul: "Bumi",
    penulis: "Tere Liye",
    penerbit: "Gramedia Pustaka Utama",
    tahun: 2014,
    kategori: "Fantasi",
    deskripsi: "Petualangan Raib, Ali, dan Seli dalam dunia paralel.",
    stok: 3,
  },
  {
    id: 3,
    judul: "Filosofi Teras",
    penulis: "Henry Manampiring",
    penerbit: "Kompas",
    tahun: 2018,
    kategori: "Pengembangan Diri",
    deskripsi: "Buku yang memperkenalkan filosofi Stoisisme untuk kehidupan sehari-hari.",
    stok: 4,
  },
  {
    id: 4,
    judul: "Negeri 5 Menara",
    penulis: "Ahmad Fuadi",
    penerbit: "Gramedia",
    tahun: 2009,
    kategori: "Novel",
    deskripsi: "Kisah enam santri yang memiliki impian besar dan semangat meraih cita-cita.",
    stok: 2,
  },
  {
    id: 5,
    judul: "Dunia Sophie",
    penulis: "Jostein Gaarder",
    penerbit: "Mizan",
    tahun: 1991,
    kategori: "Filsafat",
    deskripsi: "Perjalanan seorang gadis mengenal sejarah pemikiran dan filsafat.",
    stok: 6,
  },
];

export default buku;