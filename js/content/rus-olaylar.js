/* Russian Revolution: events. */
(function () {
    "use strict";
    const add = (a) => WIKI.add(Object.assign({ topic: "rus-devrimi", cat: "olay" }, a));

    add({
        id: "serfligin-kaldirilmasi",
        title: "Serfliğin Kaldırılması",
        sub: "Rusya, 3 Mart 1861",
        aka: ["1861 Reformu", "Köylü Reformu", "Serflik"],
        info: [
            ["Tarih", "3 Mart 1861 (eski takvimle 19 Şubat)"],
            ["Çar", "II. Aleksandr"],
            ["Kapsam", "Yaklaşık 23 milyon özel mülk serfi"],
        ],
        lead: `**Serfliğin kaldırılması**, Çar II. Aleksandr'ın 1861'de yayımladığı bildirgeyle Rusya'da toprak sahiplerine bağlı yaklaşık 23 milyon köylünün kişisel özgürlüğüne kavuşmasıdır. Reform [[carlik-rusyasi|Çarlık Rusyası]]'nın en büyük toplumsal dönüşümüydü; ancak toprak sorununu çözmediği için [[rus-devrimi|Rus Devrimi]]'nin uzak nedenlerinden biri sayılır.`,
        sections: [
            ["Neden kaldırıldı?", `Kırım Savaşı'ndaki (1853–1856) yenilgi, imparatorluğun geri kalmışlığını ortaya çıkardı. II. Aleksandr 1856'da Moskova soylularına, serfliği yukarıdan kaldırmanın, aşağıdan kendiliğinden kalkmasını beklemekten iyi olduğunu söyledi. Köylü ayaklanmaları korkusu ve modern bir ordu ihtiyacı kararı hızlandırdı.`],
            ["Koşullar", `Köylüler özgür oldu ama toprağı bedelsiz almadı. Devlet, toprak sahiplerine ödeme yaptı; köylüler de bu bedeli 49 yıla yayılan taksitlerle devlete geri ödeyecekti. Toprak çoğu yerde kişilere değil, köy topluluğuna (*mir* ya da *obşçina*) verildi; topluluk vergiden ortak sorumluydu ve toprağı dönem dönem yeniden dağıtıyordu. Birçok köylü, önceden işlediğinden daha az toprakla kaldı.`],
            ["Sonuçları", `Nüfus artışıyla “toprak açlığı” büyüdü. Aydın gençler köylüyü devrimci bir güç olarak görmeye başladı ve [[narodnikler|Narodnik]] hareketi doğdu. Geri ödemeler ancak [[1905-devrimi|1905 Devrimi]]'nin baskısıyla 1907'den itibaren kaldırıldı. [[pyotr-stolipin|Stolipin]] köy topluluğunu çözmeyi denedi; köylüler ise toprağın tümünü 1917'de, [[toprak-kararnamesi|Toprak Kararnamesi]]'yle de onaylanan bir hareketle kendileri paylaştı.`],
        ],
        see: ["carlik-rusyasi", "narodnikler", "toprak-kararnamesi"],
    });

    add({
        id: "kanli-pazar",
        title: "Kanlı Pazar",
        sub: "St. Petersburg, 22 Ocak 1905",
        aka: ["Kanlı Pazar 1905", "Bloody Sunday", "Papaz Gapon"],
        info: [
            ["Tarih", "22 Ocak 1905 (eski takvimle 9 Ocak)"],
            ["Yer", "[[petrograd|St. Petersburg]]"],
            ["Önder", "Papaz Georgi Gapon"],
            ["Kayıplar", "Resmî rakam yaklaşık 130 ölü; tahminler ölü ve yaralı toplamını 1.000'e kadar çıkarır"],
            ["Sonuç", "[[1905-devrimi|1905 Devrimi]]'nin başlaması"],
        ],
        lead: `**Kanlı Pazar**, 22 Ocak 1905'te St. Petersburg'da çara dilekçe vermek üzere yürüyen silahsız işçilere askerlerin ateş açmasıdır. Halkın “iyi çar” inancını yıkan olay, [[1905-devrimi|1905 Devrimi]]'nin kıvılcımı oldu.`,
        quote: ["Efendimiz! Biz işçiler, çocuklarımız, karılarımız ve yaşlı ana babalarımız sana adalet ve korunma aramaya geldik.", "Gapon'un dilekçesinden"],
        sections: [
            ["Arka plan", `Papaz Georgi Gapon, polisin de göz yumduğu bir işçi derneğini yönetiyordu. Putilov fabrikasında dernek üyesi işçilerin işten çıkarılması üzerine başlayan grev, ocak ortasında kent çapında yüz bini aşkın işçiye yayıldı. Gapon çara doğrudan başvurmayı önerdi. Dilekçede sekiz saatlik işgünü ve daha iyi ücretin yanı sıra söz özgürlüğü ve genel oyla seçilecek bir kurucu meclis isteniyordu.`],
            ["Yürüyüş", `Pazar sabahı aileler, ellerinde ikonalar ve çar portreleriyle ilahiler söyleyerek [[kislik-saray|Kışlık Saray]]'a yöneldi. [[ii-nikolay|II. Nikolay]] kentte değil, Tsarskoye Selo'daydı. Askerler Narva Kapısı, Troitski Köprüsü ve saray çevresinde kalabalığa ateş açtı, Kazaklar kılıçla saldırdı.`],
            ["Etkisi", `Haber bütün imparatorlukta grevlere yol açtı. Gapon'un, artık ne Tanrı'nın ne de çarın kaldığını haykırdığı anlatılır. Yurtdışına kaçan papaz, 1906'da gizli polisle ilişkisi ortaya çıkınca [[sosyalist-devrimciler|Sosyalist Devrimciler]] tarafından öldürüldü.`],
        ],
        see: ["1905-devrimi", "ii-nikolay"],
    });

    add({
        id: "1905-devrimi",
        title: "1905 Devrimi",
        sub: "“Büyük provanın” yılı",
        aka: ["Birinci Rus Devrimi", "Potemkin", "Potemkin Zırhlısı"],
        info: [
            ["Tarih", "22 Ocak 1905 – 16 Haziran 1907"],
            ["Başlangıç", "[[kanli-pazar|Kanlı Pazar]]"],
            ["Sonuç", "[[ekim-bildirgesi|Ekim Bildirgesi]], [[duma|Duma]]'nın kurulması"],
        ],
        lead: `**1905 Devrimi**, Rusya'da [[kanli-pazar|Kanlı Pazar]]'la başlayan ve grevler, köylü ayaklanmaları, asker isyanları ve ulusal hareketlerle bütün imparatorluğa yayılan devrimci dalgadır. Çarlığı devirmedi, ama onu bir parlamento kabul etmeye zorladı. [[vladimir-lenin|Lenin]] sonradan bu yılı, 1917'nin “genel provası” olarak niteledi.`,
        sections: [
            ["Dalganın yükselişi", `Japonya'ya karşı 1904'te başlayan savaş felakete dönüştü: Port Arthur düştü, Baltık filosu Mayıs 1905'te Tsuşima'da yok edildi. Haziranda *Potemkin* zırhlısının denizcileri, kurtlu et yüzünden çıkan bir çatışmayla ayaklandı; gemi sonunda Romanya'nın Köstence limanına sığındı. Köylüler malikâneleri yaktı; Polonya, Baltık ve Kafkasya'da ulusal hareketler güçlendi.`],
            ["Ekim genel grevi", `Ekimde demiryolu grevi ülkeyi felç etti. St. Petersburg'da işçi temsilcileri ilk büyük [[sovyetler|sovyeti]] kurdu; [[lev-trocki|Troçki]] kısa sürede onun en parlak sözcüsü oldu. Başbakan olacak Sergey Witte, çarı ödün vermeye ikna etti: 30 Ekim'de [[ekim-bildirgesi|Ekim Bildirgesi]] medeni özgürlükler ve seçilmiş bir [[duma|Duma]] vaat etti.`],
            ["Bastırılması", `Bildirge muhalefeti böldü. Liberallerin bir kısmı yetindi, sosyalistler savaşı sürdürdü. Aralık'ta Petersburg Sovyeti üyeleri tutuklandı, Moskova'daki silahlı ayaklanma topçu ateşiyle ezildi. [[pyotr-stolipin|Stolipin]] 1906'da kurduğu sahra mahkemeleriyle yüzlerce kişiyi idam ettirdi. İkinci Duma'nın 16 Haziran 1907'de dağıtılıp seçim yasasının değiştirilmesi devrimin sonu sayılır.`],
            ["Mirası", `1905, işçilere sovyet deneyimini, devrimci partilere kitle örgütlenmesini öğretti. Çarlık ise ordusunun büyük bölümü sadık kaldığı için ayakta kalmıştı; 1917'de bu koşul ortadan kalkacaktı.`],
        ],
        see: ["kanli-pazar", "ekim-bildirgesi", "duma", "sovyetler"],
    });

    add({
        id: "birinci-dunya-savasinda-rusya",
        title: "Birinci Dünya Savaşı'nda Rusya",
        sub: "Doğu Cephesi, 1914–1918",
        aka: ["Doğu Cephesi", "Tannenberg", "Brusilov Taarruzu", "I. Dünya Savaşı"],
        info: [
            ["Tarih", "1 Ağustos 1914 – 3 Mart 1918"],
            ["Müttefikler", "Fransa, Britanya"],
            ["Karşı taraf", "Almanya, Avusturya-Macaristan, Osmanlı, Bulgaristan"],
            ["Seferber edilen", "Yaklaşık 15 milyon kişi"],
            ["Bitiş", "[[brest-litovsk-antlasmasi|Brest-Litovsk Antlaşması]]"],
        ],
        lead: `**Birinci Dünya Savaşı**, [[carlik-rusyasi|Çarlık Rusyası]]'nın askerî, ekonomik ve ahlaki dayanaklarını çökerten savaştır. Yaklaşık 15 milyon kişinin silah altına alındığı savaşta Rusya iki milyona yakın ölü verdi; cephedeki yenilgiler ve kentlerdeki kıtlık [[subat-devrimi|Şubat Devrimi]]'ni hazırladı.`,
        sections: [
            ["Coşkudan yenilgiye", `Ağustos 1914'te savaş, yurtsever bir dalgayla karşılandı; başkentin Almancayı andıran adı [[petrograd|Petrograd]]'a çevrildi. Ama aynı ayın sonunda Tannenberg'de bir ordu yok edildi. 1915'te tüfek ve mermi kıtlığı çeken ordular “Büyük Geri Çekilme”yle Polonya'yı ve Litvanya'yı bıraktı. Kafkas cephesinde ise Osmanlılara karşı Sarıkamış'ta ve 1916'da Erzurum'da başarı kazanıldı.`],
            ["Çarın başkomutanlığı", `Eylül 1915'te [[ii-nikolay|II. Nikolay]], bakanlarının uyarılarına karşın başkomutanlığı üstlendi. Karargâha, Mogilev'e yerleşti; başkentte iktidar imparatoriçe [[aleksandra-fyodorovna|Aleksandra]] ve [[grigori-rasputin|Rasputin]]'in etkisine açık kaldı. Bakanların sık sık değişmesine “bakan zıplatmaca” deniyordu.`],
            ["1916 ve çöküş", `General Brusilov'un Haziran 1916'daki taarruzu Avusturya-Macaristan'ı sarstı, fakat Rusya'ya da yüz binlerce kayba mal oldu. Cephe gerisinde fiyatlar birkaç katına çıktı, demiryolları kentlere tahıl taşıyamaz hâle geldi. Askerler artık eğitimsiz köylülerdi ve savaşın amacını bilmiyordu.`],
            ["1917 ve barış", `[[gecici-hukumet|Geçici Hükümet]] savaşı sürdürme kararının bedelini ağır ödedi: [[1-numarali-emir|1 Numaralı Emir]] sonrasında disiplin çözüldü, [[kerenski-taarruzu|Kerenski Taarruzu]] bozguna dönüştü. Bolşevikler [[baris-kararnamesi|Barış Kararnamesi]]'yle halkın savaş yorgunluğuna yanıt verdi.`],
        ],
        see: ["subat-devrimi", "kerenski-taarruzu", "brest-litovsk-antlasmasi"],
    });

    add({
        id: "subat-devrimi",
        title: "Şubat Devrimi",
        sub: "Petrograd, 8–16 Mart 1917",
        aka: ["Mart Devrimi", "February Revolution", "Çarlığın devrilmesi"],
        info: [
            ["Tarih", "8 – 16 Mart 1917 (eski takvimle 23 Şubat – 3 Mart)"],
            ["Yer", "[[petrograd|Petrograd]]"],
            ["Kayıplar", "Başkentte yaklaşık 1.300 ölü ve yaralı"],
            ["Sonuç", "[[ii-nikolay|II. Nikolay]]'ın tahttan çekilmesi; [[ikili-iktidar|ikili iktidar]]"],
        ],
        lead: `**Şubat Devrimi**, Mart 1917'de Petrograd'da ekmek protestosu olarak başlayıp sekiz gün içinde Romanov hanedanının üç yüz dört yıllık egemenliğine son veren ayaklanmadır. Hiçbir partinin planlamadığı bu devrimin ardından [[gecici-hukumet|Geçici Hükümet]] ile [[petrograd-sovyeti|Petrograd Sovyeti]] yan yana iktidar oldu.`,
        sections: [
            ["Kadınlar Günü", `8 Mart (23 Şubat) Uluslararası Kadınlar Günü'ydü. Vıborg semtinin kadın dokuma işçileri, sosyalist örgütlerin temkinli olma çağrılarına karşın greve çıktı ve metal işçilerini de sokağa çağırdı. Putilov fabrikasında bir gün önce lokavt ilan edilmişti; ekmek kuyrukları uzuyor, karne söylentileri yayılıyordu. 10 Mart'a gelindiğinde grev geneldi ve “Kahrolsun otokrasi!” pankartları açılmıştı.`],
            ["Garnizonun isyanı", `Çar, Mogilev'deki karargâhtan karışıklıkların ertesi güne kadar bastırılmasını emretti. 11 Mart'ta askerler kalabalığa ateş açtı ve onlarca kişi öldü. O gece kışlalarda tartışan askerler kararını verdi: 12 Mart sabahı Volinski alayı isyan etti, akşama kadar on binlerce asker devrime katılmıştı. Cephanelik ele geçirildi, hapishaneler açıldı, gizli polisin binası yakıldı.`],
            ["İki iktidar merkezi", `12 Mart'ta Tauride Sarayı'nın bir kanadında [[duma|Duma]] üyeleri geçici bir komite kurarken öteki kanadında [[petrograd-sovyeti|Petrograd Sovyeti]] toplandı. İki gün sonra sovyet, [[1-numarali-emir|1 Numaralı Emir]]'le askerlerin denetimini fiilen eline aldı. 15 Mart'ta Prens Georgi Lvov başkanlığında Geçici Hükümet kuruldu.`],
            ["Tahttan çekilme", `Trenle başkente dönmeye çalışan çarın yolu kesildi ve Pskov'a yöneldi. Cephe komutanlarının neredeyse hepsi çekilmesini tavsiye etti. Nikolay 15 Mart gecesi hem kendisi hem de hasta oğlu Aleksey adına, kardeşi Mihail lehine tahttan çekildi. Grandük Mihail ertesi gün tacı ancak bir kurucu meclis verirse kabul edeceğini açıkladı; monarşi böylece sona erdi.`],
        ],
        see: ["ikili-iktidar", "gecici-hukumet", "petrograd-sovyeti", "ekim-devrimi"],
    });

    add({
        id: "kerenski-taarruzu",
        title: "Kerenski Taarruzu",
        sub: "Galiçya, Temmuz 1917",
        aka: ["Haziran Taarruzu", "Temmuz Taarruzu"],
        info: [
            ["Tarih", "1 – 19 Temmuz 1917 (eski takvimle 18 Haziran – 6 Temmuz)"],
            ["Yer", "Galiçya"],
            ["Komutan", "Aleksey Brusilov"],
            ["Sonuç", "Rus bozgunu; ordunun dağılması"],
        ],
        lead: `**Kerenski Taarruzu**, savaş bakanı [[aleksandr-kerenski|Aleksandr Kerenski]]'nin öncülüğünde Rusya'nın Temmuz 1917'de Galiçya'da başlattığı son büyük saldırıdır. İlk günlerdeki ilerlemenin ardından Alman karşı saldırısıyla bozguna dönüştü ve [[gecici-hukumet|Geçici Hükümet]]'in itibarını çökertti.`,
        sections: [
            ["Amaç", `Hükümet müttefiklerine sadakatini göstermek, barış masasında güçlenmek ve ordunun disiplinini zaferle onarmak istiyordu. Kerenski cepheyi dolaşarak ateşli konuşmalar yaptı; kendisine “baş ikna edici” lakabı takıldı.`],
            ["Bozgun", `Saldırı Avusturya-Macaristan birliklerine karşı başarıyla başladı. Ama asker komiteleri emirleri tartışıyor, bazı birlikler ilerlemeyi reddediyordu. 19 Temmuz'da başlayan Alman-Avusturya karşı saldırısı cepheyi yardı; Tarnopol düştü, askerler kitleler hâlinde kaçtı.`],
            ["Sonuçları", `Cepheye gönderilme korkusu, Petrograd garnizonunu [[temmuz-gunleri|Temmuz Günleri]]'nde sokağa döktü. Cephede ölüm cezası geri getirildi ve başkomutanlığa sertlik yanlısı [[lavr-kornilov|Kornilov]] atandı. Köylü askerler toprak paylaşımına yetişmek için köylerine dönmeye başladı.`],
        ],
        see: ["temmuz-gunleri", "kornilov-olayi"],
    });

    add({
        id: "temmuz-gunleri",
        title: "Temmuz Günleri",
        sub: "Petrograd, 16–20 Temmuz 1917",
        aka: ["July Days", "Temmuz ayaklanması"],
        info: [
            ["Tarih", "16 – 20 Temmuz 1917 (eski takvimle 3–7 Temmuz)"],
            ["Yer", "[[petrograd|Petrograd]]"],
            ["Katılanlar", "1. Makineli Tüfek Alayı, Kronstadt denizcileri, işçiler"],
            ["Sonuç", "Bastırılma; Bolşevik önderlere tutuklama"],
        ],
        lead: `**Temmuz Günleri**, Temmuz 1917'de Petrograd'da asker, denizci ve işçilerin “Bütün iktidar sovyetlere!” sloganıyla yaptığı silahlı gösterilerdir. [[bolsevikler|Bolşevik]] önderliği hazırlıksız yakalandı; gösteriler dağıldı, parti ağır bir baskıyla karşılaştı ve [[vladimir-lenin|Lenin]] Finlandiya'ya kaçtı.`,
        sections: [
            ["Olaylar", `16 Temmuz'da cepheye gönderilmek istenmeyen makineli tüfek alayı sokağa çıktı. Ertesi gün Kronstadt'tan gelen binlerce denizciyle birlikte yüz binlerce kişi, sovyetin toplandığı Tauride Sarayı'nı kuşattı. Sovyetin [[mensevikler|Menşevik]] ve [[sosyalist-devrimciler|SR]] önderleri iktidarı almayı reddetti. Bir işçinin SR önderi Viktor Çernov'a yumruğunu sallayarak “İktidarı sana veriyorlar, al!” diye bağırdığı anlatılır. Çernov'u kalabalığın elinden [[lev-trocki|Troçki]] kurtardı.`],
            ["Geri dönüş", `Hükümet, Lenin'in Alman parası aldığına dair belgeleri basına sızdırdı; kararsız alayların tutumu değişti. Sadık birlikler kente girdi, [[pravda|*Pravda*]]'nın bürosu tahrip edildi. Troçki ve [[lev-kamenev|Kamenev]] tutuklandı; Lenin tıraş olup peruk takarak Finlandiya sınırına geçti ve orada [[devlet-ve-devrim|*Devlet ve Devrim*]]'i yazdı.`],
            ["Önemi", `[[aleksandr-kerenski|Kerenski]] başbakan oldu ve Bolşevikler bitmiş görünüyordu. Oysa iki ay sonra [[kornilov-olayi|Kornilov Olayı]] onları yeniden sahneye çıkaracaktı.`],
        ],
        see: ["kerenski-taarruzu", "kornilov-olayi", "petrograd-sovyeti"],
    });

    add({
        id: "kornilov-olayi",
        title: "Kornilov Olayı",
        sub: "Başarısız askerî darbe, Eylül 1917",
        aka: ["Kornilov Darbesi", "Kornilovşçina"],
        info: [
            ["Tarih", "9 – 13 Eylül 1917 (eski takvimle 27–31 Ağustos)"],
            ["Taraflar", "[[lavr-kornilov|Kornilov]] – [[aleksandr-kerenski|Kerenski]] ve sovyetler"],
            ["Sonuç", "Darbenin çökmesi; Bolşeviklerin güçlenmesi"],
        ],
        lead: `**Kornilov Olayı**, başkomutan [[lavr-kornilov|Lavr Kornilov]]'un Eylül 1917'de birliklerini Petrograd üzerine göndermesiyle yaşanan krizdir. Girişim çatışmaya bile dönüşmeden çöktü; ama [[aleksandr-kerenski|Kerenski]]'yi yalnız bıraktı ve [[ekim-devrimi|Ekim Devrimi]]'nin yolunu açtı.`,
        sections: [
            ["Yanlış anlama mı, darbe mi?", `Kerenski ile Kornilov düzeni sağlamak için sert önlemler üzerinde görüşüyordu. Aracılık eden eski bakan Vladimir Lvov'un ilettiği karışık mesajlar sonunda Kerenski, generalin diktatörlük istediğine hükmetti ve onu görevden aldı. Kornilov emri tanımadı ve General Krımov'un birliklerini başkente yürüttü. Tarihçiler, olayın ne kadarının darbe planı ne kadarının yanlış anlama olduğunu hâlâ tartışır.`],
            ["Çöküş", `Kerenski sovyetlerden yardım istedi. Demiryolu işçileri rayları söktü, trenleri yanlış yönlere gönderdi; ajitatörler askerlerle konuşup onları ikna etti. [[askeri-devrimci-komite|Kızıl Muhafızlara]] silah dağıtıldı. Birlikler savaşmadan dağıldı, Krımov kendini vurdu, Kornilov tutuklandı.`],
            ["Sonuçları", `Tutuklu Bolşevikler serbest bırakıldı, dağıtılan silahlar işçilerde kaldı. Kerenski sağın desteğini yitirmiş, solun güvenini kazanamamıştı. Eylül içinde Bolşevikler Petrograd ve Moskova sovyetlerinde çoğunluğa ulaştı.`],
        ],
        see: ["lavr-kornilov", "ekim-devrimi"],
    });

    add({
        id: "ekim-devrimi",
        title: "Ekim Devrimi",
        sub: "Petrograd, 7–8 Kasım 1917",
        aka: ["Büyük Ekim Sosyalist Devrimi", "Kasım Devrimi", "Bolşevik Devrimi", "October Revolution"],
        info: [
            ["Tarih", "7 – 8 Kasım 1917 (eski takvimle 25–26 Ekim)"],
            ["Yer", "[[petrograd|Petrograd]]"],
            ["Yöneten", "[[askeri-devrimci-komite|Askerî Devrimci Komite]]"],
            ["Önderler", "[[vladimir-lenin|Lenin]], [[lev-trocki|Troçki]]"],
            ["Devrilen", "[[gecici-hukumet|Geçici Hükümet]]"],
            ["Sonuç", "[[halk-komiserleri-konseyi|Halk Komiserleri Konseyi]]'nin kurulması"],
        ],
        lead: `**Ekim Devrimi**, [[bolsevikler|Bolşeviklerin]] 7 Kasım 1917'de Petrograd'da [[gecici-hukumet|Geçici Hükümet]]'i devirerek iktidarı [[sovyetler|sovyetler]] adına ele geçirmesidir. Başkentte neredeyse kansız gerçekleşen eylem, [[rus-devrimi|Rus Devrimi]]'nin ikinci ve belirleyici aşamasıydı; ardından üç yılı aşan bir [[rus-ic-savasi|iç savaş]] geldi.`,
        quote: ["Hükümet sarsılıyor. Ne pahasına olursa olsun ona son darbeyi indirmek gerek! Eylemde gecikmek ölümdür.", "Lenin, 6 Kasım 1917 akşamı Merkez Komitesi üyelerine mektup"],
        sections: [
            ["Karar", `Finlandiya'da saklanan Lenin eylülden beri partisini ayaklanmaya zorluyordu. Gizlice başkente döndü ve 23 Ekim'de (10 Ekim) Merkez Komitesi silahlı ayaklanmayı 2'ye karşı 10 oyla gündeme aldı. Karşı çıkan [[grigori-zinovyev|Zinovyev]] ve [[lev-kamenev|Kamenev]] itirazlarını kamuoyuna da duyurunca Lenin onları “grev kırıcı” diye suçladı.

[[petrograd-sovyeti|Petrograd Sovyeti]]'nin başkanı Troçki, hazırlığı sovyetin savunma organı olan [[askeri-devrimci-komite|Askerî Devrimci Komite]] üzerinden yürüttü. Böylece eylem, bir partinin değil sovyetin savunması gibi göründü.`],
            ["7 Kasım", `6 Kasım sabahı hükümet Bolşevik matbaalarını kapatmaya kalkışınca komite karşı harekete geçti. Gece boyunca [[kizil-ordu|Kızıl Muhafızlar]] ve asker birlikleri köprüleri, istasyonları, telefon santralini, telgrafhaneyi ve Devlet Bankası'nı tuttu. [[aleksandr-kerenski|Kerenski]] sabah, Amerikan elçiliğinin bir otomobilinin de bulunduğu küçük bir konvoyla cepheden asker getirmek için kentten ayrıldı. Saat onda Lenin'in yazdığı bildiri, hükümetin devrildiğini ilan etti.`],
            ["Kışlık Saray", `Bakanlar [[kislik-saray|Kışlık Saray]]'da askerî öğrenciler ve bir kadın taburuyla kalmıştı. Akşam [[avrora-kruvazoru|Avrora kruvazörü]] kurusıkı bir atış yaptı. Saray gece yarısından sonra, kahramanca bir hücumdan çok parça parça sızmalarla ele geçirildi; bakanlar saat iki sularında tutuklandı. Bugün belleklerde yer eden görkemli saldırı sahnesi, büyük ölçüde Eisenstein'ın 1928 tarihli *Ekim* filminden gelir.`],
            ["Sovyetler Kongresi", `Aynı saatlerde [[smolni-enstitusu|Smolni]]'de toplanan İkinci Sovyetler Kongresi'nde [[mensevikler|Menşevikler]] ve [[sosyalist-devrimciler|Sağ SR'ler]] eylemi kınayarak salonu terk etti. Troçki arkalarından, yerlerinin artık “tarihin çöplüğü” olduğunu söyledi. 8 Kasım akşamı kongre [[baris-kararnamesi|Barış]] ve [[toprak-kararnamesi|Toprak]] kararnamelerini kabul etti ve yeni hükümeti onayladı.`],
            ["Yayılması", `Kerenski'nin General Krasnov'un Kazaklarıyla başkente yürüyüşü Pulkovo'da durduruldu. Moskova'da ise iktidar ancak bir hafta süren ve yüzlerce kişinin öldüğü sokak çatışmalarından sonra alındı. Demiryolu sendikasının bütün sosyalist partileri kapsayan bir hükümet isteği sonuç vermedi; yalnızca Sol SR'ler aralık ayında birkaç aylığına hükümete katıldı.`],
        ],
        see: ["subat-devrimi", "askeri-devrimci-komite", "dunyayi-sarsan-on-gun", "rus-kurucu-meclisi"],
    });

    add({
        id: "rus-ic-savasi",
        title: "Rus İç Savaşı",
        sub: "Kızıllar, Beyazlar ve diğerleri, 1917–1922",
        aka: ["İç Savaş", "Russian Civil War", "Kızıllar ve Beyazlar", "Müttefik müdahalesi"],
        info: [
            ["Tarih", "Kasım 1917 – Ekim 1922"],
            ["Kızıllar", "[[kizil-ordu|Kızıl Ordu]], [[lev-trocki|Troçki]]"],
            ["Beyazlar", "[[aleksandr-kolcak|Kolçak]], [[anton-denikin|Denikin]], [[pyotr-vrangel|Vrangel]], Yudeniç"],
            ["Diğerleri", "[[nestor-mahno|Mahno]], köylü “Yeşiller”, ulusal ordular"],
            ["Müdahale eden devletler", "Britanya, Fransa, ABD, Japonya ve diğerleri"],
            ["Kayıplar", "Tahminler 7–12 milyon; çoğu açlık ve salgından ölen siviller"],
            ["Sonuç", "Bolşevik zaferi"],
        ],
        lead: `**Rus İç Savaşı**, [[ekim-devrimi|Ekim Devrimi]]'nden sonra [[bolsevikler|Bolşeviklerin]] [[kizil-ordu|Kızıl Ordusu]] ile [[beyaz-ordu|Beyaz ordular]], yabancı birlikler, ulusal hareketler ve köylü orduları arasında geçen çok taraflı savaştır. Milyonlarca kişinin ölümüne yol açtı; Bolşevik zaferiyle bitti ve yeni rejimin merkeziyetçi, sert yönetim tarzını biçimlendirdi.`,
        sections: [
            ["Başlaması", `İlk çatışmalar 1917 sonunda Don bölgesinde, [[lavr-kornilov|Kornilov]]'un Gönüllü Ordusu'yla başladı. [[rus-kurucu-meclisi|Kurucu Meclis]]'in dağıtılması ve [[brest-litovsk-antlasmasi|Brest-Litovsk]] muhalefeti genişletti. Mayıs 1918'de [[cekoslovak-lejyonu|Çekoslovak Lejyonu]]'nun ayaklanması Volga'dan Pasifik'e kadar Sovyet iktidarını çökertti ve savaşı genelleştirdi.`],
            ["1919: Dönüm noktası", `Bolşevikler üç yandan sıkıştırıldı. İlkbaharda [[aleksandr-kolcak|Kolçak]] doğudan Volga'ya yaklaştı ama geri püskürtüldü. Ekim'de [[anton-denikin|Denikin]] güneyden Oryol'a, Moskova'ya yaklaşık 350 kilometreye kadar ulaştı; Yudeniç aynı günlerde Petrograd'ın banliyölerine dayandı. Her iki saldırı da kırıldı.`],
            ["Son aşama", `1920'de [[polonya-sovyet-savasi|Polonya ile savaş]] yaşandı. Kasım 1920'de [[pyotr-vrangel|Vrangel]] Kırım'dan yaklaşık 150 bin kişiyle İstanbul'a çekildi. Uzak Doğu'da Japon birliklerinin ayrılmasıyla Kızıl Ordu 25 Ekim 1922'de Vladivostok'a girdi.`],
            ["Bolşevikler neden kazandı?", `- Moskova ve Petrograd'ı, silah fabrikalarını ve demiryolu ağının merkezini ellerinde tuttular.
- Beyazlar coğrafi olarak dağınık, siyasal olarak bölünmüştü; ortak önderleri yoktu.
- Köylüler el koymalardan nefret etse de Beyazların toprağı eski sahiplerine geri vermesinden daha çok korktu.
- “Tek ve bölünmez Rusya” sloganı, Beyazları Ukraynalı, Baltıklı ve Kafkasyalı hareketlerden yoksun bıraktı.
- Yabancı müdahale isteksiz ve sınırlı kaldı, üstelik Bolşeviklere yurtsever bir koz verdi.`],
            ["Bedeli", `Çarpışmalardan çok tifüs ve açlık öldürdü. Her iki taraf da kitlesel şiddet uyguladı: [[kizil-teror|Kızıl Terör]]'ün yanında Beyaz terörü ve özellikle Ukrayna'da on binlerce Yahudi'nin öldürüldüğü pogromlar yaşandı. Bir ila iki milyon kişi ülkeden göç etti, kentler boşaldı, sanayi üretimi savaş öncesinin yaklaşık beşte birine düştü.`],
        ],
        see: ["kizil-ordu", "beyaz-ordu", "savas-komunizmi", "polonya-sovyet-savasi"],
    });

    add({
        id: "cekoslovak-lejyonu",
        title: "Çekoslovak Lejyonu'nun Ayaklanması",
        sub: "Trans-Sibirya hattı, Mayıs 1918",
        aka: ["Çekoslovak Lejyonu", "Çek Lejyonu"],
        info: [
            ["Başlangıç", "Mayıs 1918, Çelyabinsk"],
            ["Güç", "Yaklaşık 40.000 asker"],
            ["Yer", "Volga'dan Vladivostok'a Trans-Sibirya demiryolu"],
        ],
        lead: `**Çekoslovak Lejyonu'nun Ayaklanması**, Rusya'daki Çek ve Slovak gönüllülerden oluşan birliğin Mayıs 1918'de Bolşeviklere karşı silaha sarılmasıdır. Trenlere yayılmış yaklaşık 40 bin asker, birkaç hafta içinde Trans-Sibirya hattını denetimine aldı ve [[rus-ic-savasi|iç savaşı]] bütün ülkeye yaydı.`,
        sections: [
            ["Kimlerdi?", `Lejyon, Rusya'da yaşayan Çeklerle Avusturya-Macaristan ordusundan esir düşen askerlerden kurulmuştu; amacı bağımsız bir Çekoslovakya için savaşmaktı. [[brest-litovsk-antlasmasi|Brest-Litovsk]] barışından sonra Vladivostok üzerinden Fransa'ya gönderilmesi kararlaştırıldı.`],
            ["Ayaklanma", `14 Mayıs'ta Çelyabinsk'te Macar savaş esirleriyle çıkan kavga büyüdü. [[lev-trocki|Troçki]] birliğin silahsızlandırılmasını emredince lejyon direndi ve kentleri birer birer aldı. Bu boşlukta Samara'da SR'lerin Kurucu Meclis üyelerinden oluşan Komuç hükümeti kuruldu. Ağustos'ta Kazan'da imparatorluk altın rezervinin büyük bölümü ele geçirildi.`],
            ["Sonuçları", `Lejyonun Yekaterinburg'a yaklaşması [[romanovlarin-oldurulmesi|çar ailesinin öldürülmesinde]] etkili oldu. Müttefikler lejyona yardımı müdahalelerinin gerekçesi yaptı. Askerler 1920'de, [[aleksandr-kolcak|Kolçak]]'ın devrimcilere teslim edilmesine göz yumduktan sonra Vladivostok'tan gemilerle ülkelerine döndü.`],
        ],
        see: ["rus-ic-savasi", "aleksandr-kolcak"],
    });

    add({
        id: "romanovlarin-oldurulmesi",
        title: "Romanov Ailesinin Öldürülmesi",
        sub: "Yekaterinburg, 17 Temmuz 1918",
        aka: ["Romanovların öldürülmesi", "İpatyev Evi", "Anastasya", "Çar ailesinin idamı"],
        info: [
            ["Tarih", "16–17 Temmuz 1918 gecesi"],
            ["Yer", "İpatyev Evi, Yekaterinburg"],
            ["Yöneten", "Yakov Yurovski"],
            ["Ölenler", "Çar ailesinden 7, yanlarındakilerden 4 kişi"],
        ],
        lead: `**Romanov ailesinin öldürülmesi**, tahttan indirilen [[ii-nikolay|II. Nikolay]]'ın, eşi [[aleksandra-fyodorovna|Aleksandra]]'nın, beş çocuklarının ve dört hizmetkârının 17 Temmuz 1918 gecesi Yekaterinburg'da Bolşevikler tarafından yargılanmadan kurşuna dizilmesidir.`,
        sections: [
            ["Tutsaklık", `Aile önce Tsarskoye Selo'da gözetim altında tutuldu, Ağustos 1917'de Sibirya'daki Tobolsk'a, 1918 ilkbaharında da Yekaterinburg'da mühendis İpatyev'in evine götürüldü. Bolşevikler, [[lev-trocki|Troçki]]'nin savcılığında bir gösteri davası düşünmüş, ancak bu gerçekleşmemişti.`],
            ["17 Temmuz gecesi", `[[cekoslovak-lejyonu|Çekoslovak Lejyonu]] ve Beyazlar kente yaklaşırken aile gece yarısından sonra uyandırılıp bodruma indirildi. Komutan Yurovski kısa bir karar okudu ve ateş başladı. Kızların giysilerine dikili mücevherler kurşunları sektirdiğinden infaz uzadı. Olga, Tatyana, Mariya, Anastasiya ve on üç yaşındaki Aleksey anne babalarıyla; doktor Botkin, oda hizmetçisi Demidova, aşçı Haritonov ve uşak Trupp da onlarla birlikte öldürüldü.`],
            ["Emri kim verdi?", `Karar resmen Ural Bölge Sovyeti'ne atfedildi. Moskova'dan, [[vladimir-lenin|Lenin]] ve [[yakov-sverdlov|Sverdlov]]'dan açık bir emir gelip gelmediği, doğrudan bir belge bulunmadığı için tartışmalıdır. Yönetim yalnızca çarın öldürüldüğünü duyurdu, ailesinin güvenli bir yerde olduğunu öne sürdü.`],
            ["Sahte Anastasyalar ve kimlik tespiti", `Bu belirsizlik, aralarında Anna Anderson'ın da bulunduğu birçok kişinin Romanov olduğunu iddia etmesine yol açtı. Kemikler 1979'da amatör araştırmacılarca bulundu, 1991'de çıkarıldı ve DNA incelemesiyle doğrulandı. Cenaze 17 Temmuz 1998'de St. Petersburg'da yapıldı. Eksik iki çocuğun kalıntıları 2007'de bulundu. Rus Ortodoks Kilisesi 2000'de aileyi aziz ilan etti.`],
        ],
        see: ["ii-nikolay", "louis-xvi-nin-yargilanmasi-ve-idami"],
    });

    add({
        id: "kizil-teror",
        title: "Kızıl Terör",
        sub: "Eylül 1918'den itibaren",
        aka: ["Red Terror", "Fanya Kaplan", "Beyaz Terör"],
        info: [
            ["İlan", "5 Eylül 1918"],
            ["Yürüten", "[[ceka|Çeka]]"],
            ["Kurbanlar", "Kesin sayı bilinmiyor; tahminler on binlerden birkaç yüz bine uzanır"],
        ],
        lead: `**Kızıl Terör**, Bolşevik yönetimin [[rus-ic-savasi|iç savaş]] sırasında “sınıf düşmanı” saydığı kişilere karşı yürüttüğü toplu tutuklama, rehin alma ve infaz politikasıdır. 5 Eylül 1918 kararnamesiyle resmîleşti ve [[ceka|Çeka]] tarafından uygulandı.`,
        sections: [
            ["Kıvılcım: 30 Ağustos 1918", `Aynı gün Petrograd'da Çeka başkanı Moisey Uritski öldürüldü, Moskova'da ise [[vladimir-lenin|Lenin]] bir fabrika konuşmasından çıkarken iki kurşunla yaralandı. Saldırıdan sorumlu tutulan [[sosyalist-devrimciler|SR]] yanlısı Fanya Kaplan birkaç gün içinde yargılanmadan kurşuna dizildi.`],
            ["Uygulama", `İlk haftalarda eski subaylar, memurlar, soylular ve burjuvalardan yüzlerce rehine öldürüldü. Kararname, sınıf düşmanlarının toplama kamplarında yalıtılmasını öngörüyordu. Çeka yöneticilerinden Martin Latsis, sanığın suçuna değil hangi sınıftan geldiğine bakılması gerektiğini yazdı. Rahipler, grevci işçiler ve ayaklanan köylüler de hedef oldu.`],
            ["Beyaz terörü", `[[beyaz-ordu|Beyaz]] bölgelerinde de tutsaklar, Bolşevik olduğundan kuşkulanılan işçiler ve köylüler öldürüldü. Ukrayna'da çeşitli orduların katıldığı pogromlarda on binlerce Yahudi can verdi. İki tarafın şiddetinin ölçeği ve niteliği tarihçilerin en çok tartıştığı konulardandır.`],
            ["Devrimci terör geleneği", `Bolşevikler kendi önlemlerini Fransız İhtilali'nin [[teror-donemi|Terör Dönemi]]'yle karşılaştırdı. Sosyalist rakiplerinden Karl Kautsky ve [[yuliy-martov|Martov]] ise bu yöntemlerin sosyalizmle bağdaşmadığını savundu.`],
        ],
        see: ["ceka", "teror-donemi"],
    });

    add({
        id: "polonya-sovyet-savasi",
        title: "Polonya–Sovyet Savaşı",
        sub: "1919–1921",
        aka: ["Varşova Muharebesi", "Vistül Mucizesi", "Riga Antlaşması"],
        info: [
            ["Tarih", "Şubat 1919 – 18 Mart 1921"],
            ["Komutanlar", "Józef Piłsudski – Mihail Tuhaçevski"],
            ["Dönüm noktası", "Varşova Muharebesi, Ağustos 1920"],
            ["Sonuç", "Polonya zaferi; Riga Barışı"],
        ],
        lead: `**Polonya–Sovyet Savaşı**, yeniden kurulan Polonya ile Sovyet Rusya'nın aradaki Ukrayna ve Belarus toprakları için yaptığı savaştır. Kızıl Ordu'nun Ağustos 1920'de Varşova önlerinde yenilmesi, devrimi Avrupa'ya silahla taşıma umudunu bitirdi.`,
        sections: [
            ["Kiev'den Varşova'ya", `Piłsudski, Ukraynalı önder Symon Petlyura ile anlaşarak Nisan 1920'de saldırdı ve 7 Mayıs'ta Kiev'e girdi. [[kizil-ordu|Kızıl Ordu]]'nun karşı saldırısı ise yazın Vistül'e dayandı. Tuhaçevski'nin emri, dünya devriminin yolunun Polonya'nın cesedi üzerinden geçtiğini ilan ediyordu. [[vladimir-lenin|Lenin]] Alman işçilerinin de ayaklanacağını umuyordu.`],
            ["“Vistül Mucizesi”", `Polonyalı işçi ve köylüler Kızıl Ordu'yu kurtarıcı değil, yeni bir Rus istilası olarak gördü. Ağustos ortasında Piłsudski güneyden vurarak Sovyet ordularını kuşattı. [[josef-stalin|Stalin]]'in de siyasi komiserlik yaptığı güneybatı cephesinin Lvov'da oyalanıp yardıma gecikmesi, sonraki yıllarda [[lev-trocki|Troçki]] ile aralarında suçlama konusu oldu.`],
            ["Sonuç", `18 Mart 1921 tarihli Riga Antlaşması Ukrayna ve Belarus'u iki devlet arasında böldü. Yenilgi, partide önce Rusya'yı ayağa kaldırma düşüncesini güçlendirdi.`],
        ],
        see: ["rus-ic-savasi", "komintern"],
    });

    add({
        id: "tambov-ayaklanmasi",
        title: "Tambov Ayaklanması",
        sub: "Köylü isyanı, 1920–1921",
        aka: ["Antonov İsyanı", "Antonovşçina"],
        info: [
            ["Tarih", "Ağustos 1920 – yaz 1921"],
            ["Yer", "Tambov bölgesi"],
            ["Önder", "Aleksandr Antonov"],
            ["Bastıran", "Mihail Tuhaçevski"],
        ],
        lead: `**Tambov Ayaklanması**, Moskova'nın güneydoğusundaki Tambov bölgesinde köylülerin [[savas-komunizmi|tahıl el koymalarına]] karşı başlattığı, iç savaş döneminin en büyük köylü isyanlarından biridir. İsyancı ordusu doruk noktasında on binlerce savaşçıya ulaştı.`,
        sections: [
            ["Nedenleri", `1920'nin kötü hasadına karşın tahıl kotaları düşürülmedi; müfrezeler tohumluğu bile aldı. Eski bir [[sosyalist-devrimciler|SR]] olan Aleksandr Antonov, köylü birlikleri ağını silahlı bir orduya dönüştürdü.`],
            ["Bastırılması", `Mayıs 1921'de komutayı alan Tuhaçevski on binlerce asker, zırhlı araç ve uçak kullandı. İsyancı aileleri rehin alındı, köyler sürüldü; ormanlara saklananlara karşı zehirli gaz kullanılması emredildi ve sınırlı ölçüde uygulandı. Antonov 1922'de öldürüldü.`],
            ["Önemi", `Bolşevikler isyanı yalnız silahla değil, politika değiştirerek de yendi: el koymanın yerine ayni vergi getiren [[nep|NEP]], köylü ayaklanmalarının ve [[kronstadt-ayaklanmasi|Kronstadt]]'ın baskısıyla kabul edildi.`],
        ],
        see: ["nep", "savas-komunizmi"],
    });

    add({
        id: "kronstadt-ayaklanmasi",
        title: "Kronstadt Ayaklanması",
        sub: "Baltık donanma üssü, Mart 1921",
        aka: ["Kronstadt", "Kronştad İsyanı"],
        info: [
            ["Tarih", "1 – 18 Mart 1921"],
            ["Yer", "Kronstadt, Kotlin Adası"],
            ["Önder", "Stepan Petriçenko"],
            ["Slogan", "“Partisiz, özgür sovyetler”"],
            ["Sonuç", "Kızıl Ordu tarafından bastırıldı"],
        ],
        lead: `**Kronstadt Ayaklanması**, 1917'de devrimin en ateşli destekçileri olan Kronstadt denizcilerinin Mart 1921'de Bolşevik yönetimine karşı isyanıdır. Denizciler özgür seçilmiş [[sovyetler|sovyetler]] istedi; ayaklanma Finlandiya Körfezi'nin buzları üzerinden yapılan kanlı bir saldırıyla ezildi.`,
        sections: [
            ["Talepler", `Şubat 1921'de Petrograd işçileri, düşürülen ekmek karnesi yüzünden greve gitti. Onlara destek veren *Petropavlovsk* zırhlısının mürettebatı on beş maddelik bir karar aldı: gizli oyla yeni sovyet seçimleri, işçi ve köylülere söz ve basın özgürlüğü, sosyalist tutukluların serbest bırakılması, köylülere toprağını dilediğince işleme hakkı.`],
            ["Saldırı", `Yönetim isyanı Beyazların komplosu olarak sundu. [[lev-trocki|Troçki]] kayıtsız şartsız teslim istedi. 7 Mart'taki ilk saldırı başarısız oldu; 17 Mart'ta Tuhaçevski'nin beyaz pelerinli birlikleri buzdan geçerek kaleye girdi. Her iki taraftan binlerce kişi öldü; yaklaşık 8.000 isyancı Finlandiya'ya kaçtı, yakalananların yüzlercesi kurşuna dizildi.`],
            ["Etkisi", `Ayaklanma, Komünist Partisi'nin Onuncu Kongresi'yle aynı günlere rastladı. Lenin olayın gerçeği şimşek gibi aydınlattığını söyledi. Kongre bir yandan [[nep|NEP]]'i kabul etti, öte yandan parti içi hizipleri yasakladı. Kronstadt, solun pek çok kesimi için devrimin kendi ilkelerinden kopuşunun simgesi hâline geldi.`],
        ],
        see: ["nep", "sovyetler", "tambov-ayaklanmasi"],
    });

    add({
        id: "1921-kitligi",
        title: "1921–1922 Kıtlığı",
        sub: "Volga bölgesi",
        aka: ["Volga Kıtlığı", "Rusya kıtlığı"],
        info: [
            ["Tarih", "1921 – 1922"],
            ["Bölge", "Volga ve Ural havzaları, güney Ukrayna, Kırım"],
            ["Kayıplar", "Yaklaşık 5 milyon ölü"],
        ],
        lead: `**1921–1922 Kıtlığı**, iç savaşın sonunda özellikle Volga bölgesini vuran ve yaklaşık beş milyon kişinin ölümüne yol açan büyük açlıktır. Kuraklık, savaşın yıkımı ve [[savas-komunizmi|savaş komünizmi]] döneminde köylünün yedek tahılına el konması birlikte etkili oldu.`,
        sections: [
            ["Yardım çağrısı", `Temmuz 1921'de yazar [[maksim-gorki|Maksim Gorki]] dünyaya yardım çağrısı yaptı. Herbert Hoover'ın yönettiği Amerikan Yardım İdaresi (ARA), 1922 yazında günde yaklaşık on milyon kişiyi besledi. Kâşif Fridtjof Nansen de Avrupa'dan yardım örgütledi.`],
            ["Kilise mallarına el koyma", `Şubat 1922'de yönetim, açlara yardım gerekçesiyle kiliselerdeki değerli eşyaya el koydu. Şuya'da direnen halka ateş açıldı; [[vladimir-lenin|Lenin]] gizli bir mektupta bu fırsatın kilisenin gücünü kırmak için kullanılmasını istedi.`],
        ],
        see: ["savas-komunizmi", "nep"],
    });
})();
