# Kartvizit Sepeti Kartvizit Tasarım Editörü

Tarayıcıda çalışan, Canva benzeri basit bir kartvizit tasarım editörü. [Kartvizit Sepeti](https://www.kartvizitsepeti.com.tr/kartvizit-tasarla) için geliştirildi, MIT lisansıyla herkes kullanabilir.

## Özellikler

- Ürün seçimi: 350 gr düz kesim, 700 gr oval kesim (oval köşeler önizlemede gösterilir)
- Gerçek ölçü: 86,75 × 54 mm, 5 mm güvenli alan kılavuzu
- Ön ve arka yüz
- Metin: 61 Türkçe karakter destekli Google Fonts yazı tipi, pt cinsinden boyut, satır ve harf aralığı, kalın/italik/büyük harf, hizalama
- İkonlu iletişim satırları (telefon, WhatsApp, e-posta, web, Instagram, adres)
- Şekiller, logo yeri, logo/görsel yükleme (PNG, JPG, WEBP, SVG)
- QR kod (web, WhatsApp, telefon, metin)
- Renk, saydamlık, hizalama, katman sırası, kopyala, kilitle, geri al / yinele
- 8 hazır şablon (ön + arka yüz)
- Tasarım tarayıcıda otomatik kaydedilir
- Gönderim: ön/arka PNG (yaklaşık 600 dpi), SVG (mm ölçülü, Corel/Illustrator'da açılır), editör JSON'u ve yüklenen orijinal logolar `multipart/form-data` ile bir API'ye gönderilir. Müşteriye dosya indirme verilmez; önizleme düşük çözünürlüklü ve filigranlıdır, tuvalde sağ tık kapalıdır. API'ye ulaşılamazsa tasarım tarayıcıda kalır, "Tekrar dene" ve dosyasız WhatsApp mesajı sunulur.

## Kullanım

```html
<p class="stil-ks-editor-yer"></p>
<script>
  window.KTE_AYAR = {
    whatsapp: '905xxxxxxxxx',            // yedek ve teşekkür ekranındaki WhatsApp
    api: 'https://ornek.com/api/tasarim', // isteğe bağlı; boşsa yalnız WhatsApp yedeği
    firma: 'Firmanız'
  };
</script>
<script src="https://cdn.jsdelivr.net/npm/fabric@6.9.1/dist/index.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/msarikayapro/kartvizitsepeti-tasarim-editoru@0.1.0/dist/kte.min.js"></script>
```

### API sözleşmesi

`POST` (multipart/form-data): `ad_soyad`, `telefon`, `firma`, `not`, `urun` (`350`|`700`), `adet`, `hp` (boş olmalı), `ts` (form açılış zamanı, ms), `tasarim_json`, `on_png`, `arka_png`, `on_svg`, `arka_svg`, `logolar[]`.
Başarılı yanıt: `{"ok":true,"talep_no":"..."}`. Hata: `{"ok":false,"hata":"..."}`.

## Baskı notları

- SVG'deki yazılar metin olarak kalır; dosyayı açacak bilgisayarda kullanılan Google Fonts yazı tiplerinin kurulu olması gerekir.
- Tarayıcı CMYK üretemez; renk dönüşümü, kabartma maskesi ve kesim çizgisi baskı öncesi tasarımcı tarafından hazırlanır.

## Geliştirme

`src/` altındaki dosyalar düzenlenir, `node build.js` ile `dist/kte.min.js` üretilir (terser ve csso gerekir; `NODE_MODULES` ortam değişkeniyle yol verilebilir).

## Lisans

MIT. İçerdiği [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (c) Kazuhiko Arase, MIT. [Fabric.js](https://github.com/fabricjs/fabric.js) ayrıca yüklenir, MIT. "QR Code", DENSO WAVE INCORPORATED'in tescilli markasıdır.
