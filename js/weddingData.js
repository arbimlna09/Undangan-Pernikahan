/**
 * Konfigurasi Terpusat Data & Aset Undangan Pernikahan Noir & Gold Marble
 * Digunakan oleh frontend (public/js/weddingData.js) maupun backend/tooling.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.WEDDING_DATA = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return {
    theme: "noir-gold-marble",
    couple: {
      shortTitle: "Fatma & Vikri",
      initials: "FV",
      arabicMonogram: "سف",
      brideShort: "Fatma",
      brideArabic: "ستى فطم فاطمة",
      groomShort: "Vikri",
      groomArabic: "فكرى اولياء انواري",
      brideFull: "Siti Fatma Fatimah",
      brideRole: "Mempelai Wanita",
      brideParents:
        "Putri dari Bpk. Muhammad Dzani Abdurohman & Ibu Titin Sumarni",
      groomFull: "Vikri Aulia Anwari",
      groomRole: "Mempelai Pria",
      groomParents:
        "Putra dari Bpk. Dede Sadeli & Ibu Ai Nurlaela",
    },
    schedule: {
      isoTarget: "2027-01-17T09:00:00+07:00",
      displayDate: "Minggu, 17 Januari 2027",
      shortDate: "17 . 01 . 2027",
      monthLabel: "JANUARY",
      dayNumber: "17",
      daySuffix: "TH",
      yearLabel: "2027",
      akad: {
        label: "Prosesi Sakral",
        arabicLabel: "عقد النكاح",
        title: "Akad Nikah",
        date: "Minggu, 3 Januari 2027",
        shortDate: "03 . 01 . 2027",
        time: "09.00 WIB – s.d. Selesai",
        fullTime: "Minggu, 3 Januari 2027 • 09.00 WIB – s.d. Selesai",
        venue:
          "Ponpes Al-Isti'anah (3XHJ+F9C), Kp. Pangkalan Selawangi, Jl. Tugu, Pasirhalang, Kec. Sukaraja, Kab. Sukabumi 43192",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=3XHJ%2BF9C+Ponpes+al+isti%27anah+Sukaraja+Sukabumi",
      },
      resepsi: {
        label: "Ramah Tamah",
        arabicLabel: "استقبال",
        title: "Resepsi",
        date: "Minggu, 17 Januari 2027",
        shortDate: "17 . 01 . 2027",
        time: "09.00 WIB – s.d. Selesai",
        fullTime: "Minggu, 17 Januari 2027 • 09.00 WIB – s.d. Selesai",
        venue:
          "3XPH+PX5, Pasirhalang, Kec. Sukaraja, Kabupaten Sukabumi, Jawa Barat 43192",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=3XPH%2BPX5%2C+Pasirhalang%2C+Kec.+Sukaraja%2C+Kabupaten+Sukabumi%2C+Jawa+Barat+43192",
      },
    },
    gifts: [
      {
        bank: "Bank BCA",
        accountNumber: "4371920881",
        accountHolder: "a.n. Siti Fatma Fatimah",
      },
      {
        bank: "Bank Mandiri",
        accountNumber: "1300024918274",
        accountHolder: "a.n. Vikri Aulia Anwari",
      },
    ],
    assets: {
      bgMarble: "assets/bg-marble.jpg",
      archFrame: "assets/arch-frame.png",
      foliageFrame: "assets/foliage-frame.png",
      floralTop: "assets/floral-top.png",
      floralBottom: "assets/floral-bottom.png",
      pendantCenter: "assets/pendant-center.png",
      noirSmokeCover: "assets/noir-smoke-cover.webp",
      noirGoldMarble: "assets/noir-gold-marble.webp",
      noirPearlPaper: "assets/noir-pearl-paper.webp",
      noirInkBleedEdge: "assets/noir-ink-bleed-edge.webp",
      goldWaxSeal: "assets/gold-wax-seal-fv.webp",
      goldLineartFloral: "assets/gold-lineart-floral.webp",
      coverOrnateGoldFrame: "assets/cover-ornate-gold-frame.webp",
      bungaGoldKanan: "assets/bunga-gold-kanan.png",
      qrLokasi: "assets/qr-lokasi-sukabumi.webp",
      music: "assets/music.m4a?v=20261229",
    },
  };
});
