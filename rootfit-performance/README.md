# Rootfit Performance — sporcu beslenmesi landing page

Rootfit markasının ikinci, editoryal tarzdaki tasarımı. Rootfit, ürünleri Denizli'de üretilen hayali bir sağlıklı atıştırmalık markasıdır; bu site markayı premium bir spor beslenmesi markası olarak konumlandırır.

**Canlı site:** https://raw.githack.com/isaergisi/ai-web-projects/main/rootfit-performance/index.html

## İmza öğe: dönen ürün çarkı

Hero bölümünün ortasında, görünmeyen büyük bir çemberin çevresine dizilmiş dokuz ürün var.

- Her ürün `rotate(calc(var(--i) * 360deg / var(--n))) translateY(calc(var(--r) * -1))` ile çemberin üzerine yerleşir.
- Çark `rotate(calc(var(--pos) * -360deg / var(--n)))` ile döner, sıradaki ürün tepeye gelir. Hafif taşan bir easing eğrisi ürünlere sarkaç gibi salınım verir.
- Öndeki ürün büyür ve netleşir. Arkasındaki renkli hale, ürün adı, açıklama, değerler ve fiyat ürünle birlikte değişir.
- Otomatik döner (5 sn) ve ilerleme çubuğu gösterir. Fare öndeki ürünün üzerindeyken, klavye odağı hero'dayken veya sekme arka plandayken durur. Ayrıca duraklat/başlat düğmesi var.
- Elle kontrol: ileri ve geri düğmeleri, klavye ok tuşları, kaydırma (swipe veya sürükleme) ve yandaki ürüne tıklama (en kısa yoldan döner).
- "Hareketi azalt" ayarı açık olan cihazlarda otomatik dönüş kapalı başlar.
- Three.js veya WebGL yoktur; yalnızca CSS transform ve sade JavaScript kullanılır.

## Ürün özellikleri: sayfanın içinde açılır

Ayrı bir pencere ya da yeni sayfa yoktur; detaylar tıklanan yerin içinde açılır.

- **Hero:** çarktaki herhangi bir ürüne (veya "Ürün özellikleri" bağlantısına) tıklanınca çark sola kayar, başlık çekilir ve ürünün özellikleri sağda açılan panelde görünür. Panel açıkken ileri ve geri düğmeleri paneli de günceller. "Çarka dön" veya Esc ile kapanır. Telefonda panel çarkın hemen altında açılır.
- **Mağaza:** bir karta tıklanınca o kartın satırının hemen altında, kartı gösteren bir okla birlikte detay alanı açılır. Başka karta tıklanınca alan o karta taşınır, aynı karta tekrar tıklanınca kapanır.
- İçerik: kategori ve tat, açıklama, öne çıkan değerler, ambalajda yazan ibareler, öne çıkan malzemeler, ne zaman tüketileceği, ambalaj bilgisi; adet seçip sepete ekleme. Tam içindekiler listesi ve besin değerleri için ambalajın arka yüzüne yönlendirilir.

## Bölümler

0. **Yılbaşı girişi (Aralık kampanyası):** site açılınca ilk ekranda SVG ile çizilmiş, ışıkları yanıp sönen ve kırmızı kadife fiyonklu bir yılbaşı ağacı var. 9 ürün ağaca süs gibi asılı; her biri tıklanabilir ve küçük bir ürün kartı açar (sepete ekle, tüm özellikleri gör → çarka iner ve detayı açar). Yukarıdan baston şekerler kar gibi yağar; arada "İLK ALIŞVERİŞTE %25 İNDİRİM" balonlu minik bir hediye paketi düşer. Pakete tıklayınca ROOTFIT25 kodu çıkar ve indirim sepette ilk siparişe otomatik uygulanır. Animasyon yalnızca bölüm ekrandayken çalışır; "hareketi azalt" ayarında şekerler durur, hediye sabit durur.
1. Hero ve ürün çarkı
2. Dalından sofraya: üç fotoğraflı durak. **Dalından** (üzüm, cennet elması ve zeytin hasadı), **Üretim** (zeytin ezmesi dolumu, bar paketleme hattı), **Sofrada** (kahvaltı, spor çantası, antrenman sonrası smoothie). Fotoğraflar kaydırınca çerçeveden açılarak gelir.
3. Kayan özellik şeridi
4. Öne çıkanlar: ürün kartları ve sepete ekleme
5. Felsefemiz: sayfa kaydıkça kelime kelime aydınlanan manifesto
6. Neden Rootfit: etiketlerdeki protein değerleri (beş ürün, animasyonlu çubuklar), ilave şeker yok, koruyucu yok, glutensiz, yüksek lif
7. Performans: antrenman öncesi, sırası ve sonrası; kaydırmayla dolan zaman çizgisi ve sayaçlar
8. Yorumlar: lansman öncesi **örnek** yorumlar, sayfada da örnek olarak etiketli
9. Bülten: demo abonelik formu
10. Footer

## Fiyatlar

Aralık 2026'da Türkiye'deki muadil ürünlerin online fiyatlarına göre belirlendi (ayrıntılı tablo `../rootfit/README.md` içinde). Yeni ürünler için kıyas: 7'li shot paketleri 229–499 TL, 250–500 ml proteinli içecekler şişe başına yaklaşık 90–120 TL.

| Ürün | Fiyat |
|---|---|
| Protein Bar Nar & Kakao, 50 g | 64,90 TL |
| Protein Bar Üzüm & Kakao, 50 g | 64,90 TL |
| Proteinli Zeytin Ezmesi, 260 g | 279,90 TL |
| Proteinli Zeytinli Kraker, 80 g | 109,90 TL |
| Kurutulmuş Cennet Elması Cipsi, 70 g | 189,90 TL |
| Bitter Çikolata Kaplı Cennet Elması, 80 g | 229,90 TL |
| Ceviz & Fındık Protein Topları, 120 g | 149,90 TL |
| Proteinli Cennet Elması Smoothie, 250 ml | 89,90 TL |
| Glow Üzüm Shot, 7'li ahşap kutu | 449,90 TL |

## Dosya yapısı

```
rootfit-performance/
├── index.html        # semantik HTML iskeleti
├── css/style.css     # tasarım değişkenleri, bileşenler, responsive kurallar
├── js/products.js    # ürün kataloğu (ad, açıklama, değerler, fiyat, renkler)
├── js/app.js         # çark, öne çıkanlar, sepet (kupon dahil), kaydırma efektleri, menü, form
├── js/xmas.js        # yılbaşı ağacı, süs ürünler, yağan şekerler, hediye ve kupon
├── img/              # şeffaf arka planlı ürün görselleri (WebP)
└── fonts/            # Anton, Fraunces, Manrope (SIL Open Font License)
```

Ürün eklemek veya fiyat değiştirmek için yalnızca `js/products.js` dosyasını düzenlemek yeterlidir; çark kendini ürün sayısına göre ayarlar.

## Teknik notlar

- Telefon, tablet ve masaüstünde 320 px ile 1440 px arasında test edildi; yatay taşma yok.
- Toplam boyut yaklaşık 650 KB; dış servise (font, CDN) bağımlılık yok.
- Klavyeyle gezilebilir, tüm düğmelerin ekran okuyucu etiketleri var.
- Sepet tarayıcıda saklanır. Sipariş ve bülten formu demodur, veri gönderilmez, ödeme alınmaz.
