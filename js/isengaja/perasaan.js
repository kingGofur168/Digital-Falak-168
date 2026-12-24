const maksudHati = (wanita) => {
  const { diam, bilang, nada, emoji } = wanita;

  const gapapa = bilang === "gapapa";
  const senyum = emoji === "🙂";

  switch (true) {
    case diam && gapapa && senyum:
      return () => "Level bahaya: maksimum. Senyumnya bukan senyum.";
    case diam && gapapa:
      return () => "Ngambek terdeteksi. Akses penjelasan ditolak.";
    case !diam && nada === "biasa":
      return () => "Sistem normal. Jangan dirusak pakai pertanyaan aneh.";
    default:
      return new Promise((_, reject) =>
        reject("MaksudHatiError: tidak bisa di-parse, coba peluk dulu")
      );
  }
};

const dia = { diam: true, bilang: "gapapa", nada: "datar", emoji: "🙂" };

console.log(maksudHati(dia)());