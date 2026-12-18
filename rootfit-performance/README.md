# Rootfit Performance — sporcu beslenmesi landing page

Rootfit markasının ikinci, editoryal tarzdaki tasarımı. Rootfit, ürünleri Denizli'de üretilen hayali bir sağlıklı atıştırmalık markasıdır; bu site markayı premium bir spor beslenmesi markası olarak konumlandırır.

**Canlı site:** https://raw.githack.com/isaergisi/ai-web-projects/main/rootfit-performance/index.html

## İmza öğe: dönen ürün çarkı

Hero bölümünün ortasında, görünmeyen büyük bir çemberin çevresine dizilmiş yedi ürün var.

- Her ürün `rotate(calc(var(--i) * 360deg / var(--n))) translateY(calc(var(--r) * -1))` ile çemberin üzerine yerleşir.
- Çark `rotate(calc(var(--pos) * -360deg / var(--n)))` ile döner, sıradaki ürün tepeye gelir. Hafif taşan bir easing eğrisi ürünlere sarkaç gibi salınım verir.
- Öndeki ürün büyür ve netleşir. Arkasındaki renkli hale, ürün adı, açıklama, değerler ve fiyat ürünle birlikte değişir.
- Otomatik döner (5 sn) ve ilerleme çubuğu gösterir. Fare öndeki ürünün üzerindeyken, klavye odağı hero'dayken veya sekme arka plandayken durur. Ayrıca duraklat/başlat düğmesi var.
- Elle kontrol: ileri ve geri düğmeleri, klavye ok tuşları, kaydırma (swipe veya sürükleme) ve yandaki ürüne tıklama (en kısa yoldan döner).
- "Hareketi azalt" ayarı açık olan cihazlarda otomatik dönüş kapalı başlar.
- Three.js veya WebGL yoktur; yalnızca CSS transform ve sade JavaScript kullanılır.

## Ürün detay penceresi

Öndeki ürüne, "Ürün detayları" bağlantısına veya mağazadaki herhangi bir karta tıklayınca açılır. Pencerede şunlar var:

- Kategori, tat, açıklama ve öne çıkan değerler
- Ambalajda yazan ibareler ve öne çıkan malzemeler
- Ne zaman tüketileceği ve ambalaj bilgisi
- Adet seçip sepete ekleme
- Pencere içinde önceki ve sonraki ürüne geçiş (ok tuşlarıyla da çalışır)

Esc tuşu, kapat düğmesi veya arka plana tıklama pencereyi kapatır; klavye odağı pencerenin içinde kalır. Pencere açıkken çark durur. Tam içindekiler listesi ve besin değerleri için kullanıcı ambalajın arka yüzüne yönlendirilir.

## Bölümler

1. Hero ve ürün çarkı
2. Kayan özellik şeridi
3. Öne çıkanlar: ürün kartları ve sepete ekleme
4. Felsefemiz: sayfa kaydıkça kelime kelime aydınlanan manifesto
5. Neden Rootfit: etiketlerdeki protein değerleri (animasyonlu çubuklar), ilave şeker yok, koruyucu yok, glutensiz, yüksek lif
6. Performans: antrenman öncesi, sırası ve sonrası; kaydırmayla dolan zaman çizgisi ve sayaçlar
7. Yorumlar: lansman öncesi **örnek** yorumlar, sayfada da örnek olarak etiketli
8. Bülten: demo abonelik formu
9. Footer

## Fiyatlar

Aralık 2026'da Türkiye'deki muadil ürünlerin online fiyatlarına göre belirlendi (ayrıntılı tablo `../rootfit/README.md` içinde).

| Ürün | Fiyat |
|---|---|
| Protein Bar Nar & Kakao, 50 g | 64,90 TL |
| Protein Bar Üzüm & Kakao, 50 g | 64,90 TL |
| Proteinli Zeytin Ezmesi, 260 g | 279,90 TL |
| Proteinli Zeytinli Kraker, 80 g | 109,90 TL |
| Kurutulmuş Cennet Elması Cipsi, 70 g | 189,90 TL |
| Bitter Çikolata Kaplı Cennet Elması, 80 g | 229,90 TL |
| Ceviz & Fındık Protein Topları, 120 g | 149,90 TL |

## Dosya yapısı

```
rootfit-performance/
├── index.html        # semantik HTML iskeleti
├── css/style.css     # tasarım değişkenleri, bileşenler, responsive kurallar
├── js/products.js    # ürün kataloğu (ad, açıklama, değerler, fiyat, renkler)
├── js/app.js         # çark, öne çıkanlar, sepet, kaydırma efektleri, menü, form
├── img/              # şeffaf arka planlı ürün görselleri (WebP)
└── fonts/            # Anton, Fraunces, Manrope (SIL Open Font License)
```

Ürün eklemek veya fiyat değiştirmek için yalnızca `js/products.js` dosyasını düzenlemek yeterlidir; çark kendini ürün sayısına göre ayarlar.

## Teknik notlar

- Telefon, tablet ve masaüstünde 320 px ile 1440 px arasında test edildi; yatay taşma yok.
- Toplam boyut yaklaşık 650 KB; dış servise (font, CDN) bağımlılık yok.
- Klavyeyle gezilebilir, tüm düğmelerin ekran okuyucu etiketleri var.
- Sepet tarayıcıda saklanır. Sipariş ve bülten formu demodur, veri gönderilmez, ödeme alınmaz.
