# Rootfit — Denizli'den proteinli atıştırmalıklar

E-ticaret ve pazarlama dersi dönem projesi için hazırlanmış, tek sayfalık bir marka ve mağaza sitesi.

**Canlı site:** https://raw.githack.com/isaergisi/ai-web-projects/main/rootfit/index.html

## Proje konusu

Rootfit, tüm ürünleri **Denizli'de üretilen** hayali bir sağlıklı atıştırmalık markasıdır. Ortak vaatleri: yüksek protein ve lif, ilave şeker yok, koruyucu yok, çoğunda gluten yok.

## Ürünler ve fiyatlandırma

Fiyatlar, Aralık 2026'da Türkiye'deki muadil ürünlerin online satış fiyatlarına (Akakçe, idefix, Migros, Trendyol) bakılarak belirlendi.

| Ürün | Gramaj | Rootfit fiyatı | Muadil fiyat aralığı |
|---|---|---|---|
| Protein Bar Nar & Kakao | 50 g | 64,90 TL | 50 g protein barlar tekli ~50–70 TL, 9'lu kutular ~629 TL |
| Protein Bar Üzüm & Kakao | 50 g | 64,90 TL | aynı |
| Proteinli Zeytin Ezmesi | 260 g | 279,90 TL | zeytin ezmeleri 175–340 g arası ~200–300 TL |
| Proteinli Zeytinli Kraker | 80 g | 109,90 TL | proteinli/fonksiyonel krakerler |
| Kurutulmuş Cennet Elması Cipsi | 70 g | 189,90 TL | freeze-dry cennet hurması cipsi 25 g ~250 TL |
| Bitter Çikolata Kaplı Cennet Elması | 80 g | 229,90 TL | çikolata kaplı premium meyve atıştırmalıkları |
| Ceviz & Fındık Protein Topları | 120 g (6 adet) | 149,90 TL | protein topları 80 g ~61 TL |
| Proteinli Cennet Elması Smoothie | 250 ml | 89,90 TL | 250–500 ml proteinli içecekler şişe başına ~90–120 TL |
| Glow Üzüm Shot (7'li ahşap kutu) | 7 şişe | 449,90 TL | 7'li shot paketleri ~229–499 TL |

**Kutular (paket kampanyası)**

- Tanışma Kutusu: 7 atıştırmalığın hepsinden 1 adet (içecekler hariç). 949 TL (tek tek 1.089,30 TL, %13 indirim)
- 12'li Bar Kutusu: 6 Nar & Kakao ve 6 Üzüm & Kakao. 699 TL (tek tek 778,80 TL, %10 indirim)

Kargo: 500 TL ve üzeri ücretsiz, altında 49,90 TL.

## Site yapısı

Sayfa düzeni Barebells'in (barebells.com) ana sayfa kurgusundan esinlenmiştir:

1. Üst menü ve sepet
2. Hero: büyük ürün görseli, ana mesaj ("Lezzet kökten gelir.") ve öne çıkan değerler
3. Ürün özellikleri şeridi
4. Kategoriye göre filtrelenebilir ürün mağazası (9 ürün)
5. Ürün aileleri (6 kategori kartı: barlar, ezmeler, meyve atıştırmalıkları, krakerler, protein topları, içecekler)
6. Denizli ve marka hikayesi
7. Avantajlı kutular
8. Sıkça sorulan sorular
9. Sosyal medya
10. Footer

## Özellikler

- Genel tema rengi pastel yeşil
- Telefon, tablet ve masaüstünde çalışan duyarlı (responsive) tasarım
- Çalışan sepet: ürün ekleme, adet artırma ve azaltma, ücretsiz kargo çubuğu (sepet tarayıcıda saklanır)
- Ürün detay penceresi
- Demo sipariş formu (ödeme alınmaz, kart bilgisi istenmez)
- Fontlar ve görseller sitenin içinde, dış servise bağımlı değil

## Dosyalar

```
rootfit/
├── index.html   # tüm sayfa (HTML, CSS, JS)
├── img/         # ürün görselleri (WebP, arka planı temizlenmiş)
└── fonts/       # Fraunces ve Manrope (SIL Open Font License)
```

Yerelde açmak için `index.html` dosyasına çift tıklamak yeterlidir.
