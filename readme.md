# LevelUp English – Netlify deployment

## İçerik
- `index.html`: Uygulamanın arayüzü
- `style.css`: Responsive tasarım
- `questions.js`: 5–12. sınıflara göre yerel soru havuzu ve soru üretimi
- `app.js`: Sınav akışı, sayaç, cevap kaydı, puanlama ve cevap inceleme

## Netlify'a yükleme
1. ZIP dosyasını bilgisayarınıza çıkarın.
2. Netlify hesabınıza giriş yapın.
3. **Add new site → Deploy manually** yolunu izleyin.
4. `english-exam-platform` klasörünü (index.html dosyasının doğrudan içinde bulunduğu klasör) Netlify yükleme alanına sürükleyin.
5. Deploy tamamlandığında verilen Netlify adresinden siteyi açın.

Build command ve publish directory gerekmez; statik site olduğu için doğrudan deploy edilir.

## Sınav sistemi
- Sınıflar: 5–12
- Modlar: Kolay / Orta / Zor
- Her sınav: 10 soru; 3 kolay, 3 orta, 4 zor
- Her soru 4 seçenekli ve tek doğru cevaplıdır.
- Sınav bitince 10 puan üzerinden değil, 100 puan üzerinden otomatik değerlendirme yapılır.
- Doğru cevap, kullanıcının cevabı ve açıklama sonuç ekranında gösterilir.
- Sorular her sınav başlangıcında karıştırılır.

## Önemli teknik not
Bu ilk sürüm tamamen statiktir. Kullanıcı hesabı, sonuçların kalıcı saklanması, öğretmen paneli ve merkezi soru havuzu yönetimi bulunmaz. Google Fonts için internet bağlantısı yoksa sistem fontları kullanılır. Soru havuzunu geliştirmek için `questions.js` dosyasındaki sınıf profilleri ve soru şablonları genişletilebilir.


Güncelleme: Soru metinleri ve seçenekler daha okunaklı hâle getirildi. 5. sınıfın zor soruları da soyut akademik ifadeler yerine verilen kısa metne dayalı, yaş düzeyine uygun çıkarım ve kural sorularından oluşur.


Genişletilmiş soru havuzu: Her sınıf ve sınav modu için en az 118 soru (kolay/orta/zor kategorilerinde) bulunur. Havuz boyutu seçilen moda göre 118–119 soru arasında değişebilir. Her sınavda havuzdan 3 kolay, 3 orta ve 4 zor soru rastgele seçilir. Soru havuzu sayısı sınıf seçimine göre ana ekranda gösterilir.
