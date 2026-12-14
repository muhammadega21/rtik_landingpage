/**
 * ============================================================
 * DATA KEPENGURUSAN & DKR RELAWAN TIK UNIVERSITAS METAMEDIA
 * ============================================================
 * Panduan pengisian foto & nama:
 * 1. Simpan file foto ke folder sesuai tahun di:
 *    assets/img/periode/<tahun>/<namafile>.webp (atau .jpg/.png)
 *    Contoh: ./assets/img/periode/2026-2027/ketua.webp
 * 2. Isi `foto: "./assets/img/periode/2026-2027/ketua.webp"`
 *    Jika `foto: ""` dikosongkan, website otomatis menampilkan avatar modern.
 * 3. Nilai `divisi` yang valid: "internal" | "humas" | "litbang" | "tot" | "infokom"
 */

function createTemplateAnggota(periode) {
  return [
    {
      nama: `Kordiv Internal ${periode}`,
      jabatan: "Kordiv Internal",
      divisi: "internal",
      foto: "",
      deskripsi: `Koordinator Divisi Internal Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Anggota Internal ${periode}`,
      jabatan: "Internal",
      divisi: "internal",
      foto: "",
      deskripsi: `Divisi Internal Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Kordiv Humas ${periode}`,
      jabatan: "Kordiv Humas",
      divisi: "humas",
      foto: "",
      deskripsi: `Koordinator Divisi Humas Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Anggota Humas ${periode}`,
      jabatan: "Humas",
      divisi: "humas",
      foto: "",
      deskripsi: `Divisi Humas Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Kordiv Litbang ${periode}`,
      jabatan: "Kordiv Litbang",
      divisi: "litbang",
      foto: "",
      deskripsi: `Koordinator Divisi Litbang Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Anggota Litbang ${periode}`,
      jabatan: "Litbang",
      divisi: "litbang",
      foto: "",
      deskripsi: `Divisi Litbang Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Kordiv TOT ${periode}`,
      jabatan: "Kordiv Training Of Trainer",
      divisi: "tot",
      foto: "",
      deskripsi: `Koordinator Divisi Training Of Trainer Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Anggota TOT ${periode}`,
      jabatan: "Training Of Trainer",
      divisi: "tot",
      foto: "",
      deskripsi: `Divisi Training Of Trainer Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Kordiv Infokom ${periode}`,
      jabatan: "Kordiv Infokom",
      divisi: "infokom",
      foto: "",
      deskripsi: `Koordinator Divisi Infokom Relawan TIK Universitas Metamedia periode ${periode}`,
    },
    {
      nama: `Anggota Infokom ${periode}`,
      jabatan: "Infokom",
      divisi: "infokom",
      foto: "",
      deskripsi: `Divisi Infokom Relawan TIK Universitas Metamedia periode ${periode}`,
    },
  ];
}

window.RTIK_DATA = {
  // Kepengurusan aktif yang selalu tampil utama untuk publik (2026/2027)
  aktif: {
    periode: "2026/2027",
    inti: [
      {
        nama: "Ketua Umum 2026/2027",
        jabatan: "Ketua",
        foto: "",
        deskripsi: "Ketua Relawan TIK Universitas Metamedia periode 2026/2027",
      },
      {
        nama: "Wakil Ketua 2026/2027",
        jabatan: "Wakil Ketua",
        foto: "",
        deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia periode 2026/2027",
      },
      {
        nama: "Sekretaris 2026/2027",
        jabatan: "Sekretaris",
        foto: "",
        deskripsi: "Sekretaris Relawan TIK Universitas Metamedia periode 2026/2027",
      },
      {
        nama: "Bendahara 2026/2027",
        jabatan: "Bendahara",
        foto: "",
        deskripsi: "Bendahara Relawan TIK Universitas Metamedia periode 2026/2027",
      },
    ],
    anggota: createTemplateAnggota("2026/2027"),
  },

  // Arsip kepengurusan periode sebelumnya (menu pemilih untuk publik)
  arsip: [
    {
      periode: "2025/2026",
      catatan: "Kepengurusan Periode 2025/2026",
      inti: [
        {
          nama: "Risky Rehannanda",
          jabatan: "Ketua",
          foto: "./assets/img/kepengurusan-inti/rehan.webp",
          deskripsi: "Ketua Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Nandito",
          jabatan: "Wakil Ketua",
          foto: "./assets/img/kepengurusan-inti/nandito.webp",
          deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Azzahra Dinardi",
          jabatan: "Sekretaris",
          foto: "./assets/img/kepengurusan-inti/zahra.webp",
          deskripsi: "Sekretaris Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Hanifa Aprilia",
          jabatan: "Bendahara",
          foto: "./assets/img/kepengurusan-inti/hani.webp",
          deskripsi: "Bendahara Relawan TIK Universitas Metamedia periode 2025/2026",
        },
      ],
      anggota: [
        {
          nama: "Husnul Citra Nabila",
          jabatan: "Kordiv Internal",
          divisi: "internal",
          foto: "./assets/img/anggota-divisi/citra.webp",
          deskripsi: "Koordinator Divisi Internal Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Aurel Amanda Putri",
          jabatan: "Internal",
          divisi: "internal",
          foto: "./assets/img/anggota-divisi/aurel.webp",
          deskripsi: "Divisi Internal Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Salsabila",
          jabatan: "Kordiv Humas",
          divisi: "humas",
          foto: "./assets/img/anggota-divisi/bila.webp",
          deskripsi: "Koordinator Divisi Humas Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Valva Adha Pratama",
          jabatan: "Humas",
          divisi: "humas",
          foto: "./assets/img/anggota-divisi/valva.webp",
          deskripsi: "Divisi Humas Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Mohd Farid Musrizal",
          jabatan: "Kordiv Litbang",
          divisi: "litbang",
          foto: "./assets/img/anggota-divisi/farid.webp",
          deskripsi: "Koordinator Divisi Litbang Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Maryansyah",
          jabatan: "Litbang",
          divisi: "litbang",
          foto: "./assets/img/anggota-divisi/rian.webp",
          deskripsi: "Divisi Litbang Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Muhammad Ega Dermawan",
          jabatan: "Kordiv Training Of Trainer",
          divisi: "tot",
          foto: "./assets/img/anggota-divisi/ega.webp",
          deskripsi: "Koordinator Divisi Training Of Trainer Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "M. Rifaldo Saputra",
          jabatan: "Training Of Trainer",
          divisi: "tot",
          foto: "./assets/img/anggota-divisi/faldo.webp",
          deskripsi: "Divisi Training Of Trainer Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Hafizah Faraz",
          jabatan: "Kordiv Infokom",
          divisi: "infokom",
          foto: "./assets/img/anggota-divisi/faraz.jpg",
          deskripsi: "Koordinator Divisi Infokom Relawan TIK Universitas Metamedia periode 2025/2026",
        },
        {
          nama: "Mutiara Mai Difa",
          jabatan: "Infokom",
          divisi: "infokom",
          foto: "./assets/img/anggota-divisi/difa.webp",
          deskripsi: "Divisi Infokom Relawan TIK Universitas Metamedia periode 2025/2026",
        },
      ],
    },
    {
      periode: "2024/2025",
      catatan: "Kepengurusan Periode 2024/2025",
      inti: [
        {
          nama: "Ryan Kurniawan",
          jabatan: "Ketua",
          foto: "./assets/img/dkr/ryankurniawan.webp",
          deskripsi: "Ketua Relawan TIK Universitas Metamedia periode 2024/2025",
        },
        {
          nama: "Riski Rehananda",
          jabatan: "Wakil Ketua",
          foto: "./assets/img/periode/2024-2025/wakil-ketua.webp",
          deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia periode 2024/2025",
        },
        {
          nama: "Nola Mardiansyah Putri",
          jabatan: "Sekretaris",
          foto: "./assets/img/periode/2024-2025/sekretaris.webp",
          deskripsi: "Sekretaris Relawan TIK Universitas Metamedia periode 2024/2025",
        },
        {
          nama: "Syafini Nirmala",
          jabatan: "Bendahara",
          foto: "./assets/img/periode/2024-2025/bendahara.webp",
          deskripsi: "Bendahara Relawan TIK Universitas Metamedia periode 2024/2025",
        },
      ],
      anggota: [
        {
          nama: "Nazilla Azzuka",
          jabatan: "Kordiv Internal",
          divisi: "internal",
          foto: "./assets/img/periode/2024-2025/kordiv-internal.webp",
          deskripsi: "Koordinator Divisi Internal Relawan TIK Universitas Metamedia periode 2024/2025",
        },
        {
          nama: "M. Ega Dermawan",
          jabatan: "Kordiv Training Of Trainer",
          divisi: "tot",
          foto: "./assets/img/periode/2024-2025/kordiv-tot.webp",
          deskripsi: "Koordinator Divisi Training Of Trainer Relawan TIK Universitas Metamedia periode 2024/2025",
        },
        {
          nama: "Maulana Aditya",
          jabatan: "Kordiv Infokom",
          divisi: "infokom",
          foto: "./assets/img/periode/2024-2025/kordiv-infokom.webp",
          deskripsi: "Koordinator Divisi Infokom Relawan TIK Universitas Metamedia periode 2024/2025",
        },
      ],
    },
    {
      periode: "2023/2024",
      catatan: "Kepengurusan Periode 2023/2024 (Siap Diisi Foto & Nama Lengkap)",
      inti: [
        {
          nama: "Hamdi Putra",
          jabatan: "Ketua",
          foto: "./assets/img/dkr/hamdiputra.webp",
          deskripsi: "Ketua Relawan TIK Universitas Metamedia periode 2023/2024",
        },
        {
          nama: "Wakil Ketua 2023/2024",
          jabatan: "Wakil Ketua",
          foto: "",
          deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia periode 2023/2024",
        },
        {
          nama: "Sekretaris 2023/2024",
          jabatan: "Sekretaris",
          foto: "",
          deskripsi: "Sekretaris Relawan TIK Universitas Metamedia periode 2023/2024",
        },
        {
          nama: "Bendahara 2023/2024",
          jabatan: "Bendahara",
          foto: "",
          deskripsi: "Bendahara Relawan TIK Universitas Metamedia periode 2023/2024",
        },
      ],
      anggota: createTemplateAnggota("2023/2024"),
    },
    {
      periode: "2022/2023",
      catatan: "Kepengurusan Periode 2022/2023 (Siap Diisi Foto & Nama Lengkap)",
      inti: [
        {
          nama: "Ketua 2022/2023",
          jabatan: "Ketua",
          foto: "",
          deskripsi: "Ketua Relawan TIK Universitas Metamedia periode 2022/2023",
        },
        {
          nama: "Wakil Ketua 2022/2023",
          jabatan: "Wakil Ketua",
          foto: "",
          deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia periode 2022/2023",
        },
        {
          nama: "Sekretaris 2022/2023",
          jabatan: "Sekretaris",
          foto: "",
          deskripsi: "Sekretaris Relawan TIK Universitas Metamedia periode 2022/2023",
        },
        {
          nama: "Bendahara 2022/2023",
          jabatan: "Bendahara",
          foto: "",
          deskripsi: "Bendahara Relawan TIK Universitas Metamedia periode 2022/2023",
        },
      ],
      anggota: createTemplateAnggota("2022/2023"),
    },
    {
      periode: "2021/2022",
      catatan: "Kepengurusan Periode 2021/2022 (Siap Diisi Foto & Nama Lengkap)",
      inti: [
        {
          nama: "Ketua 2021/2022",
          jabatan: "Ketua",
          foto: "",
          deskripsi: "Ketua Relawan TIK Universitas Metamedia periode 2021/2022",
        },
        {
          nama: "Rian Firmansyah",
          jabatan: "Wakil Ketua",
          foto: "./assets/img/dkr/rianfirmansyah.webp",
          deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia periode 2021/2022",
        },
        {
          nama: "Sekretaris 2021/2022",
          jabatan: "Sekretaris",
          foto: "",
          deskripsi: "Sekretaris Relawan TIK Universitas Metamedia periode 2021/2022",
        },
        {
          nama: "Bendahara 2021/2022",
          jabatan: "Bendahara",
          foto: "",
          deskripsi: "Bendahara Relawan TIK Universitas Metamedia periode 2021/2022",
        },
      ],
      anggota: createTemplateAnggota("2021/2022"),
    },
  ],

  // Dewan Kehormatan (DKR) - tambahkan DKR baru di urutan paling atas
  dkr: [
    {
      tahun: "2026",
      nama: "Ryan Kurniawan",
      jabatan: "DKR",
      foto: "./assets/img/dkr/ryankurniawan.webp",
      deskripsi: "Ketua Relawan TIK Universitas Metamedia Periode 2024 - 2025",
    },
    {
      tahun: "2024",
      nama: "Hamdi Putra",
      jabatan: "DKR",
      foto: "./assets/img/dkr/hamdiputra.webp",
      deskripsi: "Ketua Relawan TIK Universitas Metamedia Periode 2023 - 2024",
    },
    {
      tahun: "2022",
      nama: "Rian Firmansyah",
      jabatan: "DKR",
      foto: "./assets/img/dkr/rianfirmansyah.webp",
      deskripsi: "Wakil Ketua Relawan TIK Universitas Metamedia Periode 2021 - 2022",
    },
  ],
};
