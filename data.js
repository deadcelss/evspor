// ===== EvSpor veri dosyası =====
// Görseller: free-exercise-db (Unlicense / kamu malı) — https://github.com/yuhonas/free-exercise-db
const IMG_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';

// tip: 'tekrar' | 'sure' (saniye)   tur: 'bilesik' (çok eklemli) | 'izole'
// ekip: gereken ekipman listesi: dambil, bant, barfiks, bank
const EX = {
  // ---------- İTİŞ (göğüs) ----------
  egimli_sinav: { ad: 'Eğimli Şınav', kas: 'Göğüs, ön omuz, arka kol', img: 'Incline_Push-Up', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Ellerini omuz genişliğinde bir koltuğa, sağlam sandalyeye veya masa kenarına koy.', 'Vücudun baştan topuğa düz bir çizgi olsun, karnını sık.', 'Göğsün kenara yaklaşana kadar dirseklerini bükerek in.', 'Avuçlarınla iterek başlangıca dön.'],
    hata: 'Kalçayı düşürmek veya yukarı kaldırmak. Dirsekleri yanlara 90° açmak (45° olsun).' },
  sinav: { ad: 'Şınav', kas: 'Göğüs, ön omuz, arka kol', img: 'Pushups', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Eller omuz genişliğinden biraz geniş, yere koy; ayak parmakları yerde.', 'Karın ve kalçayı sık, vücut düz bir tahta gibi olsun.', 'Göğsün yere 2–3 cm kalana kadar kontrollü in (2 saniye).', 'Güçlü şekilde it, yukarıda dirsekleri kilitleme.'],
    hata: 'Yarım tekrar yapmak, beli çökertmek, başı öne uzatmak.' },
  genis_sinav: { ad: 'Geniş Şınav', kas: 'Göğüs (dış), ön omuz', img: 'Push-Up_Wide', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Elleri omuz genişliğinin 1,5 katı açık koy.', 'Vücut düz, karın sıkı.', 'Göğüs yere yaklaşana kadar in, it.'],
    hata: 'Dirsekleri tamamen yana açıp omzu zorlamak.' },
  yuksek_sinav: { ad: 'Ayaklar Yüksekte Şınav', kas: 'Üst göğüs, ön omuz, arka kol', img: 'Decline_Push-Up', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Ayaklarını sandalye, kanepe veya yatağın üstüne koy, eller yerde.', 'Vücut düz, karın sıkı.', 'Burnun yere yaklaşana kadar in ve it.'],
    hata: 'Kalçanın havaya kalkması (V şekli).' },
  patlayici_sinav: { ad: 'Patlayıcı Şınav', kas: 'Göğüs, arka kol (güç)', img: 'Plyo_Push-up', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Normal şınav pozisyonu al.', 'İnip öyle güçlü it ki ellerin yerden kesilsin.', 'Yumuşak iniş yap, dirsekleri hafif bükük karşıla.'],
    hata: 'Sert iniş yapıp bileği zorlamak.' },
  dambil_bench: { ad: 'Dambıl Bench Press', kas: 'Göğüs, ön omuz, arka kol', img: 'Dumbbell_Bench_Press', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil', 'bank'],
    adim: ['Banka sırtüstü uzan, dambıllar göğüs hizasında.', 'Kürek kemiklerini geriye-aşağı sık, ayaklar yerde.', 'Dambılları yukarı it, tepede hafifçe birbirine yaklaştır.', '2 saniyede göğüs hizasına indir.'],
    hata: 'Beli aşırı kavislendirmek, dambılları hızlı düşürmek.' },
  dambil_yer_press: { ad: 'Yerde Dambıl Press', kas: 'Göğüs, arka kol', img: 'Dumbbell_Floor_Press', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Yere sırtüstü uzan, dizler bükük.', 'Dambıllar göğüs hizasında, dirsekler yere değiyor.', 'Yukarı it, dirsekler hafifçe yere değene kadar kontrollü indir.'],
    hata: 'Dirsekleri yere çarpmak.' },
  dambil_egimli_press: { ad: 'Eğimli Dambıl Press', kas: 'Üst göğüs, ön omuz', img: 'Incline_Dumbbell_Press', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil', 'bank'],
    adim: ['Bankı 30–45° eğimli ayarla (veya sırtını sağlam bir yüzeye yasla).', 'Dambılları üst göğüs hizasından yukarı it.', 'Kontrollü indir.'],
    hata: 'Eğimi çok dik yapıp hareketi omuza kaydırmak.' },
  dambil_fly: { ad: 'Dambıl Fly (Açış)', kas: 'Göğüs', img: 'Dumbbell_Flyes', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Sırtüstü uzan (yer veya bank), dambıllar yukarıda, avuçlar karşılıklı.', 'Dirsekler hafif bükük, kolları yanlara aç.', 'Göğüste gerilme hissedince sarılır gibi geri topla.'],
    hata: 'Çok ağır alıp dirsekleri büküp prese çevirmek.' },

  // ---------- OMUZ ----------
  pike_sinav: { ad: 'Pike Şınav', kas: 'Omuz, arka kol', img: null, tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Ters V pozisyonu al: kalça yukarıda, eller ve ayaklar yerde.', 'Başın ellerin arasında yere doğru yaklaşacak şekilde dirsekleri bük.', 'İterek yukarı dön.'],
    hata: 'Hareketi şınava çevirmek; kalça yukarıda kalmalı.' },
  yuksek_pike_sinav: { ad: 'Ayaklar Yüksekte Pike Şınav', kas: 'Omuz, arka kol', img: null, tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Ayaklarını sandalyeye koy, ellerinle geri yürüyerek kalçayı omuzların üstüne getir.', 'Başını yere doğru indir.', 'İterek yukarı dön.'],
    hata: 'Boynu zorlamak; baş ellerin biraz önüne insin.' },
  amuda_sinav: { ad: 'Duvarda Amuda Kalkıp Şınav', kas: 'Omuz, arka kol', img: 'Handstand_Push-Ups', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Duvara karşı amuda kalk (ayaklar duvarda).', 'Başın yere yaklaşana kadar kontrollü in.', 'İterek yukarı çık. İleri seviye hareket!'],
    hata: 'Hazır olmadan denemek; önce pike şınavda 3x12 yap.' },
  dambil_omuz_press: { ad: 'Ayakta Dambıl Omuz Press', kas: 'Omuz, arka kol', img: 'Standing_Dumbbell_Press', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Ayakta dur, dambıllar omuz hizasında.', 'Karın ve kalçayı sık, beli kavislendirme.', 'Dambılları başının üstüne it.', 'Kontrollü omuz hizasına indir.'],
    hata: 'Geriye yaslanarak itmek.' },
  bant_omuz_press: { ad: 'Bantla Omuz Press', kas: 'Omuz, arka kol', img: 'Shoulder_Press_-_With_Bands', tip: 'tekrar', tur: 'bilesik', ekip: ['bant'],
    adim: ['Bandın ortasına bas, uçları omuz hizasında tut.', 'Yukarı it, kontrollü indir.'],
    hata: 'Bandı yavaş bırakmamak.' },
  dambil_yana_acis: { ad: 'Dambıl Yana Açış', kas: 'Yan omuz', img: 'Side_Lateral_Raise', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Hafif dambıllarla ayakta dur, kollar yanda.', 'Dirsekler hafif bükük, kolları omuz hizasına kadar yanlara kaldır.', '2–3 saniyede indir.'],
    hata: 'Ağır alıp gövdeyle sallamak. Bu harekette hafif ağırlık yeterli.' },
  bant_yana_acis: { ad: 'Bantla Yana Açış', kas: 'Yan omuz', img: 'Lateral_Raise_-_With_Bands', tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandın ortasına bas, uçları yanlarda tut.', 'Kolları omuz hizasına kadar yana aç, yavaş indir.'],
    hata: 'Omuzları kulağa doğru kaldırmak.' },
  sinav_yan_plank: { ad: 'Şınavdan Yan Plank', kas: 'Omuz, göğüs, karın', img: 'Push_Up_to_Side_Plank', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Bir şınav yap.', 'Yukarıda gövdeyi yana çevirip bir kolu tavana kaldır (yan plank).', 'Geri dön, diğer tarafa yap. Her iki taraf = 1 tekrar.'],
    hata: 'Kalçanın düşmesi.' },

  // ---------- ARKA KOL ----------
  sandalye_dips: { ad: 'Sandalye Dips', kas: 'Arka kol, göğüs', img: 'Bench_Dips', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Sağlam bir sandalyenin/kanepenin kenarına ellerini koy, kalçanı öne kaydır.', 'Dirsekler geriye bakacak şekilde 90°ye kadar in.', 'Arka kolla iterek yukarı çık. Zorlaşsın istersen bacakları düzleştir.'],
    hata: 'Omzu öne yuvarlamak, çok derin inmek.' },
  dar_sinav: { ad: 'Dar Şınav', kas: 'Arka kol, göğüs', img: 'Push-Ups_-_Close_Triceps_Position', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Ellerini omuz genişliğinden dar koy.', 'Dirsekler gövdeye yakın, geriye doğru bükülsün.', 'İn ve it.'],
    hata: 'Dirsekleri yana açmak.' },
  dambil_triceps: { ad: 'Dambıl Baş Üstü Triceps', kas: 'Arka kol', img: 'Standing_Dumbbell_Triceps_Extension', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Tek dambılı iki elle başının üstünde tut.', 'Dirsekleri sabit tutup dambılı ensene doğru indir.', 'Kolları düzleştirerek yukarı kaldır.'],
    hata: 'Dirsekleri yanlara açmak, beli kavislendirmek.' },
  dambil_kickback: { ad: 'Dambıl Kickback', kas: 'Arka kol', img: 'Tricep_Dumbbell_Kickback', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Öne eğil, sırt düz; üst kol gövdeye paralel.', 'Sadece dirsekten kolu geriye düzleştir.', 'Yavaş geri getir.'],
    hata: 'Üst kolu sallamak.' },
  bant_triceps: { ad: 'Bantla Baş Üstü Triceps', kas: 'Arka kol', img: 'Speed_Band_Overhead_Triceps', tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandı arkandan geçir, ellerin başının üstünde.', 'Dirsekleri sabit tut, kolları yukarı düzleştir.'],
    hata: 'Dirseklerin oynaması.' },

  // ---------- ÇEKİŞ (sırt) ----------
  kapi_kurek: { ad: 'Havluyla Kapı Kürek Çekişi', kas: 'Sırt, arka omuz, ön kol', img: null, tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Bir havluyu sağlam bir kapı kolunun etrafından geçir (kapı kapalı ve kilitli/kendine doğru açılmayacak şekilde).', 'Havlunun uçlarını tut, geriye yaslan; kollar düz.', 'Kürek kemiklerini sıkıp göğsünü kapıya çek.', 'Yavaşça geri yaslan. Ayakları kapıya yaklaştırdıkça zorlaşır.'],
    hata: 'Kapının açılabileceği yönde yapmak — önce güvenliği kontrol et!' },
  ters_kurek: { ad: 'Masa Altı Ters Kürek', kas: 'Sırt, arka omuz, ön kol', img: 'Inverted_Row', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Çok sağlam bir masanın altına sırtüstü gir, masanın kenarını tut (veya alçak bir barfiks barı).', 'Vücut düz, topuklar yerde.', 'Göğsünü masaya doğru çek, kürek kemiklerini sık.', 'Kontrollü in.'],
    hata: 'Masanın devrilme riski! Sadece ağır ve sağlam masalarda yap.' },
  dambil_kurek: { ad: 'Öne Eğilerek Dambıl Kürek', kas: 'Sırt, arka omuz, ön kol', img: 'Bent_Over_Two-Dumbbell_Row', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dizler hafif bükük, kalçadan öne eğil (sırt düz, ~45°).', 'Dambılları kalçana doğru çek, dirsekler gövdeye yakın.', 'Kürek kemiklerini sık, yavaş indir.'],
    hata: 'Sırtı kamburlaştırmak.' },
  tek_kol_kurek: { ad: 'Tek Kol Dambıl Kürek', kas: 'Sırt (kanat), ön kol', img: 'One-Arm_Dumbbell_Row', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Bir el ve diz sandalye/bank üstünde, sırt düz.', 'Diğer elle dambılı kalçana doğru çek.', 'Yavaş indir. Her kol için ayrı say.'],
    hata: 'Gövdeyi çevirerek çekmek.' },
  bant_kurek: { ad: 'Bantla Oturarak Kürek', kas: 'Sırt, arka omuz', img: null, tip: 'tekrar', tur: 'bilesik', ekip: ['bant'],
    adim: ['Yere otur, bandı ayaklarının altından geçir.', 'Sırt dik, bandı göbeğine doğru çek.', 'Kürek kemiklerini sık, yavaş bırak.'],
    hata: 'Geriye yaslanarak çekmek.' },
  kurek_sikistirma: { ad: 'Barfikste Kürek Sıkıştırma', kas: 'Sırt (alt trapez), omuz sağlığı', img: 'Scapular_Pull-Up', tip: 'tekrar', tur: 'izole', ekip: ['barfiks'],
    adim: ['Bara asıl, kollar düz.', 'Kolları bükmeden, sadece kürek kemiklerini aşağı çekerek vücudunu birkaç cm kaldır.', 'Yavaş bırak.'],
    hata: 'Kolları bükmek.' },
  negatif_barfiks: { ad: 'Negatif Barfiks (Yavaş İniş)', kas: 'Sırt, ön kol', img: 'Chin-Up', tip: 'tekrar', tur: 'bilesik', ekip: ['barfiks'],
    adim: ['Sandalyeye çıkıp çenen barın üstündeyken başla.', '4–5 saniyede, kontrollü şekilde kollar düzleşene kadar in.', 'Tekrar sandalyeyle yukarı çık.'],
    hata: 'Hızlı düşmek; iniş yavaş olmalı.' },
  chinup: { ad: 'Chin-up (Avuç İçe Bakan Barfiks)', kas: 'Sırt, ön kol', img: 'Chin-Up', tip: 'tekrar', tur: 'bilesik', ekip: ['barfiks'],
    adim: ['Bara avuçlar sana bakacak şekilde, omuz genişliğinde tutun.', 'Göğsünü bara doğru çek, çene barı geçsin.', 'Kontrollü tamamen in.'],
    hata: 'Sallanmak, yarım tekrar.' },
  barfiks: { ad: 'Barfiks (Pull-up)', kas: 'Sırt (kanat), ön kol', img: 'Pullups', tip: 'tekrar', tur: 'bilesik', ekip: ['barfiks'],
    adim: ['Bara avuçlar karşıya bakacak, omuzdan biraz geniş tutun.', 'Kürek kemiklerini aşağı çekip başla, çene barın üstüne çıksın.', 'Kollar düzleşene kadar kontrollü in.'],
    hata: 'Bacaklarla sallanmak.' },
  bant_lat: { ad: 'Bantla Lat Çekişi', kas: 'Sırt (kanat)', img: null, tip: 'tekrar', tur: 'bilesik', ekip: ['bant'],
    adim: ['Bandı kapının üstüne sabitle veya iki elinle başının üstünde gergin tut.', 'Dirsekleri aşağı ve yanlara doğru çekerek bandı göğsüne indir.', 'Yavaşça geri bırak.'],
    hata: 'Sadece kollarla çekmek; kürek kemiklerini sık.' },
  yerde_ytw: { ad: 'Yüzüstü Y-T-W Kaldırma', kas: 'Üst sırt, arka omuz', img: null, tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Yüzüstü yere uzan, alnın havluda.', 'Kollarını Y harfi şeklinde yerden kaldır, 2 sn tut, indir.', 'Sonra T (yanlara) ve W (dirsekler bükük) yap. Üçü = 1 tekrar.'],
    hata: 'Beli aşırı kaldırmak; hareket sırt üstünden gelsin.' },
  superman: { ad: 'Superman', kas: 'Bel, sırt, kalça', img: 'Superman', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Yüzüstü uzan, kollar ileride.', 'Kolları ve bacakları aynı anda yerden kaldır, 2 sn tut.', 'Yavaş indir.'],
    hata: 'Boynu geriye bükmek; yere bak.' },

  // ---------- ARKA OMUZ ----------
  dambil_ters_fly: { ad: 'Dambıl Ters Fly', kas: 'Arka omuz, üst sırt', img: 'Reverse_Flyes', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Kalçadan öne eğil, sırt düz, hafif dambıllar.', 'Kolları yanlara aç, kürek kemiklerini sık.', 'Yavaş indir.'],
    hata: 'Ağır alıp sallamak.' },
  bant_acma: { ad: 'Bant Açma (Pull Apart)', kas: 'Arka omuz, üst sırt', img: 'Band_Pull_Apart', tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandı omuz hizasında, kollar düz önünde tut.', 'Bandı göğsüne değecek kadar yanlara aç.', 'Yavaşça geri getir.'],
    hata: 'Omuzları kaldırmak.' },

  // ---------- ÖN KOL (biceps) ----------
  havlu_curl: { ad: 'Havluyla İzometrik Biceps', kas: 'Ön kol', img: null, tip: 'sure', tur: 'izole', ekip: [],
    adim: ['Bir havluyu ayağının altından geçir, uçlarını tut.', 'Dirsekleri 90° bük, ayağınla direnç vererek havluyu yukarı çekmeye çalış.', 'Belirtilen süre boyunca tut.'],
    hata: 'Nefesi tutmak; nefes almaya devam et.' },
  dambil_curl: { ad: 'Dambıl Biceps Curl', kas: 'Ön kol', img: 'Dumbbell_Bicep_Curl', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Ayakta, dambıllar yanında, avuçlar öne.', 'Dirsekleri gövdene sabit tutup dambılları omza kaldır.', '2–3 saniyede indir.'],
    hata: 'Gövdeyle sallamak, dirsekleri öne kaydırmak.' },
  cekic_curl: { ad: 'Çekiç (Hammer) Curl', kas: 'Ön kol, önkol', img: 'Hammer_Curls', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Avuçlar birbirine bakacak şekilde dambılları tut.', 'Dirsekler sabit, kaldır ve yavaş indir.'],
    hata: 'Sallanmak.' },
  bant_curl: { ad: 'Bantla Biceps Curl', kas: 'Ön kol', img: null, tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandın ortasına bas, uçları avuçlar öne bakacak şekilde tut.', 'Dirsekler sabit, eller omuza gelene kadar çek, yavaş bırak.'],
    hata: 'Dirsekleri öne kaydırmak.' },

  // ---------- BACAK ----------
  squat: { ad: 'Squat (Çömelme)', kas: 'Ön bacak, kalça', img: 'Bodyweight_Squat', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Ayaklar omuz genişliğinde, burunlar hafif dışa.', 'Kalçayı geriye ve aşağı gönder, sandalyeye oturur gibi.', 'Uyluk yere paralel veya biraz altına in, topuklar yerde.', 'Topuklardan iterek kalk.'],
    hata: 'Dizlerin içe çökmesi, topukların kalkması, sırtın kamburlaşması.' },
  split_squat: { ad: 'Split Squat', kas: 'Ön bacak, kalça', img: 'Split_Squats', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Bir ayak önde, bir ayak geride uzun adım pozisyonu al.', 'Arka diz yere yaklaşana kadar dik in.', 'Ön topuktan iterek kalk. Her bacak için ayrı say.'],
    hata: 'Ön dizin içe kaçması.' },
  bulgar_squat: { ad: 'Bulgar Split Squat', kas: 'Ön bacak, kalça', img: null, tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Arka ayağının üstünü sandalye/kanepeye koy.', 'Ön bacakla, arka diz yere yaklaşana kadar in.', 'Ön topuktan iterek kalk. Her bacak ayrı.'],
    hata: 'Ön ayağı sandalyeye çok yakın koymak.' },
  ziplamali_squat: { ad: 'Zıplamalı Squat', kas: 'Bacak (güç), kondisyon', img: 'Freehand_Jump_Squat', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Squat pozisyonuna in.', 'Güçlü şekilde yukarı zıpla.', 'Yumuşak in ve hemen bir sonraki squata geç.'],
    hata: 'Sert, dizler düz iniş yapmak.' },
  dambil_squat: { ad: 'Dambıl Squat', kas: 'Ön bacak, kalça', img: 'Dumbbell_Squat', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dambılları yanlarında tut.', 'Normal squat gibi in, sırt dik.', 'Topuklardan iterek kalk.'],
    hata: 'Öne eğilip sırtı yuvarlamak.' },
  dambil_split_squat: { ad: 'Dambıl Split Squat', kas: 'Ön bacak, kalça', img: 'Split_Squat_with_Dumbbells', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dambıllar yanlarda, uzun adım pozisyonu.', 'Arka diz yere yaklaşana kadar in.', 'Kalk. Her bacak ayrı.'],
    hata: 'Gövdeyi öne düşürmek.' },
  bant_squat: { ad: 'Bantla Squat', kas: 'Ön bacak, kalça', img: 'Squats_-_With_Bands', tip: 'tekrar', tur: 'bilesik', ekip: ['bant'],
    adim: ['Bandın ortasına bas, uçları omuz hizasında tut.', 'Squat yap, kalkarken bant direnç versin.'],
    hata: 'Topukları kaldırmak.' },
  kalca_kopru: { ad: 'Kalça Köprüsü', kas: 'Kalça, arka bacak', img: 'Butt_Lift_Bridge', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Sırtüstü uzan, dizler bükük, ayaklar yerde.', 'Topuklardan iterek kalçayı kaldır; omuz-kalça-diz düz çizgi olsun.', 'Tepede kalçayı 1–2 sn sık, yavaş indir.'],
    hata: 'Belden kaldırmak; kalçayı sık.' },
  tek_bacak_kopru: { ad: 'Tek Bacak Kalça Köprüsü', kas: 'Kalça, arka bacak', img: 'Single_Leg_Glute_Bridge', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Köprü pozisyonu al, bir bacağını havaya uzat.', 'Yerdeki topuktan iterek kalçayı kaldır.', 'Yavaş indir. Her bacak ayrı.'],
    hata: 'Kalçanın yana düşmesi.' },
  yer_hamstring: { ad: 'Nordik Hamstring (Yavaş İniş)', kas: 'Arka bacak', img: 'Natural_Glute_Ham_Raise', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Dizlerinin altına yastık koy, topuklarını kanepenin altına sıkıştır (veya biri tutsun).', 'Gövde dik, çok yavaşça öne doğru düş.', 'Dayanamayınca ellerle yere kon, iterek geri dön.'],
    hata: 'Kalçayı kırmak; diz-baş düz çizgi kalmalı. Zor bir hareket.' },
  dambil_rdl: { ad: 'Dambıl Romen Deadlift', kas: 'Arka bacak, kalça, bel', img: 'Stiff-Legged_Dumbbell_Deadlift', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dambıllar önünde, dizler hafif bükük.', 'Kalçayı geriye iterek sırt düz şekilde öne eğil, dambıllar bacaklarına yakın insin.', 'Arka bacakta gerilme hissedince kalçayı sıkarak dik dur.'],
    hata: 'Sırtı yuvarlamak — en önemli kural sırtın düz kalması.' },
  bant_good_morning: { ad: 'Bantla Good Morning', kas: 'Arka bacak, kalça, bel', img: 'Band_Good_Morning', tip: 'tekrar', tur: 'bilesik', ekip: ['bant'],
    adim: ['Bandın ortasına bas, diğer ucunu ensenin arkasından geçir.', 'Sırt düz, kalçadan öne eğil.', 'Kalçayı sıkarak dik dur.'],
    hata: 'Sırtı yuvarlamak.' },
  yuruyen_hamle: { ad: 'Yürüyen Hamle (Lunge)', kas: 'Ön bacak, kalça', img: 'Bodyweight_Walking_Lunge', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Uzun bir adım at, iki diz de 90°ye bükülsün.', 'Ön ayaktan iterek diğer bacakla ileri adım at.', 'Her adım 1 tekrar; yer darsa ileri-geri yerinde yap.'],
    hata: 'Ön dizin içe çökmesi.' },
  dizli_basamak: { ad: 'Sandalyeye Basamak Çıkma', kas: 'Ön bacak, kalça', img: 'Step-up_with_Knee_Raise', tip: 'tekrar', tur: 'bilesik', ekip: [],
    adim: ['Sağlam bir sandalye/basamak önünde dur.', 'Bir ayağını üstüne koy, o bacakla iterek çık, diğer dizi yukarı kaldır.', 'Kontrollü in. Her bacak ayrı.'],
    hata: 'Arka ayakla zıplayarak çıkmak.' },
  dambil_geri_hamle: { ad: 'Dambıl Geri Hamle', kas: 'Ön bacak, kalça', img: 'Dumbbell_Rear_Lunge', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dambıllar yanlarda, ayakta dur.', 'Bir ayakla geriye uzun adım at, arka diz yere yaklaşsın.', 'Ön topuktan iterek geri dön.'],
    hata: 'Adımı çok kısa atmak.' },
  dambil_basamak: { ad: 'Dambıl Basamak Çıkma', kas: 'Ön bacak, kalça', img: 'Dumbbell_Step_Ups', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dambıllar elinde, bir ayak sağlam sandalyede.', 'O bacakla iterek çık, kontrollü in.'],
    hata: 'Dengesiz sandalye kullanmak.' },
  kalf: { ad: 'Tek Bacak Baldır Kaldırma', kas: 'Baldır', img: 'Standing_Dumbbell_Calf_Raise', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Bir basamağın kenarında parmak uçlarınla dur, duvara tutun.', 'Topuğu aşağı indir, sonra parmak ucunda en yükseğe kalk.', 'Tepede 1 sn bekle. Her bacak ayrı.'],
    hata: 'Hızlı zıplar gibi yapmak.' },
  dambil_kalf: { ad: 'Dambıl Baldır Kaldırma', kas: 'Baldır', img: 'Standing_Dumbbell_Calf_Raise', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Dambıl elinde, basamak kenarında dur.', 'Topuğu indir, parmak ucuna kalk, tepede bekle.'],
    hata: 'Yarım hareket.' },
  kalca_geri_tekme: { ad: 'Kalça Geri Tekme', kas: 'Kalça', img: 'Glute_Kickback', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Dört ayak pozisyonu al.', 'Bir bacağı dizi bükük şekilde tavana doğru it, kalçayı sık.', 'Yavaş indir. Her bacak ayrı.'],
    hata: 'Beli çukurlaştırmak.' },
  bant_yengec: { ad: 'Bantla Yan Yürüyüş', kas: 'Kalça (yan)', img: 'Monster_Walk', tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandı dizlerin üstüne veya bileklerine geçir.', 'Yarım squat pozisyonunda yana adımlar at.', 'Her adım 1 tekrar.'],
    hata: 'Dizlerin içe kaçması.' },

  // ---------- KARIN ----------
  plank: { ad: 'Plank', kas: 'Karın, tüm gövde', img: 'Plank', tip: 'sure', tur: 'izole', ekip: [],
    adim: ['Ön kollar ve ayak parmakları yerde.', 'Vücut düz bir çizgi, karnını ve kalçanı sık.', 'Nefes almaya devam ederek süre boyunca tut.'],
    hata: 'Kalçayı düşürmek veya havaya kaldırmak.' },
  dead_bug: { ad: 'Dead Bug (Ölü Böcek)', kas: 'Derin karın', img: 'Dead_Bug', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Sırtüstü uzan, kollar tavana, dizler 90° havada.', 'Belini yere bastır.', 'Sağ kol ve sol bacağı yavaşça uzat, geri getir; diğer taraf. 2 taraf = 1 tekrar.'],
    hata: 'Belin yerden kalkması.' },
  ters_mekik: { ad: 'Ters Mekik', kas: 'Alt karın', img: 'Reverse_Crunch', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Sırtüstü uzan, eller yanında, dizler bükük havada.', 'Karınla kalçanı yerden kaldırıp dizleri göğse çek.', 'Yavaş indir.'],
    hata: 'Bacakları savurmak.' },
  bacak_kaldirma: { ad: 'Yatarak Bacak Kaldırma', kas: 'Alt karın', img: 'Leg_Lift', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Sırtüstü uzan, ellerini kalçanın altına koy.', 'Bacaklar düz, tavana kaldır.', 'Yere değmeden yavaşça indir.'],
    hata: 'Belin çukurlaşması.' },
  asili_bacak: { ad: 'Barda Asılı Bacak Kaldırma', kas: 'Karın', img: 'Hanging_Leg_Raise', tip: 'tekrar', tur: 'izole', ekip: ['barfiks'],
    adim: ['Bara asıl.', 'Sallanmadan dizlerini (ilerledikçe düz bacakları) göğse doğru kaldır.', 'Yavaş indir.'],
    hata: 'Sallanarak yapmak.' },
  yan_plank: { ad: 'Yan Plank', kas: 'Yan karın', img: 'Side_Bridge', tip: 'sure', tur: 'izole', ekip: [],
    adim: ['Yan yat, ön kol yerde, dirsek omuz altında.', 'Kalçayı kaldır, vücut düz.', 'Süre boyunca tut, sonra diğer taraf (süre her taraf için).'],
    hata: 'Kalçanın sarkması.' },
  mekik: { ad: 'Mekik (Crunch)', kas: 'Üst karın', img: 'Crunches', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Sırtüstü uzan, dizler bükük.', 'Eller göğüste, karnı sıkarak omuzları yerden kaldır.', 'Yavaş indir.'],
    hata: 'Ellerle başı çekmek.' },
  dag_tirmanisi: { ad: 'Dağcı (Mountain Climber)', kas: 'Karın, kondisyon', img: 'Mountain_Climbers', tip: 'sure', tur: 'izole', ekip: [],
    adim: ['Şınav pozisyonu al.', 'Dizleri sırayla hızlıca göğse çek.', 'Kalça sabit kalsın.'],
    hata: 'Kalçayı havaya kaldırmak.' },
  rus_burgusu: { ad: 'Rus Burgusu', kas: 'Yan karın', img: 'Russian_Twist', tip: 'tekrar', tur: 'izole', ekip: [],
    adim: ['Otur, dizler bükük, gövde hafif geride.', 'Gövdeni sağa-sola çevir (ellerinde dambıl/su şişesi olabilir).', 'Her yön 1 tekrar.'],
    hata: 'Sadece kolları sallamak; gövde dönsün.' },

  // ---------- ISINMA / SOĞUMA ----------
  ziplama_jack: { ad: 'Zıplama Jack (Jumping Jack)', kas: 'Isınma', img: 'Star_Jump', tip: 'sure', tur: 'isinma', ekip: [], adim: ['Zıplayarak kolları ve bacakları aç-kapa.'], hata: '' },
  kol_cevirme: { ad: 'Kol / Omuz Çevirme', kas: 'Isınma', img: 'Shoulder_Circles', tip: 'sure', tur: 'isinma', ekip: [], adim: ['Kolları öne ve arkaya büyük daireler çizerek çevir.'], hata: '' },
  kalca_cevirme: { ad: 'Kalça Çevirme', kas: 'Isınma', img: 'Standing_Hip_Circles', tip: 'sure', tur: 'isinma', ekip: [], adim: ['Eller belde, kalçanı iki yöne daireler çizerek çevir.'], hata: '' },
  inchworm: { ad: 'Tırtıl Yürüyüşü (Inchworm)', kas: 'Isınma', img: 'Inchworm', tip: 'tekrar', tur: 'isinma', ekip: [], adim: ['Ayakta öne eğil, elleri yere koy.', 'Ellerle şınav pozisyonuna yürü, geri yürü, dik dur.'], hata: '' },
  dunya_esnetme: { ad: 'Dünyanın En İyi Esnemesi', kas: 'Isınma', img: 'Worlds_Greatest_Stretch', tip: 'tekrar', tur: 'isinma', ekip: [], adim: ['Hamle pozisyonuna geç, aynı taraftaki dirseği yere yaklaştır.', 'Sonra o kolu tavana aç. Diğer taraf.'], hata: '' },
  isinma_squat: { ad: 'Hafif Squat', kas: 'Isınma', img: 'Bodyweight_Squat', tip: 'tekrar', tur: 'isinma', ekip: [], adim: ['Yavaş tempoda squat yap.'], hata: '' },
  arka_bacak_esnetme: { ad: 'Arka Bacak Esnetme', kas: 'Soğuma', img: 'Hamstring_Stretch', tip: 'sure', tur: 'soguma', ekip: [], adim: ['Sırtüstü uzan, bir bacağı düz şekilde kendine çek. Her bacak ayrı.'], hata: '' },
  gogus_esnetme: { ad: 'Göğüs Esnetme', kas: 'Soğuma', img: 'Dynamic_Chest_Stretch', tip: 'sure', tur: 'soguma', ekip: [], adim: ['Kolları arkada birleştir veya kapı kenarında göğsünü esnet.'], hata: '' },
  kalca_on_esnetme: { ad: 'Kalça Önü Esnetme', kas: 'Soğuma', img: 'Standing_Hip_Flexors', tip: 'sure', tur: 'soguma', ekip: [], adim: ['Hamle pozisyonunda arka dizi yere koy, kalçayı öne it. Her taraf ayrı.'], hata: '' },
  cocuk_pozu: { ad: 'Çocuk Pozu', kas: 'Soğuma', img: 'Childs_Pose', tip: 'sure', tur: 'soguma', ekip: [], adim: ['Dizlerin üstüne otur, kolları öne uzatıp alnını yere koy, derin nefes al.'], hata: '' },
  kedi_deve: { ad: 'Kedi-İnek Esnetme', kas: 'Soğuma', img: 'Cat_Stretch', tip: 'sure', tur: 'soguma', ekip: [], adim: ['Dört ayak pozisyonunda sırtını yavaşça yuvarla ve çukurlaştır.'], hata: '' },
};

// Hareket kalıpları: ilk uygun "zincir" seçilir. Zincir içinde seviye ilerler.
// tekrar aralığı: [min, max]; sure: saniye [min,max]
const PATTERN = {
  yatay_itis: { ad: 'Göğüs İtişi', zincir: [
    { ekip: ['dambil', 'bank'], list: ['dambil_bench'] },
    { ekip: ['dambil'], list: ['dambil_yer_press'] },
    { ekip: [], list: ['egimli_sinav', 'sinav', 'yuksek_sinav', 'patlayici_sinav'] } ] },
  egimli_itis: { ad: 'Üst Göğüs', zincir: [
    { ekip: ['dambil', 'bank'], list: ['dambil_egimli_press'] },
    { ekip: [], list: ['sinav', 'genis_sinav', 'yuksek_sinav'] } ] },
  gogus_izole: { ad: 'Göğüs Açış', zincir: [
    { ekip: ['dambil'], list: ['dambil_fly'] },
    { ekip: [], list: ['genis_sinav', 'yuksek_sinav'] } ] },
  dikey_itis: { ad: 'Omuz İtişi', zincir: [
    { ekip: ['dambil'], list: ['dambil_omuz_press'] },
    { ekip: ['bant'], list: ['bant_omuz_press'] },
    { ekip: [], list: ['pike_sinav', 'yuksek_pike_sinav', 'amuda_sinav'] } ] },
  yan_omuz: { ad: 'Yan Omuz', zincir: [
    { ekip: ['dambil'], list: ['dambil_yana_acis'] },
    { ekip: ['bant'], list: ['bant_yana_acis'] },
    { ekip: [], list: ['sinav_yan_plank'] } ] },
  triceps: { ad: 'Arka Kol', zincir: [
    { ekip: ['dambil'], list: ['dambil_triceps', 'dambil_kickback'] , ayni: true },
    { ekip: ['bant'], list: ['bant_triceps'] },
    { ekip: [], list: ['sandalye_dips', 'dar_sinav'] } ] },
  yatay_cekis: { ad: 'Sırt Kürek', zincir: [
    { ekip: ['dambil'], list: ['dambil_kurek'] },
    { ekip: ['bant'], list: ['bant_kurek'] },
    { ekip: [], list: ['kapi_kurek', 'ters_kurek'] } ] },
  tek_kol_cekis: { ad: 'Tek Kol Kürek', zincir: [
    { ekip: ['dambil'], list: ['tek_kol_kurek'] },
    { ekip: ['bant'], list: ['bant_kurek'] },
    { ekip: [], list: ['kapi_kurek', 'ters_kurek'] } ] },
  dikey_cekis: { ad: 'Barfiks / Lat', zincir: [
    { ekip: ['barfiks'], list: ['negatif_barfiks', 'chinup', 'barfiks'] },
    { ekip: ['bant'], list: ['bant_lat'] },
    { ekip: [], list: ['yerde_ytw', 'superman'], ayni: true } ] },
  arka_omuz: { ad: 'Arka Omuz', zincir: [
    { ekip: ['bant'], list: ['bant_acma'] },
    { ekip: ['dambil'], list: ['dambil_ters_fly'] },
    { ekip: [], list: ['yerde_ytw'] } ] },
  biceps: { ad: 'Ön Kol', zincir: [
    { ekip: ['dambil'], list: ['dambil_curl'] },
    { ekip: ['bant'], list: ['bant_curl'] },
    { ekip: ['barfiks'], list: ['chinup'] },
    { ekip: [], list: ['havlu_curl'] } ] },
  biceps2: { ad: 'Ön Kol (Çekiç)', zincir: [
    { ekip: ['dambil'], list: ['cekic_curl'] },
    { ekip: ['bant'], list: ['bant_curl'] },
    { ekip: [], list: ['havlu_curl'] } ] },
  squat: { ad: 'Squat', zincir: [
    { ekip: ['dambil'], list: ['dambil_squat'] },
    { ekip: ['bant'], list: ['bant_squat'] },
    { ekip: [], list: ['squat', 'split_squat', 'bulgar_squat'] } ] },
  tek_bacak: { ad: 'Tek Bacak', zincir: [
    { ekip: ['dambil'], list: ['dambil_split_squat'] },
    { ekip: [], list: ['split_squat', 'bulgar_squat'] } ] },
  hinge: { ad: 'Arka Bacak / Kalça', zincir: [
    { ekip: ['dambil'], list: ['dambil_rdl'] },
    { ekip: ['bant'], list: ['bant_good_morning'] },
    { ekip: [], list: ['kalca_kopru', 'tek_bacak_kopru', 'yer_hamstring'] } ] },
  kopru: { ad: 'Kalça Köprüsü', zincir: [
    { ekip: [], list: ['kalca_kopru', 'tek_bacak_kopru'] } ] },
  hamle: { ad: 'Hamle / Basamak', zincir: [
    { ekip: ['dambil'], list: ['dambil_geri_hamle', 'dambil_basamak'], ayni: true },
    { ekip: [], list: ['yuruyen_hamle', 'dizli_basamak'] } ] },
  kalf: { ad: 'Baldır', zincir: [
    { ekip: ['dambil'], list: ['dambil_kalf'] },
    { ekip: [], list: ['kalf'] } ] },
  kalca_izole: { ad: 'Kalça', zincir: [
    { ekip: ['bant'], list: ['bant_yengec'] },
    { ekip: [], list: ['kalca_geri_tekme'] } ] },
  karin_a: { ad: 'Karın (Sabitleme)', zincir: [
    { ekip: [], list: ['dead_bug', 'plank'] } ] },
  karin_b: { ad: 'Karın (Alt)', zincir: [
    { ekip: ['barfiks'], list: ['ters_mekik', 'asili_bacak'] },
    { ekip: [], list: ['ters_mekik', 'bacak_kaldirma'] } ] },
  karin_c: { ad: 'Karın (Yan)', zincir: [
    { ekip: [], list: ['yan_plank', 'rus_burgusu'] } ] },
};

// Antrenman günleri: hareket kalıpları listesi
const GUNLER = {
  ust:   { ad: 'Üst Vücut', kisa: 'Üst', renk: '#4f8cff', kaliplar: ['yatay_itis', 'yatay_cekis', 'dikey_itis', 'dikey_cekis', 'biceps', 'triceps'] },
  alt:   { ad: 'Alt Vücut + Karın', kisa: 'Alt', renk: '#22c55e', kaliplar: ['squat', 'hinge', 'hamle', 'kalf', 'karin_a', 'karin_b'] },
  itis:  { ad: 'İtiş (Göğüs-Omuz-Arka Kol)', kisa: 'İtiş', renk: '#f59e0b', kaliplar: ['yatay_itis', 'dikey_itis', 'egimli_itis', 'yan_omuz', 'triceps', 'karin_c'] },
  cekis: { ad: 'Çekiş (Sırt-Ön Kol)', kisa: 'Çekiş', renk: '#a855f7', kaliplar: ['dikey_cekis', 'tek_kol_cekis', 'arka_omuz', 'biceps', 'biceps2', 'karin_a'] },
  bacak: { ad: 'Bacak + Karın', kisa: 'Bacak', renk: '#10b981', kaliplar: ['tek_bacak', 'hinge', 'kopru', 'kalca_izole', 'kalf', 'karin_b'] },
  tamA:  { ad: 'Tüm Vücut A', kisa: 'Tüm A', renk: '#4f8cff', kaliplar: ['squat', 'yatay_itis', 'yatay_cekis', 'hinge', 'dikey_itis', 'karin_a'] },
  tamB:  { ad: 'Tüm Vücut B', kisa: 'Tüm B', renk: '#22c55e', kaliplar: ['hamle', 'dikey_cekis', 'egimli_itis', 'kopru', 'yan_omuz', 'karin_b'] },
  tamC:  { ad: 'Tüm Vücut C', kisa: 'Tüm C', renk: '#f59e0b', kaliplar: ['tek_bacak', 'yatay_itis', 'tek_kol_cekis', 'hinge', 'biceps', 'triceps'] },
};

// Haftalık düzen (Pazartesi → Pazar), null = dinlenme
const DUZEN = {
  3: ['tamA', null, 'tamB', null, 'tamC', null, null],
  4: ['ust', 'alt', null, 'ust', 'alt', null, null],
  5: ['ust', 'alt', null, 'itis', 'cekis', 'bacak', null],
  6: ['itis', 'cekis', 'bacak', 'itis', 'cekis', 'bacak', null],
};
const DUZEN_ACIKLAMA = {
  3: 'Haftada 3 gün tüm vücut. Yoğun haftalar için iyi bir seçenek.',
  4: 'Üst/Alt bölünmesi. Her kas haftada 2 kez çalışır.',
  5: 'Üst / Alt / İtiş / Çekiş / Bacak. Senin hedefin için önerilen düzen: her kas haftada 2 kez çalışır, arada dinlenme günü var.',
  6: 'İtiş / Çekiş / Bacak ×2. Hacmi yüksek, toparlanma zor. İlk 2–3 ay önerilmez; temel oturunca geçebilirsin.',
};

const ISINMA = [
  { id: 'ziplama_jack', miktar: 60 }, { id: 'kol_cevirme', miktar: 30 }, { id: 'kalca_cevirme', miktar: 30 },
  { id: 'isinma_squat', miktar: 10 }, { id: 'inchworm', miktar: 5 }, { id: 'dunya_esnetme', miktar: 6 },
];
const SOGUMA = [
  { id: 'arka_bacak_esnetme', miktar: 60 }, { id: 'kalca_on_esnetme', miktar: 60 }, { id: 'gogus_esnetme', miktar: 30 },
  { id: 'kedi_deve', miktar: 30 }, { id: 'cocuk_pozu', miktar: 45 },
];

// ===== YİYECEKLER (yaklaşık değerler, 1 porsiyon) =====
// k: kcal, p: protein g, kh: karbonhidrat g, y: yağ g
const YIYECEK = [
  // Kahvaltılık
  { ad: 'Yumurta (haşlanmış)', por: '1 adet', k: 75, p: 6.5, kh: 0.5, y: 5, kat: 'Kahvaltılık' },
  { ad: 'Yumurta (yağda)', por: '1 adet', k: 100, p: 6.5, kh: 0.5, y: 8, kat: 'Kahvaltılık' },
  { ad: 'Menemen', por: '1 porsiyon (2 yumurta)', k: 250, p: 14, kh: 8, y: 18, kat: 'Kahvaltılık' },
  { ad: 'Omlet (peynirli)', por: '2 yumurta', k: 280, p: 19, kh: 2, y: 22, kat: 'Kahvaltılık' },
  { ad: 'Beyaz peynir', por: '1 dilim (30 g)', k: 80, p: 5, kh: 0.5, y: 6.5, kat: 'Kahvaltılık' },
  { ad: 'Kaşar peyniri', por: '1 dilim (30 g)', k: 110, p: 7.5, kh: 0.5, y: 9, kat: 'Kahvaltılık' },
  { ad: 'Lor peyniri', por: '3 yemek kaşığı (60 g)', k: 60, p: 8, kh: 2, y: 2, kat: 'Kahvaltılık' },
  { ad: 'Zeytin', por: '10 adet', k: 70, p: 0.5, kh: 1, y: 7, kat: 'Kahvaltılık' },
  { ad: 'Bal', por: '1 tatlı kaşığı (10 g)', k: 30, p: 0, kh: 8, y: 0, kat: 'Kahvaltılık' },
  { ad: 'Tereyağı', por: '1 tatlı kaşığı (10 g)', k: 72, p: 0, kh: 0, y: 8, kat: 'Kahvaltılık' },
  { ad: 'Fıstık ezmesi', por: '1 yemek kaşığı (16 g)', k: 95, p: 4, kh: 3, y: 8, kat: 'Kahvaltılık' },
  { ad: 'Yulaf', por: '4 yemek kaşığı (40 g)', k: 150, p: 5, kh: 26, y: 3, kat: 'Kahvaltılık' },
  { ad: 'Simit', por: '1 adet', k: 300, p: 9, kh: 55, y: 5, kat: 'Kahvaltılık' },
  { ad: 'Sucuk', por: '5 dilim (40 g)', k: 180, p: 8, kh: 1, y: 16, kat: 'Kahvaltılık' },
  { ad: 'Domates-salatalık', por: '1 tabak', k: 30, p: 1.5, kh: 6, y: 0, kat: 'Kahvaltılık' },
  // Ekmek / tahıl
  { ad: 'Ekmek (beyaz)', por: '1 dilim (25 g)', k: 65, p: 2, kh: 13, y: 0.5, kat: 'Ekmek & Tahıl' },
  { ad: 'Tam buğday ekmeği', por: '1 dilim (25 g)', k: 60, p: 2.5, kh: 11, y: 0.8, kat: 'Ekmek & Tahıl' },
  { ad: 'Pirinç pilavı', por: '1 porsiyon (150 g)', k: 250, p: 4, kh: 45, y: 6, kat: 'Ekmek & Tahıl' },
  { ad: 'Bulgur pilavı', por: '1 porsiyon (150 g)', k: 200, p: 6, kh: 35, y: 5, kat: 'Ekmek & Tahıl' },
  { ad: 'Makarna', por: '1 porsiyon (pişmiş 200 g)', k: 310, p: 11, kh: 60, y: 3, kat: 'Ekmek & Tahıl' },
  { ad: 'Lavaş', por: '1 adet', k: 200, p: 6, kh: 40, y: 2, kat: 'Ekmek & Tahıl' },
  { ad: 'Patates (haşlanmış)', por: '1 orta (150 g)', k: 130, p: 3, kh: 30, y: 0, kat: 'Ekmek & Tahıl' },
  // Ev yemekleri
  { ad: 'Mercimek çorbası', por: '1 kase', k: 170, p: 8, kh: 25, y: 4, kat: 'Ev Yemeği' },
  { ad: 'Ezogelin / tarhana çorbası', por: '1 kase', k: 160, p: 6, kh: 25, y: 4, kat: 'Ev Yemeği' },
  { ad: 'Kuru fasulye', por: '1 porsiyon (250 g)', k: 300, p: 16, kh: 40, y: 8, kat: 'Ev Yemeği' },
  { ad: 'Nohut yemeği', por: '1 porsiyon (250 g)', k: 320, p: 15, kh: 42, y: 10, kat: 'Ev Yemeği' },
  { ad: 'Kıymalı patates / sebze yemeği', por: '1 porsiyon', k: 280, p: 14, kh: 20, y: 15, kat: 'Ev Yemeği' },
  { ad: 'Zeytinyağlı sebze (taze fasulye vb.)', por: '1 porsiyon', k: 160, p: 3, kh: 15, y: 10, kat: 'Ev Yemeği' },
  { ad: 'Etli türlü / güveç', por: '1 porsiyon', k: 300, p: 18, kh: 18, y: 17, kat: 'Ev Yemeği' },
  { ad: 'Tavuk sote', por: '1 porsiyon', k: 280, p: 30, kh: 8, y: 14, kat: 'Ev Yemeği' },
  { ad: 'Karnıyarık / İmam bayıldı', por: '1 porsiyon', k: 330, p: 12, kh: 18, y: 24, kat: 'Ev Yemeği' },
  { ad: 'Dolma / sarma', por: '6 adet', k: 250, p: 6, kh: 35, y: 10, kat: 'Ev Yemeği' },
  { ad: 'Mantı (yoğurtlu)', por: '1 porsiyon', k: 520, p: 22, kh: 60, y: 20, kat: 'Ev Yemeği' },
  { ad: 'Börek', por: '1 dilim', k: 300, p: 9, kh: 28, y: 17, kat: 'Ev Yemeği' },
  { ad: 'Pide / lahmacun', por: '1 adet lahmacun', k: 300, p: 13, kh: 40, y: 10, kat: 'Ev Yemeği' },
  { ad: 'Salata (yağlı)', por: '1 kase', k: 90, p: 1.5, kh: 7, y: 7, kat: 'Ev Yemeği' },
  // Et / protein
  { ad: 'Tavuk göğsü (ızgara)', por: '150 g', k: 250, p: 46, kh: 0, y: 5, kat: 'Et & Protein' },
  { ad: 'Tavuk but (fırın)', por: '150 g', k: 300, p: 38, kh: 0, y: 16, kat: 'Et & Protein' },
  { ad: 'Köfte', por: '5 adet (150 g)', k: 380, p: 28, kh: 8, y: 26, kat: 'Et & Protein' },
  { ad: 'Kırmızı et (az yağlı)', por: '150 g', k: 300, p: 40, kh: 0, y: 15, kat: 'Et & Protein' },
  { ad: 'Balık (ızgara)', por: '200 g', k: 300, p: 40, kh: 0, y: 15, kat: 'Et & Protein' },
  { ad: 'Ton balığı (süzülmüş)', por: '1 kutu (80 g)', k: 110, p: 22, kh: 0, y: 2, kat: 'Et & Protein' },
  { ad: 'Döner (dürüm)', por: '1 dürüm', k: 600, p: 32, kh: 55, y: 27, kat: 'Et & Protein' },
  // Süt ürünleri
  { ad: 'Süt (yarım yağlı)', por: '1 bardak (200 ml)', k: 100, p: 6.5, kh: 10, y: 3.5, kat: 'Süt Ürünleri' },
  { ad: 'Yoğurt', por: '1 kase (150 g)', k: 95, p: 5, kh: 7, y: 5, kat: 'Süt Ürünleri' },
  { ad: 'Süzme yoğurt', por: '1 kase (150 g)', k: 140, p: 13, kh: 6, y: 7, kat: 'Süt Ürünleri' },
  { ad: 'Ayran', por: '1 bardak (250 ml)', k: 80, p: 4, kh: 6, y: 4, kat: 'Süt Ürünleri' },
  { ad: 'Kefir', por: '1 bardak (250 ml)', k: 120, p: 8, kh: 11, y: 4, kat: 'Süt Ürünleri' },
  // Meyve / kuruyemiş
  { ad: 'Muz', por: '1 orta', k: 105, p: 1.3, kh: 27, y: 0.4, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Elma', por: '1 orta', k: 95, p: 0.5, kh: 25, y: 0.3, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Portakal / mandalina', por: '1 orta', k: 65, p: 1.2, kh: 15, y: 0.2, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Hurma', por: '3 adet', k: 70, p: 0.5, kh: 18, y: 0, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Kuru üzüm / kayısı', por: '1 avuç (30 g)', k: 90, p: 1, kh: 22, y: 0, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Ceviz', por: '1 avuç (30 g)', k: 195, p: 4.5, kh: 4, y: 19, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Fındık / badem', por: '1 avuç (30 g)', k: 175, p: 5, kh: 5, y: 16, kat: 'Meyve & Kuruyemiş' },
  { ad: 'Leblebi', por: '1 avuç (30 g)', k: 110, p: 6, kh: 18, y: 2, kat: 'Meyve & Kuruyemiş' },
  // Diğer
  { ad: 'Tost (kaşarlı)', por: '1 adet', k: 350, p: 16, kh: 35, y: 16, kat: 'Atıştırmalık' },
  { ad: 'Çikolata', por: '1 küçük (30 g)', k: 160, p: 2, kh: 17, y: 9, kat: 'Atıştırmalık' },
  { ad: 'Bisküvi', por: '4 adet', k: 140, p: 2, kh: 20, y: 6, kat: 'Atıştırmalık' },
  { ad: 'Cips', por: '1 küçük paket (40 g)', k: 210, p: 2.5, kh: 22, y: 13, kat: 'Atıştırmalık' },
  { ad: 'Kola / gazlı içecek', por: '1 kutu (330 ml)', k: 140, p: 0, kh: 35, y: 0, kat: 'Atıştırmalık' },
  { ad: 'Çay (şekerli)', por: '1 bardak, 2 küp şeker', k: 20, p: 0, kh: 5, y: 0, kat: 'Atıştırmalık' },
  { ad: 'Tatlı (baklava/sütlaç)', por: '1 porsiyon', k: 350, p: 6, kh: 45, y: 16, kat: 'Atıştırmalık' },
];

// ===== ÖĞÜN ÖNERİLERİ =====
const ONERI = [
  // Kahvaltı
  { ogun: 'kahvalti', ad: 'Yulaf Lapası (Muzlu-Fıstık Ezmeli)', icerik: '60 g yulaf + 1 bardak süt (birlikte pişir veya bir gece buzdolabında beklet) + 1 muz + 1 yk fıstık ezmesi + tarçın', k: 640, p: 23, sure: '5 dk' },
  { ogun: 'kahvalti', ad: 'Klasik Türk Kahvaltısı (Güçlendirilmiş)', icerik: '3 haşlanmış yumurta + 2 dilim beyaz peynir + 10 zeytin + domates-salatalık + 3 dilim tam buğday ekmek + 1 tk bal', k: 650, p: 35, sure: '10 dk' },
  { ogun: 'kahvalti', ad: 'Menemen + Ekmek', icerik: '3 yumurtalı menemen + 3 dilim ekmek + 1 kase yoğurt', k: 620, p: 30, sure: '15 dk' },
  { ogun: 'kahvalti', ad: 'Yumurtalı Yulaf Pankek', icerik: '2 yumurta + 50 g yulaf + 1 muz ezilip karıştırılır, tavada pişirilir; üstüne bal ve 1 kase süzme yoğurt', k: 600, p: 30, sure: '15 dk' },
  { ogun: 'kahvalti', ad: 'Omlet + Lor', icerik: '3 yumurtalı peynirli omlet + 3 yk lor + 2 dilim ekmek + domates', k: 560, p: 38, sure: '10 dk' },
  // Ara öğün
  { ogun: 'ara', ad: 'Yoğurt-Meyve-Ceviz', icerik: '1 kase süzme yoğurt + 1 elma veya muz + 1 avuç ceviz + 1 tk bal', k: 450, p: 18, sure: '2 dk' },
  { ogun: 'ara', ad: 'Ev Yapımı Protein Shake', icerik: '2 bardak süt + 1 muz + 3 yk yulaf + 1 yk fıstık ezmesi (blenderda)', k: 560, p: 22, sure: '3 dk' },
  { ogun: 'ara', ad: 'Kuruyemiş + Leblebi + Kuru Meyve', icerik: '1 avuç fındık/badem + 1 avuç leblebi + 3 hurma', k: 360, p: 12, sure: '0 dk' },
  { ogun: 'ara', ad: 'Peynirli Tost + Ayran', icerik: 'Tam buğday ekmekle kaşarlı tost + 1 bardak ayran', k: 430, p: 20, sure: '5 dk' },
  { ogun: 'ara', ad: 'Haşlanmış Yumurta + Kefir', icerik: '2 haşlanmış yumurta + 1 bardak kefir + 1 meyve', k: 370, p: 21, sure: '10 dk' },
  // Öğle
  { ogun: 'ogle', ad: 'Ton Balıklı Dürüm', icerik: '1 lavaş + 1 kutu ton balığı + yeşillik, domates, mısır + 1 yk yoğurt + yanında ayran', k: 500, p: 32, sure: '5 dk' },
  { ogun: 'ogle', ad: 'Tavuklu Bulgur Pilavı', icerik: '150 g tavuk göğsü + 1,5 porsiyon bulgur pilavı + salata + 1 kase yoğurt', k: 750, p: 58, sure: '25 dk' },
  { ogun: 'ogle', ad: 'Ev Yemeği Tabağı', icerik: 'Evde ne pişmişse 1 porsiyon + 1 porsiyon pilav veya 2 dilim ekmek + 1 kase yoğurt veya ayran', k: 650, p: 25, sure: '0 dk', not: 'Protein az ise yanına 2 yumurta veya ton balığı ekle.' },
  // Akşam
  { ogun: 'aksam', ad: 'Kuru Fasulye + Pilav + Cacık', icerik: '1 porsiyon kuru fasulye + 1 porsiyon pirinç pilavı + 1 kase cacık', k: 690, p: 26, sure: 'Ev yemeği', not: 'Fasulye-pirinç birlikte iyi bir protein kaynağı olur.' },
  { ogun: 'aksam', ad: 'Köfte + Patates + Salata', icerik: '5 köfte + 2 haşlanmış/fırın patates + salata + ayran', k: 780, p: 36, sure: '30 dk' },
  { ogun: 'aksam', ad: 'Fırın Tavuk + Makarna', icerik: '150 g tavuk but + 1 porsiyon makarna + salata', k: 700, p: 50, sure: '40 dk' },
  { ogun: 'aksam', ad: 'Mercimek Çorbası + Ev Yemeği', icerik: '1 kase mercimek çorbası + 1 porsiyon etli/kıymalı sebze yemeği + 2 dilim ekmek + yoğurt', k: 680, p: 31, sure: 'Ev yemeği' },
  { ogun: 'aksam', ad: 'Izgara Balık + Bulgur', icerik: '200 g balık + 1 porsiyon bulgur pilavı + roka salatası', k: 600, p: 46, sure: '25 dk' },
  // Antrenman
  { ogun: 'antrenman', ad: 'Antrenman Öncesi (60–90 dk önce)', icerik: '1 muz + 2 dilim ekmek ve peynir, veya 1 kase yoğurt + 3 yk yulaf', k: 300, p: 12, sure: '2 dk', not: 'Ağır ve yağlı yemekten kaçın.' },
  { ogun: 'antrenman', ad: 'Antrenman Sonrası (2 saat içinde)', icerik: '2 bardak süt veya 1 kase süzme yoğurt + 1 muz + 1 avuç kuruyemiş, ya da normal bir ana öğün', k: 450, p: 20, sure: '2 dk', not: 'Önemli olan günün toplam proteini; "30 dakika penceresi" bir efsane.' },
  // Gece
  { ogun: 'gece', ad: 'Yatmadan Önce', icerik: '1 kase süzme yoğurt veya 3 yk lor + 1 tk bal + birkaç ceviz', k: 250, p: 15, sure: '1 dk', not: 'Yavaş sindirilen süt proteini gece boyunca kaslara destek olur.' },
];
const OGUN_AD = { kahvalti: 'Kahvaltı', ara: 'Ara Öğün', ogle: 'Öğle', aksam: 'Akşam', antrenman: 'Antrenman', gece: 'Gece' };

// ===== ÖĞREN =====
const OGREN = [
  { b: 'Başlarken: Bu uygulama nasıl çalışır?', t: 'Her hafta sana bir plan hazırlar. Antrenman gününde "Başla" de; ısınma, hareketler ve dinlenme süreleri adım adım gelir. Her seti bitirince kaç tekrar yaptığını yaz. Uygulama buna bakarak zamanla hareketleri zorlaştırır: daha zor bir varyasyona geçer veya ağırlık artırmanı söyler. Antrenman sonunda "Nasıldı?" sorusuna verdiğin cevapla set sayısı ayarlanır.' },
  { b: 'Set ve tekrar nedir?', t: '<b>Tekrar</b> hareketi bir kez yapmaktır (1 şınav = 1 tekrar). <b>Set</b> arka arkaya yapılan tekrar grubudur. "3 × 8–12" demek: 3 set yap, her sette 8 ile 12 arası tekrar yap, setler arasında dinlen.' },
  { b: 'Ne kadar zorlanmalıyım? ("Yedekte 2 tekrar" kuralı)', t: 'Kas yapmak için setlerin zor olmalı. Her setin sonunda "en fazla 1–3 tekrar daha yapabilirdim" diyebileceğin noktada dur. Hiç zorlanmıyorsan kas gelişmez. Her seti tamamen tükenene kadar yaparsan da çok yorulursun. İlk 2 hafta formu öğrenmeye odaklan, biraz daha hafif tut.' },
  { b: 'Progresif yüklenme: Kas nasıl büyür?', t: 'Kas, alışık olduğundan biraz fazla zorlanınca büyür. Bu yüzden zamanla her hareket zorlaşmalı: daha fazla tekrar, daha fazla ağırlık veya daha zor bir varyasyon. Örnek: eğimli şınavda 3×15 yapınca normal şınava geçersin. Uygulama bunu otomatik takip eder.' },
  { b: 'Dinlenme süresi', t: 'Büyük hareketlerde (şınav, squat, kürek) setler arası 1,5–2 dakika, küçük hareketlerde (biceps, omuz açış) 1 dakika dinlen. Uygulamadaki sayaç bunu senin için tutar.' },
  { b: 'Isınma neden önemli?', t: '5–8 dakikalık ısınma kaslarını ve eklemlerini hazırlar, sakatlık riskini azaltır ve performansını artırır. Asla atlama.' },
  { b: 'Form, ağırlıktan önemlidir', t: 'Hareketi doğru yapmak, ağır yapmaktan önemlidir. Her hareketin videosunu en az bir kez izle. İnişleri 2 saniyede kontrollü yap. Eklemlerde batma tarzı keskin bir ağrı olursa o hareketi bırak.' },
  { b: 'Kas ağrısı normal mi?', t: 'İlk haftalarda antrenmandan 1–2 gün sonra kaslarda hafif ağrı ve tutukluk olur. Buna gecikmiş kas ağrısı denir ve normaldir, birkaç günde geçer. Eklemde keskin, batan ağrı ise normal değildir; o zaman dinlen, geçmezse doktora git.' },
  { b: 'Uyku: En ucuz takviye', t: 'Kaslar antrenmanda değil, dinlenirken büyür. Her gece 7–9 saat uyumaya çalış. Uykusuzluk hem gelişimi hem iştahı bozar.' },
  { b: 'Kas yapmak için ne kadar yemeliyim?', t: 'Kas yapmak için harcadığından biraz fazla yemelisin (kalori fazlası). Uygulama boyuna, kilona ve antrenman günlerine göre günlük hedefini hesaplar. Hedefin haftada yaklaşık 0,25–0,5 kg almak. Bundan hızlı alıyorsan fazlası yağ olur, biraz azalt. Hiç almıyorsan günlüğe 200–300 kalori ekle.' },
  { b: 'Protein nedir, neden önemli?', t: 'Protein kasın yapı taşıdır. Hedef: kilo başına yaklaşık 1,6–2 g. Sende bu günde ~135 g eder. Kaynaklar: yumurta, tavuk, et, balık, ton balığı, süzme yoğurt, lor, süt, kefir, baklagiller (mercimek, nohut, fasulye). Her öğüne bir protein kaynağı koymaya çalış.' },
  { b: 'Ev yemeği yiyerek kas yapılır mı?', t: 'Evet! Ev yemekleri gayet iyi. Sadece porsiyonu biraz büyüt ve yanına protein ekle: yoğurt, ayran, 1–2 yumurta, cacık. Pilav ve ekmek de enerji için iyidir, korkma. Kas kazanırken karbonhidrat dostundur.' },
  { b: 'Su içmek', t: 'Günde yaklaşık 2,5–3 litre su iç; antrenman günlerinde biraz daha fazla. İdrar rengin açık sarıysa yeterli içiyorsun demektir.' },
  { b: 'Takviye (protein tozu, kreatin) şart mı?', t: 'Hayır, şart değil. Önce düzenli antrenman, yeterli yemek ve uyku gelir. Protein tozu sadece proteini yemekle tamamlayamadığın günler için pratik bir çözümdür. Kreatin en çok araştırılmış takviyedir ve işe yarar ama isteğe bağlıdır. Bir şey kullanmadan önce bir uzmana danış.' },
  { b: 'Kilomu nasıl takip etmeliyim?', t: 'Haftada 2–3 kez, sabah tuvaletten sonra, aç karnına tartıl. Günlük kilo su ve yemek yüzünden 1 kg oynayabilir, bu yüzden haftalık ortalamaya bak. Uygulama ortalamayı gösterir.' },
  { b: 'Ekipman tavsiyesi', t: 'Evde vücut ağırlığıyla başlamak tamamen yeterli. Gelişim hızlansın istersen öncelik sırası: <b>1) Kapıya takılan barfiks barı</b> (sırt ve ön kol için en büyük fark), <b>2) Ayarlanabilir dambıl seti</b> (2–20 kg), <b>3) Direnç bandı seti</b> (ucuz ve çok yönlü). Ayarlar menüsünden ekipmanını işaretlediğinde plan otomatik güncellenir.' },
  { b: 'Önemli not', t: 'Bu uygulama genel bilgi ve öneri sunar; doktor, diyetisyen veya antrenör yerine geçmez. Göğüs ağrısı, baş dönmesi veya nefes darlığı olursa hemen dur.' },
];

// ===== 6 GÜN · TEK BACAK GÜNÜ PROGRAMI (sabit 2×7 kg dambıl + direnç bandı) =====
Object.assign(EX, {
  bantli_sinav: { ad: 'Bantlı Şınav', kas: 'Göğüs, ön omuz, arka kol', img: 'Pushups', tip: 'tekrar', tur: 'bilesik', ekip: ['bant'],
    adim: ['Bandı sırtının arkasından (kürek kemiklerinin üstünden) geçir, uçlarını avuçlarınla yere bastır.', 'Normal şınav pozisyonu al, vücut düz, karın sıkı.', '3 saniyede in; yukarı çıkarken bant gerildikçe direnç artar.', 'Son sette tükenince bandı çıkar, normal şınavla devam et (drop set).'],
    hata: 'Bandın elin altından kayması; bandı avuçla sıkıca bastır.' },
  dambil_ustu_sinav: { ad: 'Dambıl Üstünde Derin Şınav', kas: 'Göğüs (esneme), arka kol', img: 'Pushups', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'], vucut: true,
    adim: ['İki dambılı omuz genişliğinde yere koy, saplarından tut (bilekler düz).', 'Şınav pozisyonu al.', 'Göğsün dambıl seviyesinin altına inecek kadar derin ve yavaş in.', 'İterek kalk.'],
    hata: 'Dambılların yuvarlanması; altıgen dambıl veya halı üstünde yap.' },
  bant_dambil_omuz: { ad: 'Bant + Dambıl Omuz Press', kas: 'Omuz, arka kol', img: 'Standing_Dumbbell_Press', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil', 'bant'],
    adim: ['Bandın ortasına bas, bant uçlarını dambıllarla birlikte tut.', 'Dambıllar omuz hizasında, karın ve kalça sıkı.', 'Yukarı it; tepede bant direnci artırır.', '3 saniyede indir.'],
    hata: 'Geriye yaslanarak itmek.' },
  arnold_press: { ad: 'Arnold Press', kas: 'Omuz (ön ve yan), arka kol', img: 'Arnold_Dumbbell_Press', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Dambılları göğüs önünde, avuçlar sana bakacak şekilde tut.', 'Yukarı iterken avuçları dışa doğru çevir.', 'İnerken ters hareketle başlangıca dön.'],
    hata: 'Hızlı ve kontrolsüz döndürmek.' },
  dambil_skull: { ad: 'Yerde Dambıl Skullcrusher', kas: 'Arka kol', img: 'Lying_Dumbbell_Tricep_Extension', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Yere sırtüstü uzan, dambıllar kollar düz şekilde yukarıda.', 'Dirsekleri sabit tutup dambılları 3 saniyede başının yanlarına indir.', 'Arka kolla kolları düzleştir.'],
    hata: 'Dirsekleri yanlara açmak.' },
  bant_dambil_kurek: { ad: 'Bant + Dambıl Kürek', kas: 'Sırt, arka omuz, ön kol', img: 'Bent_Over_Two-Dumbbell_Row', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil', 'bant'],
    adim: ['Bandın ortasına bas, bant uçlarını dambıllarla birlikte tut.', 'Kalçadan öne eğil, sırt düz.', 'Karnına doğru çek, kürek kemiklerini sık, 1 sn bekle.', '3 saniyede indir.'],
    hata: 'Sırtı kamburlaştırmak.' },
  bant_ters_fly: { ad: 'Bantla Ters Fly', kas: 'Arka omuz, üst sırt', img: 'Back_Flyes_-_With_Bands', tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandı önünde, kollar düz tut (veya bir direğe sabitle).', 'Kolları yanlara ve geriye aç, kürek kemiklerini sık.', 'Yavaşça geri getir.'],
    hata: 'Omuzları kulağa kaldırmak.' },
  bant_cekic: { ad: 'Bantla Çekiç Curl', kas: 'Ön kol, önkol', img: null, tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandın ortasına bas, avuçlar birbirine bakacak şekilde tut.', 'Dirsekler sabit, eller omza gelene kadar çek.', 'Yavaş bırak.'],
    hata: 'Dirsekleri öne kaydırmak.' },
  konsantrasyon_curl: { ad: 'Konsantrasyon Curl', kas: 'Ön kol', img: 'Concentration_Curls', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Otur, dirseğini uyluğunun iç tarafına daya.', 'Dambılı omzuna doğru kaldır, tepede sık.', '4 saniyede indir. Her kol ayrı.'],
    hata: 'Gövdeyle yardım etmek.' },
  dambil_shrug: { ad: 'Dambıl Shrug (Omuz Silkme)', kas: 'Trapez (boyun-omuz arası)', img: 'Dumbbell_Shrug', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Dambıllar yanlarda, dik dur.', 'Omuzları kulaklarına doğru kaldır, 2 sn sık.', 'Yavaş indir.'],
    hata: 'Omuzları döndürmek; sadece yukarı-aşağı.' },
  dambil_pullover: { ad: 'Yerde Dambıl Pullover', kas: 'Sırt (kanat), göğüs', img: 'Bent-Arm_Dumbbell_Pullover', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Yere sırtüstü uzan, tek dambılı iki elle göğsün üstünde tut.', 'Dirsekler hafif bükük, dambılı başının arkasına doğru yavaşça indir.', 'Sırt kaslarınla göğsün üstüne geri getir.'],
    hata: 'Beli yerden kaldırmak.' },
  dambil_bulgar: { ad: 'Dambıllı Bulgar Split Squat', kas: 'Ön bacak, kalça', img: 'Split_Squat_with_Dumbbells', tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Arka ayağının üstünü koltuk/sandalyeye koy, ellerde dambıllar.', 'Kısa adım: ön diz parmak ucunu geçebilir → ön bacak çalışır. Uzun adım: kaval kemiği dik → kalça çalışır.', 'Arka diz yere yaklaşana kadar 3 saniyede in.', 'Ön topuktan iterek kalk. Her bacak ayrı.'],
    hata: 'Ön ayağı sandalyeye çok yakın koymak, dengeyi kaybetmek.' },
  goblet_squat: { ad: 'Topuk Yükseltilmiş Goblet Squat', kas: 'Ön bacak', img: null, tip: 'tekrar', tur: 'bilesik', ekip: ['dambil'],
    adim: ['Topuklarının altına 2–3 cm kalınlığında kitap koy.', 'İki dambılı göğsünün önünde tut.', 'Gövde dik, derin squat yap (3 sn iniş).', 'Topuklardan iterek kalk.'],
    hata: 'Dizlerin içe çökmesi.' },
  bant_hamstring: { ad: 'Bantla Yatarak Hamstring Curl', kas: 'Arka bacak', img: null, tip: 'tekrar', tur: 'izole', ekip: ['bant'],
    adim: ['Bandı sağlam bir mobilyanın ayağına bağla, diğer ucunu ayak bileklerine geçir.', 'Yüzüstü uzan.', 'Topuklarını kalçana doğru çek, 1 sn sık.', 'Yavaşça düzleştir.'],
    hata: 'Kalçayı yerden kaldırmak.' },
  dambil_tek_kopru: { ad: 'Dambıllı Tek Bacak Kalça Köprüsü', kas: 'Kalça, arka bacak', img: 'Single_Leg_Glute_Bridge', tip: 'tekrar', tur: 'izole', ekip: ['dambil'],
    adim: ['Sırtüstü uzan, dambılı kasığının üstüne koy ve tut.', 'Bir bacağı havaya kaldır, diğer topuktan iterek kalçayı kaldır.', 'Tepede 1–2 sn sık, yavaş in. Her bacak ayrı.'],
    hata: 'Belden kaldırmak.' },
});

Object.assign(PATTERN, {
  p6_gogus1: { ad: 'Göğüs (Ana)', zincir: [
    { ekip: ['bant'], list: ['sinav', 'bantli_sinav', 'yuksek_sinav', 'patlayici_sinav'] },
    { ekip: [], list: ['egimli_sinav', 'sinav', 'yuksek_sinav', 'patlayici_sinav'] } ] },
  p6_gogus2: { ad: 'Göğüs (Dambıl)', zincir: [
    { ekip: ['dambil'], list: ['dambil_yer_press'] },
    { ekip: [], list: ['genis_sinav'] } ] },
  p6_gogus3: { ad: 'Göğüs (Derin)', zincir: [
    { ekip: ['dambil'], list: ['dambil_ustu_sinav'] },
    { ekip: [], list: ['sinav', 'yuksek_sinav'] } ] },
  p6_fly: { ad: 'Göğüs Açış', zincir: [
    { ekip: ['dambil'], list: ['dambil_fly'] },
    { ekip: [], list: ['genis_sinav'] } ] },
  p6_omuz: { ad: 'Omuz İtişi', zincir: [
    { ekip: ['dambil', 'bant'], list: ['dambil_omuz_press', 'bant_dambil_omuz'] },
    { ekip: ['dambil'], list: ['dambil_omuz_press'] },
    { ekip: [], list: ['pike_sinav', 'yuksek_pike_sinav', 'amuda_sinav'] } ] },
  p6_omuz2: { ad: 'Omuz (Arnold)', zincir: [
    { ekip: ['dambil'], list: ['arnold_press'] },
    { ekip: [], list: ['pike_sinav', 'yuksek_pike_sinav'] } ] },
  p6_yanomuz: { ad: 'Yan Omuz', zincir: [
    { ekip: ['dambil'], list: ['dambil_yana_acis'] },
    { ekip: ['bant'], list: ['bant_yana_acis'] },
    { ekip: [], list: ['sinav_yan_plank'] } ] },
  p6_yanomuz2: { ad: 'Yan Omuz (Bant)', zincir: [
    { ekip: ['bant'], list: ['bant_yana_acis'] },
    { ekip: ['dambil'], list: ['dambil_yana_acis'] },
    { ekip: [], list: ['sinav_yan_plank'] } ] },
  p6_arkaomuz: { ad: 'Arka Omuz', zincir: [
    { ekip: ['bant'], list: ['bant_acma', 'bant_ters_fly'] },
    { ekip: ['dambil'], list: ['dambil_ters_fly'] },
    { ekip: [], list: ['yerde_ytw'] } ] },
  p6_arkaomuz2: { ad: 'Arka Omuz (Dambıl)', zincir: [
    { ekip: ['dambil'], list: ['dambil_ters_fly'] },
    { ekip: ['bant'], list: ['bant_ters_fly'] },
    { ekip: [], list: ['yerde_ytw'] } ] },
  p6_triceps: { ad: 'Arka Kol', zincir: [
    { ekip: ['dambil'], list: ['dambil_skull'] },
    { ekip: ['bant'], list: ['bant_triceps'] },
    { ekip: [], list: ['sandalye_dips', 'dar_sinav'] } ] },
  p6_triceps2: { ad: 'Arka Kol (Kickback)', zincir: [
    { ekip: ['dambil'], list: ['dambil_kickback'] },
    { ekip: [], list: ['sandalye_dips', 'dar_sinav'] } ] },
  p6_triceps3: { ad: 'Arka Kol (Bant)', zincir: [
    { ekip: ['bant'], list: ['bant_triceps'] },
    { ekip: ['dambil'], list: ['dambil_triceps'] },
    { ekip: [], list: ['sandalye_dips', 'dar_sinav'] } ] },
  p6_kurek: { ad: 'Sırt Kürek', zincir: [
    { ekip: ['dambil', 'bant'], list: ['dambil_kurek', 'bant_dambil_kurek'] },
    { ekip: ['dambil'], list: ['dambil_kurek'] },
    { ekip: [], list: ['kapi_kurek', 'ters_kurek'] } ] },
  p6_tekkurek: { ad: 'Tek Kol Kürek', zincir: [
    { ekip: ['dambil'], list: ['tek_kol_kurek'] },
    { ekip: [], list: ['kapi_kurek', 'ters_kurek'] } ] },
  p6_lat: { ad: 'Lat Çekişi', zincir: [
    { ekip: ['barfiks'], list: ['negatif_barfiks', 'chinup', 'barfiks'] },
    { ekip: ['bant'], list: ['bant_lat'] },
    { ekip: [], list: ['yerde_ytw'] } ] },
  p6_pullover: { ad: 'Pullover', zincir: [
    { ekip: ['dambil'], list: ['dambil_pullover'] },
    { ekip: [], list: ['superman'] } ] },
  p6_shrug: { ad: 'Trapez', zincir: [
    { ekip: ['dambil'], list: ['dambil_shrug'] },
    { ekip: [], list: ['superman'] } ] },
  p6_biceps: { ad: 'Ön Kol', zincir: [
    { ekip: ['dambil'], list: ['dambil_curl'] },
    { ekip: ['bant'], list: ['bant_curl'] },
    { ekip: [], list: ['havlu_curl'] } ] },
  p6_cekic: { ad: 'Ön Kol (Çekiç)', zincir: [
    { ekip: ['dambil'], list: ['cekic_curl'] },
    { ekip: ['bant'], list: ['bant_cekic'] },
    { ekip: [], list: ['havlu_curl'] } ] },
  p6_biceps2: { ad: 'Ön Kol (Konsantrasyon)', zincir: [
    { ekip: ['dambil'], list: ['konsantrasyon_curl'] },
    { ekip: ['bant'], list: ['bant_curl'] },
    { ekip: [], list: ['havlu_curl'] } ] },
  p6_biceps3: { ad: 'Ön Kol (Bant)', zincir: [
    { ekip: ['bant'], list: ['bant_curl'] },
    { ekip: ['dambil'], list: ['dambil_curl'] },
    { ekip: [], list: ['havlu_curl'] } ] },
  p6_bulgar: { ad: 'Bulgar Split Squat', zincir: [
    { ekip: ['dambil'], list: ['dambil_bulgar'] },
    { ekip: [], list: ['split_squat', 'bulgar_squat'] } ] },
  p6_goblet: { ad: 'Squat', zincir: [
    { ekip: ['dambil'], list: ['goblet_squat'] },
    { ekip: ['bant'], list: ['bant_squat'] },
    { ekip: [], list: ['squat', 'ziplamali_squat'] } ] },
  p6_rdl: { ad: 'Romen Deadlift', zincir: [
    { ekip: ['dambil'], list: ['dambil_rdl'] },
    { ekip: ['bant'], list: ['bant_good_morning'] },
    { ekip: [], list: ['kalca_kopru', 'tek_bacak_kopru'] } ] },
  p6_hamcurl: { ad: 'Arka Bacak Curl', zincir: [
    { ekip: ['bant'], list: ['bant_hamstring'] },
    { ekip: [], list: ['yer_hamstring'] } ] },
  p6_kopru: { ad: 'Kalça Köprüsü', zincir: [
    { ekip: ['dambil'], list: ['dambil_tek_kopru'] },
    { ekip: [], list: ['kalca_kopru', 'tek_bacak_kopru'] } ] },
});

Object.assign(GUNLER, {
  b6_itisA:  { ad: 'İtiş A (Göğüs-Omuz-Arka Kol)', kisa: 'İtiş A', renk: '#f59e0b', kaliplar: ['p6_gogus1', 'p6_gogus2', 'p6_omuz', 'p6_yanomuz', 'p6_triceps', 'karin_a'] },
  b6_cekisA: { ad: 'Çekiş A (Sırt-Ön Kol)', kisa: 'Çekiş A', renk: '#a855f7', kaliplar: ['p6_kurek', 'p6_lat', 'p6_arkaomuz', 'p6_biceps', 'p6_cekic', 'p6_shrug'] },
  b6_bacak:  { setler: [4, 4, 3, 3, 3, 4], ad: 'Bacak (Ön, Arka, Kalça, Baldır)', kisa: 'Bacak', renk: '#10b981', kaliplar: ['p6_bulgar', 'p6_rdl', 'p6_goblet', 'p6_hamcurl', 'p6_kopru', 'kalf'] },
  b6_itisB:  { ad: 'İtiş B (Göğüs-Omuz-Arka Kol)', kisa: 'İtiş B', renk: '#fb923c', kaliplar: ['p6_gogus3', 'p6_fly', 'p6_omuz2', 'p6_yanomuz2', 'p6_triceps2', 'karin_b'] },
  b6_cekisB: { ad: 'Çekiş B (Sırt-Ön Kol)', kisa: 'Çekiş B', renk: '#c084fc', kaliplar: ['p6_tekkurek', 'p6_pullover', 'p6_lat', 'p6_arkaomuz2', 'p6_biceps2', 'karin_c'] },
  b6_kol:    { ad: 'Kol + Omuz + Karın', kisa: 'Kol', renk: '#4f8cff', kaliplar: ['p6_biceps3', 'p6_triceps3', 'p6_yanomuz', 'p6_arkaomuz', 'karin_a', 'karin_b'] },
});
DUZEN['6b'] = ['b6_itisA', 'b6_cekisA', 'b6_bacak', 'b6_itisB', 'b6_cekisB', 'b6_kol', null];
DUZEN_ACIKLAMA['6b'] = 'İtiş A / Çekiş A / Bacak / İtiş B / Çekiş B / Kol-Omuz-Karın. Tek bacak günü var. Göğüs, sırt ve omuz haftada 2–3, kollar 3, bacak 1 kez çalışır. Sabit hafif dambıl ve bant için tasarlandı.';

// Sabit ağırlıkta ilerleme teknikleri (ağırlık artırılamadığında)
const TEKNIK = [
  '',
  'İnişi 3–4 saniyede yap (yavaş tempo). Aynı tekrar sayısı çok daha zor olacak.',
  'Yavaş tempo + son sette <b>rest-pause</b>: tükenince 10–15 sn nefeslen, 3–5 tekrar daha yap; bunu 2 kez tekrarla.',
  'Yavaş tempo + son sette <b>drop set</b>: tükenince hiç dinlenmeden daha kolay bir versiyona geç (bandı bırak / tek dambıl / vücut ağırlığı) ve yine tükenene kadar devam et.',
];

// 7 kg ile ağır gelebilecek izole hareketlerde tekrar aralığı
EX.dambil_yana_acis.aralik = [8, 15]; EX.dambil_ters_fly.aralik = [10, 15]; EX.konsantrasyon_curl.aralik = [10, 15];
