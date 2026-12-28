import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kdvHesapla, tutarYaz } from "./index.js";

test("KDV hariç", () => {
  const s = kdvHesapla("1.000,00", { oran: 20 });
  assert.deepEqual([s.matrah, s.kdv, s.toplam, s.odenecek], ["1.000,00", "200,00", "1.200,00", "1.200,00"]);
});

test("KDV dahil", () => {
  const s = kdvHesapla("1200", { oran: 20, dahil: true });
  assert.deepEqual([s.matrah, s.kdv, s.toplam], ["1.000,00", "200,00", "1.200,00"]);
  const y = kdvHesapla("100", { oran: 20, dahil: true });
  assert.deepEqual([y.matrah, y.kdv, y.toplam], ["83,33", "16,67", "100,00"]);
});

test("tevkifat 9/10", () => {
  const s = kdvHesapla("10.000", { oran: 20, tevkifat: 9 });
  assert.deepEqual([s.kdv, s.tevkifEdilen, s.saticiKdv, s.odenecek], ["2.000,00", "1.800,00", "200,00", "10.200,00"]);
});

test("yarım kuruş yukarı yuvarlanır", () => {
  assert.equal(kdvHesapla("0,05", { oran: 10 }).kdv, "0,01");
  assert.equal(kdvHesapla("0,04", { oran: 10 }).kdv, "0,00");
});

test("biçim ve büyük tutar", () => {
  assert.equal(tutarYaz(5n), "0,05");
  assert.equal(kdvHesapla("90071992547409931,01", { oran: 0 }).toplam, "90.071.992.547.409.931,01");
});

test("geçersiz girdi hata verir", () => {
  for (const x of ["1234.56", "-5", "", "1,234"]) assert.throws(() => kdvHesapla(x, { oran: 20 }));
  assert.throws(() => kdvHesapla("1", { oran: 1.5 }));
  assert.throws(() => kdvHesapla("1", { oran: 20, tevkifat: 11 }));
});

test("sayfa.html içindeki kod index.js ile aynı", () => {
  const oku = (ad) => readFileSync(new URL(ad, import.meta.url), "utf8").replaceAll("\r\n", "\n");
  const kod = oku("./index.js").replace(/^export /gm, "").trim();
  assert.ok(oku("./sayfa.html").includes(kod));
});
