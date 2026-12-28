# kdv-hesaplayici

KDV dahil/hariç ve tevkifat hesabı. Bağımlılıksız, internetsiz çalışır.

## Kod yazmadan kullanım

`sayfa.html` dosyasını indirip çift tıklayın.

## Kodda kullanım

```js
import { kdvHesapla } from "./index.js";

kdvHesapla("1.200,00", { oran: 20, dahil: true });
// matrah "1.000,00", kdv "200,00", toplam "1.200,00"

kdvHesapla("10.000", { oran: 20, tevkifat: 9 }); // 9/10 tevkifat
// tevkifEdilen "1.800,00", saticiKdv "200,00", odenecek "10.200,00"
```

## Bilinmesi gerekenler

- Hesap kuruş üzerinden tam sayıyla yapılır, yarım kuruş yukarı yuvarlanır.
- Tek tutar üzerinden hesaplar. Satır satır yuvarlayan faturalarda kuruş farkı çıkabilir.
- Hangi işe hangi oranın veya tevkifatın uygulanacağını ve alt sınırları söylemez. Güncel mevzuata bakın.

## Test

Node.js 20 veya üstü gerekir: `npm test`

## Lisans

MIT
