/** "1.234,56" ya da "1234,56" biçimindeki tutarı kuruşa (BigInt) çevirir. */
export function kurusaCevir(metin) {
  const m = /^(\d+|\d{1,3}(?:\.\d{3})+)(?:,(\d{1,2}))?$/.exec(String(metin).trim());
  if (!m) throw new TypeError(`Geçersiz tutar: ${metin}`);
  return BigInt(m[1].replaceAll(".", "") + (m[2] ?? "").padEnd(2, "0"));
}

/** Kuruşu "1.234,56" biçiminde yazar. */
export function tutarYaz(kurus) {
  const s = String(kurus).padStart(3, "0");
  return s.slice(0, -2).replace(/\B(?=(\d{3})+$)/g, ".") + "," + s.slice(-2);
}

// Yarım kuruş yukarı yuvarlanır.
function bolYuvarla(pay, payda) {
  return (2n * pay + payda) / (2n * payda);
}

/**
 * @param {string} tutar "1.234,56" biçiminde
 * @param {{oran: number, dahil?: boolean, tevkifat?: number}} secenekler
 *   oran: yüzde (0-100 tam sayı), dahil: tutara KDV dahil mi,
 *   tevkifat: 10 üzerinden pay (9/10 için 9)
 */
export function kdvHesapla(tutar, { oran, dahil = false, tevkifat = 0 }) {
  if (!Number.isInteger(oran) || oran < 0 || oran > 100) throw new RangeError("Oran 0-100 arası tam sayı olmalı");
  if (!Number.isInteger(tevkifat) || tevkifat < 0 || tevkifat > 10) throw new RangeError("Tevkifat 0-10 arası tam sayı olmalı");
  const t = kurusaCevir(tutar);
  const o = BigInt(oran);
  const matrah = dahil ? bolYuvarla(t * 100n, 100n + o) : t;
  const kdv = dahil ? t - matrah : bolYuvarla(t * o, 100n);
  const kesilen = bolYuvarla(kdv * BigInt(tevkifat), 10n);
  return {
    matrah: tutarYaz(matrah),
    kdv: tutarYaz(kdv),
    toplam: tutarYaz(matrah + kdv),
    tevkifEdilen: tutarYaz(kesilen),
    saticiKdv: tutarYaz(kdv - kesilen),
    odenecek: tutarYaz(matrah + kdv - kesilen),
  };
}
