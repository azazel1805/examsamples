/* LevelUp English — MEB müfredatına uygun 5–12. sınıf deneme sınavları
   Her sınıf için 5 sınav, her sınav için 10 soru: 3 kolay, 3 orta, 4 zor.
   Soru listesinde her sorunun ilk seçeneği doğru cevaptır; seçenekler
   sınav başlangıcında karıştırılır.
   Kaynak: MEB Türkiye Yüzyılı Maarif Modeli (5–7, 9–10. sınıf temaları)
   ve MEB 2018 İngilizce Öğretim Programı (8, 11–12. sınıf üniteleri).
*/
window.MEB_EXAMS = (() => {
  const BANK = {
    5: [
      {
        no: 1,
        title: "School Life & Classroom Life",
        topic: "Okul kulüpleri, kurallar, dersler ve saatler",
        curriculum: "TYMM 5. sınıf · Tema 1–2",
        qs: [
          ["easy", "Which word means \"kütüphane\"?", ["library", "canteen", "playground", "classroom"], "\"Kütüphane\" İngilizcede \"library\"dir."],
          ["easy", "Students ___ wear safety glasses in the lab.", ["must", "mustn't", "don't", "aren't"], "Kural ve zorunluluk için \"must\" kullanılır."],
          ["easy", "What time is it? → 09:15", ["It is quarter past nine.", "It is quarter to nine.", "It is nine fifteen past.", "It is half past nine."], "09:15, \"quarter past nine\" olarak söylenir."],
          ["medium", "A: ___ do you go to school? B: At 8 o'clock.", ["What time", "What", "Who", "Where"], "Saat sormak için \"What time\" kullanılır."],
          ["medium", "There ___ six students in the science club.", ["are", "is", "am", "be"], "Çoğul isimle \"there are\" kullanılır."],
          ["medium", "Emma joins the art club because she ___ drawing.", ["likes", "like", "liking", "is like"], "Tekil özne (she) ile geniş zamanda fiil -s alır."],
          ["hard", "The club meets every Wednesday. What does \"every Wednesday\" mean?", ["Once a week", "Every day", "Twice a week", "Once a month"], "Her çarşamba, haftada bir anlamına gelir."],
          ["hard", "Which rule fits a school library?", ["Students must be quiet.", "Students must run and shout.", "Students mustn't read books.", "Students must eat loudly."], "Kütüphanede sessiz olunması beklenir."],
          ["hard", "Read the text and answer: \"Tom is in the classroom. He has got a ruler and two pencils.\" Where is Tom?", ["In the classroom", "In the canteen", "In the gym", "At home"], "Metinde Tom'un sınıfta olduğu açıkça belirtilmiştir.", "Tom is in the classroom. He has got a ruler and two pencils. He is ready for the maths lesson."],
          ["hard", "Which sentence is correct for a school timetable?", ["We have English on Monday.", "We has English on Monday.", "We are have English on Monday.", "We having English on Monday."], "\"We\" ile geniş zamanda \"have\" kullanılır."]
        ]
      },
      {
        no: 2,
        title: "Personal Life & Family Life",
        topic: "Günlük rutinler, kıyafetler ve aile",
        curriculum: "TYMM 5. sınıf · Tema 3–4",
        qs: [
          ["easy", "Which word means \"kardeş\"?", ["sister", "teacher", "canteen", "jacket"], "\"Sister\" kız kardeş, \"brother\" erkek kardeştir."],
          ["easy", "I ___ up at seven every day.", ["get", "gets", "getting", "am get"], "\"I\" ile geniş zamanda fiil yalın kalır."],
          ["easy", "Choose the clothing item: \"You wear it on your feet.\"", ["socks", "hat", "gloves", "scarf"], "Çorap (socks) ayaklara giyilir."],
          ["medium", "My father ___ a blue jacket today.", ["is wearing", "wear", "wears every day", "are wearing"], "\"Today\" ile şu anki durum için present continuous kullanılır."],
          ["medium", "This is my bag. ___ bag is red.", ["My", "I", "Me", "Mine"], "İsimden önce iyelik sıfatı \"my\" gelir."],
          ["medium", "A: ___ is your sister? B: She is nine.", ["How old", "How many", "What time", "Where"], "Yaş sormak için \"How old\" kullanılır."],
          ["hard", "Read: \"Ali gets up at 7, has breakfast at 7:30 and leaves home at 8.\" What does he do at 7:30?", ["He has breakfast.", "He goes to bed.", "He leaves home.", "He gets up."], "Metinde 7:30'da kahvaltı yaptığı yazılıdır.", "Ali gets up at 7, has breakfast at 7:30 and leaves home at 8. His school starts at 8:30."],
          ["hard", "Which sentence shows a family routine?", ["We have dinner together every evening.", "We are having dinner now.", "We had dinner yesterday.", "We will have dinner tomorrow."], "\"Every evening\" düzenli bir rutini gösterir."],
          ["hard", "\"She doesn't like spicy food.\" What is the meaning?", ["Baharatlı yemekleri sevmiyor.", "Baharatlı yemekleri seviyor.", "Baharatlı yemek yedi.", "Baharatlı yemek yapacak."], "Olumsuz geniş zaman \"sevmiyor\" anlamı verir."],
          ["hard", "A friend asks: \"What does your mother do?\" What should you answer?", ["She is a nurse.", "She is cooking now.", "She is fine, thanks.", "She is at home."], "Bu soru meslek sorar; cevap meslek olmalıdır."]
        ]
      },
      {
        no: 3,
        title: "Life in the Neighbourhood & City",
        topic: "Mahalle yerleri, ev türleri ve yön tarifi",
        curriculum: "TYMM 5. sınıf · Tema 5",
        qs: [
          ["easy", "Where do people borrow books?", ["library", "bakery", "pharmacy", "bus stop"], "Kitap ödünç alınan yer kütüphanedir."],
          ["easy", "The park is ___ the school. (karşısında)", ["opposite", "under", "inside", "between"], "\"Opposite\" karşısında anlamına gelir."],
          ["easy", "Which home is in a building with many flats?", ["apartment", "cottage", "tent", "caravan"], "Apartman dairelerden oluşur."],
          ["medium", "Go straight and turn ___ at the traffic lights.", ["left", "long", "straightly", "happy"], "Yön tarifinde \"turn left/right\" kullanılır."],
          ["medium", "There ___ a bakery and two shops in my street.", ["is", "are", "am", "be"], "\"There is\" en yakın tekil isimle (a bakery) uyum sağlar."],
          ["medium", "My house is ___ the bakery and the park.", ["between", "opposite to", "next", "in front"], "\"Between A and B\" iki yer arasında demektir."],
          ["hard", "A tourist asks: \"Is the museum far from here?\" You want to say it is very close. What do you say?", ["No, it's just around the corner.", "Yes, it's ten kilometres away.", "No, it's closed today.", "Sorry, I don't know the city."], "\"Just around the corner\" çok yakın anlamına gelir."],
          ["hard", "Read: \"The post office is next to the bakery. The bakery is opposite the park.\" Where is the post office?", ["Next to the bakery", "Opposite the park", "Behind the school", "Inside the park"], "Metin postanenin fırının yanında olduğunu söyler.", "The post office is next to the bakery. The bakery is opposite the park. The park has a small playground."],
          ["hard", "Which sentence correctly gives a direction?", ["Turn right at the second crossing.", "Turn righting at the second crossing.", "Turn to right at the second crossing.", "Turn righted at the second crossing."], "Emir cümlesinde \"turn right\" yalın fiille kullanılır."],
          ["hard", "\"Excuse me, how can I get to the stadium?\" What is the speaker doing?", ["Asking for directions", "Ordering food", "Describing a family member", "Talking about the weather"], "Bu ifade yol sormak için kullanılır."]
        ]
      },
      {
        no: 4,
        title: "Life in the World & Nature",
        topic: "Yemekler, restoran ve hayvanlar",
        curriculum: "TYMM 5. sınıf · Tema 6–7",
        qs: [
          ["easy", "Which animal lives in water and has fins?", ["fish", "lion", "camel", "owl"], "Balık suda yaşar ve yüzgeçleri vardır."],
          ["easy", "I'd like a ___ of water, please.", ["glass", "piece", "slice", "packet"], "Su için \"a glass of water\" kullanılır."],
          ["easy", "A: ___ would you like? B: Chicken and rice.", ["What", "Where", "Who", "When"], "Siparişte ne istendiğini \"What would you like?\" sorar."],
          ["medium", "Would you like ___ tea?", ["some", "a", "many", "two"], "Teklifle sorulan sorularda \"some\" kullanılır."],
          ["medium", "A penguin ___ swim, but it ___ fly.", ["can / can't", "can / can", "can't / can", "is / isn't"], "Penguen yüzer ama uçamaz."],
          ["medium", "There aren't ___ apples in the basket.", ["any", "some", "a", "much"], "Olumsuz çoğul cümlede \"any\" kullanılır."],
          ["hard", "Read: \"Lions live in groups called prides. They hunt mainly at night and rest during the hot day.\" Why do lions rest in the day?", ["Because it is hot", "Because they are afraid of water", "Because they have no food", "Because it is winter"], "Metinde sıcak günlerde dinlendikleri belirtilmiştir.", "Lions live in groups called prides. They hunt mainly at night and rest during the hot day. A pride usually has several females and their cubs."],
          ["hard", "A waiter says: \"Here is your menu.\" What should the customer do next?", ["Choose food and order.", "Leave the restaurant immediately.", "Pay before reading it.", "Order a habitat."], "Menü sonrasında yemek seçilip sipariş verilir."],
          ["hard", "Which sentence is polite in a restaurant?", ["Could I have the bill, please?", "Give me the bill now!", "I want bill.", "Bill, quick!"], "\"Could I have..., please?\" kibar bir rica kalıbıdır."],
          ["hard", "What is a habitat?", ["The natural home of an animal", "A kind of food", "A restaurant menu", "A type of clothes"], "Habitat, bir hayvanın doğal yaşam alanıdır."]
        ]
      },
      {
        no: 5,
        title: "Life in the Universe & Future",
        topic: "Dünya, tatiller ve gelecek planları",
        curriculum: "TYMM 5. sınıf · Tema 8",
        qs: [
          ["easy", "Which planet do we live on?", ["Earth", "Mars", "Jupiter", "Venus"], "Yaşadığımız gezegen Dünya (Earth)tir."],
          ["easy", "We ___ going to visit grandparents next weekend.", ["are", "is", "am", "be"], "\"We\" ile \"are going to\" kullanılır."],
          ["easy", "In summer, many families go to the ___.", ["beach", "library", "lab", "canteen"], "Yaz tatilinde plaj (beach) yaygın bir yerdir."],
          ["medium", "It ___ be sunny tomorrow.", ["will", "is", "was", "are"], "Gelecek tahmini için \"will\" kullanılır."],
          ["medium", "A: ___ are you going on holiday? B: To Antalya.", ["Where", "When", "Who", "What time"], "Yer sormak için \"Where\" kullanılır."],
          ["medium", "The Moon goes around the ___.", ["Earth", "Sun's lamp", "Mars", "ocean"], "Ay, Dünya'nın etrafında döner."],
          ["hard", "Read: \"Next Saturday, Deniz is going to camp with his class. They will sleep in tents and cook dinner together.\" What will they do in the evening?", ["Cook dinner", "Fly to Mars", "Go to a restaurant", "Watch a film at school"], "Metinde akşam yemek pişirecekleri yazılıdır.", "Next Saturday, Deniz is going to camp with his class. They will sleep in tents and cook dinner together in the forest."],
          ["hard", "Which sentence expresses a future plan?", ["I am going to learn swimming this summer.", "I learned swimming last summer.", "I am learning now.", "I learn every week."], "\"Be going to\" önceden yapılmış bir planı gösterir."],
          ["hard", "\"Will\" and \"be going to\" both talk about the future. Which one is used for a quick decision now?", ["I'll answer the phone.", "I am going to answer the phone.", "I answered the phone.", "I answer the phone."], "Ani kararlarda \"will\" kullanılır."],
          ["hard", "Why is Planet Earth special?", ["It has water and life.", "It is the biggest planet.", "It has no air.", "It is closest to the Sun."], "Dünya'nın özel olmasının nedeni su ve yaşam barındırmasıdır."]
        ]
      }
    ],
    6: [
      {
        no: 1,
        title: "School Life & Classroom Life",
        topic: "Okul görevleri, rutinler ve millî günler",
        curriculum: "TYMM 6. sınıf · Tema 1–2",
        qs: [
          ["easy", "Which word means \"sorumluluk\"?", ["responsibility", "ceremony", "routine", "subject"], "\"Responsibility\" sorumluluktur."],
          ["easy", "Students ___ respect their teachers.", ["should", "shouldn't", "don't", "aren't"], "Tavsiye ve görev için \"should\" kullanılır."],
          ["easy", "There are ___ students in our school (250).", ["two hundred and fifty", "two five zero", "twenty-five", "two thousand fifty"], "250, \"two hundred and fifty\" olarak yazılır."],
          ["medium", "The class representative ___ ideas before the council meeting.", ["collects", "collect", "collecting", "are collect"], "Tekil özne ile geniş zamanda fiil -s alır."],
          ["medium", "We ___ clean the board every Friday.", ["usually", "yesterday", "last week", "at the moment"], "Rutin ifadesi için \"usually\" uygundur."],
          ["medium", "23 April is a national ___ in Türkiye.", ["holiday", "subject", "duty", "timetable"], "23 Nisan ulusal bir bayramdır (national holiday)."],
          ["hard", "Read: \"At River School, the student council meets once a month. Members discuss problems and suggest solutions.\" How often does the council meet?", ["Once a month", "Every Friday", "Twice a week", "Once a year"], "Metinde \"once a month\" ifadesi geçer.", "At River School, the student council meets once a month. Members discuss problems and suggest solutions. The school also celebrates national days together."],
          ["hard", "Mert waters the plants every Friday, but he is absent today. What is the most responsible action?", ["Ask a classmate to do the duty.", "Ignore the plants all year.", "Cancel every classroom duty.", "Wait until next month."], "Sorumluluk paylaşımı rutinin devamını sağlar."],
          ["hard", "Which sentence uses an ordinal number correctly?", ["She is the twenty-first student in the list.", "She is the twenty-one student in the list.", "She is the twenty first student in the list.", "She is the twenty-oneth student in the list."], "Sıra sayılarında 21 → \"twenty-first\" yazılır."],
          ["hard", "\"Should\" and \"must\" are both modals. Which one expresses a stronger rule?", ["must", "should", "might", "could"], "\"Must\" zorunluluk, \"should\" tavsiye bildirir."]
        ]
      },
      {
        no: 2,
        title: "Personal Life & Family Life",
        topic: "Dış görünüş, kişilik, meslekler ve evler",
        curriculum: "TYMM 6. sınıf · Tema 3–4",
        qs: [
          ["easy", "A person who always tells the truth is ___.", ["honest", "rude", "lazy", "shy"], "Doğru söyleyen kişi \"honest\" (dürüst)tür."],
          ["easy", "My uncle works in a hospital. He is a ___.", ["doctor", "pilot", "chef", "driver"], "Hastanede çalışan mesleklerden biri doktordur."],
          ["easy", "A house with many floors and flats is an ___.", ["apartment", "cottage", "igloo", "tent"], "Apartman, çok katlı ve daireli bir evdir."],
          ["medium", "She ___ long brown hair and green eyes.", ["has got", "have got", "is got", "got has"], "Tekil özneyle \"has got\" kullanılır."],
          ["medium", "My brother is ___ than me, but he is younger.", ["taller", "tallest", "more tall", "the tall"], "İki kişi karşılaştırılırken \"-er\" (taller) kullanılır."],
          ["medium", "A pilot works at an ___.", ["airport", "bakery", "pharmacy", "library"], "Pilot havalimanında (airport) çalışır."],
          ["hard", "Read: \"Ece is quiet, but she is very patient and always helps her classmates. Her friends trust her.\" Which word best describes Ece?", ["Reliable", "Careless", "Impatient", "Selfish"], "Sabırlı, yardımsever ve güvenilir olması \"reliable\" ile anlatılır.", "Ece is quiet, but she is very patient and always helps her classmates. Her friends trust her with their secrets."],
          ["hard", "Choose the correct comparative sentence.", ["A cottage is smaller than a castle.", "A cottage is more small than a castle.", "A cottage is smallest than a castle.", "A cottage is the smaller than a castle."], "Kısa sıfatlarda karşılaştırma \"smaller than\" şeklindedir."],
          ["hard", "A: \"What does your aunt do?\" B: \"___\"", ["She is a teacher at a primary school.", "She is tall and slim.", "She is reading a book now.", "She is fine, thank you."], "Bu soru meslek sorar; uygun cevap öğretmenliktir."],
          ["hard", "Which sentence describes a physical appearance?", ["He has got short black hair.", "He is a chef in a hotel.", "He usually gets up at six.", "He should do his homework."], "Saç rengi ve uzunluğu fiziksel görünümü anlatır."]
        ]
      },
      {
        no: 3,
        title: "Life in the Neighbourhood & City",
        topic: "Şehir etkinlikleri ve ulaşım",
        curriculum: "TYMM 6. sınıf · Tema 5",
        qs: [
          ["easy", "Which transport carries many people underground?", ["metro", "bicycle", "scooter", "taxi"], "Metro yeraltında toplu taşıma yapar."],
          ["easy", "You must wear a helmet when you ride a ___.", ["bicycle", "bus", "train", "tram"], "Bisiklet sürerken kask takılır."],
          ["easy", "A place where people watch films is a ___.", ["cinema", "station", "market", "museum"], "Sinema filmlerin izlendiği yerdir."],
          ["medium", "We ___ the city festival last Sunday.", ["attended", "attend", "attending", "are attend"], "\"Last Sunday\" geçmiş zaman ifadesidir."],
          ["medium", "The bus stop is ___ the museum and the cafe.", ["between", "next", "opposite of", "under"], "\"Between ... and ...\" iki nokta arasını bildirir."],
          ["medium", "There ___ many people at the festival yesterday.", ["were", "was", "is", "are"], "Geçmiş zaman ve çoğul özneyle \"were\" kullanılır."],
          ["hard", "Read: \"The neighbourhood festival starts at 14:00 in the square. There will be music, food stalls and games for children. Entry is free.\" What can we infer?", ["Families can join without paying.", "Only children may enter.", "The festival ends at 14:00.", "Visitors must buy tickets."], "\"Entry is free\" girişin ücretsiz olduğunu gösterir.", "The neighbourhood festival starts at 14:00 in the square. There will be music, food stalls and games for children. Entry is free."],
          ["hard", "Which sentence gives a reason?", ["We took the metro because the roads were crowded.", "We took the metro yesterday.", "The metro is under the city.", "There is a metro station nearby."], "\"Because\" sebep bildirir."],
          ["hard", "A visitor wants to reach the station quickly during rush hour. What is the best advice?", ["Take the metro.", "Walk across the bridge.", "Wait for a taxi in traffic.", "Rent a bicycle for 10 kilometres."], "Metro trafikten etkilenmediği için en hızlı seçenektir."],
          ["hard", "Which transport word is uncountable in 'We use ___ every day'?", ["public transport", "buses", "trains", "taxis"], "\"Transport\" toplu/tekil anlamda sayılamayan isim olarak kullanılabilir."]
        ]
      },
      {
        no: 4,
        title: "Life in the World & Culture",
        topic: "Ülkeler, milliyetler, diller ve dünya yemekleri",
        curriculum: "TYMM 6. sınıf · Tema 6",
        qs: [
          ["easy", "Someone from Japan is ___.", ["Japanese", "Japanish", "Japonese", "Japanian"], "Japonya vatandaşı \"Japanese\"dir."],
          ["easy", "People in Brazil speak ___.", ["Portuguese", "Italian", "Arabic", "Greek"], "Brezilya'nın resmî dili Portekizcedir."],
          ["easy", "Which country is famous for sushi?", ["Japan", "Egypt", "Peru", "Norway"], "Suşi Japon mutfağına aittir."],
          ["medium", "Lena is from Poland, so she is ___.", ["Polish", "Polandish", "Polian", "Polandese"], "Polonya vatandaşı \"Polish\"dir."],
          ["medium", "We ___ traditional food from different countries at the culture fair.", ["tasted", "taste", "tasting", "are taste"], "Geçmişte gerçekleşen fuar için \"tasted\" uygundur."],
          ["medium", "Tacos are a traditional dish ___ Mexico.", ["from", "at", "by", "with"], "Bir yemeğin kökeni \"from + ülke\" ile belirtilir."],
          ["hard", "Read: \"At the culture fair, students wore traditional clothes, listened to music from three countries and tried dishes such as paella and kimchi.\" What did students NOT do?", ["Watch a football match", "Wear traditional clothes", "Listen to music", "Try new dishes"], "Metinde maç izlemekten söz edilmez.", "At the culture fair, students wore traditional clothes, listened to music from three countries and tried dishes such as paella and kimchi. Every class prepared a small stand."],
          ["hard", "Which pair is correct?", ["Turkey – Turkish", "Turkey – Turkiyeish", "Italy – Italiano", "Spain – Spainish"], "Türkiye–Türkçe eşleşmesi \"Turkey – Turkish\"dir."],
          ["hard", "A foreign student says: \"I am from Canada, but I speak French at home.\" What can we conclude?", ["They live in a French-speaking part of Canada.", "They are from France.", "They do not speak English.", "They have never visited Canada."], "Kanada'da evde Fransızca konuşulması Quebec gibi bölgeleri düşündürür."],
          ["hard", "Which word describes food prepared in a particular country?", ["traditional", "nationality", "capital", "transport"], "\"Traditional food\" geleneksel yemek anlamına gelir."]
        ]
      },
      {
        no: 5,
        title: "Life in Nature & Future",
        topic: "Doğa etkinlikleri, çevre, gezegenler ve gelecek",
        curriculum: "TYMM 6. sınıf · Tema 7–8",
        qs: [
          ["easy", "We should ___ plastic bags to protect nature.", ["reuse", "waste", "burn", "throw away"], "Çevreyi korumak için poşetleri yeniden kullanmak doğrudur."],
          ["easy", "The largest planet in our solar system is ___.", ["Jupiter", "Mars", "Earth", "Mercury"], "Jüpiter güneş sistemindeki en büyük gezegendir."],
          ["easy", "You ___ switch off the lights when you leave a room.", ["should", "shouldn't", "don't", "aren't"], "Enerji tasarrufu için \"should\" kullanılır."],
          ["medium", "Life on Earth ___ be different in the future.", ["will", "was", "is", "are"], "Gelecek hakkında konuşmak için \"will\" kullanılır."],
          ["medium", "They ___ camping in the mountains last summer.", ["went", "go", "goes", "going"], "\"Last summer\" ile geçmiş zaman (went) gerekir."],
          ["medium", "Turn off the tap. Don't ___ water.", ["waste", "save", "recycle", "protect"], "Suyu boşa harcamamak için \"waste\" olumsuz kullanılır."],
          ["hard", "Read: \"Earth is the only known planet with liquid water and life. Today, pollution and climate change threaten many habitats. Recycling and saving energy can help.\" What is the main idea?", ["We should protect Earth's nature.", "Mars has more water than Earth.", "Pollution is already solved.", "Space travel is too expensive."], "Metinde Dünya'yı koruma ihtiyacı vurgulanır.", "Earth is the only known planet with liquid water and life. Today, pollution and climate change threaten many habitats. Recycling and saving energy can help."],
          ["hard", "Which action is best for a clean neighbourhood?", ["Sort rubbish for recycling.", "Leave rubbish in the park.", "Burn plastic at home.", "Use new plastic bottles every day."], "Geri dönüşüm için atıkları ayırmak en doğru davranıştır."],
          ["hard", "\"Should\" gives advice. Which sentence is advice about nature?", ["We should plant more trees.", "We planted trees yesterday.", "There are many trees.", "Trees are tall."], "Tavsiye bildiren cümle \"should\" ile kurulur."],
          ["hard", "What might life on Earth be like in the future?", ["People may use more clean energy.", "There will be no Sun.", "People will stop using water completely.", "All animals will live on Mars."], "Temiz enerji artışı makul bir gelecek tahminidir."]
        ]
      }
    ],
    7: [
      {
        no: 1,
        title: "School Life & Classroom Life",
        topic: "Okul etkinlikleri, öğrenme araçları ve sınıf kuralları",
        curriculum: "TYMM 7. sınıf · Tema 1–2",
        qs: [
          ["easy", "Which word means \"yarışma\"?", ["competition", "apparatus", "curriculum", "resource"], "\"Competition\" yarışmadır."],
          ["easy", "Students ___ use mobile phones during the exam.", ["mustn't", "must", "should", "can"], "Sınavda telefon kullanmak yasaktır: \"mustn't\"."],
          ["easy", "We ___ a tablet to read digital books in class.", ["use", "uses", "using", "are use"], "\"We\" ile geniş zamanda yalın fiil \"use\"."],
          ["medium", "Our school ___ a science fair every spring.", ["organises", "organise", "organising", "are organise"], "Tekil özne \"our school\" ile fiil -s alır."],
          ["medium", "I will help you with the project if you ___ me the notes.", ["give", "gives", "gave", "giving"], "Zaman cümlelerinde \"if + geniş zaman\" kullanılır."],
          ["medium", "There are ___ students in the hall (650).", ["six hundred and fifty", "six five zero", "sixty-five hundred", "six thousand fifty"], "650 = \"six hundred and fifty\"."],
          ["hard", "Read: \"The robotics club meets on Tuesdays. Members use sensors, motors and simple code to build small robots. Every term they join a school competition.\" What do members do every term?", ["Join a competition", "Build a new school", "Visit another country", "Write a dictionary"], "Metinde her dönem yarışmaya katıldıkları yazılıdır.", "The robotics club meets on Tuesdays. Members use sensors, motors and simple code to build small robots. Every term they join a school competition."],
          ["hard", "Which sentence offers help politely?", ["I'll carry those books for you.", "Give me those books.", "Carry them now.", "You must carry them."], "\"I'll ... for you\" yardım teklifinin kibar biçimidir."],
          ["hard", "A classmate cannot open a file on the smart board. What is the most useful response?", ["Show them how to open it step by step.", "Laugh and walk away.", "Tell them to leave the classroom.", "Turn off the board permanently."], "Adım adım göstermek iş birliği ve yardımdır."],
          ["hard", "What is the difference between 'must' and 'can't' in school rules?", ["'Must' is an obligation; 'can't' is a prohibition.", "Both mean the same thing.", "'Must' is a prohibition; 'can't' is an ability.", "Neither is used in rules."], "\"Must\" zorunluluk, \"can't\" yasaklama bildirir."]
        ]
      },
      {
        no: 2,
        title: "Personal Life & Well-Being",
        topic: "Vücut, hastalıklar, sağlık ve teknoloji",
        curriculum: "TYMM 7. sınıf · Tema 3",
        qs: [
          ["easy", "If you have a pain in your head, you have a ___.", ["headache", "toothache", "stomachache", "backache"], "Baş ağrısı \"headache\"dır."],
          ["easy", "You should ___ your hands before meals.", ["wash", "washes", "washing", "washed"], "\"Should\" sonrasında yalın fiil kullanılır."],
          ["easy", "Which word means \"diz\"?", ["knee", "elbow", "shoulder", "wrist"], "Diz İngilizcede \"knee\"dir."],
          ["medium", "The doctor told me ___ more water.", ["to drink", "drink", "drinking", "drank"], "\"Tell someone to do something\" yapısı kullanılır."],
          ["medium", "I ___ to bed early last night, so I feel fine today.", ["went", "go", "goes", "going"], "\"Last night\" geçmiş zaman gerektirir."],
          ["medium", "Too much screen time can affect your ___ negatively.", ["sleep", "sleeping bag", "keyboard", "shelf"], "Ekran süresi uykuyu olumsuz etkileyebilir."],
          ["hard", "Read: \"Dr. Kaya advises students to sleep at least eight hours, eat a balanced breakfast and take short breaks from screens.\" Which advice is NOT in the text?", ["Drink cold water only", "Sleep at least eight hours", "Eat a balanced breakfast", "Take breaks from screens"], "Metinde soğuk su içme tavsiyesi yer almaz.", "Dr. Kaya advises students to sleep at least eight hours, eat a balanced breakfast and take short breaks from screens. Regular exercise is also recommended."],
          ["hard", "A friend says: \"I feel dizzy and tired.\" What is the best suggestion?", ["Sit down, rest and tell an adult.", "Run faster to feel better.", "Skip every meal today.", "Use your phone for two more hours."], "Baş dönmesi ve yorgunlukta dinlenmek ve yetişkine haber vermek doğrudur."],
          ["hard", "Which sentence uses the simple past correctly?", ["She visited the clinic yesterday.", "She visit the clinic yesterday.", "She is visit the clinic yesterday.", "She visits the clinic yesterday."], "Geçmiş zaman belirteciyle \"visited\" kullanılır."],
          ["hard", "Why is technology described as both helpful and risky for teens?", ["It supports learning but can cause sleep and focus problems.", "It has no effect on daily life.", "It is only used in hospitals.", "It always replaces all exercise."], "Teknoloji fayda sağlarken aşırı kullanım riski taşır."]
        ]
      },
      {
        no: 3,
        title: "Family Life & Home",
        topic: "Aile hobileri, kuşak farkı ve problem çözme",
        curriculum: "TYMM 7. sınıf · Tema 4",
        qs: [
          ["easy", "My grandparents live in a small ___ in the village.", ["cottage", "apartment", "office", "station"], "Köydeki küçük ev \"cottage\"dır."],
          ["easy", "My mother enjoys ___ flowers in the garden.", ["growing", "grow", "to growing", "grown"], "\"Enjoy\" sonrasında -ing formu gelir."],
          ["easy", "Which word describes a difference between generations?", ["generation gap", "kitchen table", "bus stop", "school bell"], "\"Generation gap\" kuşak farkı demektir."],
          ["medium", "We ___ to my grandparents' house last weekend.", ["drove", "drive", "drives", "driving"], "Geçmiş zaman ifadesiyle \"drove\" kullanılır."],
          ["medium", "My brother is ___ than my sister, but he cooks better.", ["younger", "youngest", "more young", "the young"], "İki kişi karşılaştırıldığında \"younger\" kullanılır."],
          ["medium", "Instead of arguing, they sat down and ___ a solution.", ["discussed", "discuss", "discussing", "are discuss"], "Geçmiş olay anlatımında \"discussed\" uygundur."],
          ["hard", "Read: \"Grandpa prefers quiet mornings and reading the newspaper. His grandson listens to loud music and plays video games. They still enjoy cooking together on Sundays.\" What do they have in common?", ["Cooking together", "Reading the newspaper", "Playing video games", "Quiet mornings"], "Metinde birlikte yemek yapmaktan keyif aldıkları belirtilir.", "Grandpa prefers quiet mornings and reading the newspaper. His grandson listens to loud music and plays video games. They still enjoy cooking together on Sundays."],
          ["hard", "Which response shows good problem-solving in a family disagreement?", ["Listen to both sides and agree on a fair rule.", "Shout until the other person stops.", "Refuse to speak for a month.", "Blame the youngest member."], "Dinlemek ve ortak kural belirlemek yapıcı çözümdür."],
          ["hard", "\"Used to\" anlamı nedir?", ["Geçmişte düzenli yapılan ve artık yapılmayan bir alışkanlık", "Şu an yapılan bir eylem", "Gelecek planı", "Sadece geçmişte bir kez olan olay"], "\"Used to\" geçmiş alışkanlıkları anlatır."],
          ["hard", "A family member says: \"I wish we had more time together.\" What does this express?", ["A wish about the present situation", "A past obligation", "A future promise", "A polite refusal"], "\"I wish + past simple\" şu anki bir duruma dair dilek bildirir."]
        ]
      },
      {
        no: 4,
        title: "Life in the Neighbourhood & World",
        topic: "Kamu hizmetleri, başkentler ve spor etkinlikleri",
        curriculum: "TYMM 7. sınıf · Tema 5–6",
        qs: [
          ["easy", "What is the capital of Türkiye?", ["Ankara", "İstanbul", "İzmir", "Antalya"], "Türkiye'nin başkenti Ankara'dır."],
          ["easy", "Which public service helps when there is a fire?", ["fire station", "library", "bakery", "museum"], "Yangınlarda itfaiye (fire station) görev alır."],
          ["easy", "The Olympic Games are held every ___ years.", ["four", "two", "five", "ten"], "Olimpiyatlar dört yılda bir düzenlenir."],
          ["medium", "Rome is famous ___ its historical attractions.", ["for", "at", "by", "with"], "\"Famous for\" ile ünlü olunan özellik belirtilir."],
          ["medium", "Our city ___ a new hospital last year.", ["built", "build", "builds", "building"], "\"Last year\" ile geçmiş zaman \"built\" kullanılır."],
          ["medium", "There are more buses ___ the city centre than in the villages.", ["in", "on", "at", "by"], "Şehir merkezi için \"in the city centre\" denir."],
          ["hard", "Read: \"The city council opened a new bike lane and planted 200 trees along the main road. It also repaired three playgrounds.\" Which project is NOT mentioned?", ["Building a stadium", "Opening a bike lane", "Planting trees", "Repairing playgrounds"], "Metinde stadyum inşasından bahsedilmez.", "The city council opened a new bike lane and planted 200 trees along the main road. It also repaired three playgrounds for children."],
          ["hard", "Which sentence makes a fair comparison between two cities?", ["Istanbul is bigger than Eskişehir, but both have rich history.", "Istanbul is the best city because I like it.", "Eskişehir is never interesting.", "Both cities are exactly the same."], "İki şehri abartısız ve gerekçeli karşılaştırma en doğru ifadedir."],
          ["hard", "A tourist asks for a public service near the square. Which answer is most helpful?", ["There is a tourist information office opposite the square.", "I like square shapes.", "The square is very big.", "Yesterday I went to the square."], "Turist bilgi ofisi kamu hizmeti ve konum bilgisi verir."],
          ["hard", "What is a landmark?", ["A famous building or place in a city", "A type of public bus", "A school subject", "A kind of weather"], "\"Landmark\" bir şehrin tanınan simgesel yapısıdır."]
        ]
      },
      {
        no: 5,
        title: "Life in Nature & Future",
        topic: "Hayvanlar, doğal kaynaklar, uzay ve robotlar",
        curriculum: "TYMM 7. sınıf · Tema 7–8",
        qs: [
          ["easy", "Bees make ___.", ["honey", "sand", "metal", "plastic"], "Arı bal (honey) üretir."],
          ["easy", "We should protect endangered ___.", ["animals", "classes", "timetables", "meals"], "Tehlike altındaki hayvanları koruruz."],
          ["easy", "A machine that can do jobs automatically is a ___.", ["robot", "planet", "forest", "river"], "Otomatik iş yapan makine \"robot\"tur."],
          ["medium", "Scientists ___ a new planet last year.", ["discovered", "discover", "discovering", "are discover"], "Geçmişte tamamlanan keşif için \"discovered\" kullanılır."],
          ["medium", "If we cut down too many trees, animals ___ their habitats.", ["will lose", "lost", "losing", "loses"], "Birinci koşul: if + geniş zaman, will + yalın fiil."],
          ["medium", "Water and forests are important natural ___.", ["resources", "subjects", "vehicles", "hobbies"], "Su ve ormanlar doğal kaynaklardır (resources)."],
          ["hard", "Read: \"Space agencies send probes to Mars to study its soil and weather. The data helps scientists understand whether life ever existed there.\" Why are probes sent to Mars?", ["To study soil and weather", "To build houses there", "To bring Martian water home", "To start a school"], "Metinde amaç toprak ve hava koşullarını incelemektir.", "Space agencies send probes to Mars to study its soil and weather. The data helps scientists understand whether life ever existed there."],
          ["hard", "Which prediction about the future is the most realistic?", ["Robots may help with dangerous jobs.", "Robots will replace all plants.", "The Sun will disappear next year.", "Nobody will need water."], "Robotların tehlikeli işlerde yardımcı olması gerçekçi bir tahmindir."],
          ["hard", "What can people do to protect natural resources?", ["Recycle, save water and plant trees.", "Use plastic once and throw it away.", "Leave taps running.", "Cut down every forest."], "Geri dönüşüm, su tasarrufu ve ağaç dikme kaynakları korur."],
          ["hard", "Which sentence uses 'will' for a prediction based on opinion?", ["I think people will travel more by train.", "I will call you in five minutes.", "I will open the window now.", "I'll take the red one."], "\"I think ... will ...\" görüşe dayalı gelecek tahminidir."]
        ]
      }
    ],
    8: [
      {
        no: 1,
        title: "Friendship & Teen Life",
        topic: "Davetler, kabul-ret, rutinler ve tercihler",
        curriculum: "MEB 2018 · Ünite 1–2",
        qs: [
          ["easy", "Which expression accepts an invitation?", ["I'd love to come, thanks!", "I'm afraid I can't.", "That's too bad.", "No, never."], "Daveti kabul etmenin kibar yolu \"I'd love to come\"dır."],
          ["easy", "I ___ go to bed early on school days.", ["usually", "yesterday", "tomorrow", "last night"], "Rutin anlatımında sıklık zarfı \"usually\" kullanılır."],
          ["easy", "Which word means \"özür dilemek\"?", ["apologise", "invite", "refuse", "attend"], "\"Apologise\" özür dilemektir."],
          ["medium", "Would you like ___ to my birthday party?", ["to come", "come", "coming", "came"], "\"Would you like\" sonrasında \"to + fiil\" gelir."],
          ["medium", "She prefers reading ___ watching TV.", ["to", "than", "for", "with"], "\"Prefer A to B\" yapısı kullanılır."],
          ["medium", "Thanks for ___ me to the concert.", ["inviting", "invite", "to invite", "invited"], "\"Thanks for\" sonrasında isim veya -ing gelir."],
          ["hard", "Read: \"Dear Alex, I'd love to come to your party, but I have to visit my grandparents that weekend. I'm really sorry. Let's meet next week! Best, Jamie.\" Why can't Jamie come?", ["They are visiting relatives.", "They don't like parties.", "They have an exam.", "They are ill."], "Mektupta büyükanne ve büyübabayı ziyaret edeceği belirtilir.", "Dear Alex, I'd love to come to your party, but I have to visit my grandparents that weekend. I'm really sorry. Let's meet next week! Best, Jamie."],
          ["hard", "Which refusal is polite and gives a reason?", ["Sorry, I can't come because I have an exam.", "No. Don't invite me again.", "I'm not coming, bye.", "That party sounds boring."], "Özür + kısa gerekçe kibar reddetme örneğidir."],
          ["hard", "A friend apologises: \"I'm sorry I broke your pen.\" Which reply is appropriate?", ["That's okay, please be careful next time.", "Congratulations!", "I'd love to come.", "See you at the party."], "Özre uygun, anlayışlı ve sınır koyan bir yanıttır."],
          ["hard", "What is the difference between 'would like' and 'like'?", ["'Would like' is a polite specific request; 'like' is a general preference.", "They are always identical.", "'Like' is only used in the past.", "'Would like' is only used for food."], "\"Would like\" belirli ve kibar bir istek, \"like\" genel beğeni bildirir."]
        ]
      },
      {
        no: 2,
        title: "In the Kitchen & On the Phone",
        topic: "Tarifler, süreç anlatımı ve telefon görüşmeleri",
        curriculum: "MEB 2018 · Ünite 3–4",
        qs: [
          ["easy", "First, ___ the onions. (doğramak)", ["chop", "drink", "sleep", "drive"], "Soğan doğramak için \"chop\" kullanılır."],
          ["easy", "Could I ___ to Selin, please?", ["speak", "speaking", "spoke", "to speak"], "Telefonda birini istemek için \"Could I speak to...?\" denir."],
          ["easy", "Which word comes before the final step in a recipe?", ["Finally", "Yesterday", "Suddenly", "Never"], "Son adımı \"Finally\" ile başlatırız."],
          ["medium", "The tea ___ by my mother every morning.", ["is made", "makes", "made", "is making"], "Edilgen yapı: \"is made\" (hazırlanır)."],
          ["medium", "I ___ call you back after the lesson.", ["will", "am", "was", "did"], "Telefonda ani karar/niyet için \"will\" kullanılır."],
          ["medium", "Can I take a ___? Selin is in a meeting.", ["message", "recipe", "ingredient", "kitchen"], "Mesaj bırakma kalıbı \"take a message\"dır."],
          ["hard", "Read: \"First, wash and peel the potatoes. Next, cut them into small pieces. Then, boil them for ten minutes. Finally, add salt and serve.\" What happens before boiling?", ["Cut them into pieces", "Add salt", "Serve the dish", "Fry the potatoes"], "Metinde haşlamadan önce doğrama adımı gelir.", "First, wash and peel the potatoes. Next, cut them into small pieces. Then, boil them for ten minutes. Finally, add salt and serve."],
          ["hard", "Which sentence is suitable for starting a phone call formally?", ["Good morning, may I speak to the manager, please?", "Hey, who are you?", "Give me the manager now.", "I want manager."], "\"May I speak to...?\" kibar ve resmî bir açılıştır."],
          ["hard", "A caller says: \"I'll call again later.\" What does this mean?", ["They will phone another time.", "They are ending the call forever.", "They are leaving a message.", "They cannot speak English."], "\"Call again later\" daha sonra yeniden arayacakları anlamına gelir."],
          ["hard", "In a recipe, why are sequence words (first, then, finally) important?", ["They show the correct order of steps.", "They describe the taste.", "They give the price.", "They name the chef."], "Sıralama sözcükleri adımların sırasını gösterir."]
        ]
      },
      {
        no: 3,
        title: "The Internet & Adventures",
        topic: "İnternet alışkanlıkları, macera sporları ve karşılaştırma",
        curriculum: "MEB 2018 · Ünite 5–6",
        qs: [
          ["easy", "Which activity is an extreme sport?", ["paragliding", "reading", "cooking", "drawing"], "Paragliding ekstrem/macera sporudur."],
          ["easy", "Before you use a new website, you need to ___.", ["sign up", "chop", "boil", "apologise"], "Web sitesine kayıt olmak \"sign up\"dır."],
          ["easy", "Rafting is ___ than swimming.", ["more exciting", "excitinger", "most exciting", "the exciting"], "Uzun sıfatların karşılaştırması \"more + sıfat\" ile yapılır."],
          ["medium", "Never share your ___ with strangers online.", ["password", "favourite colour", "hobby", "book title"], "Şifre (password) yabancılarla paylaşılmamalıdır."],
          ["medium", "I would rather ___ hiking than go paragliding.", ["go", "to go", "going", "went"], "\"Would rather\" sonrasında yalın fiil gelir."],
          ["medium", "Which is the most dangerous activity?", ["Bungee jumping", "Walking in the park", "Reading a book", "Washing dishes"], "Üçten fazla öğe karşılaştırılırken \"the most + sıfat\" kullanılır; mantıksal olarak en tehlikeli bungee jumping'dir."],
          ["hard", "Read: \"A survey of 80 teens shows that 55 use the internet for school projects, 30 play online games and 12 share personal photos.\" Which online habit is risky?", ["Sharing personal photos", "Using the internet for projects", "Reading news", "Watching tutorials"], "Kişisel fotoğraf paylaşmak dijital güvenlik açısından risklidir.", "A survey of 80 teens shows that 55 use the internet for school projects, 30 play online games and 12 share personal photos. Experts advise privacy settings."],
          ["hard", "Someone offers: \"Why don't we play an online game?\" You have homework. What is a polite refusal?", ["Sorry, I have to finish my homework first.", "No, I hate you.", "Games are stupid.", "I never play anything."], "Mazeret belirterek kibar reddetme en uygun yanıttır."],
          ["hard", "Which sentence correctly explains a preference?", ["I prefer hiking to rafting because it feels safer.", "I prefer hiking than rafting because it feels safer.", "I prefer more hiking than rafting.", "I prefer hiking for rafting."], "\"Prefer A to B\" doğru kalıptır; gerekçe de uygundur."],
          ["hard", "What does 'digital literacy' mean?", ["Using digital tools safely and effectively", "Writing only on paper", "Playing games all day", "Fixing cars"], "Dijital okuryazarlık araçları güvenli ve etkili kullanmaktır."]
        ]
      },
      {
        no: 4,
        title: "Tourism & Chores",
        topic: "Turistik yerler, seyahat deneyimleri ve ev işleri",
        curriculum: "MEB 2018 · Ünite 7–8",
        qs: [
          ["easy", "Which chore means \"bulaşık yıkamak\"?", ["do the dishes", "make the bed", "water the plants", "take out the rubbish"], "\"Do the dishes\" bulaşık yıkamaktır."],
          ["easy", "Have you ever ___ to Cappadocia?", ["been", "be", "go", "went"], "Present perfect: \"have/has been to\" (gitmiş olmak)."],
          ["easy", "I ___ feed the cat every evening.", ["have to", "has to", "having to", "am have to"], "\"I\" ile \"have to\" kullanılır."],
          ["medium", "She ___ her room yesterday afternoon.", ["tidied up", "tidies up", "tidy up", "is tidying up"], "\"Yesterday afternoon\" geçmiş zaman ister."],
          ["medium", "You ___ cook today; we are eating out.", ["don't have to", "mustn't", "can't", "shouldn't"], "Zorunluluk olmaması \"don't have to\" ile anlatılır."],
          ["medium", "We ___ in a small hotel near the beach last summer.", ["stayed", "stay", "stays", "staying"], "Geçmiş tatil anlatımında \"stayed\" kullanılır."],
          ["hard", "Read: \"Cappadocia is famous for its fairy chimneys and hot-air balloon rides. Many visitors also explore the underground cities.\" What is NOT mentioned as an attraction?", ["Snowboarding", "Fairy chimneys", "Balloon rides", "Underground cities"], "Metinde karda kayaktan söz edilmez.", "Cappadocia is famous for its fairy chimneys and hot-air balloon rides. Many visitors also explore the underground cities and taste local food."],
          ["hard", "Compare: 'I must do my chores.' vs 'I don't have to do my chores.' What is the difference?", ["The first is obligatory; the second is not necessary.", "Both are prohibitions.", "The first is advice; the second is a rule.", "There is no difference."], "\"Must\" zorunluluk, \"don't have to\" zorunluluk yokluk bildirir."],
          ["hard", "A guest asks: \"Have you ever been to Pamukkale?\" Which answer is grammatically correct?", ["Yes, I went there last year.", "Yes, I have go there.", "Yes, I am going there last year.", "Yes, I went to there last year."], "Present perfect sorusuna geçmiş zamanla ayrıntı verilebilir: \"I went there\"."],
          ["hard", "Which sentence best describes sharing household responsibilities?", ["Each family member does a fair share of the chores.", "Only one person cleans the whole house.", "Nobody talks about duties.", "Chores are never finished."], "Adil görev paylaşımı ev işlerinin sorumluluğunu ortaklar."]
        ]
      },
      {
        no: 5,
        title: "Science & Natural Forces",
        topic: "Buluşlar, bilim insanları ve doğal afetler",
        curriculum: "MEB 2018 · Ünite 9–10",
        qs: [
          ["easy", "Which natural disaster brings too much water to a place?", ["flood", "drought", "earthquake", "avalanche"], "Sel (flood) aşırı suyla oluşur."],
          ["easy", "The telephone ___ invented by Alexander Graham Bell.", ["was", "is", "are", "were"], "Geçmiş edilgen yapı: \"was invented\"."],
          ["easy", "Scientists ___ experiments in a laboratory.", ["do", "does", "doing", "is do"], "\"Scientists\" çoğul özneyle \"do\" kullanılır."],
          ["medium", "There ___ be a storm tomorrow, so take an umbrella.", ["will", "was", "is", "are"], "Gelecek tahmini için \"will be\"."],
          ["medium", "The researchers ___ a new vaccine at the moment.", ["are testing", "test", "tested", "tests"], "\"At the moment\" present continuous gerektirir."],
          ["medium", "An earthquake happened ___ the coast yesterday.", ["near", "in front", "between", "next"], "Konum için \"near the coast\" doğru kullanımdır."],
          ["hard", "Read: \"In 1903, the Wright brothers made the first successful powered flight. Their invention changed travel forever.\" When did the first powered flight happen?", ["In 1903", "In 1803", "In 2003", "In 1930"], "Metinde yıl açıkça 1903 olarak verilmiştir.", "In 1903, the Wright brothers made the first successful powered flight. Their invention changed travel forever."],
          ["hard", "Why do people prepare emergency kits before a storm?", ["To stay safe and have basic supplies.", "To make the storm stronger.", "To avoid learning the news.", "To use them only for decoration."], "Acil durum çantası güvenlik ve temel ihtiyaçlar içindir."],
          ["hard", "Which sentence shows a cause and result?", ["Because it rained heavily, the roads flooded.", "It rained heavily and the roads were wet.", "The roads flooded yesterday.", "It will rain tomorrow."], "\"Because\" sebebi, ana cümle sonucu verir."],
          ["hard", "\"The bridge was built in 1950.\" Which voice is used?", ["Passive voice", "Active voice", "Present continuous", "Future perfect"], "\"Was built\" geçmiş zaman edilgen (passive) yapıdır."]
        ]
      }
    ],
    9: [
      {
        no: 1,
        title: "School Life & Education",
        topic: "Okul sistemleri, eğitim ve başarı",
        curriculum: "TYMM 9. sınıf · Tema 1 (B1.1)",
        qs: [
          ["easy", "Which word means \"başarı\"?", ["achievement", "curriculum", "facility", "fee"], "\"Achievement\" başarıdır."],
          ["easy", "Students ___ attend classes regularly.", ["should", "shouldn't", "might not", "needn't"], "Düzenli derse katılmak tavsiye edilir: \"should\"."],
          ["easy", "A school with students from many countries is ___.", ["multicultural", "vocational", "strict", "compulsory"], "Farklı kültürlerden öğrencileri barındıran okul \"multicultural\"dır."],
          ["medium", "Our school ___ a new library last term.", ["opened", "opens", "is opening", "has open"], "\"Last term\" geçmiş zaman belirtecidir."],
          ["medium", "Education is ___ for children between the ages of 6 and 14 in Türkiye.", ["compulsory", "optional", "private", "flexible"], "Zorunlu eğitim \"compulsory education\"dır."],
          ["medium", "If you study regularly, you ___ stress before exams.", ["will reduce", "reduced", "reducing", "reduces"], "Birinci koşul yapısı: if + geniş zaman, will + yalın fiil."],
          ["hard", "Read: \"Westbridge School offers academic lessons as well as extracurricular activities such as drama, photography and basketball. Older students meet younger students to share study strategies.\" What is the aim of the peer-support programme?", ["Sharing study strategies", "Replacing all lessons", "Choosing school uniforms", "Closing the library"], "Metinde büyük öğrencilerin çalışma stratejilerini paylaştığı belirtilir.", "Westbridge School offers academic lessons as well as extracurricular activities such as drama, photography and basketball. Older students meet younger students to share study strategies."],
          ["hard", "Which sentence compares two education systems fairly?", ["Vocational schools focus on skills, while academic schools emphasise theory.", "Vocational schools are always worse.", "Academic schools have no skills.", "Both systems are exactly the same everywhere."], "İki sistem farklı odaklarıyla tarafsız biçimde karşılaştırılmıştır."],
          ["hard", "A student says: \"I wish I had prepared earlier for the exam.\" What does this express?", ["Regret about the past", "A future promise", "A present habit", "A polite refusal"], "\"I wish + past perfect\" geçmişe dair pişmanlık bildirir."],
          ["hard", "What does 'curriculum' mean?", ["The planned subjects and content of a course", "A school bus route", "A student's uniform", "A classroom window"], "Müfredat, planlanan ders ve içerik bütünüdür."]
        ]
      },
      {
        no: 2,
        title: "Classroom Life & Learning",
        topic: "Öğrenme stratejileri, sınıf araçları ve proje çalışması",
        curriculum: "TYMM 9. sınıf · Tema 2 (B1.1)",
        qs: [
          ["easy", "Which learning tool is used to show slides?", ["projector", "notebook", "ruler", "eraser"], "Slayt göstermek için projektör (projector) kullanılır."],
          ["easy", "You should ___ notes while listening to the lesson.", ["take", "do", "make", "get"], "\"Take notes\" not almak kalıbıdır."],
          ["easy", "A task done with classmates is a ___.", ["group work", "homework", "exercise", "break"], "Sınıf arkadaşlarıyla yapılan çalışma \"group work\"tur."],
          ["medium", "The students ___ their project when the teacher entered.", ["were presenting", "present", "presented", "are presenting"], "Geçmişte süren eylem için past continuous kullanılır."],
          ["medium", "Reading a text carefully before answering helps you ___ details.", ["identify", "forget", "avoid", "waste"], "Metni dikkatle okumak ayrıntıları belirlemeye yardımcı olur."],
          ["medium", "Our teacher asked us ___ a summary of the article.", ["to write", "write", "writing", "wrote"], "\"Ask someone to do something\" yapısı kullanılır."],
          ["hard", "Read: \"For the history project, Elif interviewed her grandfather, checked two books in the library and prepared a short timeline. She presented her work on Friday.\" Which source did Elif NOT use?", ["An online video", "Her grandfather", "Library books", "Her own timeline"], "Metinde çevrim içi videodan söz edilmez.", "For the history project, Elif interviewed her grandfather, checked two books in the library and prepared a short timeline. She presented her work on Friday."],
          ["hard", "Which study strategy is most effective for learning new vocabulary?", ["Using new words in sentences and reviewing them regularly", "Only reading the list once", "Copying words without checking meaning", "Leaving all revision to the last night"], "Kelimeleri cümlede kullanmak ve düzenli tekrar etmek kalıcı öğrenmeyi sağlar."],
          ["hard", "In a group project, one member does nothing. What is the fairest solution?", ["Agree on clear tasks and ask the teacher to help follow up.", "Do all the work quietly alone.", "Remove the member's name without talking.", "Cancel the whole project."], "Açık görev dağılımı ve öğretmen desteği adil çözümdür."],
          ["hard", "Which sentence uses the passive voice correctly?", ["The classroom was cleaned by the students.", "The classroom cleaned by the students.", "The classroom was clean by the students.", "The classroom is cleaning by the students."], "Edilgen yapı: \"was + past participle (cleaned)\"."]
        ]
      },
      {
        no: 3,
        title: "Personal Life & Well-Being",
        topic: "Sağlık, kişisel gelişim ve iyi oluş",
        curriculum: "TYMM 9. sınıf · Tema 3 (B1.1)",
        qs: [
          ["easy", "Which word means \"kaygı\"?", ["anxiety", "energy", "habit", "routine"], "\"Anxiety\" kaygıdır."],
          ["easy", "You ___ eat too much junk food if you want to stay healthy.", ["shouldn't", "should", "must", "have to"], "Sağlık için fazla abur cubur yememelisin: \"shouldn't\"."],
          ["easy", "Getting enough sleep improves your ___.", ["well-being", "deadline", "fee", "uniform"], "\"Well-being\" genel sağlık ve iyi oluş demektir."],
          ["medium", "I ___ my phone before bed since last month, and I sleep better now.", ["have stopped using", "stopped using", "stop using", "am stop using"], "\"Since + geçmiş zaman\" ile present perfect kullanılır."],
          ["medium", "She is interested in ___ yoga twice a week.", ["doing", "do", "to do", "done"], "\"Interested in\" sonrasında -ing gelir."],
          ["medium", "If you feel stressed, ___ a short walk outdoors.", ["take", "takes", "taking", "took"], "Tavsiye/öğüt cümlesinde emir kipi \"take\" kullanılır."],
          ["hard", "Read: \"A school survey found that students who sleep at least eight hours report higher concentration. Those who use screens late at night often feel tired in the first lesson.\" What can be inferred?", ["Sleep and screen habits affect concentration.", "All students sleep less than six hours.", "Screens have no effect on sleep.", "First lessons are always cancelled."], "Metinde uyku ve ekran alışkanlığının derse odaklanmayı etkilediği anlaşılır.", "A school survey found that students who sleep at least eight hours report higher concentration. Those who use screens late at night often feel tired in the first lesson."],
          ["hard", "Which sentence gives advice in a supportive way?", ["Why don't you talk to the school counsellor?", "You must stop being stressed immediately.", "Nobody cares about your feelings.", "Just forget it."], "\"Why don't you...?\" dostane öneri kalıbıdır."],
          ["hard", "A friend has a deadline tomorrow and feels overwhelmed. What is the most helpful advice?", ["Break the work into small steps and start with the most urgent one.", "Stay up all night without a break.", "Ignore the deadline completely.", "Wait until tomorrow morning."], "Küçük adımlara bölmek stresi azaltır ve işi bitirmeyi kolaylaştırır."],
          ["hard", "What does 'balanced routine' mean?", ["A healthy mix of study, rest, exercise and sleep", "Studying without any breaks", "Sleeping all day", "Only doing exercise"], "Dengeli rutin çalışma, dinlenme ve uykuyu makul biçimde birleştirir."]
        ]
      },
      {
        no: 4,
        title: "Family Life & Home",
        topic: "Ev türleri, aile rutinleri ve komşuluk",
        curriculum: "TYMM 9. sınıf · Tema 4–5 (B1.1)",
        qs: [
          ["easy", "Which home is usually made of wood in a village?", ["cottage", "flat", "hostel", "palace"], "Köy evi genellikle ahşap \"cottage\" olur."],
          ["easy", "My neighbours are very ___; they always help us.", ["friendly", "rude", "selfish", "noisy"], "Yardımcı komşular \"friendly\" (dost canlısı)dır."],
          ["easy", "There is a ___ near our flat where we buy fresh bread.", ["bakery", "pharmacy", "station", "garage"], "Taze ekmek alınan yer fırındır (bakery)."],
          ["medium", "We ___ in this apartment for five years.", ["have lived", "live", "lived yesterday", "are living"], "\"For + süre\" ile present perfect kullanılır."],
          ["medium", "Make yourself at home! → Bu ifade ne anlama gelir?", ["Evinde gibi rahat ol!", "Evini temizle!", "Sokağa çık!", "Kapıyı kapat!"], "Misafire rahat olması söylenir."],
          ["medium", "My sister ___ the dishes while I was cooking.", ["was washing", "washes", "washed yesterday", "is washing"], "Geçmişte eşzamanlı iki eylem için past continuous kullanılır."],
          ["hard", "Read: \"The Demo family lives in a small flat near the centre. They share household chores: the parents cook, the children tidy their rooms and everyone takes out the rubbish in turn.\" What is the family's rule?", ["Everyone shares responsibilities.", "Only the parents do all the work.", "The children never tidy their rooms.", "Nobody cooks at home."], "Metinde ev işlerinin paylaşıldığı belirtilir.", "The Demo family lives in a small flat near the centre. They share household chores: the parents cook, the children tidy their rooms and everyone takes out the rubbish in turn."],
          ["hard", "Which sentence correctly uses a possessive adjective?", ["Their flat is on the third floor.", "They flat is on the third floor.", "Them flat is on the third floor.", "There flat is on the third floor."], "İsimden önce \"their\" iyelik sıfatı gelir."],
          ["hard", "A new neighbour moves in next door. What is a welcoming first response?", ["Introduce yourself and offer help with anything they need.", "Close the curtains and avoid eye contact.", "Complain about the building immediately.", "Ask them to move away."], "Kendini tanıtmak ve yardım teklif etmek komşuluk ilişkisini olumlu başlatır."],
          ["hard", "What does 'There's no place like home' express?", ["A sense of comfort and belonging", "A complaint about the house", "A direction to the station", "A future plan"], "Bu deyim evin verdiği huzur ve aidiyeti anlatır."]
        ]
      },
      {
        no: 5,
        title: "Life in the World, Nature & Future",
        topic: "Kültür, çevre, seyahat ve gelecek planları",
        curriculum: "TYMM 9. sınıf · Tema 6–8 (B1.1)",
        qs: [
          ["easy", "We should ___ waste to protect the environment.", ["reduce", "increase", "produce", "collect"], "Atığı azaltmak \"reduce waste\"dır."],
          ["easy", "Which word means \"gezilecek yer\"?", ["attraction", "deadline", "neighbour", "subject"], "\"Tourist attraction\" turistik yer demektir."],
          ["easy", "Next summer, we ___ visit Italy.", ["are going to", "went", "was going", "have visited"], "Gelecek planı için \"be going to\" kullanılır."],
          ["medium", "If we recycle more, we ___ less rubbish.", ["will produce", "produced", "producing", "produces"], "Birinci koşul: if + geniş zaman, will + yalın fiil."],
          ["medium", "She has never ___ abroad before.", ["been", "go", "went", "going"], "Present perfect: \"has been abroad\"."],
          ["medium", "Local traditions are often passed ___ from one generation to the next.", ["down", "up", "out", "off"], "\"Pass down\" nesiller boyu aktarmak anlamına gelir."],
          ["hard", "Read: \"Lena is an exchange student from Poland studying in Rome. She explores historical attractions at weekends and believes international events help young people understand other cultures.\" What does Lena Value?", ["Learning about different cultures", "Avoiding all local food", "Staying only in her room", "Skipping school trips"], "Metinde kültürler arası etkinliklere inandığı belirtilir.", "Lena is an exchange student from Poland studying in Rome. She explores historical attractions at weekends and believes international events help young people understand other cultures."],
          ["hard", "Which future sentence expresses a prediction based on evidence?", ["Look at those dark clouds — it is going to rain.", "I will answer the phone.", "I am going to buy a new bag tomorrow.", "I have visited Rome."], "Kanıta dayalı tahminlerde \"be going to\" kullanılır."],
          ["hard", "A town wants to attract more tourists without damaging nature. Which plan is best?", ["Create marked walking routes and limit litter.", "Build a factory next to the river.", "Allow visitors to leave rubbish anywhere.", "Close all historical sites."], "İşaretli yürüyüş rotaları ve çöp kontrolü sürdürülebilir turizmi destekler."],
          ["hard", "What is the difference between 'travel' and 'trip'?", ["'Travel' is the general activity; 'trip' is a particular journey.", "They are always interchangeable.", "'Trip' is only used by plane.", "'Travel' is only used for school."], "\"Travel\" genel seyahat, \"trip\" belirli bir gezi anlamına gelir."]
        ]
      }
    ],
    10: [
      {
        no: 1,
        title: "School Life & Education",
        topic: "Okul türleri, eğitim sistemleri ve karşılaştırma",
        curriculum: "TYMM 10. sınıf · Tema 1 (B1.2)",
        qs: [
          ["easy", "A school where students study a specific trade is ___ school.", ["vocational", "compulsory", "primary", "multicultural"], "Mesleki eğitim veren okul \"vocational school\"dır."],
          ["easy", "Which word means \"öğrenim ücreti\"?", ["fee", "policy", "resource", "outcome"], "\"Fee\" okul/öğrenim ücretidir."],
          ["easy", "The school has modern labs and a large library. Its ___ are excellent.", ["facilities", "curricula", "policies", "fees"], "Laboratuvar ve kütüphane gibi olanaklar \"facilities\"dir."],
          ["medium", "Compared to private schools, state schools ___ lower fees.", ["have", "has", "having", "is have"], "Çoğul özne \"state schools\" ile \"have\" kullanılır."],
          ["medium", "The new curriculum ___ to make lessons more student-centred last year.", ["was designed", "designed", "is designing", "has design"], "Geçmiş edilgen yapı: \"was designed\"."],
          ["medium", "Students are expected to ___ actively in class discussions.", ["participate", "participation", "participated", "participating"], "\"To\" sonrasında yalın fiil \"participate\" gelir."],
          ["hard", "Read: \"Finland's education system emphasises student well-being and flexible learning, while Singapore is known for high performance in international assessments. Both systems face different challenges.\" What is the main point?", ["Different systems have different strengths and challenges.", "One system is perfect in every way.", "Finland has no assessments at all.", "Singapore has no challenges."], "Metinde iki sistemin farklı güçlü yönleri ve zorlukları vurgulanır.", "Finland's education system emphasises student well-being and flexible learning, while Singapore is known for high performance in international assessments. Both systems face different challenges."],
          ["hard", "Which sentence makes a balanced comparison?", ["Vocational schools provide practical skills, whereas academic schools focus more on theory.", "Vocational schools are useless.", "Academic schools never prepare students for work.", "All schools are identical."], "\"Whereas\" ile iki okul türü tarafsız karşılaştırılmıştır."],
          ["hard", "\"The policy was revised by the board.\" What does 'revised' mean here?", ["Updated and improved", "Cancelled completely", "Copied without change", "Hidden from students"], "Bir politikanın gözden geçirilip güncellenmesi \"revise\"dır."],
          ["hard", "Why might a student compare education systems before choosing a school?", ["To find the best fit for their goals and learning style", "To avoid all exams everywhere", "To choose the shortest route home", "To skip the curriculum entirely"], "Karşılaştırma, kişisel hedeflere uygun eğitimi seçmeye yardımcı olur."]
        ]
      },
      {
        no: 2,
        title: "Classroom Life & Learning",
        topic: "Öğrenme stilleri, akademik beceriler ve iş birliği",
        curriculum: "TYMM 10. sınıf · Tema 2 (B1.2)",
        qs: [
          ["easy", "A method of learning by doing something yourself is ___ learning.", ["hands-on", "passive", "silent", "distant"], "Uygulamalı öğrenme \"hands-on learning\"dır."],
          ["easy", "You should ___ your sources when you write a research report.", ["cite", "hide", "erase", "ignore"], "Kaynak göstermek \"cite sources\"dır."],
          ["easy", "A summary is a ___ version of a longer text.", ["short", "longer", "hidden", "random"], "Özet, uzun metnin kısa hâlidir."],
          ["medium", "The teacher encouraged us ___ questions during the lesson.", ["to ask", "ask", "asking", "asked"], "\"Encourage someone to do something\" kalıbı."],
          ["medium", "While some students prefer visual aids, ___ learn better by listening.", ["others", "other", "another", "the others"], "\"Some ... others ...\" kalıbı genel karşılaştırma için kullanılır."],
          ["medium", "Group discussions help students ___ their ideas clearly.", ["express", "expression", "expressed", "expressing"], "\"Help someone (to) do something\" yapısı."],
          ["hard", "Read: \"In a flipped classroom, students watch a short video at home and use class time for practice and discussion. Teachers can then support students individually.\" What happens during class time?", ["Practice and discussion", "Watching the video for the first time", "Taking a written exam only", "Listening to a long lecture"], "Metinde sınıf zamanının alıştırma ve tartışmaya ayrıldığı yazılıdır.", "In a flipped classroom, students watch a short video at home and use class time for practice and discussion. Teachers can then support students individually."],
          ["hard", "Which sentence uses a linker to show contrast?", ["Online tools are convenient; however, they can be distracting.", "Online tools are convenient and useful.", "Online tools are convenient because they are fast.", "Online tools are convenient, so students use them."], "\"However\" zıtlık bildirir."],
          ["hard", "A classmate copies a paragraph from a website without giving credit. What should you advise?", ["Paraphrase it in your own words and cite the source.", "Change one word and submit it as yours.", "Delete the website address.", "Ask them to write nothing."], "Kaynak göstermek ve kendi ifadesiyle yazmak akademik dürüstlüktür."],
          ["hard", "What is the benefit of peer feedback?", ["It offers another perspective and helps improve work.", "It replaces all teacher feedback.", "It guarantees a perfect grade.", "It removes the need to revise."], "Akran geri bildirimi farklı bir bakış açısı ve gelişim sağlar."]
        ]
      },
      {
        no: 3,
        title: "Personal Life & Well-Being",
        topic: "Sağlıklı yaşam, stres yönetimi ve alışkanlıklar",
        curriculum: "TYMM 10. sınıf · Tema 3 (B1.2)",
        qs: [
          ["easy", "Which habit supports mental well-being?", ["Regular exercise", "Staying up all night", "Skipping every meal", "Constant screen use"], "Düzenli egzersiz ruh sağlığına katkı sağlar."],
          ["easy", "Too much caffeine can make you feel ___.", ["restless", "sleepy", "calm", "hungry"], "Fazla kafein huzursuzluk (restless) yapabilir."],
          ["easy", "A balanced diet includes plenty of ___.", ["fruit and vegetables", "sweets only", "fast food", "salty snacks"], "Meyve ve sebzeler dengeli beslenmenin temelidir."],
          ["medium", "She ___ yoga for six months and feels much calmer now.", ["has been doing", "does", "did", "is do"], "\"For + süre\" ve devam eden eylem için present perfect continuous uygundur."],
          ["medium", "If I ___ more free time, I would take up swimming.", ["had", "have", "will have", "having"], "İkinci koşul: if + past simple, would + yalın fiil."],
          ["medium", "Instead of ___, he went for a walk to clear his mind.", ["worrying", "worry", "to worry", "worried"], "\"Instead of\" sonrasında -ing gelir."],
          ["hard", "Read: \"Sleep is not a luxury; it is a biological need. During sleep, the brain organises memories and the body repairs itself. Teenagers generally need eight to ten hours.\" Which statement is supported?", ["Teenagers need enough sleep for memory and recovery.", "Sleep is optional for health.", "Adults need more sleep than teenagers.", "The brain stops working during sleep."], "Metinde uykunun bellek ve onarım için gerekli olduğu belirtilir.", "Sleep is not a luxury; it is a biological need. During sleep, the brain organises memories and the body repairs itself. Teenagers generally need eight to ten hours."],
          ["hard", "Which sentence expresses a regret about a past habit?", ["I wish I had slept better last term.", "I will sleep better tonight.", "I usually sleep eight hours.", "I am sleeping now."], "\"I wish + had + past participle\" geçmiş pişmanlığıdır."],
          ["hard", "A student has three exams in one week and feels anxious. Which plan is most realistic?", ["Make a timetable, prioritise topics and keep short breaks.", "Study non-stop for 14 hours a day.", "Ignore the easiest subject completely.", "Wait until the night before every exam."], "Planlı çalışma ve kısa molalar sürdürülebilir ve etkilidir."],
          ["hard", "What does 'burnout' mean?", ["Extreme tiredness from prolonged stress", "A type of healthy exercise", "A school holiday", "A balanced meal"], "\"Burnout\" uzun süreli strese bağlı tükenmişliktir."]
        ]
      },
      {
        no: 4,
        title: "Family Life & Home",
        topic: "Aile ilişkileri, ev yaşamı ve sorumluluklar",
        curriculum: "TYMM 10. sınıf · Tema 4 (B1.2)",
        qs: [
          ["easy", "Which household task means \"çamaşır yıkamak\"?", ["do the laundry", "make the bed", "sweep the floor", "water the plants"], "\"Do the laundry\" çamaşır yıkamaktır."],
          ["easy", "My parents and I share the ___ at home.", ["chores", "hobbies", "fees", "subjects"], "Ev işleri paylaşılır: \"share the chores\"."],
          ["easy", "A person who lives next door is your ___.", ["neighbour", "relative", "colleague", "classmate"], "Yan komşu \"neighbour\"dır."],
          ["medium", "The house ___ by a local architect in 1998.", ["was designed", "designed", "is designing", "has designed"], "Geçmiş edilgen yapı: \"was designed\"."],
          ["medium", "My brother has got used to ___ early since he started work.", ["getting up", "get up", "got up", "to get up"], "\"Be/get used to\" sonrasında -ing gelir."],
          ["medium", "We ___ live in a flat, but now we have a house with a garden.", ["used to", "are used to", "use to", "were used"], "Geçmiş alışkanlık ve değişim için \"used to\" kullanılır."],
          ["hard", "Read: \"In many families, both parents work, so teenagers are asked to take on small responsibilities such as tidying their rooms or helping with shopping. This teaches time management.\" What benefit is mentioned?", ["Learning time management", "Earning a large salary", "Skipping school", "Avoiding all chores"], "Metinde bu sorumlulukların zaman yönetimini öğrettiği belirtilir.", "In many families, both parents work, so teenagers are asked to take on small responsibilities such as tidying their rooms or helping with shopping. This teaches time management."],
          ["hard", "Which sentence correctly uses 'used to'?", ["I used to share a room with my sister.", "I am used to share a room with my sister.", "I use to sharing a room with my sister.", "I used to sharing a room with my sister."], "Geçmiş alışkanlık: \"used to + yalın fiil\"."],
          ["hard", "A family member feels ignored during busy weeks. What is a constructive response?", ["Set aside regular time to listen and talk together.", "Tell them their feelings are unimportant.", "Avoid all conversations for a month.", "Blame work for everything."], "Düzenli dinleme ve birlikte zaman geçirme ilişkiyi güçlendirir."],
          ["hard", "What is the difference between 'used to do' and 'be used to doing'?", ["'Used to do' is a past habit; 'be used to doing' means accustomed to something.", "Both mean the same thing.", "'Used to do' is only for the future.", "'Be used to doing' is only for animals."], "İlk yapı geçmiş alışkanlık, ikincisi alışkın olma hâlidir."]
        ]
      },
      {
        no: 5,
        title: "Culture, Nature & the Future",
        topic: "Gelenekler, doğa sorunları, teknoloji ve gelecek",
        curriculum: "TYMM 10. sınıf · Tema 6–8 (B1.2)",
        qs: [
          ["easy", "Which word means \"sürdürülebilir\"?", ["sustainable", "compulsory", "distant", "flexible"], "\"Sustainable\" doğaya zarar vermeden devam edilebilir demektir."],
          ["easy", "Cutting down forests is called ___.", ["deforestation", "recycling", "conservation", "migration"], "Ormansızlaşma \"deforestation\"dır."],
          ["easy", "A custom passed down for generations is a ___.", ["tradition", "deadline", "device", "policy"], "Nesillerden kalma adet \"tradition\"dır."],
          ["medium", "Unless we reduce carbon emissions, the climate ___ worse.", ["will get", "gets", "got", "getting"], "\"Unless\" olumsuz koşul; ana cümlede \"will\" kullanılır."],
          ["medium", "Renewable energy ___ from sources like sunlight and wind.", ["comes", "come", "coming", "is come"], "Tekil özne \"renewable energy\" ile \"comes\"."],
          ["medium", "By 2050, scientists predict that cities ___ greener.", ["will become", "became", "becoming", "becomes"], "Gelecek zaman tahmini: \"will become\"."],
          ["hard", "Read: \"Several cities have introduced car-free days, expanded cycling lanes and planted urban forests. Air quality measurements in those districts improved within two years.\" What can be concluded?", ["Environmental policies can improve city air quality.", "Cycling has no effect on air quality.", "Planting trees is banned in cities.", "Air quality never changes."], "Metinde uygulamalar sonrası hava kalitesinin iyileştiği belirtilir.", "Several cities have introduced car-free days, expanded cycling lanes and planted urban forests. Air quality measurements in those districts improved within two years."],
          ["hard", "Which sentence expresses a future possibility, not a certainty?", ["Homes may use more solar energy in the future.", "The Sun will rise tomorrow.", "Water will boil at 100°C.", "I am going to call my mother tonight."], "\"May\" kesin olmayan olasılık bildirir."],
          ["hard", "A town wants to preserve its traditions while welcoming tourists. What is a balanced approach?", ["Organise local craft workshops and explain their cultural meaning.", "Replace all local customs with foreign shows.", "Close the town to every visitor.", "Sell copied souvenirs made elsewhere."], "Yerel zanaat atölyeleri hem kültürü korur hem turizme katkı sağlar."],
          ["hard", "Why is cultural respect important when travelling?", ["It helps avoid misunderstandings and values local communities.", "It makes flights cheaper.", "It removes the need for a passport.", "It guarantees perfect weather."], "Kültüre saygı yanlış anlaşılmaları önler ve yerel toplulukları değerlendirir."]
        ]
      }
    ],
    11: [
      {
        no: 1,
        title: "Future Jobs & Hobbies",
        topic: "Gelecek meslekler, yetenekler ve tercihler",
        curriculum: "MEB 11. sınıf · Ünite 1–2",
        qs: [
          ["easy", "Which word means \"nitelik\"?", ["qualification", "vacancy", "salary", "interview"], "\"Qualification\" mesleki nitelik veya yeterlilik belgesidir."],
          ["easy", "She ___ speak three languages when she was six.", ["could", "can", "must", "should"], "Geçmiş yetenek için \"could\" kullanılır."],
          ["easy", "A job advertisement for an open position is a ___.", ["vacancy", "hobby", "cv", "wage"], "Açık iş ilanı \"vacancy\"dır."],
          ["medium", "After several attempts, the team ___ solve the problem.", ["was able to", "can", "could to", "is able"], "Tekil başarılı girişim için geçmişte \"was able to\" kullanılır."],
          ["medium", "He would rather ___ outdoors than sit in an office.", ["work", "to work", "working", "worked"], "\"Would rather\" sonrasında yalın fiil gelir."],
          ["medium", "An employer reads your ___ before the interview.", ["CV", "hobby list", "receipt", "timetable"], "İş başvurusunda özgeçmiş (CV) incelenir."],
          ["hard", "Read: \"By 2035, many routine tasks may be automated. Experts advise students to build skills such as critical thinking, creativity and empathy, which are difficult to replace.\" Which skill is highlighted?", ["Creativity", "Typing speed", "Memorising lists", "Using one app"], "Metinde yaratıcılık, eleştirel düşünme ve empati vurgulanır.", "By 2035, many routine tasks may be automated. Experts advise students to build skills such as critical thinking, creativity and empathy, which are difficult to replace."],
          ["hard", "Which sentence explains a career preference with a reason?", ["I'd prefer a job that involves teamwork because I enjoy solving problems with others.", "I want a job.", "I like teams.", "Teamwork is good."], "Tercih ve gerekçe birlikte açıkça verilmiştir."],
          ["hard", "A candidate says: \"I am good at ___ difficult problems.\" Choose the correct form.", ["solving", "solve", "to solve", "solved"], "\"Good at\" sonrasında -ing gelir."],
          ["hard", "What is the difference between 'could' and 'was able to'?", ["'Could' is general past ability; 'was able to' often describes a specific achievement.", "They are never both past forms.", "'Could' only describes hobbies.", "'Was able to' is only used in the future."], "Genel geçmiş yetenekte \"could\", belirli bir başarıda \"was able to\" tercih edilir."]
        ]
      },
      {
        no: 2,
        title: "Hard Times & What a Life!",
        topic: "Geçmiş zorluklar, alışkanlıklar ve biyografiler",
        curriculum: "MEB 11. sınıf · Ünite 3–4",
        qs: [
          ["easy", "We ___ live in a small village, but we moved to the city.", ["used to", "use to", "are used to", "were used"], "Geçmiş alışkanlık ve değişim için \"used to\"."],
          ["easy", "While she ___ home, it started to rain.", ["was walking", "walks", "walked", "is walking"], "Geçmişte süren eylem için past continuous."],
          ["easy", "Which word means \"fedakârlık\"?", ["sacrifice", "salary", "hobby", "vacation"], "\"Sacrifice\" fedakârlıktır."],
          ["medium", "I wish I ___ harder for the last exam.", ["had studied", "study", "will study", "studies"], "Geçmiş pişmanlık: \"wish + had + past participle\"."],
          ["medium", "The biography describes how she ___ many obstacles before succeeding.", ["overcame", "overcome", "overcomes", "overcoming"], "Geçmiş anlatımda \"overcame\" (aşmak) kullanılır."],
          ["medium", "He was so tired ___ he fell asleep immediately.", ["that", "because", "although", "while"], "\"So ... that ...\" sonuç yapısıdır."],
          ["hard", "Read: \"Ada grew up in a small town with few books. She borrowed novels from her school library, wrote stories every evening and later won a national writing award.\" What explains her success?", ["Consistent practice and access to reading", "Living in a big city", "Having private lessons", "Winning a lottery"], "Metinde düzenli yazma ve kütüphane kullanımı başarının temeli olarak verilir.", "Ada grew up in a small town with few books. She borrowed novels from her school library, wrote stories every evening and later won a national writing award."],
          ["hard", "Which sentence uses 'wish' about a present situation?", ["I wish I had more confidence.", "I wish I had studied harder.", "I wish I will pass.", "I wish I am tall."], "\"I wish + past simple\" şu anki bir duruma dair dilektir."],
          ["hard", "A friend failed an exam and feels discouraged. Which response is most supportive?", ["Let's review the topics together and make a better plan.", "You never try hard enough.", "Exams are pointless anyway.", "Just forget it forever."], "Birlikte tekrar ve yeni plan yapmak yapıcı destektir."],
          ["hard", "In a biography, why are challenges and setbacks included?", ["To show how the person responded and grew", "To make the text longer unnecessarily", "To prove nobody can succeed", "To replace all facts with opinions"], "Zorluklar kişinin gelişimini ve kararlılığını gösterir."]
        ]
      },
      {
        no: 3,
        title: "Back to the Past & Facts about Turkey",
        topic: "Tarih, kültür ve Türkiye'ye dair bilgiler",
        curriculum: "MEB 11. sınıf · Ünite 5–7",
        qs: [
          ["easy", "Republic Day in Türkiye is celebrated on ___.", ["29 October", "23 April", "19 May", "30 August"], "Cumhuriyet Bayramı 29 Ekim'dir."],
          ["easy", "An object from the past displayed in a museum is an ___.", ["artifact", "applicant", "outcome", "fee"], "Müzedeki tarihî eser \"artifact\"dır."],
          ["easy", "The ancient city of Ephesus is in the province of ___.", ["İzmir", "Bursa", "Konya", "Trabzon"], "Efes, İzmir (Selçuk) yakınındadır."],
          ["medium", "The museum ___ thousands of visitors every year.", ["attracts", "attract", "attracted yesterday", "is attract"], "Genel bir gerçek için geniş zaman ve tekil fiil \"attracts\"."],
          ["medium", "Many historical buildings ___ restored in recent years.", ["have been", "has been", "was", "is being"], "Çoğul özne ve yakın geçmiş etkisiyle \"have been restored\"."],
          ["medium", "19 May is commemorated in honour of ___.", ["Atatürk, Youth and Sports Day", "Republic Day", "Victory Day", "Democracy Day"], "19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı'dır."],
          ["hard", "Read: \"Anatolia has hosted many civilisations. Hattusa, the capital of the Hittites, is near Çorum. Its stone gates and temples date back to the second millennium BC.\" Where is Hattusa?", ["Near Çorum", "Near İzmir", "Near Antalya", "Near Samsun"], "Metinde Hattuşa'nın Çorum yakınında olduğu belirtilir.", "Anatolia has hosted many civilisations. Hattusa, the capital of the Hittites, is near Çorum. Its stone gates and temples date back to the second millennium BC."],
          ["hard", "Which sentence correctly uses the passive voice?", ["The ancient bridge was rebuilt in 1954.", "The ancient bridge rebuilt in 1954.", "The ancient bridge was rebuild in 1954.", "The ancient bridge is rebuilded in 1954."], "Geçmiş edilgen: \"was + rebuilt\" (past participle)."],
          ["hard", "Why is preserving historical sites important?", ["It protects cultural memory and supports education and tourism.", "It stops all new construction everywhere.", "It replaces written history completely.", "It makes old buildings disappear."], "Tarihî siteler kültürel belleği korur, eğitim ve turizme katkı sağlar."],
          ["hard", "What does 'heritage' mean?", ["Cultural and historical treasures passed from the past", "A modern office building", "A type of transport", "A school exam"], "\"Heritage\" geçmişten devredilen kültürel ve tarihî mirastır."]
        ]
      },
      {
        no: 4,
        title: "Open Your Heart & My Friends",
        topic: "Dostluk, duygular ve kişilerarası ilişkiler",
        curriculum: "MEB 11. sınıf · Ünite 6–9",
        qs: [
          ["easy", "A person you trust and spend time with is a ___.", ["companion", "colleague", "stranger", "applicant"], "Yakın arkadaş/yol arkadaşı \"companion\"dır."],
          ["easy", "True friendship is built on ___ and honesty.", ["trust", "distance", "silence", "competition"], "Dostluğun temeli güven (trust) ve dürüstlüktür."],
          ["easy", "She felt ___ after receiving the kind message.", ["grateful", "gratefully", "gratitude", "grating"], "Hissetmek fiilinden sonra sıfat: \"grateful\"."],
          ["medium", "I would rather talk face to face ___ send a long message.", ["than", "to", "for", "as"], "\"Would rather A than B\" kalıbı."],
          ["medium", "He apologised ___ arriving late to the meeting.", ["for", "about", "with", "at"], "\"Apologise for + -ing/isim\" kalıbı."],
          ["medium", "A good friend listens ___ you without judging.", ["to", "at", "for", "on"], "\"Listen to someone\" kalıbı."],
          ["hard", "Read: \"When Zeynep moved to a new city, she felt lonely. A classmate invited her to the photography club. Within a month, she had made several friends and felt at home.\" What helped Zeynep most?", ["Joining a club and meeting people", "Moving to another city again", "Avoiding all classmates", "Studying only at home"], "Metinde fotoğrafçılık kulübüne katılmanın dostluk kurmasını sağladığı anlaşılır.", "When Zeynep moved to a new city, she felt lonely. A classmate invited her to the photography club. Within a month, she had made several friends and felt at home."],
          ["hard", "Which sentence shows empathy?", ["I understand why you are upset; that would be hard for me too.", "You shouldn't feel that way.", "Nobody has it worse than you.", "Just get over it quickly."], "Empati, karşı tarafın duygusunu anlamaya çalışmaktır."],
          ["hard", "A friend shares a secret with you. What is the responsible choice?", ["Keep it confidential unless someone is in danger.", "Tell everyone at school.", "Post it on social media.", "Use it to win an argument."], "Sır saklamak güveni korur; istisna yalnızca güvenlik riskidir."],
          ["hard", "What does 'reconcile' mean in the context of friendship?", ["To restore a friendly relationship after a disagreement", "To end a friendship permanently", "To forget someone's name", "To compete harder"], "\"Reconcile\" tartışmadan sonra barışmak anlamına gelir."]
        ]
      },
      {
        no: 5,
        title: "Sports, Values & Norms",
        topic: "Spor, toplumsal değerler ve kurallar",
        curriculum: "MEB 11. sınıf · Ünite 8–10",
        qs: [
          ["easy", "A person who plays a sport professionally is an ___.", ["athlete", "audience", "referee", "coach"], "Profesyonel sporcu \"athlete\"dır."],
          ["easy", "Showing respect to opponents after a match is called ___.", ["sportsmanship", "competition", "equipment", "training"], "\"Sportsmanship\" centilmence davranıştır."],
          ["easy", "Which value means treating everyone fairly?", ["justice", "silence", "speed", "luck"], "Adalet \"justice\"dır."],
          ["medium", "The team ___ for the final match since Monday.", ["has been training", "trains", "trained", "is train"], "\"Since Monday\" ile devam eden eylem: present perfect continuous."],
          ["medium", "Players ___ follow the rules of the game.", ["must", "might", "needn't", "couldn't"], "Oyun kurallarına uymak zorunluluktur: \"must\"."],
          ["medium", "She won the race ___ she had trained hard for months.", ["because", "although", "unless", "whereas"], "Sebep-sonuç ilişkisi için \"because\"."],
          ["hard", "Read: \"After a heated match, the captain of the winning team thanked the opponents and helped an injured player off the field. Spectators applauded both teams.\" What value did the captain show?", ["Respect and fairness", "Arrogance", "Indifference", "Aggression"], "Rakibe teşekkür etmek ve yardım etmek saygı ve adaleti gösterir.", "After a heated match, the captain of the winning team thanked the opponents and helped an injured player off the field. Spectators applauded both teams."],
          ["hard", "Which sentence uses 'although' correctly?", ["Although they lost the match, they were proud of their effort.", "Although they lost the match, but they were proud.", "Although they lost the match because they were proud.", "Although losing the match they were proud."], "\"Although\" tek başına zıtlık bildirir; \"but\" ile birlikte kullanılmaz."],
          ["hard", "A teammate makes a mistake and others start blaming them. What is the best response?", ["Remind the team to support each other and focus on the next play.", "Join the blaming to fit in.", "Leave the field immediately.", "Laugh at the teammate."], "Takım ruhu suçlamak yerine desteklemeyi gerektirir."],
          ["hard", "What are 'norms' in a community?", ["Shared rules and expected behaviours", "Sports trophies", "Travel documents", "Weather patterns"], "\"Norms\" bir toplulukta paylaşılan davranış kurallarıdır."]
        ]
      }
    ],
    12: [
      {
        no: 1,
        title: "Music & Friendship",
        topic: "Müzik tercihleri, görüş bildirme ve arkadaşlık",
        curriculum: "MEB 12. sınıf · Tema 1–2",
        qs: [
          ["easy", "Which word means \"şarkı sözleri\"?", ["lyrics", "rhythm", "genre", "survey"], "\"Lyrics\" şarkı sözleridir."],
          ["easy", "In my opinion, jazz ___ more relaxing than rock.", ["is", "are", "be", "were"], "Özne \"jazz\" tekil olduğundan \"is\" kullanılır."],
          ["easy", "A person who stays loyal to a friend is ___.", ["reliable", "careless", "distant", "selfish"], "Sadakat ve güvenilirlik \"reliable\" ile anlatılır."],
          ["medium", "A: \"I love classical music.\" B: \"___ I prefer pop.\"", ["I see your point, but", "That's exactly what I think", "So do I", "Absolutely"], "Kısmen katılıp farklı görüş bildirmek için doğru geçiş."],
          ["medium", "The survey ___ 100 students about their music preferences.", ["surveyed", "survey", "surveying", "was survey"], "Geçmişte yapılan anket için \"surveyed\" (anket yapmak) kullanılır."],
          ["medium", "The results suggest ___ pop is the most popular genre.", ["that", "what", "whose", "which of"], "\"Suggest that + cümle\" yapısı kullanılır."],
          ["hard", "Read: \"A survey of 100 students explored music preferences. Pop was chosen by 38 students, rock by 27, hip-hop by 20, classical by 10 and jazz by 5. Several respondents said mood and lyrics mattered more than genre.\" What can be inferred?", ["Students consider mood and lyrics as well as genre.", "All students prefer the same genre.", "Rock was the least popular.", "Nobody listens to hip-hop."], "Metinde ruh hâli ve sözlerin de tercihi etkilediği belirtilir.", "A survey of 100 students explored music preferences. Pop was chosen by 38 students, rock by 27, hip-hop by 20, classical by 10 and jazz by 5. Several respondents said mood and lyrics mattered more than genre."],
          ["hard", "Which phrase politely disagrees with an opinion?", ["I'm afraid I don't agree; I see it differently.", "You are completely wrong.", "That's nonsense.", "I don't care at all."], "Kibar katılmama kalıbı \"I'm afraid I don't agree\"dır."],
          ["hard", "A friend says: \"I think this song is boring.\" You disagree. Which response keeps the conversation respectful?", ["I see your point, but I enjoy its rhythm and lyrics.", "You have no taste in music.", "Don't ever talk to me again.", "Everyone hates this song."], "Görüşe saygı duyarak kendi gerekçeni sunmak yapıcıdır."],
          ["hard", "What is the purpose of a survey report?", ["To present collected data and draw supported conclusions", "To argue without evidence", "To write a personal diary", "To advertise a concert"], "Anket raporu veriyi sunar ve desteklenen sonuçlar çıkarır."]
        ]
      },
      {
        no: 2,
        title: "Human Rights & Coming Soon",
        topic: "Haklar, öneriler ve gelecek tahminleri",
        curriculum: "MEB 12. sınıf · Tema 3–4",
        qs: [
          ["easy", "Which word means \"eşitlik\"?", ["equality", "freedom", "dignity", "opinion"], "\"Equality\" eşitliktir."],
          ["easy", "Everyone ___ the right to express their opinion.", ["has", "have", "having", "is have"], "Tekil belirsiz zamir \"everyone\" ile \"has\" kullanılır."],
          ["easy", "What about ___ a charity concert at school?", ["organising", "organise", "to organise", "organised"], "\"What about\" sonrasında -ing gelir."],
          ["medium", "The new library ___ open next month.", ["will be", "will", "is being", "was"], "\"Open\" sıfatıyla \"will be open\" kurulur."],
          ["medium", "We ___ protect women's and workers' rights everywhere.", ["should", "shouldn't", "might not", "needn't"], "Ahlaki tavsiye ve görev için \"should\"."],
          ["medium", "Why don't we ___ a poster about equality?", ["make", "making", "to make", "made"], "\"Why don't we + yalın fiil\" öneri kalıbıdır."],
          ["hard", "Read: \"The student council proposes three actions: a peer-mentoring scheme, quiet study corners and a suggestion box. Each proposal will be reviewed by teachers and students together.\" What is the purpose of these proposals?", ["To improve school life through shared decisions", "To cancel all lessons", "To replace the school library", "To reduce the number of students"], "Önerilerin öğrenci ve öğretmenlerle birlikte değerlendirilmesi ortak karar alma amacını gösterir.", "The student council proposes three actions: a peer-mentoring scheme, quiet study corners and a suggestion box. Each proposal will be reviewed by teachers and students together."],
          ["hard", "Which sentence makes a suggestion politely?", ["Shall we start the campaign on Monday?", "Start the campaign now!", "You must start it today.", "The campaign starts."], "\"Shall we...?\" kibar öneri kalıbıdır."],
          ["hard", "What is the difference between 'will' and 'be going to' for the future?", ["'Will' often shows a prediction or quick decision; 'be going to' shows a plan or evidence.", "They are always identical.", "'Will' is only for plans.", "'Be going to' is only for the past."], "\"Will\" tahmin/ani karar, \"be going to\" plan/kanıta dayalı tahmin bildirir."],
          ["hard", "Why is 'freedom of speech' a fundamental right?", ["It allows people to share ideas and opinions without fear of unfair punishment.", "It lets anyone insult others without limits.", "It removes all responsibilities.", "It applies only to journalists."], "İfade özgürlüğü sorumlulukla birlikte fikir paylaşımını güvence altına alır."]
        ]
      },
      {
        no: 3,
        title: "Psychology & Favors",
        topic: "Ruh hâli, tavsiyeler ve rica ifadeleri",
        curriculum: "MEB 12. sınıf · Tema 5–6",
        qs: [
          ["easy", "Which word means \"neşe, keyif\"?", ["mood", "cheer", "favor", "manner"], "\"Cheer\" neşe/keyif; \"mood\" ruh hâlidir; bağlamda neşe için \"cheer\"."],
          ["easy", "Could you ___ me a favour, please?", ["do", "make", "take", "give"], "\"Do someone a favour\" kalıbıdır."],
          ["easy", "If you feel down, talk to someone you ___.", ["trust", "trusted", "trusting", "to trust"], "\"You\" ile geniş zamanda \"trust\"."],
          ["medium", "Would you mind ___ the window?", ["opening", "open", "to open", "opened"], "\"Would you mind\" sonrasında -ing gelir."],
          ["medium", "I suggest ___ a short break when you feel stressed.", ["taking", "take", "to take", "took"], "\"Suggest\" sonrasında -ing gelir."],
          ["medium", "She ___ help with the project, so we finished on time.", ["offered to", "offered", "offer to", "offering"], "\"Offer to do something\" kalıbı ve geçmiş zaman."],
          ["hard", "Read: \"When people feel low, simple actions such as fresh air, a short walk or talking with a friend can improve mood. If sad feelings last for weeks, speaking to a counsellor is recommended.\" When is professional help suggested?", ["When sadness lasts for weeks", "After one bad morning", "Only during exams", "Never"], "Metinde üzüntü haftalarca sürerse danışmana başvurmak önerilir.", "When people feel low, simple actions such as fresh air, a short walk or talking with a friend can improve mood. If sad feelings last for weeks, speaking to a counsellor is recommended."],
          ["hard", "Which request is the most polite?", ["Would you mind if I borrowed your notes?", "Give me your notes.", "I take your notes now.", "Lend me notes."], "\"Would you mind if I...?\" en kibar rica kalıplarındandır."],
          ["hard", "A classmate seems anxious before a presentation. Which suggestion is appropriate?", ["Why don't you practise once more and take a few deep breaths?", "Don't present at all.", "Everyone will laugh at you.", "Just read it as fast as possible."], "Pratik ve nefes egzersizi kaygıyı azaltmaya yardımcı olur."],
          ["hard", "How do you respond politely to 'Could you help me carry these books?'", ["Of course, I'd be happy to.", "No, I can't, and I don't care.", "Why should I?", "I'm busy, go away."], "Kabul yanıtı kibar ve olumlu olmalıdır."]
        ]
      },
      {
        no: 4,
        title: "New Stories & Alternative Energy",
        topic: "Olay anlatımı, çevre sorunları ve çözümler",
        curriculum: "MEB 12. sınıf · Tema 7–8",
        qs: [
          ["easy", "While I ___ the news, the power went out.", ["was watching", "watch", "watched", "am watching"], "Geçmişte kesintiye uğrayan süreç için past continuous."],
          ["easy", "Which energy source is renewable?", ["solar", "coal", "oil", "gas"], "Güneş enerjisi yenilenebilirdir (solar)."],
          ["easy", "A story's sequence of events is called its ___.", ["plot", "genre", "lyrics", "survey"], "Olay örgüsü \"plot\"tur."],
          ["medium", "The report ___ that air pollution affects thousands of people each year.", ["states", "state", "stating", "is state"], "Tekil özne \"the report\" ile \"states\"."],
          ["medium", "We need to ___ solutions to reduce plastic waste.", ["come up with", "come up", "come with up", "coming up with"], "\"Come up with a solution\" çözüm bulmak anlamına gelir."],
          ["medium", "The fire ___ when the team was testing the equipment.", ["broke out", "broke up", "broke down", "broke in"], "Ansızın yangın çıkması \"break out\" ile anlatılır."],
          ["hard", "Read: \"A coastal town installed solar panels on public buildings and replaced old street lamps with LED lights. Within three years, its electricity costs fell by 30%.\" What result is reported?", ["Lower electricity costs", "More plastic waste", "Higher energy bills", "Fewer tourists"], "Metinde üç yıl içinde elektrik maliyetlerinin %30 düştüğü belirtilir.", "A coastal town installed solar panels on public buildings and replaced old street lamps with LED lights. Within three years, its electricity costs fell by 30%."],
          ["hard", "Which sentence correctly combines a past background action and an interrupting event?", ["We were walking home when the earthquake happened.", "We walked home when the earthquake was happening.", "We are walking home when the earthquake happened.", "We were walking home while the earthquake happen."], "Uzun süren olay past continuous, ani olay simple past ile verilir."],
          ["hard", "A local factory complains that clean energy is expensive. What is a balanced reply?", ["Initial costs can be high, but long-term savings and lower pollution benefit the town.", "Clean energy has no benefits at all.", "Only factories should decide the town's energy.", "All energy problems disappear instantly."], "Başlangıç maliyeti ile uzun vadeli faydayı birlikte değerlendirmek dengelidir."],
          ["hard", "What is the function of a 'complaint' in a formal letter?", ["To report a problem and request a solution", "To tell a funny story", "To invite a friend to dinner", "To describe a favourite song"], "Şikâyet mektubu bir sorunu bildirip çözüm ister."]
        ]
      },
      {
        no: 5,
        title: "Technology & Manners",
        topic: "Dijital yaşam, görgü kuralları ve yazışma",
        curriculum: "MEB 12. sınıf · Tema 9–10",
        qs: [
          ["easy", "Which word means \"mahremiyet\"?", ["privacy", "payment", "device", "courtesy"], "\"Privacy\" mahremiyettir."],
          ["easy", "It is polite to say \"___\" when someone holds a door for you.", ["Thank you", "Move away", "Wait outside", "Never mind"], "Kapı tutan kişiye teşekkür edilir."],
          ["easy", "Before sharing a photo of a friend online, you should ___.", ["ask their permission", "post it immediately", "hide the caption", "turn off the internet"], "Başkasının fotoğrafını paylaşmadan önce izin alınmalıdır."],
          ["medium", "The message ___ by the manager before it was sent.", ["was approved", "approved", "approves", "is approving"], "Geçmiş edilgen yapı: \"was approved\"."],
          ["medium", "Online shopping has made it easier ___ prices across stores.", ["to compare", "compare", "comparing", "compared"], "\"Make it + sıfat + to do\" yapısı."],
          ["medium", "Please ___ your microphone during the online lesson.", ["mute", "muted", "muting", "to mute"], "Emir cümlesinde yalın fiil \"mute\"."],
          ["hard", "Read: \"Digital manners include replying politely, not interrupting video calls and respecting others' privacy. Good online behaviour builds trust in a community.\" Which action follows digital manners?", ["Asking before tagging someone in a post", "Sharing someone's private message publicly", "Interrupting every speaker online", "Ignoring polite requests"], "Etiketlemeden önce izin almak dijital görgüye uygundur.", "Digital manners include replying politely, not interrupting video calls and respecting others' privacy. Good online behaviour builds trust in a community."],
          ["hard", "Which sentence is suitable for a formal email to a teacher?", ["Dear Ms Kaya, could you please send me the worksheet?", "Hey, send me the stuff!", "Yo, worksheet now!", "Give worksheet pls."], "Resmî e-postada selamlama ve kibar rica kalıbı kullanılır."],
          ["hard", "A friend posts an unkind comment about another student. What is the most responsible action?", ["Ask them to remove it and remind them of the effect of words.", "Share it with more people.", "Write an even harsher reply.", "Pretend nothing happened forever."], "Zararlı yorumu kaldırmasını istemek ve etkisini hatırlatmak sorumlu davranıştır."],
          ["hard", "Why is 'netiquette' important?", ["It keeps online communication respectful and safe.", "It makes devices cheaper.", "It removes the need for passwords.", "It guarantees nobody disagrees."], "Netiket, çevrim içi iletişimi saygılı ve güvenli kılar."]
        ]
      }
    ]
  };

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const list = (grade) => (BANK[Number(grade)] || []).map(({ no, title, topic, curriculum }) => ({ no, title, topic, curriculum }));
  const getMeta = (grade, no) => (BANK[Number(grade)] || []).find((e) => String(e.no) === String(no)) || null;

  function getExam(grade, no) {
    const exam = getMeta(grade, no);
    if (!exam) throw new Error(`MEB exam not found: grade ${grade}, exam ${no}`);
    return shuffle(exam.qs).map(([level, text, opts, explanation, passage = ""], i) => {
      const ordered = shuffle([0, 1, 2, 3]);
      return {
        id: `meb-${grade}-${exam.no}-${i + 1}`,
        level,
        text,
        options: ordered.map((idx) => opts[idx]),
        correct: opts[0],
        explanation,
        passage
      };
    });
  }

  return { list, getMeta, getExam };
})();
