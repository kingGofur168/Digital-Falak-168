function hisabELP(data) {
  const tanggal = data.tanggal,
        bulan = data.bulanMasehi,
        tahun = data.tahunMasehi,
        zona = data.zona === undefined ? 7 : data.zona;

  if (typeof elp2000_82b === "undefined") {
    throw new Error("Mesin ELP2000-82B belum dimuat.");
  }

  if (!tanggal || !bulan || !tahun) {
    throw new Error("Tanggal Masehi tidak lengkap.");
  }

  const PI = Math.PI,
        RAD = PI / 180,
        DEG = 180 / PI;

  function normalisasi(sudut) {
    return ((sudut % 360) + 360) % 360;
  }

  function selisihSudut(sudut) {
    return ((sudut + 180) % 360 + 360) % 360 - 180;
  }

  function jdMasehi(tgl, bln, thn) {
    let a = Math.floor((14 - bln) / 12),
        y = thn + 4800 - a,
        m = bln + 12 * a - 3;

    return tgl + Math.floor((153 * m + 2) / 5) +
           365 * y + Math.floor(y / 4) -
           Math.floor(y / 100) + Math.floor(y / 400) -
           32045 - 0.5;
  }

  function deltaT(jd) {
    const t = tahun + (bulan - 1) / 12 - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t * t;
  }

  function jdTDB(jdUT) {
    const jdTT = jdUT + deltaT(jdUT) / 86400,
          g = (357.53 + 0.9856003 * (jdTT - 2451545)) * RAD,
          koreksi = 0.001657 * Math.sin(g) +
                    0.000022 * Math.sin(2 * g);

    return jdTT + koreksi / 86400;
  }

  function bujurBulan(jd) {
    const hasil = elp2000_82b.elp2000SphericalOfDate(jd);
    return normalisasi(hasil.longitude * DEG);
  }

  function bujurMatahari(jd) {
    const T = (jd - 2451545) / 36525,
          L0 = normalisasi(280.46646 + 36000.76983 * T +
                           0.0003032 * T * T),
          M = normalisasi(357.52911 + 35999.05029 * T -
                          0.0001537 * T * T +
                          T * T * T / 24490000),
          C = (1.914602 - 0.004817 * T -
               0.000014 * T * T) * Math.sin(M * RAD) +
              (0.019993 - 0.000101 * T) *
               Math.sin(2 * M * RAD) +
              0.000289 * Math.sin(3 * M * RAD);

    return normalisasi(L0 + C);
  }

  function hitungSelisih(jdUT) {
    const jdTT = jdUT + deltaT(jdUT) / 86400,
          jd = jdTDB(jdUT),
          bulan = bujurBulan(jd),
          matahari = bujurMatahari(jdTT);

    return selisihSudut(bulan - matahari);
  }

  function jdKeTanggal(jd) {
    let Z = Math.floor(jd + 0.5),
        F = jd + 0.5 - Z,
        A = Z;

    if (Z >= 2299161) {
      const alfa = Math.floor((Z - 1867216.25) / 36524.25);
      A = Z + 1 + alfa - Math.floor(alfa / 4);
    }

    const B = A + 1524,
          C = Math.floor((B - 122.1) / 365.25),
          D = Math.floor(365.25 * C),
          E = Math.floor((B - D) / 30.6001);

    let tgl = B - D - Math.floor(30.6001 * E) + F,
        bln = E < 14 ? E - 1 : E - 13,
        thn = bln > 2 ? C - 4716 : C - 4715;

    let jam = Math.floor((tgl % 1) * 24),
        menit = Math.floor((((tgl % 1) * 24) % 1) * 60),
        detik = Math.round((((((tgl % 1) * 24) % 1) * 60) % 1) * 60);

    tgl = Math.floor(tgl);

    if (detik >= 60) {
      detik = 0;
      menit++;
    }

    if (menit >= 60) {
      menit = 0;
      jam++;
    }

    return { tanggal: tgl, bulan: bln, tahun: thn,
             jam, menit, detik };
  }

  const jdAwal = jdMasehi(tanggal, bulan, tahun) - zona / 24,
        langkah = 0.25;

  let hasilIjtima = null,
      jarakTerdekat = Infinity,
      jdSebelum = jdAwal - 16,
      nilaiSebelum = hitungSelisih(jdSebelum);

  for (let i = 1; i <= 128; i++) {
    const jdSekarang = jdAwal - 16 + i * langkah,
          nilaiSekarang = hitungSelisih(jdSekarang);

    if (nilaiSebelum <= 0 && nilaiSekarang >= 0) {
      let kiri = jdSebelum,
          kanan = jdSekarang;

      for (let j = 0; j < 50; j++) {
        const tengah = (kiri + kanan) / 2,
              nilaiTengah = hitungSelisih(tengah);

        if (nilaiTengah >= 0) {
          kanan = tengah;
        } else {
          kiri = tengah;
        }
      }

      const jd = (kiri + kanan) / 2,
            jarak = Math.abs(jd - jdAwal);

      if (jarak < jarakTerdekat) {
        jarakTerdekat = jarak;
        hasilIjtima = jd;
      }
    }

    jdSebelum = jdSekarang;
    nilaiSebelum = nilaiSekarang;
  }

  if (hasilIjtima === null) {
    throw new Error("Waktu ijtima tidak ditemukan.");
  }

  const waktu = jdKeTanggal(hasilIjtima + zona / 24),
        jdHasilTDB = jdTDB(hasilIjtima);

  const dua = n => String(n).padStart(2, "0");

  const waktuIjtima =
    dua(waktu.jam) + ":" +
    dua(waktu.menit) + ":" +
    dua(waktu.detik);

  const tanggalIjtima =
    dua(waktu.tanggal) + "-" +
    dua(waktu.bulan) + "-" +
    waktu.tahun;

  const html = `
    <div class="hisab-list">
      <div class="row">
        <span>Metode</span>
        <span>ELP2000-82B</span>
      </div>
      <div class="row">
        <span>Tanggal Ijtima</span>
        <span>${tanggalIjtima}</span>
      </div>
      <div class="row">
        <span>Waktu Ijtima</span>
        <span>${waktuIjtima} WIB</span>
      </div>
      <div class="row">
        <span>JD TDB</span>
        <span>${jdHasilTDB.toFixed(8)}</span>
      </div>
    </div>
  `;

  return {
    metode: "ELP2000-82B",
    jd: hasilIjtima,
    jdTDB: jdHasilTDB,
    tanggal: tanggalIjtima,
    waktu: waktuIjtima,
    html
  };
}