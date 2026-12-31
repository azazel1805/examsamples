# LevelUp English

5–12. sınıflar için MEB müfredatına uygun İngilizce deneme sınavları, 9–11. sınıf yazılı kelime çalışmaları ve Oxford 3000 & 5000 sözlüğü.

## İçerik

| Dosya | Açıklama |
| --- | --- |
| `index.html`, `app.js` | Sınav seçimi, sınav akışı, sayaç, puanlama ve cevap inceleme |
| `meb-exams.js` | 5–12. sınıflar için **5'er MEB denemesi** (40 sınav / 400 soru) |
| `questions.js` | Karışık Sınav için yerel soru havuzu ve soru üretimi |
| `nav.js`, `style.css` | Tüm sayfalarda ortak sade tasarım ve mobil/desktop menü |
| `sozluk.html`, `sozluk.js`, `sozluk.css`, `data/oxford_master_5000.json` | 4.958 kelimelik EN–TR sözlük, filtreler, favoriler |
| `yazili.html`, `yazili.js`, `yazili-data.js` | 9–11. sınıf yazılı kelimeleri, anlam/boşluk/dil bilgisi/okuma/yazma |
| `api/lookup.js`, `api/pexels.js` | Vercel-style sunucusuz uç noktalar (dış sözlük ve Pexels görselleri) |
| `tools/validate.js`, `package.json` | Soru ve veri bütünlüğü doğrulama testleri |

## MEB deneme sınavları

Her sınıf için 5 hazır sınav bulunur; her sınav **10 sorudur (3 kolay, 3 orta, 4 zor)** ve 100 puan üzerinden değerlendirilir. Sınavlar bitince doğru cevaplar ve Türkçe açıklamalar gösterilir. Sınıf ve sınav seçiminden sonra `Karışık Sınav` ile havuzdan rastgele sorular da çözülebilir.

Kapsam, MEB'in güncel programlarına göre düzenlenmiştir:

- **5–7 ve 9–10. sınıf:** Türkiye Yüzyılı Maarif Modeli İngilizce Öğretim Programı temaları (*School Life, Classroom Life, Personal Life, Family Life, Life in the Neighbourhood & City, Life in the World & Culture, Life in Nature, Life in the Universe & Future*).
- **8. sınıf:** MEB 2018 Ortaokul İngilizce programındaki 10 ünite (*Friendship, Teen Life, In the Kitchen, On the Phone, The Internet, Adventures, Tourism, Chores, Science, Natural Forces*).
- **11–12. sınıf:** MEB 2018 Lise İngilizce programı üniteleri (*Future Jobs, Hard Times, Facts about Turkey, Sports, Values and Norms / Music, Human Rights, Psychology, New Stories, Alternative Energy, Technology, Manners*).

## Çalıştırma ve doğrulama

Sözlük verisi `fetch` ile yüklendiği için sayfaları `file://` yerine bir HTTP sunucusu üzerinden açın:

```bash
npm run dev      # yerel sunucu (npx serve)
npm test         # 400 soru, yazılı verisi ve soru havuzu doğrulaması
```

Build adımı gerekmez; statik dosyalar doğrudan sunulabilir.

## Sözlük ve API notları

- Sözlük, `data/oxford_master_5000.json` dosyasını yerel olarak kullanır; İngilizce/Türkçe arama, CEFR seviyesi, Oxford 3000/5000, kelime türü ve harf filtreleri ile favoriler tarayıcıda (`localStorage`) saklanır.
- `/api/lookup` ve `/api/pexels` Vercel Node fonksiyonu biçimindedir (`module.exports = async (req, res)`). Pexels görselleri için `PEXELS_API_KEY` ortam değişkeni gerekir. Bu iki uç nokta olmadan da sözlük çalışır; dış sözlük araması tarayıcıdan `dictionaryapi.dev` üzerinden yedeklenir, ancak Türkçe çeviri ve Pexels görselleri kullanılamaz. Netlify'a düz statik deploy yapılırsa `/api/*` yolları tanımlı değildir; Netlify Functions kullanılacaksa handler biçiminin uyarlanması gerekir.
