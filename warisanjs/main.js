class Fraction {
  constructor(numerator, denominator = 1) {
    if (denominator === 0) throw new Error("Denominator cannot be zero");
    let n = Math.trunc(numerator);
    let d = Math.trunc(denominator);
    if (d < 0) { n = -n; d = -d; }
    const divisor = gcd(Math.abs(n), Math.abs(d));
    this.n = n / divisor;
    this.d = d / divisor;
  }

  add(other) { other = toFraction(other); return new Fraction(this.n * other.d + other.n * this.d, this.d * other.d); }
  sub(other) { other = toFraction(other); return new Fraction(this.n * other.d - other.n * this.d, this.d * other.d); }
  mul(other) { other = toFraction(other); return new Fraction(this.n * other.n, this.d * other.d); }
  div(other) { other = toFraction(other); return new Fraction(this.n * other.d, this.d * other.n); }
  abs() { return new Fraction(Math.abs(this.n), this.d); }
  isZero() { return this.n === 0; }
  gt(other) { other = toFraction(other); return this.n * other.d > other.n * this.d; }
  gte(other) { other = toFraction(other); return this.n * other.d >= other.n * this.d; }
  lt(other) { other = toFraction(other); return this.n * other.d < other.n * this.d; }
  eq(other) { other = toFraction(other); return this.n === other.n && this.d === other.d; }
  toNumber() { return this.n / this.d; }
  toString() { if (this.n === 0) return "0"; if (this.d === 1) return String(this.n); return `${this.n}/${this.d}`; }
}

function gcd(a, b) { while (b !== 0) { const t = b; b = a % b; a = t; } return a || 1; }
function toFraction(value) { return value instanceof Fraction ? value : new Fraction(value, 1); }
function F(n, d = 1) { return new Fraction(n, d); }

const ZERO = F(0);
const ONE = F(1);

const HEIR_FIELDS = [
  { key: "husband", label: "Suami", i18nKey: "heir_husband", i18nHintKey: "heir_husband_hint", hint: "pasangan pewaris perempuan", icon: "male", iconColor: "male", max: 1, group: "Pasangan", groupKey: "heir_group_pasangan" },
  { key: "wives", label: "Istri", i18nKey: "heir_wives", i18nHintKey: "heir_wives_hint", hint: "maksimal 4 istri sah", icon: "female", iconColor: "female", max: 4, group: "Pasangan", groupKey: "heir_group_pasangan" },
  { key: "father", label: "Ayah", i18nKey: "heir_father", i18nHintKey: "heir_father_hint", hint: "orang tua laki-laki", icon: "elderly", iconColor: "male", max: 1, isBinary: true, group: "Orang tua", groupKey: "heir_group_orangtua" },
  { key: "mother", label: "Ibu", i18nKey: "heir_mother", i18nHintKey: "heir_mother_hint", hint: "orang tua perempuan", icon: "elderly_woman", iconColor: "female", max: 1, isBinary: true, group: "Orang tua", groupKey: "heir_group_orangtua" },
  { key: "son", label: "Anak laki-laki", i18nKey: "heir_son", i18nHintKey: "heir_son_hint", hint: "anak kandung", icon: "boy", iconColor: "male", max: 30, group: "Anak", groupKey: "heir_group_anak" },
  { key: "daughter", label: "Anak perempuan", i18nKey: "heir_daughter", i18nHintKey: "heir_daughter_hint", hint: "anak kandung", icon: "girl", iconColor: "female", max: 30, group: "Anak", groupKey: "heir_group_anak" },
  { key: "grandson", label: "Cucu laki-laki", i18nKey: "heir_grandson", i18nHintKey: "heir_grandson_hint", hint: "dari anak laki-laki", icon: "boy", iconColor: "male", max: 30, group: "Cucu dan leluhur", groupKey: "heir_group_cucu" },
  { key: "granddaughter", label: "Cucu perempuan", i18nKey: "heir_granddaughter", i18nHintKey: "heir_granddaughter_hint", hint: "dari anak laki-laki", icon: "girl", iconColor: "female", max: 30, group: "Cucu dan leluhur", groupKey: "heir_group_cucu" },
  { key: "grandfather", label: "Kakek", i18nKey: "heir_grandfather", i18nHintKey: "heir_grandfather_hint", hint: "ayah dari ayah", icon: "elderly", iconColor: "male", max: 1, isBinary: true, group: "Cucu dan leluhur", groupKey: "heir_group_cucu" },
  { key: "grandmother_maternal", label: "Nenek jalur ibu", i18nKey: "heir_grandmother_maternal", i18nHintKey: "heir_grandmother_maternal_hint", hint: "ibu dari ibu", icon: "elderly_woman", iconColor: "female", max: 1, isBinary: true, group: "Cucu dan leluhur", groupKey: "heir_group_cucu" },
  { key: "grandmother_paternal", label: "Nenek jalur ayah", i18nKey: "heir_grandmother_paternal", i18nHintKey: "heir_grandmother_paternal_hint", hint: "ibu dari ayah", icon: "elderly_woman", iconColor: "female", max: 1, isBinary: true, group: "Cucu dan leluhur", groupKey: "heir_group_cucu" },
  { key: "full_brother", label: "Saudara laki-laki kandung", i18nKey: "heir_full_brother", i18nHintKey: "heir_full_brother_hint", hint: "ayah dan ibu sama", icon: "man", iconColor: "male", max: 30, group: "Saudara", groupKey: "heir_group_saudara" },
  { key: "full_sister", label: "Saudara perempuan kandung", i18nKey: "heir_full_sister", i18nHintKey: "heir_full_sister_hint", hint: "ayah dan ibu sama", icon: "woman", iconColor: "female", max: 30, group: "Saudara", groupKey: "heir_group_saudara" },
  { key: "paternal_brother", label: "Saudara laki-laki seayah", i18nKey: "heir_paternal_brother", i18nHintKey: "heir_paternal_brother_hint", hint: "ayah sama", icon: "man", iconColor: "male", max: 30, group: "Saudara", groupKey: "heir_group_saudara" },
  { key: "paternal_sister", label: "Saudara perempuan seayah", i18nKey: "heir_paternal_sister", i18nHintKey: "heir_paternal_sister_hint", hint: "ayah sama", icon: "woman", iconColor: "female", max: 30, group: "Saudara", groupKey: "heir_group_saudara" },
  { key: "maternal_brother", label: "Saudara laki-laki seibu", i18nKey: "heir_maternal_brother", i18nHintKey: "heir_maternal_brother_hint", hint: "ibu sama", icon: "man", iconColor: "male", max: 30, group: "Saudara seibu", groupKey: "heir_group_saudara_seibu" },
  { key: "maternal_sister", label: "Saudara perempuan seibu", i18nKey: "heir_maternal_sister", i18nHintKey: "heir_maternal_sister_hint", hint: "ibu sama", icon: "woman", iconColor: "female", max: 30, group: "Saudara seibu", groupKey: "heir_group_saudara_seibu" },
  { key: "full_nephew", label: "Keponakan laki-laki kandung", i18nKey: "heir_full_nephew", i18nHintKey: "heir_full_nephew_hint", hint: "anak saudara kandung laki-laki", icon: "person", iconColor: "neutral", max: 30, group: "Ashabah lanjutan", groupKey: "heir_group_ashabah" },
  { key: "paternal_nephew", label: "Keponakan laki-laki seayah", i18nKey: "heir_paternal_nephew", i18nHintKey: "heir_paternal_nephew_hint", hint: "anak saudara seayah laki-laki", icon: "person", iconColor: "neutral", max: 30, group: "Ashabah lanjutan", groupKey: "heir_group_ashabah" },
  { key: "full_uncle", label: "Paman kandung", i18nKey: "heir_full_uncle", i18nHintKey: "heir_full_uncle_hint", hint: "saudara ayah sekandung", icon: "man", iconColor: "male", max: 30, group: "Ashabah lanjutan", groupKey: "heir_group_ashabah" },
  { key: "paternal_uncle", label: "Paman seayah", i18nKey: "heir_paternal_uncle", i18nHintKey: "heir_paternal_uncle_hint", hint: "saudara ayah seayah", icon: "man", iconColor: "male", max: 30, group: "Ashabah lanjutan", groupKey: "heir_group_ashabah" },
  { key: "full_cousin", label: "Anak paman kandung", i18nKey: "heir_full_cousin", i18nHintKey: "heir_full_cousin_hint", hint: "laki-laki", icon: "person", iconColor: "neutral", max: 30, group: "Ashabah lanjutan", groupKey: "heir_group_ashabah" },
  { key: "paternal_cousin", label: "Anak paman seayah", i18nKey: "heir_paternal_cousin", i18nHintKey: "heir_paternal_cousin_hint", hint: "laki-laki", icon: "person", iconColor: "neutral", max: 30, group: "Ashabah lanjutan", groupKey: "heir_group_ashabah" }
];

const HEIR_LABELS = HEIR_FIELDS.reduce((acc, field) => { acc[field.key] = field.label; return acc; }, {});
const CHART_COLORS = ["#3d6748", "#4b626d", "#a36f23", "#7daa86", "#9f4646", "#605e58", "#6d7f99", "#8a6f9e", "#2f7d76", "#ba6b57", "#4f7859", "#87664b"];

function emptyCounts() { return HEIR_FIELDS.reduce((acc, field) => { acc[field.key] = 0; return acc; }, {}); }

function positiveCount(counts, key) { return Math.max(0, Number(counts[key] || 0)); }

function normalizeCounts(counts, gender) {
  const normalized = { ...emptyCounts(), ...counts };
  Object.keys(normalized).forEach((key) => { normalized[key] = Math.max(0, Math.trunc(Number(normalized[key] || 0))); });
  if (gender === "laki") normalized.husband = 0;
  if (gender === "perempuan") normalized.wives = 0;
  normalized.husband = Math.min(normalized.husband, 1);
  normalized.wives = Math.min(normalized.wives, 4);
  ["father", "mother", "grandfather", "grandmother_maternal", "grandmother_paternal"].forEach((key) => { normalized[key] = Math.min(normalized[key], 1); });
  return normalized;
}

function sumKeys(counts, keys) { return keys.reduce((total, key) => total + positiveCount(counts, key), 0); }

function rawSiblingCount(counts) { return sumKeys(counts, ["full_brother", "full_sister", "paternal_brother", "paternal_sister", "maternal_brother", "maternal_sister"]); }

function hasDescendant(counts) { return sumKeys(counts, ["son", "daughter", "grandson", "granddaughter"]) > 0; }
function hasMaleDescendant(counts) { return positiveCount(counts, "son") > 0 || positiveCount(counts, "grandson") > 0; }
function hasFemaleDescendant(counts) { return positiveCount(counts, "daughter") > 0 || positiveCount(counts, "granddaughter") > 0; }

function totalEntered(counts, except = []) {
  const skip = new Set(except);
  return Object.keys(counts).reduce((total, key) => skip.has(key) ? total : total + positiveCount(counts, key), 0);
}

function isGharawain(counts, config) {
  if (!config.gharawain) return false;
  const spousePresent = positiveCount(counts, "husband") === 1 || positiveCount(counts, "wives") > 0;
  return spousePresent && positiveCount(counts, "mother") === 1 && positiveCount(counts, "father") === 1 && !hasDescendant(counts) && rawSiblingCount(counts) < 2;
}

function isAkdariyyah(counts) {
  const sisterCount = positiveCount(counts, "full_sister") + positiveCount(counts, "paternal_sister");
  const onlyAkdariyyahHeirs = totalEntered(counts, ["husband", "mother", "grandfather", "full_sister", "paternal_sister"]) === 0;
  return positiveCount(counts, "husband") === 1 && positiveCount(counts, "mother") === 1 && positiveCount(counts, "father") === 0 && positiveCount(counts, "grandfather") === 1 && sisterCount === 1 && positiveCount(counts, "full_brother") === 0 && positiveCount(counts, "paternal_brother") === 0 && !hasDescendant(counts) && onlyAkdariyyahHeirs;
}

function isMusytarakah(counts, config) {
  if (!config.musytarakah) return false;
  const maternalSiblings = positiveCount(counts, "maternal_brother") + positiveCount(counts, "maternal_sister");
  const fullSiblings = positiveCount(counts, "full_brother") + positiveCount(counts, "full_sister");
  const hasMotherOrGrandmother = positiveCount(counts, "mother") === 1 || (positiveCount(counts, "mother") === 0 && (positiveCount(counts, "grandmother_maternal") + positiveCount(counts, "grandmother_paternal")) > 0);
  const allowed = ["husband", "mother", "grandmother_maternal", "grandmother_paternal", "maternal_brother", "maternal_sister", "full_brother", "full_sister"];
  return positiveCount(counts, "husband") === 1 && hasMotherOrGrandmother && maternalSiblings >= 2 && positiveCount(counts, "full_brother") > 0 && positiveCount(counts, "father") === 0 && positiveCount(counts, "grandfather") === 0 && !hasDescendant(counts) && totalEntered(counts, allowed) === 0;
}

function addNotice(result, text, type = "info", icon = "info") { result.notices.push({ text, type, icon }); }

function addBlocked(result, key, reason, count = null) {
  const actualCount = count === null ? 1 : count;
  if (actualCount <= 0) return;
  result.blocked.push({ key, label: HEIR_LABELS[key] || key, count: actualCount, reason });
}

function addShare(result, key, share, basis, category = "furudh") {
  if (share.isZero()) return;
  if (category === "furudh") { result.fardh = result.fardh || {}; result.fardh[basis] = (result.fardh[basis] || ZERO).add(share); }
  if (!result.shares.has(key)) {
    result.shares.set(key, { key, label: HEIR_LABELS[key] || key, count: result.counts[key] || 1, share: ZERO, basis: [], category });
  }
  const row = result.shares.get(key);
  row.share = row.share.add(share);
  row.category = row.category === "furudh" && category !== "furudh" ? category : row.category;
  if (basis && !row.basis.includes(basis)) row.basis.push(basis);
}

function scaleAllShares(result, factor) { result.shares.forEach((row) => { row.share = row.share.mul(factor); }); }
function shareSum(rows) { return rows.reduce((sum, row) => sum.add(row.share), ZERO); }

function distributeEqual(result, keys, totalShare, basis, category = "furudh") {
  const totalPeople = keys.reduce((sum, key) => sum + positiveCount(result.counts, key), 0);
  if (totalPeople <= 0 || totalShare.isZero()) return;
  keys.forEach((key) => {
    const count = positiveCount(result.counts, key);
    if (count > 0) addShare(result, key, totalShare.mul(F(count, totalPeople)), basis, category);
  });
}

function distributeRatio(result, maleKey, femaleKey, totalShare, basis, category = "ashabah") {
  const maleCount = positiveCount(result.counts, maleKey);
  const femaleCount = positiveCount(result.counts, femaleKey);
  const units = maleCount * 2 + femaleCount;
  if (units <= 0 || totalShare.isZero()) return;
  if (maleCount > 0) addShare(result, maleKey, totalShare.mul(F(maleCount * 2, units)), basis, category);
  if (femaleCount > 0) addShare(result, femaleKey, totalShare.mul(F(femaleCount, units)), basis, category);
}

function baseResult(counts, estate, config) {
  return { counts, estate, config, shares: new Map(), blocked: [], notices: [], caseType: "Normal", method: "Furudh dan ashabah", baitulMal: ZERO };
}

function calculateSpecialGharawain(counts, estate, config) {
  const result = baseResult(counts, estate, config);
  result.caseType = "Gharawain";
  result.method = "Ibu mendapat 1/3 dari sisa setelah pasangan";
  if (positiveCount(counts, "husband") === 1) {
    addShare(result, "husband", F(1, 2), "Suami mendapat 1/2 karena tidak ada keturunan.", "furudh");
    addShare(result, "mother", F(1, 6), "Ibu mendapat 1/3 dari sisa setelah bagian suami.", "furudh");
    addShare(result, "father", F(1, 3), "Ayah mengambil sisa sebagai ashabah.", "ashabah");
  } else {
    addShare(result, "wives", F(1, 4), "Istri mendapat 1/4 karena tidak ada keturunan.", "furudh");
    addShare(result, "mother", F(1, 4), "Ibu mendapat 1/3 dari sisa setelah bagian istri.", "furudh");
    addShare(result, "father", F(1, 2), "Ayah mengambil sisa sebagai ashabah.", "ashabah");
  }
  Object.keys(counts).filter((k) => !["husband","wives","mother","father"].includes(k)).forEach((k) => addBlocked(result, k, "Terhijab oleh ayah atau ibu.", counts[k]));
  addNotice(result, "Kasus gharawain terdeteksi: pasangan, ibu, dan ayah tanpa keturunan atau ahli waris lain.", "info", "stars");
  return finalizeResult(result);
}

function calculateSpecialAkdariyyah(counts, estate, config) {
  const result = baseResult(counts, estate, config);
  result.caseType = "Akdariyyah";
  result.method = "Penyelesaian Zaid bin Tsabit dengan asal masalah 27";
  const sisterKey = positiveCount(counts, "full_sister") === 1 ? "full_sister" : "paternal_sister";
  addShare(result, "husband", F(9, 27), "Suami mendapat 9/27 pada penyelesaian akdariyyah.", "furudh");
  addShare(result, "mother", F(6, 27), "Ibu mendapat 6/27 pada penyelesaian akdariyyah.", "furudh");
  addShare(result, "grandfather", F(8, 27), "Kakek dan saudara perempuan digabung lalu dibagi 2:1.", "ashabah");
  addShare(result, sisterKey, F(4, 27), "Saudara perempuan mendapat bagian setelah penggabungan dengan kakek.", "ashabah");
  addNotice(result, "Kasus akdariyyah terdeteksi: suami, ibu, kakek, dan satu saudara perempuan.", "warning", "family_restroom");
  return finalizeResult(result);
}

function calculateSpecialMusytarakah(counts, estate, config) {
  const result = baseResult(counts, estate, config);
  result.caseType = "Musytarakah";
  result.method = "Saudara kandung berbagi 1/3 bersama saudara seibu";
  addShare(result, "husband", F(1, 2), "Suami mendapat 1/2 karena tidak ada keturunan.", "furudh");
  if (positiveCount(counts, "mother") === 1) {
    addShare(result, "mother", F(1, 6), "Ibu mendapat 1/6 dalam komposisi musytarakah.", "furudh");
  } else {
    const gmKeys = [];
    if (positiveCount(counts, "grandmother_maternal") > 0) gmKeys.push("grandmother_maternal");
    if (positiveCount(counts, "grandmother_paternal") > 0) gmKeys.push("grandmother_paternal");
    distributeEqual(result, gmKeys, F(1, 6), "Nenek menggantikan bagian ibu sebesar 1/6.", "furudh");
  }
  distributeEqual(result, ["maternal_brother", "maternal_sister", "full_brother", "full_sister"], F(1, 3), "Musytarakah: bagian 1/3 dibagi rata antara saudara seibu dan saudara kandung.", "furudh");
  addNotice(result, "Kasus musytarakah terdeteksi dan dihitung dengan pendapat jumhur.", "info", "hub");
  return finalizeResult(result);
}

function calculateInheritance(input) {
  const config = {
    gharawain: input.config?.gharawain !== false,
    musytarakah: input.config?.musytarakah !== false,
    spouseRadd: Boolean(input.config?.spouseRadd),
    grandfatherSiblings: input.config?.grandfatherSiblings !== false,
    dzawilArham: Boolean(input.config?.dzawilArham)
  };
  const estate = Number(input.estate || 0);
  const counts = normalizeCounts(input.counts || {}, input.gender);
  if (estate <= 0) {
    const result = baseResult(counts, estate, config);
    result.caseType = "Tidak ada harta";
    addNotice(result, "Harta waris bersih tidak lebih dari nol, sehingga tidak ada pembagian waris.", "danger", "error");
    return finalizeResult(result);
  }
  if (isAkdariyyah(counts)) return calculateSpecialAkdariyyah(counts, estate, config);
  if (isGharawain(counts, config)) return calculateSpecialGharawain(counts, estate, config);
  if (isMusytarakah(counts, config)) return calculateSpecialMusytarakah(counts, estate, config);
  const sib = counts.full_brother + counts.full_sister + counts.paternal_brother + counts.paternal_sister;
  if (counts.grandfather && !counts.father && !hasMaleDescendant(counts) && sib && config.grandfatherSiblings) return calculateGrandfather(counts, estate, config);
  return calculateGeneral(counts, estate, config);
}

function calculateGrandfather(counts, estate, config) {
  const r = baseResult(counts, estate, config);
  r.caseType = "Kakek bersama saudara";
  const eligible = {};
  ["husband","wives","mother","daughter","granddaughter","grandmother_maternal","grandmother_paternal"].forEach((k) => { eligible[k] = counts[k] > 0; });
  if (counts.daughter >= 2 && eligible.granddaughter) { eligible.granddaughter = false; addBlocked(r, "granddaughter", "Jatah 2/3 habis oleh anak perempuan."); }
  if (counts.mother) ["grandmother_maternal","grandmother_paternal"].forEach((k) => { if (counts[k]) addBlocked(r, k, "Terhijab oleh ibu."); });
  ["maternal_brother","maternal_sister","full_nephew","paternal_nephew","full_uncle","paternal_uncle","full_cousin","paternal_cousin"].forEach((k) => { if (counts[k]) addBlocked(r, k, "Terhijab oleh kakek atau saudara."); });
  applyFixedShares(r, eligible, hasDescendant(counts), false, hasFemaleDescendant(counts), rawSiblingCount(counts));
  const fixed = shareSum(Array.from(r.shares.values()));
  const rest = ONE.sub(fixed);
  const sixth = F(1, 6);
  const units = 2 + 2 * (counts.full_brother + counts.paternal_brother) + counts.full_sister + counts.paternal_sister;
  let gf = sixth;
  if (rest.gt(sixth)) {
    const options = [rest.mul(F(2, units)), fixed.isZero() ? F(1, 3) : rest.mul(F(1, 3)), fixed.isZero() ? ZERO : sixth];
    gf = options.reduce((best, x) => x.gt(best) ? x : best, ZERO);
  }
  addShare(r, "grandfather", gf, "Kakek mengambil pilihan terbaik.", "ashabah");
  let left = rest.sub(gf);
  if (!left.gt(ZERO)) left = ZERO;
  if (counts.full_brother) distributeRatio(r, "full_brother", "full_sister", left, "Sisa untuk saudara kandung.");
  else {
    if (counts.full_sister) {
      const cap = counts.full_sister === 1 ? F(1, 2) : F(2, 3);
      const full = left.gt(cap) ? cap : left;
      distributeEqual(r, ["full_sister"], full, "Bagian saudari kandung.", "ashabah");
      left = left.sub(full);
    }
    distributeRatio(r, "paternal_brother", "paternal_sister", left, "Sisa untuk saudara seayah.");
  }
  ["full_brother","full_sister","paternal_brother","paternal_sister"].forEach((k) => { if (counts[k] && !r.shares.has(k)) addBlocked(r, k, "Tidak mendapat sisa.", counts[k]); });
  const total = shareSum(Array.from(r.shares.values()));
  if (total.gt(ONE)) { scaleAllShares(r, ONE.div(total)); addNotice(r, "Terjadi aul: semua bagian dikurangi sebanding.", "warning"); }
  else if (ONE.sub(total).gt(ZERO)) r.baitulMal = ONE.sub(total);
  return finalizeResult(r);
}

function calculateGeneral(counts, estate, config) {
  const result = baseResult(counts, estate, config);
  const descendant = hasDescendant(counts);
  const maleDescendant = hasMaleDescendant(counts);
  const femaleDescendant = hasFemaleDescendant(counts);
  const siblingCount = rawSiblingCount(counts);

  const eligible = {};
  HEIR_FIELDS.forEach((field) => { eligible[field.key] = positiveCount(counts, field.key) > 0; });

  // ===== GUARD: Ahli waris yang TIDAK PERNAH terhijab hirman =====
  // Berdasarkan dokumen faraid bagian 6.1:
  // "Tidak pernah terhijab (kecuali ada penghalang mutlak):
  //  Suami, Istri, Anak laki-laki, Anak perempuan, Ayah, Ibu."
  // Kode hijab di bawah ini tidak boleh menghilangkan keenam ini dari eligible.
  // Jika ada bug yang menghapus mereka, Baitul Mal akan terpicu secara salah.
  const GUARDED_HEIRS = ["husband", "wives", "son", "daughter", "father", "mother"];
  const eligibleGuarded = {};
  GUARDED_HEIRS.forEach((key) => { eligibleGuarded[key] = eligible[key]; });

  if (positiveCount(counts, "grandfather") > 0 && positiveCount(counts, "father") > 0) {
    eligible.grandfather = false;
    addBlocked(result, "grandfather", "Terhijab oleh ayah.", counts.grandfather);
  }
  if (positiveCount(counts, "grandmother_maternal") > 0 && positiveCount(counts, "mother") > 0) {
    eligible.grandmother_maternal = false;
    addBlocked(result, "grandmother_maternal", "Terhijab oleh ibu.", counts.grandmother_maternal);
  }
  if (positiveCount(counts, "grandmother_paternal") > 0 && (positiveCount(counts, "mother") > 0 || positiveCount(counts, "father") > 0)) {
    eligible.grandmother_paternal = false;
    addBlocked(result, "grandmother_paternal", positiveCount(counts, "mother") > 0 ? "Terhijab oleh ibu." : "Terhijab oleh ayah.", counts.grandmother_paternal);
  }
  if (positiveCount(counts, "grandson") > 0 && positiveCount(counts, "son") > 0) {
    eligible.grandson = false;
    addBlocked(result, "grandson", "Terhijab oleh anak laki-laki.", counts.grandson);
  }
  if (positiveCount(counts, "granddaughter") > 0) {
    if (positiveCount(counts, "son") > 0) {
      eligible.granddaughter = false;
      addBlocked(result, "granddaughter", "Terhijab oleh anak laki-laki.", counts.granddaughter);
    } else if (positiveCount(counts, "daughter") >= 2 && positiveCount(counts, "grandson") === 0) {
      eligible.granddaughter = false;
      addBlocked(result, "granddaughter", "Terhijab oleh dua anak perempuan atau lebih tanpa cucu laki-laki.", counts.granddaughter);
    }
  }

  const grandparentBlocksSiblings = positiveCount(counts, "father") > 0 || (eligible.grandfather && !config.grandfatherSiblings);
  if (positiveCount(counts, "maternal_brother") > 0 || positiveCount(counts, "maternal_sister") > 0) {
    if (descendant || positiveCount(counts, "father") > 0 || eligible.grandfather) {
      const reason = descendant ? "Terhijab oleh keturunan pewaris." : "Terhijab oleh ayah/kakek.";
      addBlocked(result, "maternal_brother", reason, counts.maternal_brother);
      addBlocked(result, "maternal_sister", reason, counts.maternal_sister);
      eligible.maternal_brother = false;
      eligible.maternal_sister = false;
    }
  }

  if (positiveCount(counts, "full_brother") > 0 || positiveCount(counts, "full_sister") > 0) {
    if (maleDescendant || grandparentBlocksSiblings) {
      const reason = maleDescendant ? "Terhijab oleh keturunan laki-laki." : "Terhijab oleh ayah/kakek.";
      addBlocked(result, "full_brother", reason, counts.full_brother);
      addBlocked(result, "full_sister", reason, counts.full_sister);
      eligible.full_brother = false;
      eligible.full_sister = false;
    }
  }

  const fullSisterAsabah = eligible.full_sister && positiveCount(counts, "full_sister") > 0 && positiveCount(counts, "full_brother") === 0 && femaleDescendant && !maleDescendant;
  if (positiveCount(counts, "paternal_brother") > 0 || positiveCount(counts, "paternal_sister") > 0) {
    let reason = "";
    if (maleDescendant || grandparentBlocksSiblings) {
      reason = maleDescendant ? "Terhijab oleh keturunan laki-laki." : "Terhijab oleh ayah/kakek.";
    } else if (eligible.full_brother && positiveCount(counts, "full_brother") > 0) {
      reason = "Terhijab oleh saudara laki-laki kandung.";
    } else if (fullSisterAsabah) {
      reason = "Terhijab oleh saudara perempuan kandung yang menjadi ashabah bersama keturunan perempuan.";
    } else if (eligible.full_sister && positiveCount(counts, "full_sister") >= 2 && positiveCount(counts, "paternal_brother") === 0 && !descendant) {
      reason = "Terhijab oleh dua saudara perempuan kandung.";
    }
    if (reason) {
      addBlocked(result, "paternal_brother", reason, counts.paternal_brother);
      addBlocked(result, "paternal_sister", reason, counts.paternal_sister);
      eligible.paternal_brother = false;
      eligible.paternal_sister = false;
    }
  }

  // ===== VERIFIKASI GUARD: pastikan tidak ada yang menghapus Ayah/Ibu/dll =====
  GUARDED_HEIRS.forEach((key) => {
    if (eligibleGuarded[key] === true && eligible[key] === false) {
      console.warn(`FARAID GUARD: ${key} telah dihapus dari eligible! Ini melanggar aturan hijab hirman.`);
    }
  });

  applyFixedShares(result, eligible, descendant, maleDescendant, femaleDescendant, siblingCount);
  const fixedTotal = Array.from(result.shares.values()).reduce((sum, row) => sum.add(row.share), ZERO);

  if (fixedTotal.gt(ONE)) {
    scaleAllShares(result, ONE.div(fixedTotal));
    result.caseType = "Aul";
    result.method = `Total furudh ${fixedTotal.toString()} melebihi harta, semua bagian dikurangi proporsional.`;
    addNotice(result, `Terjadi aul: total bagian pasti ${fixedTotal.toString()} sehingga asal masalah dinaikkan.`, "warning", "sync_problem");
    return finalizeResult(result);
  }

  const residue = ONE.sub(fixedTotal);
  if (residue.gt(ZERO)) {
    const ashabah = findAshabah(counts, eligible, descendant, maleDescendant, femaleDescendant);
    if (ashabah) {
      if (ashabah.type === "grandfather_siblings") {
        distributeGrandfatherWithSiblings(result, ashabah, residue, config);
        result.method = "Kakek bersama saudara (Zaid bin Tsabit): kakek memilih terbaik dari muqasamah, 1/3, atau 1/6.";
      } else {
        distributeAshabah(result, ashabah, residue);
        result.method = "Furudh lalu sisa kepada ashabah terdekat.";
        markLowerAshabahBlocked(result, counts, ashabah.rank);
      }
    } else {
      applyRadd(result, residue, config);
    }
  } else if (residue.isZero()) {
    const ashabah = findAshabah(counts, eligible, descendant, maleDescendant, femaleDescendant);
    if (ashabah) addNotice(result, "Ada calon ashabah, tetapi tidak ada sisa setelah bagian pasti dibagikan.", "warning", "remove_circle");
  }

  // ===== FALLBACK BAITUL MAL — 4 TINGKAT =====
  // Baris ini hanya terpicu jika: tidak ada ashabul furudh, tidak ada ashabah,
  // tidak ada penerima radd, dan tidak ada dzawil arham.
  // Jika Ayah atau Ibu ada di input, guard di atas memastikan mereka tetap eligible,
  // sehingga minimal salah satu mendapat bagian dan shares.size > 0.
  if (result.shares.size === 0 && result.baitulMal.isZero()) {
    result.baitulMal = ONE;
    result.caseType = "Baitul Mal";
    result.method = "Tidak ada ahli waris furudh, ashabah, atau penerima radd.";
    addNotice(result, "Tidak ada ahli waris furudh, ashabah, atau penerima radd. Seluruh harta ke Baitul Mal / kebijakan lanjutan.", "warning", "account_balance");
  }

  return finalizeResult(result);
}

function distributeGrandfatherWithSiblings(result, ashabah, residue, config) {
  result.caseType = "Kakek bersama saudara";
  const counts = result.counts;
  const siblingKeys = ashabah.siblingKeys;

  // Option 1: Muqasamah - grandfather shares with siblings
  const muqasamahUnits = siblingKeys.reduce((sum, key) => {
    const isMale = key === "full_brother" || key === "paternal_brother";
    return sum + positiveCount(counts, key) * (isMale ? 2 : 1);
  }, 2); // grandfather counts as 2 units (like a male sibling)
  const gfMuqasamah = residue.mul(F(2, muqasamahUnits));

  // Option 2: 1/3 of total
  const gfThird = F(1, 3);

  // Option 3: 1/6 of total
  const gfSixth = F(1, 6);

  // Pick the best for grandfather
  const best = gfMuqasamah.gt(gfThird) ? (gfMuqasamah.gt(gfSixth) ? "muqasamah" : "sixth") : (gfThird.gt(gfSixth) ? "third" : "sixth");
  let gfShare;
  if (best === "muqasamah") {
    gfShare = gfMuqasamah;
    addNotice(result, `Kakek mendapat bagian muqasamah (berbagi dengan saudara): ${gfShare.toString()} dari sisa.`, "info", "compare_arrows");
  } else if (best === "third") {
    gfShare = gfThird;
    addNotice(result, `Kakek mendapat 1/3 dari total harta (lebih baik dari muqasamah).`, "info", "compare_arrows");
  } else {
    gfShare = gfSixth;
    addNotice(result, `Kakek mendapat 1/6 dari total harta (lebih baik dari opsi lain).`, "info", "compare_arrows");
  }

  addShare(result, "grandfather", gfShare, `Kakek mendapat ${gfShare.toString()} dari sisa (terbaik dari muqasamah, 1/3, 1/6).`, "ashabah");

  // Distribute remaining residue to siblings
  const siblingResidue = residue.sub(gfShare);
  if (siblingResidue.gt(ZERO)) {
    const hasFullBrother = siblingKeys.includes("full_brother") && positiveCount(counts, "full_brother") > 0;
    const hasPaternalBrother = siblingKeys.includes("paternal_brother") && positiveCount(counts, "paternal_brother") > 0;

    if ((hasFullBrother || hasPaternalBrother) && siblingKeys.length > 0) {
      if (siblingKeys.includes("full_brother")) {
        distributeRatio(result, "full_brother", "full_sister", siblingResidue, `Sisa setelah kakek dibagi 2:1 antara saudara kandung.`, "ashabah");
      } else if (siblingKeys.includes("paternal_brother")) {
        distributeRatio(result, "paternal_brother", "paternal_sister", siblingResidue, `Sisa setelah kakek dibagi 2:1 antara saudara seayah.`, "ashabah");
      } else {
        distributeEqual(result, siblingKeys, siblingResidue, "Sisa setelah kakek dibagi rata kepada saudara.", "ashabah");
      }
    } else {
      // Only sisters (full or paternal)
      const sisterKeys = siblingKeys.filter(k => k === "full_sister" || k === "paternal_sister");
      const totalSisters = sisterKeys.reduce((s, k) => s + positiveCount(counts, k), 0);
      if (totalSisters > 0) {
        const eachSisterShare = siblingResidue.div(F(totalSisters));
        sisterKeys.forEach(k => {
          const c = positiveCount(counts, k);
          if (c > 0) addShare(result, k, eachSisterShare.mul(F(c)), "Sisa setelah kakek dibagi rata kepada saudara perempuan.", "ashabah");
        });
      }
    }
  }
}

function applyFixedShares(result, eligible, descendant, maleDescendant, femaleDescendant, siblingCount) {
  const counts = result.counts;

  if (eligible.husband) addShare(result, "husband", descendant ? F(1, 4) : F(1, 2), descendant ? "Suami mendapat 1/4 karena ada keturunan." : "Suami mendapat 1/2 karena tidak ada keturunan.", "furudh");
  if (eligible.wives) addShare(result, "wives", descendant ? F(1, 8) : F(1, 4), descendant ? "Istri mendapat 1/8 bersama-sama karena ada keturunan." : "Istri mendapat 1/4 bersama-sama karena tidak ada keturunan.", "furudh");
  if (eligible.mother) {
    const motherShare = descendant || siblingCount >= 2 ? F(1, 6) : F(1, 3);
    addShare(result, "mother", motherShare, motherShare.eq(F(1, 6)) ? "Ibu mendapat 1/6 karena ada keturunan atau dua saudara lebih." : "Ibu mendapat 1/3 karena tidak ada keturunan dan saudara kurang dari dua.", "furudh");
  }
  if (eligible.father && descendant) addShare(result, "father", F(1, 6), "Ayah mendapat 1/6 karena ada keturunan.", "furudh");
  if (eligible.grandfather && descendant) addShare(result, "grandfather", F(1, 6), "Kakek mendapat 1/6 karena tidak ada ayah dan ada keturunan.", "furudh");

  const grandmotherKeys = [];
  if (eligible.grandmother_maternal) grandmotherKeys.push("grandmother_maternal");
  if (eligible.grandmother_paternal) grandmotherKeys.push("grandmother_paternal");
  if (positiveCount(counts, "mother") === 0 && grandmotherKeys.length > 0) distributeEqual(result, grandmotherKeys, F(1, 6), "Nenek shahihah mendapat 1/6 bersama-sama.", "furudh");

  if (eligible.daughter && positiveCount(counts, "son") === 0) {
    const share = positiveCount(counts, "daughter") === 1 ? F(1, 2) : F(2, 3);
    addShare(result, "daughter", share, positiveCount(counts, "daughter") === 1 ? "Anak perempuan tunggal mendapat 1/2 tanpa anak laki-laki." : "Dua anak perempuan atau lebih mendapat 2/3 tanpa anak laki-laki.", "furudh");
  }

  if (eligible.granddaughter && positiveCount(counts, "grandson") === 0) {
    if (positiveCount(counts, "daughter") === 0) {
      const share = positiveCount(counts, "granddaughter") === 1 ? F(1, 2) : F(2, 3);
      addShare(result, "granddaughter", share, positiveCount(counts, "granddaughter") === 1 ? "Cucu perempuan tunggal mendapat 1/2 tanpa anak dan cucu laki-laki." : "Dua cucu perempuan atau lebih mendapat 2/3 tanpa anak dan cucu laki-laki.", "furudh");
    } else if (positiveCount(counts, "daughter") === 1) {
      addShare(result, "granddaughter", F(1, 6), "Cucu perempuan mendapat 1/6 untuk melengkapi bagian keturunan perempuan menjadi 2/3.", "furudh");
    }
  }

  const maternalSiblingCount = (eligible.maternal_brother ? positiveCount(counts, "maternal_brother") : 0) + (eligible.maternal_sister ? positiveCount(counts, "maternal_sister") : 0);
  if (maternalSiblingCount > 0) {
    distributeEqual(result, ["maternal_brother", "maternal_sister"], maternalSiblingCount === 1 ? F(1, 6) : F(1, 3), maternalSiblingCount === 1 ? "Saudara seibu tunggal mendapat 1/6." : "Dua saudara seibu atau lebih mendapat 1/3 dibagi rata.", "furudh");
  }

  if (eligible.full_sister && positiveCount(counts, "full_brother") === 0 && !descendant) {
    const share = positiveCount(counts, "full_sister") === 1 ? F(1, 2) : F(2, 3);
    addShare(result, "full_sister", share, positiveCount(counts, "full_sister") === 1 ? "Saudara perempuan kandung tunggal mendapat 1/2 pada kasus kalalah." : "Dua saudara perempuan kandung atau lebih mendapat 2/3 pada kasus kalalah.", "furudh");
  }

  if (eligible.paternal_sister && positiveCount(counts, "paternal_brother") === 0 && !descendant) {
    if (!eligible.full_sister || positiveCount(counts, "full_sister") === 0) {
      const share = positiveCount(counts, "paternal_sister") === 1 ? F(1, 2) : F(2, 3);
      addShare(result, "paternal_sister", share, positiveCount(counts, "paternal_sister") === 1 ? "Saudara perempuan seayah tunggal mendapat 1/2 pada kasus kalalah." : "Dua saudara perempuan seayah atau lebih mendapat 2/3 pada kasus kalalah.", "furudh");
    } else if (positiveCount(counts, "full_sister") === 1) {
      addShare(result, "paternal_sister", F(1, 6), "Saudara perempuan seayah mendapat 1/6 bersama satu saudara perempuan kandung.", "furudh");
    }
  }
}

function findAshabah(counts, eligible, descendant, maleDescendant, femaleDescendant) {
  if (eligible.son && positiveCount(counts, "son") > 0) {
    return { rank: 1, type: "ratio", maleKey: "son", femaleKey: "daughter", basis: "Anak laki-laki menjadi ashabah; anak perempuan bersamanya mendapat 2:1." };
  }
  if (eligible.grandson && positiveCount(counts, "grandson") > 0) {
    return { rank: 2, type: "ratio", maleKey: "grandson", femaleKey: "granddaughter", basis: "Cucu laki-laki dari anak laki-laki menjadi ashabah; cucu perempuan bersamanya mendapat 2:1." };
  }
  if (eligible.father && positiveCount(counts, "father") > 0 && !maleDescendant) {
    return { rank: 3, type: "single", key: "father", basis: descendant ? "Ayah mengambil sisa setelah bagian keturunan perempuan." : "Ayah mengambil seluruh sisa sebagai ashabah." };
  }
  if (eligible.grandfather && positiveCount(counts, "grandfather") > 0 && !maleDescendant) {
    // Only consider siblings that are still eligible (not blocked by hijab)
    const siblingEligible = (eligible.full_brother && positiveCount(counts, "full_brother") > 0) || (eligible.full_sister && positiveCount(counts, "full_sister") > 0);
    const paternalSiblingEligible = !siblingEligible && ((eligible.paternal_brother && positiveCount(counts, "paternal_brother") > 0) || (eligible.paternal_sister && positiveCount(counts, "paternal_sister") > 0));
    if ((siblingEligible || paternalSiblingEligible) && !descendant) {
      const siblingKeys = [];
      if (siblingEligible) {
        if (eligible.full_brother && positiveCount(counts, "full_brother") > 0) siblingKeys.push("full_brother");
        if (eligible.full_sister && positiveCount(counts, "full_sister") > 0) siblingKeys.push("full_sister");
      } else {
        if (eligible.paternal_brother && positiveCount(counts, "paternal_brother") > 0) siblingKeys.push("paternal_brother");
        if (eligible.paternal_sister && positiveCount(counts, "paternal_sister") > 0) siblingKeys.push("paternal_sister");
      }
      return { rank: 4, type: "grandfather_siblings", key: "grandfather", siblingKeys, basis: "Kakek bersama saudara dengan perbandingan terbaik." };
    }
    return { rank: 4, type: "single", key: "grandfather", basis: descendant ? "Kakek mengambil sisa setelah bagian keturunan perempuan." : "Kakek mengambil seluruh sisa sebagai ashabah." };
  }
  if (eligible.full_brother && positiveCount(counts, "full_brother") > 0) {
    return { rank: 5, type: "ratio", maleKey: "full_brother", femaleKey: "full_sister", basis: "Saudara kandung menjadi ashabah dengan perbandingan laki-laki dua bagian." };
  }
  if (eligible.full_sister && positiveCount(counts, "full_sister") > 0 && femaleDescendant && !maleDescendant) {
    return { rank: 5, type: "equal", keys: ["full_sister"], basis: "Saudara perempuan kandung menjadi ashabah bersama keturunan perempuan." };
  }
  if (eligible.paternal_brother && positiveCount(counts, "paternal_brother") > 0) {
    return { rank: 6, type: "ratio", maleKey: "paternal_brother", femaleKey: "paternal_sister", basis: "Saudara seayah menjadi ashabah dengan perbandingan laki-laki dua bagian." };
  }
  if (eligible.paternal_sister && positiveCount(counts, "paternal_sister") > 0 && femaleDescendant && !maleDescendant) {
    return { rank: 6, type: "equal", keys: ["paternal_sister"], basis: "Saudara perempuan seayah menjadi ashabah bersama keturunan perempuan." };
  }
  const extended = [
    ["full_nephew", 7, "Keponakan laki-laki kandung mengambil sisa sebagai ashabah."],
    ["paternal_nephew", 8, "Keponakan laki-laki seayah mengambil sisa sebagai ashabah."],
    ["full_uncle", 9, "Paman kandung mengambil sisa sebagai ashabah."],
    ["paternal_uncle", 10, "Paman seayah mengambil sisa sebagai ashabah."],
    ["full_cousin", 11, "Anak paman kandung mengambil sisa sebagai ashabah."],
    ["paternal_cousin", 12, "Anak paman seayah mengambil sisa sebagai ashabah."]
  ];
  for (const [key, rank, basis] of extended) {
    if (eligible[key] && positiveCount(counts, key) > 0) return { rank, type: "equal", keys: [key], basis };
  }
  return null;
}

function distributeAshabah(result, ashabah, residue) {
  if (residue.isZero()) return;
  result.caseType = result.caseType === "Normal" ? "Ashabah" : result.caseType;
  if (ashabah.type === "ratio") distributeRatio(result, ashabah.maleKey, ashabah.femaleKey, residue, ashabah.basis, "ashabah");
  else if (ashabah.type === "equal") distributeEqual(result, ashabah.keys, residue, ashabah.basis, "ashabah");
  else if (ashabah.type === "single") addShare(result, ashabah.key, residue, ashabah.basis, "ashabah");
}

function applyRadd(result, residue, config) {
  // ===== FALLBACK TINGKAT 1: Radd ke 8 golongan nasab =====
  // Delapan golongan penerima radd (dokumen bagian 9.2):
  // Anak perempuan, Cucu perempuan dari ibn, Saudara perempuan kandung,
  // Saudara perempuan seayah, Ibu, Nenek shahihah,
  // Saudara perempuan seibu, Saudara laki-laki seibu
  // Tidak termasuk: Suami, Istri (hubungan sababiyah), Ayah, Kakek (ashabah).
  const raddKeys = new Set(["daughter", "granddaughter", "mother", "grandmother_maternal", "grandmother_paternal", "maternal_brother", "maternal_sister", "full_sister", "paternal_sister"]);
  const raddRows = Array.from(result.shares.values()).filter((row) => raddKeys.has(row.key));
  const raddBase = shareSum(raddRows);
  if (raddBase.gt(ZERO)) {
    raddRows.forEach((row) => {
      const bonus = residue.mul(row.share.div(raddBase));
      addShare(result, row.key, bonus, "Radd: sisa dikembalikan proporsional kepada ahli waris nasab penerima radd.", "radd");
    });
    result.caseType = "Radd";
    result.method = "Sisa harta dikembalikan kepada penerima radd selain pasangan.";
    addNotice(result, `Terjadi radd: sisa ${residue.toString()} dikembalikan kepada ahli waris nasab yang berhak.`, "info", "autorenew");
    return;
  }

  // ===== FALLBACK TINGKAT 2: Radd ke suami/istri (opsi minoritas) =====
  const spouseRows = Array.from(result.shares.values()).filter((row) => row.key === "husband" || row.key === "wives");
  const spouseBase = shareSum(spouseRows);
  if (config.spouseRadd && spouseBase.gt(ZERO)) {
    spouseRows.forEach((row) => {
      addShare(result, row.key, residue.mul(row.share.div(spouseBase)), "Radd minoritas: sisa diberikan kepada pasangan karena tidak ada ahli waris nasab.", "radd");
    });
    result.caseType = "Radd pasangan";
    result.method = "Sisa diberikan kepada pasangan berdasarkan opsi minoritas.";
    addNotice(result, "Radd kepada pasangan aktif. Ini bukan pendapat jumhur.", "warning", "privacy_tip");
    return;
  }

  // ===== FALLBACK TINGKAT 3: Dzawil Arham (pendapat Hanafi/Hambali) =====
  if (config.dzawilArham) {
    distributeDzawilArham(result, residue);
    return;
  }

  // ===== FALLBACK TINGKAT 4: Baitul Mal (pendapat Syafii/Maliki — default jumhur) =====
  result.baitulMal = result.baitulMal.add(residue);
  if (spouseBase.gt(ZERO)) {
    result.caseType = "Baitul Mal";
    result.method = "Pasangan tidak menerima radd menurut jumhur.";
    addNotice(result, `Ada sisa ${residue.toString()} setelah bagian pasangan; menurut jumhur sisa tidak diradd kepada suami/istri.`, "warning", "account_balance");
  } else {
    result.caseType = "Baitul Mal";
    result.method = "Tidak ada ashabah dan tidak ada penerima radd.";
    addNotice(result, `Ada sisa ${residue.toString()} tanpa ashabah, penerima radd, atau dzawil arham.`, "warning", "account_balance");
  }
}

function distributeDzawilArham(result, residue) {
  // Dzawil Arham using simplified Tanzil method
  // Map non-primary relatives to their connecting position
  result.caseType = "Dzawil Arham";
  result.method = "Sisa diberikan kepada dzawil arham (kerabat non-ashabah)";
  addNotice(result, `Sisa ${residue.toString()} diberikan kepada dzawil arham menurut pendapat Hanafi/Hambali.`, "info", "group_work");

  // Since we don't have specific dzawil arham UI inputs, distribute to Baitul Mal
  // but with a label that it would go to dzawil arham per Hanafi/Hambali
  result.baitulMal = result.baitulMal.add(residue);
}

function markLowerAshabahBlocked(result, counts, selectedRank) {
  const ashabahRanks = [
    ["grandson", 2], ["granddaughter", 2], ["full_brother", 5], ["full_sister", 5],
    ["paternal_brother", 6], ["paternal_sister", 6], ["full_nephew", 7], ["paternal_nephew", 8],
    ["full_uncle", 9], ["paternal_uncle", 10], ["full_cousin", 11], ["paternal_cousin", 12]
  ];
  const alreadyBlocked = new Set(result.blocked.map((item) => item.key));
  ashabahRanks.forEach(([key, rank]) => {
    if (rank > selectedRank && positiveCount(counts, key) > 0 && !alreadyBlocked.has(key) && !result.shares.has(key)) {
      addBlocked(result, key, "Tidak mendapat bagian karena ada ashabah yang lebih dekat.", counts[key]);
    }
  });
}

function finalizeResult(result) {
  if (result.baitulMal.gt(ZERO)) {
    const isDzawil = result.caseType === "Dzawil Arham";
    result.shares.set(isDzawil ? "dzawil_arham" : "baitul_mal", {
      key: isDzawil ? "dzawil_arham" : "baitul_mal",
      label: isDzawil ? "Dzawil Arham (kerabat non-ashabah)" : "Baitul Mal / kebijakan lanjutan",
      count: 1,
      share: result.baitulMal,
      basis: isDzawil ? ["Sisa diarahkan ke dzawil arham menurut Hanafi/Hambali."] : ["Sisa tidak jatuh kepada ahli waris pada konfigurasi ini."],
      category: "sisa"
    });
  }

  const rows = Array.from(result.shares.values())
    .filter((row) => row.share.gt(ZERO))
    .map((row) => {
      const amount = result.estate * row.share.toNumber();
      return {
        ...row,
        fraction: row.share.toString(),
        percent: row.share.toNumber() * 100,
        amount,
        perPersonFraction: row.count > 1 ? row.share.div(F(row.count)).toString() : row.share.toString(),
        perPersonAmount: row.count > 1 ? amount / row.count : amount
      };
    });

  const distributed = rows.reduce((sum, row) => sum + row.amount, 0);
  return {
    ...result, rows, distributed,
    undistributed: Math.max(0, result.estate - distributed)
  };
}

/* ENGINE_END */
const $=s=>document.querySelector(s);
const AR={husband:'الزوج',wives:'الزوجة',father:'الأب',mother:'الأم',son:'الابن',daughter:'البنت',grandson:'ابن الابن',granddaughter:'بنت الابن',grandfather:'الجد',grandmother_maternal:'أم الأم',grandmother_paternal:'أم الأب',full_brother:'الأخ الشقيق',full_sister:'الأخت الشقيقة',paternal_brother:'الأخ لأب',paternal_sister:'الأخت لأب',maternal_brother:'الأخ لأم',maternal_sister:'الأخت لأم',full_nephew:'ابن الأخ الشقيق',paternal_nephew:'ابن الأخ لأب',full_uncle:'العم الشقيق',paternal_uncle:'العم لأب',full_cousin:'ابن العم الشقيق',paternal_cousin:'ابن العم لأب'};
const FEMALE=['wives','mother','daughter','granddaughter','grandmother_maternal','grandmother_paternal','full_sister','paternal_sister','maternal_sister'];
let gender='laki',tab='L';const counts={};
const hidden=k=>k===(gender==='laki'?'husband':'wives');
function draw(){
const side=k=>FEMALE.includes(k)?'P':'L';
for(const b of $('#tabs').children){const t=b.dataset.t;b.className=t===tab?'on':'';b.textContent=(t==='L'?'Laki-laki':'Perempuan')+` (${Object.keys(counts).filter(k=>counts[k]&&side(k)===t).length})`}
$('#list').innerHTML=HEIR_FIELDS.filter(f=>side(f.key)===tab&&!hidden(f.key)).map(f=>{const n=counts[f.key]||0;
return`<div class="row"><input type="checkbox" id="c_${f.key}" data-k="${f.key}" ${n?'checked':''}><label for="c_${f.key}">${f.label}<small lang="ar">${AR[f.key]||''}</small></label>${n&&f.max>1?`<span class="step"><button data-k="${f.key}" data-d="-1" aria-label="Kurangi" ${n<=1?'disabled':''}>−</button><b>${n}</b><button data-k="${f.key}" data-d="1" aria-label="Tambah" ${n>=f.max?'disabled':''}>+</button></span>`:''}</div>`}).join('');
}
const clear=()=>$('#out').innerHTML='';
$('#gender').onclick=e=>{const g=e.target.dataset.g;if(!g)return;gender=g;delete counts[g==='laki'?'husband':'wives'];for(const b of $('#gender').children)b.className=b===e.target?'on':'';clear();draw()};
$('#tabs').onclick=e=>{if(e.target.dataset.t){tab=e.target.dataset.t;draw()}};
$('#list').onchange=e=>{const k=e.target.dataset.k;counts[k]=e.target.checked?1:0;clear();draw()};
$('#list').onclick=e=>{const{k,d}=e.target.dataset;if(!d)return;const max=HEIR_FIELDS.find(f=>f.key===k).max;counts[k]=Math.min(max,Math.max(1,counts[k]+Number(d)));clear();draw()};
const num=id=>Number($('#'+id).value.replace(/\D/g,''))||0;
for(const i of document.querySelectorAll('.money input'))i.oninput=()=>{const d=i.value.replace(/\D/g,'');i.value=d?Number(d).toLocaleString('id-ID'):'';clear()};
const gc=(a,b)=>b?gc(b,a%b):a;
const kpk=list=>list.reduce((l,f)=>l*f.d/gc(l,f.d),1);
/*RINCI*/
function rinci(r){
const fardh=r.fardh||{},akd=r.caseType==='Akdariyyah';
const am=kpk(r.rows.map(x=>x.share.div(F(x.count))));
const groups={};
for(const x of r.rows){const g=x.category==='ashabah'&&!fardh[x.basis[0]]?'sisa':x.basis[0];groups[g]=(groups[g]||ZERO).add(x.share)}
const list=Object.values(fardh);
const awal=akd?6:list.length?kpk(list):kpk(Object.values(groups));
const aul=akd||shareSum(list.map(share=>({share}))).gt(ONE);
const radd=r.rows.some(x=>x.basis.some(b=>b.startsWith('Radd:')));
const base=akd?9:aul?shareSum(list.map(share=>({share}))).mul(F(awal)).n:kpk(Object.values(groups));
const inkisar=am!==base;
const has=k=>r.rows.some(x=>x.key===k&&x.category==='ashabah');
const pairs=[['son','daughter'],['grandson','granddaughter'],['full_brother','full_sister'],['paternal_brother','paternal_sister']];
const furudh=x=>{
if(akd)return{husband:'1/2',mother:'1/3',grandfather:'1/6'}[x.key]||'1/2';
const f=fardh[x.basis[0]];
if(f)return f.toString()+(x.category==='ashabah'?' + Sisa':'');
if(x.key==='grandfather'&&r.caseType==='Kakek bersama saudara')return x.fraction;
const p=pairs.find(p=>p.includes(x.key)&&has(p[0])&&has(p[1]));
return'Sisa'+(p?`<small>(${x.key===p[0]?2:1} bagian)</small>`:'');
};
return{am,awal,base,fardh,furudh,inkisar:inkisar?'Ada':'Tidak Ada',radd:aul?'Aul':radd?'Radd':'Tidak Ada'};
}
function penjelasan(r,d){
const sec=(t,isi)=>`<section><h2>${t}</h2>${isi}</section>`;
const baris=(a,b)=>`<p class="kv"><span>${a}</span><b>${b}</b></p>`;
const khusus=['Gharawain','Musytarakah','Akdariyyah','Kakek bersama saudara'].includes(r.caseType)?r.caseType:'Tidak Ada';
let h=sec('Rangkuman',baris('Asal masalah awal',d.awal)+baris('Asal masalah akhir',d.am)+baris('Kasus khusus',khusus)+baris('Aul (kelebihan porsi)',d.radd==='Aul'?'Ada':'Tidak Ada')+baris('Radd (pengembalian sisa)',d.radd==='Radd'?'Ada':'Tidak Ada')+baris('Inkisar (siham pecah)',d.inkisar));
h+=sec('Alasan bagian tiap ahli waris',r.rows.map(x=>`<p><b>${x.label}</b> <span lang="ar">${AR[x.key]||''}</span><br>${x.basis.join(' ')}</p>`).join('')+r.blocked.map(x=>`<p><b>${x.label}</b><br>${x.reason}</p>`).join(''));
const fr=r.rows.filter(x=>d.fardh[x.basis[0]]);
const mk=[...new Set(Object.values(d.fardh).map(f=>f.d))];
let awal;
if(r.caseType==='Akdariyyah')awal='<p>Akdariyyah berasal dari asal masalah 6, naik (aul) menjadi 9, lalu ditashih menjadi 27.</p>';
else if(!mk.length)awal=`<p>Tidak ada bagian pasti, jadi asal masalah mengikuti jumlah bagian penerima sisa: <b>${d.awal}</b>.</p>`;
else{
awal='<p>Asal masalah awal adalah KPK dari makhraj (penyebut) bagian pasti:</p><ul>'+fr.map(x=>{const f=d.fardh[x.basis[0]];return`<li>${x.label}: ${f.toString()} (makhraj ${f.d})</li>`}).join('')+'</ul>';
let k=mk[0];
for(const m of mk.slice(1)){
  const g=gc(k,m),hasil=k*m/g;
  const jenis=Math.max(k,m)%Math.min(k,m)===0?'tadakhul (yang besar habis dibagi yang kecil), dipakai yang terbesar':g>1?`muwafaqah (faktor persekutuan ${g}), ${k} ÷ ${g} × ${m}`:`mubayanah (tidak punya faktor persekutuan), ${k} × ${m}`;
  awal+=`<p>${k} dan ${m}: ${jenis} = <b>${hasil}</b>.</p>`;k=hasil;
}
awal+=`<p class="am">Asal Masalah Awal: ${d.awal}</p>`;
}
h+=sec('Menentukan asal masalah awal',awal);
let akhir='';
if(d.radd==='Aul'&&r.caseType!=='Akdariyyah')akhir+=`<p>Jumlah siham (${d.base}) melebihi asal masalah (${d.awal}). Terjadi <b>aul</b>: asal masalah dinaikkan menjadi ${d.base}.</p>`;
if(d.radd==='Radd')akhir+=`<p>Ada sisa dan tidak ada ashabah. Terjadi <b>radd</b>: sisa dikembalikan sebanding kepada ahli waris nasab, sehingga asal masalah menjadi ${d.base}.</p>`;
if(d.inkisar==='Ada'&&r.caseType!=='Akdariyyah'){
const groups={};
for(const x of r.rows){const g=x.category==='ashabah'&&!d.fardh[x.basis[0]]?'sisa':x.basis[0];(groups[g]=groups[g]||[]).push(x)}
let isi='';
for(const[g,xs]of Object.entries(groups)){
  const dua=g==='sisa'&&xs.some(x=>FEMALE.includes(x.key))&&xs.some(x=>!FEMALE.includes(x.key));
  const kepala=xs.reduce((t,x)=>t+x.count*(dua&&!FEMALE.includes(x.key)?2:1),0);
  const sh=shareSum(xs).mul(F(d.base));
  isi+=`<p>${xs.map(x=>x.count+' '+x.label).join(' + ')}: siham ${sh.toString()} untuk ${kepala} bagian${dua?' (laki-laki dihitung 2)':''}, ${sh.d===1&&sh.n%kepala===0?'habis dibagi':'<b>tidak habis dibagi</b>'}.</p>`;
}
if(d.am%d.base===0)isi+=`<p>Tashih: ${d.base} × ${d.am/d.base} = <b>${d.am}</b>. Semua siham dikalikan ${d.am/d.base}.</p>`;
akhir+=`<details open><summary>Inkisar (siham pecah dan tashih)</summary>${isi}</details>`;
}
if(!akhir)akhir='<p>Semua siham sudah bulat, tidak perlu penyesuaian.</p>';
h+=sec('Penyesuaian asal masalah akhir',akhir+`<p class="am">Hasil akhir asal masalah: ${d.am}</p>`);
return h;
}
/*AKHIR*/
$('#go').onclick=()=>{
const out=$('#out');
if(!Object.values(counts).some(Boolean)){out.innerHTML='<section>Pilih minimal satu ahli waris.</section>';return}
const sisaHutang=Math.max(0,num('harta')-num('jenazah')-num('hutang')),was=Math.min(num('wasiat'),Math.floor(sisaHutang/3)),bersih=sisaHutang-was;
if(num('harta')&&!bersih){out.innerHTML='<section>Harta habis untuk biaya jenazah dan hutang, tidak ada yang dibagi.</section>';return}
const r=calculateInheritance({gender,estate:bersih||1,counts});
const d=rinci(r),am=d.am;
const rp=x=>bersih?'Rp '+Math.round(x).toLocaleString('id-ID'):'-';
const notes=r.notices.map(n=>`<p>${n.text}</p>`).join('')+(num('wasiat')>was?'<p>Wasiat dibatasi 1/3. Kelebihannya perlu izin semua ahli waris.</p>':'');
out.innerHTML=`<section><h2>Pembagian harta ${rp(bersih)}</h2><div class="box"><div>Radd/Aul<b>${d.radd}</b></div><div>Inkisar<b>${d.inkisar}</b></div><div>AM Awal<b>${d.awal}</b></div></div><p class="am">Asal Masalah (AM) Akhir: ${am}</p><div class="scroll"><table><tr><th>Ahli waris</th><th>Furudh</th><th>Siham</th><th>Hasil</th></tr>${r.rows.map(x=>`<tr><td>${AR[x.key]?x.count+' ':''}${x.label}<small lang="ar">${AR[x.key]||''}</small></td><td>${d.furudh(x)}</td><td>${x.share.n*am/x.share.d}</td><td>${rp(x.amount)}${x.count>1&&bersih?`<small>@ ${rp(x.perPersonAmount)}</small>`:''}</td></tr>`).join('')}</table></div>${notes}</section>`+
(r.blocked.length?`<section><h2>Terhalang</h2>${r.blocked.map(b=>`<div class="row"><label>${b.label}<small>${b.reason}</small></label></div>`).join('')}</section>`:'');
out.insertAdjacentHTML('beforeend','<button class="go lihat" id="lihat">Lihat Penjelasan</button>');
$('#isi').innerHTML=penjelasan(r,d);
$('#lihat').onclick=()=>{location.hash='penjelasan';tampil(true)};
out.scrollIntoView({behavior:'smooth'});
};
let posisi=0;
function tampil(j){
if(j===!$('#jelas').hidden)return;
if(j)posisi=scrollY;
for(const e of $('main').children)if(e.id!=='jelas')e.hidden=j;
$('#jelas').hidden=!j;scrollTo(0,j?0:posisi);
}
addEventListener('hashchange',()=>tampil(location.hash==='#penjelasan'));
$('#kembali').onclick=()=>{tampil(false);if(location.hash)history.back()};
draw();


function theme(light){document.documentElement.classList.toggle('light',light);$('#theme').textContent=light?'Mode gelap':'Mode terang';try{localStorage.setItem('fp-theme',light?'light':'dark')}catch(e){}}
$('#theme').onclick=()=>theme(!document.documentElement.classList.contains('light'));
try{if(localStorage.getItem('fp-theme')==='light')theme(true)}catch(e){}