/* Russian Revolution: concepts, parties and institutions. */
(function () {
    "use strict";
    const add = (a) => WIKI.add(Object.assign({ topic: "rus-devrimi", cat: "kavram" }, a));

    add({
        id: "carlik-rusyasi",
        title: "Çarlık Rusyası",
        sub: "Rus İmparatorluğu, 1721–1917",
        aka: ["Rus İmparatorluğu", "Otokrasi", "Romanov hanedanı", "Ohrana"],
        info: [
            ["Dönem", "1721 – 1917 (Romanov hanedanı 1613'ten itibaren)"],
            ["Başkent", "[[petrograd|St. Petersburg]]"],
            ["Nüfus", "Yaklaşık 125 milyon (1897 sayımı)"],
            ["Yönetim", "Otokrasi; 1906'dan sonra [[duma|Duma]]'lı monarşi"],
            ["Son hükümdar", "[[ii-nikolay|II. Nikolay]]"],
        ],
        lead: `**Çarlık Rusyası**, XX. yüzyılın başında Polonya'dan Pasifik'e uzanan, yüzden fazla halkı barındıran ve çarın mutlak yetkisiyle yönetilen imparatorluktur. Güçlü görünen dış yüzünün altında köylü yoksulluğu, hızlı sanayileşme ve ulusal sorunlar birikmişti.`,
        sections: [
            ["Otokrasi", `1906'ya kadar çarın yetkisini sınırlayan ne anayasa ne parlamento vardı. Resmî ideoloji üç sözcükle özetleniyordu: “Ortodoksluk, otokrasi, halkçılık.” Siyasi muhalefeti gizli polis Ohrana izliyor, sürgün cezası için mahkeme kararı gerekmiyordu.`],
            ["Toplum", `1897 sayımında halkın yaklaşık yüzde 77'si köylü, ancak beşte biri okuryazardı. [[serfligin-kaldirilmasi|1861 reformu]] köylüyü özgürleştirmiş ama topraksız bırakmıştı. Zümre düzeni, Fransa'daki [[uc-zumre|Eski Rejim zümrelerini]] andıracak biçimde kâğıt üzerinde 1917'ye kadar sürdü.`],
            ["Sanayileşme", `Maliye bakanı Sergey Witte'nin 1890'lardaki politikası yabancı sermaye, altın standardı ve Trans-Sibirya demiryoluyla hızlı büyüme sağladı. İşçi sayısı azdı ama dev fabrikalarda toplanmıştı; bu da örgütlenmelerini kolaylaştırdı.`],
            ["Halklar", `Ruslar nüfusun yarısından azdı. III. Aleksandr'la hızlanan Ruslaştırma politikası Polonyalı, Ukraynalı, Finli, Baltıklı, Kafkasyalı ve Türk-Müslüman halklar arasında tepki doğurdu. Yahudiler, yerleşim kısıtlamaları ve pogromlarla karşı karşıyaydı.`],
        ],
        see: ["ii-nikolay", "1905-devrimi", "eski-rejim"],
    });

    add({
        id: "marksizm",
        title: "Marksizm",
        sub: "Sınıf mücadelesi ve sosyalizm kuramı",
        aka: ["Komünizm", "Sosyalizm", "Proletarya diktatörlüğü", "Leninizm"],
        info: [
            ["Kurucuları", "[[karl-marx|Karl Marx]], Friedrich Engels"],
            ["Temel metin", "[[komunist-manifesto|*Komünist Manifesto*]] (1848)"],
            ["Rusya'ya taşıyan", "[[georgi-plehanov|Georgi Plehanov]]"],
        ],
        lead: `**Marksizm**, [[karl-marx|Karl Marx]] ve Friedrich Engels'in geliştirdiği, tarihi sınıflar arası mücadeleyle açıklayan ve kapitalizmin yerini sınıfsız bir topluma bırakacağını öngören düşünce sistemidir. Rusya'da hem [[bolsevikler|Bolşeviklerin]] hem [[mensevikler|Menşeviklerin]] ortak kaynağıydı.`,
        sections: [
            ["Temel düşünceler", `- **Tarihsel maddecilik:** Toplumların siyaseti ve kültürü, üretim biçimine göre şekillenir.
- **Sınıf mücadelesi:** Üretim araçlarına sahip olanlarla emeğini satanlar arasındaki çatışma tarihin motorudur.
- **Artı değer:** Kâr, işçiye ödenmeyen emekten doğar.
- **Devrim:** Proletarya iktidarı alacak, bir geçiş döneminin ardından sınıflar ve devlet ortadan kalkacaktır.`],
            ["Rusya sorunu", `Kuram, devrimi sanayileşmiş ülkelerde bekliyordu; Rusya ise köylü ülkesiydi. [[mensevikler|Menşevikler]] önce uzun bir burjuva demokrasisi dönemi gerektiğini savundu. [[lev-trocki|Troçki]] “sürekli devrim”i, [[vladimir-lenin|Lenin]] ise işçi-köylü ittifakını ve Avrupa'da patlayacak devrimin desteğini öne çıkardı.`],
            ["Leninizm", `Lenin'in başlıca katkıları öncü parti, emperyalizmi kapitalizmin en yüksek aşaması sayan çözümleme ve proletarya diktatörlüğünün sovyetlere dayanmasıydı. Eleştirmenleri, sınıfın diktatörlüğünün pratikte partinin diktatörlüğüne dönüştüğünü söyledi. Rosa Luxemburg 1918'de özgürlüğün her zaman farklı düşünenin özgürlüğü olduğunu yazdı.`],
        ],
        see: ["karl-marx", "komunist-manifesto", "devlet-ve-devrim"],
    });

    add({
        id: "narodnikler",
        title: "Narodnikler",
        sub: "Rus halkçıları, 1860'lar–1880'ler",
        aka: ["Halkçılar", "Narodnaya Volya", "Halkın İradesi", "Halka doğru"],
        info: [
            ["Dönem", "1860'lar – 1880'ler"],
            ["Dayanak", "Köylülük ve köy topluluğu"],
            ["En bilinen örgüt", "Narodnaya Volya (1879)"],
        ],
        lead: `**Narodnikler**, Rusya'nın kapitalizmden geçmeden, köy topluluğuna dayanarak sosyalizme ulaşabileceğine inanan XIX. yüzyıl aydınlarıdır. Adları “halk” anlamındaki *narod* sözcüğünden gelir.`,
        sections: [
            ["Halka doğru", `1874 yazında binlerce öğrenci köylü giysileriyle köylere giderek halkı uyandırmak istedi. Köylüler çoğu kez onları kuşkuyla karşıladı, bazen de polise teslim etti. Yüzlercesi yargılandı.`],
            ["Teröre dönüş", `Hayal kırıklığı bir kesimi suikastlara yöneltti. Narodnaya Volya örgütü 13 Mart 1881'de Çar II. Aleksandr'ı St. Petersburg'da bombayla öldürdü. Beklenen devrim gelmedi; III. Aleksandr ağır bir baskı dönemi başlattı.`],
            ["Mirasçıları", `[[vladimir-lenin|Lenin]]'in ağabeyi bu gelenekten gelen bir grup içinde idam edildi. Hareketin mirasını 1900'lerin başında [[sosyalist-devrimciler|Sosyalist Devrimciler]] üstlendi. [[georgi-plehanov|Plehanov]] ise bu çizgiden koparak Marksizme geçti.`],
        ],
        see: ["sosyalist-devrimciler", "serfligin-kaldirilmasi"],
    });

    add({
        id: "bolsevikler",
        title: "Bolşevikler",
        sub: "Rus sosyal demokrasisinin radikal kanadı",
        aka: ["Bolşevik", "Bolşevik Parti", "Rusya Komünist Partisi", "RSDİP", "Bolşevizm"],
        info: [
            ["Doğuşu", "1903, RSDİP İkinci Kongresi"],
            ["Önder", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Yayın organı", "[[pravda|*Pravda*]]"],
            ["1918'den sonra", "Rusya Komünist Partisi (Bolşevik)"],
            ["Üye sayısı", "1917 başında yaklaşık 24 bin; sonbaharda 200 binin üzerinde"],
        ],
        lead: `**Bolşevikler**, Rusya Sosyal Demokrat İşçi Partisi'nin [[vladimir-lenin|Lenin]] önderliğindeki kanadı olarak doğan ve [[ekim-devrimi|Ekim Devrimi]]'yle iktidara gelen partidir. Adları “çoğunluk” anlamındaki *bolşinstvo* sözcüğünden gelir.`,
        sections: [
            ["Bölünme", `1903'te Brüksel'de başlayıp Londra'da süren kongrede Lenin ile [[yuliy-martov|Martov]] parti üyeliğinin tanımında ayrıştı. Martov üyelik oylamasını kazandı; ancak bazı delegelerin ayrılmasından sonra Lenin yönetim seçimlerinde çoğunluk sağladı ve taraftarlarına “çoğunluktakiler” dedi. İki kanat 1912'de kesin olarak ayrıldı.`],
            ["1917'de büyüme", `Şubat'ta önderlerinin çoğu sürgündeydi. [[nisan-tezleri|Nisan Tezleri]]'yle Geçici Hükümet'e uzlaşmaz muhalefeti seçtiler; hükümete katılan öteki sosyalistler yıprandıkça büyüdüler. “Barış, toprak, ekmek” ve “Bütün iktidar sovyetlere” sloganları asker ve işçilerin isteklerini özetliyordu. Parti 1917'de sanıldığı kadar tekdüze değildi; en kritik kararlar bile sert tartışmalarla alındı.`],
            ["Tek partiye doğru", `Mart 1918'de Komünist Partisi adını aldılar. İç savaş sırasında öteki partiler aşama aşama yasaklandı, 1921'de parti içi hizipler de kaldırıldı. Sovyetler zamanla partinin kararlarını onaylayan kurumlara dönüştü.`],
        ],
        see: ["mensevikler", "vladimir-lenin", "ne-yapmali", "jakobenler"],
    });

    add({
        id: "mensevikler",
        title: "Menşevikler",
        sub: "Rus sosyal demokrasisinin ılımlı kanadı",
        aka: ["Menşevik"],
        info: [
            ["Doğuşu", "1903"],
            ["Önderler", "[[yuliy-martov|Martov]], Fyodor Dan, İrakli Tsereteli"],
            ["Tabanı", "Vasıflı işçiler, sendikalar; Gürcistan"],
        ],
        lead: `**Menşevikler**, Rusya Sosyal Demokrat İşçi Partisi'nin [[bolsevikler|Bolşeviklere]] karşı çıkan ılımlı kanadıdır. Rusya'nın sosyalizmden önce demokratik ve kapitalist bir gelişme döneminden geçmesi gerektiğini savundular.`,
        sections: [
            ["Program", `Batı Avrupa'daki sosyal demokrat partiler gibi geniş üyeli, açık bir işçi partisi istediler. [[georgi-plehanov|Plehanov]]'un aşamalı devrim görüşüne bağlıydılar: burjuva devriminde iktidar burjuvazinin işiydi, sosyalistlere düşen onu denetlemekti.`],
            ["1917 ikilemi", `[[petrograd-sovyeti|Petrograd Sovyeti]]'ne başlangıçta [[sosyalist-devrimciler|SR]]'lerle birlikte yön verdiler, ama iktidarı almayı reddettiler. Mayıs'ta hükümete girmeleri, savaşın sorumluluğunu da üstlenmeleri demekti; işçi desteğini hızla kaybettiler. Kurucu Meclis seçimlerinde yüzde 3 kadar oy aldılar.`],
            ["Sonu", `Gürcistan'da 1918–1921 arasında bağımsız bir Menşevik cumhuriyet kurdular; Kızıl Ordu buna son verdi. Rusya'da 1920'lerin başında tümüyle yasaklandılar ve önderleri sürgüne gitti.`],
        ],
        see: ["yuliy-martov", "bolsevikler", "jirondenler"],
    });

    add({
        id: "sosyalist-devrimciler",
        title: "Sosyalist Devrimciler",
        sub: "Köylülerin partisi (SR)",
        aka: ["SR", "Eser", "Sol SR", "Viktor Çernov"],
        info: [
            ["Kuruluş", "1901–1902"],
            ["Önder", "Viktor Çernov"],
            ["Tabanı", "Köylüler"],
            ["1917 seçimi", "En çok oyu alan parti"],
        ],
        lead: `**Sosyalist Devrimciler** (kısaca SR'ler), [[narodnikler|Narodnik]] geleneğini sürdüren ve toprağın köylülere eşit dağıtılmasını savunan partidir. 1917'nin en büyük partisiydi, ancak içindeki bölünme ve kararsızlık yüzünden bu gücü iktidara dönüştüremedi.`,
        sections: [
            ["Program ve terör", `Toprağın özel mülkiyetten çıkarılıp onu işleyenlere verilmesini istediler. Partinin gizli Savaş Örgütü, 1902–1905 arasında iki içişleri bakanını (Sipyagin ve Pleve) ve Grandük Sergey'i öldürdü. Örgütün yöneticisi Yevno Azef'in 1908'de polis ajanı olduğunun ortaya çıkması büyük bir skandal yarattı.`],
            ["1917", `Hükümete girdiler; Çernov tarım bakanı oldu. Ama toprak dağıtımını [[rus-kurucu-meclisi|Kurucu Meclis]]'e bıraktıkları için sabırsız köylüler kendi başlarına harekete geçti. Sonbaharda sol kanat ayrıldı ve Ekim'i destekledi. Lenin'in [[toprak-kararnamesi|Toprak Kararnamesi]] büyük ölçüde SR programından alınmıştı.`],
            ["Sonu", `Sol SR'ler Aralık 1917'de hükümete katıldı, [[brest-litovsk-antlasmasi|Brest-Litovsk]] yüzünden Mart'ta çekildi ve Temmuz 1918'de ayaklandı. Sağ SR'ler Samara'da Bolşevik karşıtı bir hükümet kurdu. Parti önderleri 1922'de Moskova'da büyük bir davada yargılandı.`],
        ],
        see: ["mariya-spiridonova", "narodnikler", "rus-kurucu-meclisi"],
    });

    add({
        id: "kadetler",
        title: "Kadetler",
        sub: "Anayasal Demokrat Parti",
        aka: ["Anayasal Demokratlar", "Kadet Partisi"],
        info: [
            ["Kuruluş", "Ekim 1905"],
            ["Önder", "[[pavel-milyukov|Pavel Milyukov]]"],
            ["Çizgi", "Liberal, parlamenter"],
        ],
        lead: `**Kadetler**, adını Anayasal Demokrat sözcüklerinin Rusça baş harflerinden (K-D) alan başlıca liberal partidir. Üniversite hocaları, avukatlar ve zemstvo çevrelerinden destek gördü; [[gecici-hukumet|ilk Geçici Hükümet]]'in ağırlıklı gücüydü.`,
        sections: [
            ["Program ve gelişme", `Batı tipi parlamenter yönetim, medeni haklar ve bedeli ödenen bir toprak reformu istediler. Birinci [[duma|Duma]]'nın en büyük grubuydular; meclisin dağıtılmasını Vıborg Bildirisi'yle protesto edince önderleri seçilme hakkını yitirdi.`],
            ["1917 ve sonrası", `Savaşın zafere kadar sürmesini ve reformların seçime bırakılmasını istediler, giderek düzen partisi olarak sağa kaydılar. Kurucu Meclis seçimlerinde yüzde 5 kadar oy aldılar, ama büyük kentlerde ikinci oldular. 11 Aralık 1917'de “halk düşmanları partisi” ilan edilerek yasaklandılar.`],
        ],
        see: ["pavel-milyukov", "duma"],
    });

    add({
        id: "duma",
        title: "Devlet Duması",
        sub: "Çarlık Rusyası'nın parlamentosu, 1906–1917",
        aka: ["Duma", "Tauride Sarayı"],
        info: [
            ["Kuruluş", "[[ekim-bildirgesi|Ekim Bildirgesi]], 1905"],
            ["İlk oturum", "10 Mayıs 1906"],
            ["Yer", "Tauride Sarayı, [[petrograd|St. Petersburg]]"],
            ["Dönemler", "I (1906), II (1907), III (1907–1912), IV (1912–1917)"],
        ],
        lead: `**Devlet Duması**, [[1905-devrimi|1905 Devrimi]]'nin baskısıyla kurulan Rusya'nın ilk seçilmiş parlamentosudur. Yetkileri sınırlıydı; buna karşın muhalefete kürsü oldu ve 1917'de [[gecici-hukumet|Geçici Hükümet]]'in çekirdeğini oluşturdu.`,
        sections: [
            ["Sınırlı yetkiler", `Mayıs 1906'da, açılıştan hemen önce ilan edilen Temel Yasalar çarın “en yüksek otokratik gücünü” korudu. Bakanlar Duma'ya değil çara karşı sorumluydu; çar yasaları veto edebilir, meclisi dağıtabilir, meclis kapalıyken kararname çıkarabilirdi.`],
            ["Dört Duma", `İlk iki Duma toprak reformu isteyen muhalif çoğunlukları yüzünden birkaç ay içinde dağıtıldı. [[pyotr-stolipin|Stolipin]]'in 1907'de değiştirdiği seçim yasası büyük mülk sahiplerini kayırdı; Üçüncü Duma bu sayede süresini tamamladı.`],
            ["Devrimde", `Savaş sırasında partilerin çoğu İlerici Blok'ta birleşip güven veren bir hükümet istedi. 12 Mart 1917'de dağıtılma kararına karşın milletvekilleri geçici bir komite kurdu. Başkan Mihail Rodzyanko, çarı uyaran telgraflarıyla tanınır.`],
        ],
        see: ["ekim-bildirgesi", "kadetler", "gecici-hukumet"],
    });

    add({
        id: "sovyetler",
        title: "Sovyetler",
        sub: "İşçi, asker ve köylü konseyleri",
        aka: ["Sovyet", "Şura", "İşçi konseyleri", "Bütün iktidar sovyetlere"],
        info: [
            ["Anlamı", "Rusça “konsey, danışma”"],
            ["İlk örnekler", "1905, İvanovo-Voznesensk ve St. Petersburg"],
            ["Temsil", "Fabrika ve birliklerden seçilen, geri çağrılabilen delegeler"],
        ],
        lead: `**Sovyetler**, 1905 ve 1917 devrimlerinde işçi, asker ve köylülerin kendi seçtikleri temsilcilerden oluşturduğu konseylerdir. Yeni devlete adını veren bu kurumlar, doğrudan demokrasi organları olarak doğdu, ancak zamanla [[bolsevikler|partinin]] denetimine girdi.`,
        sections: [
            ["Doğuşu", `1905'te grev komitelerinden türedi; en ünlüsü, elli gün kadar yaşayan ve [[lev-trocki|Troçki]]'nin sözcülüğünü yaptığı Petersburg Sovyeti'ydi. Mart 1917'de [[petrograd-sovyeti|Petrograd]]'da yeniden kuruldu; sonbahara kadar ülkede yüzlerce sovyet ortaya çıktı.`],
            ["Slogan ve iktidar", `“Bütün iktidar sovyetlere!” sloganı 1917'de farklı kesimlerce farklı anlaşıldı: çoğu işçi için bu, bütün sosyalist partilerin ortak yönetimiydi. Ekim'de iktidar İkinci Sovyetler Kongresi adına alındı; Temmuz 1918 anayasası Rusya'yı sovyetler cumhuriyeti olarak tanımladı.`],
            ["İçinin boşalması", `Muhalif partilerin dışlanması, iç savaş ve merkeziyetçilik sovyetleri biçimselleştirdi. [[kronstadt-ayaklanmasi|Kronstadt]] denizcileri 1921'de “partisiz sovyetler” isterken bu kaybı dile getiriyordu.`],
        ],
        see: ["petrograd-sovyeti", "ikili-iktidar", "paris-komunu"],
    });

    add({
        id: "petrograd-sovyeti",
        title: "Petrograd Sovyeti",
        sub: "İşçi ve Asker Temsilcileri Sovyeti, 1917",
        aka: ["Petersburg Sovyeti", "İşçi ve Asker Vekilleri Sovyeti"],
        info: [
            ["Kuruluş", "12 Mart 1917"],
            ["Yer", "Tauride Sarayı; Ağustos'tan sonra [[smolni-enstitusu|Smolni]]"],
            ["Başkanlar", "Nikolay Çheidze, [[lev-trocki|Lev Troçki]] (8 Ekim'den itibaren)"],
        ],
        lead: `**Petrograd Sovyeti**, [[subat-devrimi|Şubat Devrimi]] sırasında başkentin işçi ve askerlerinin kurduğu, 1917 boyunca Rusya'nın gerçek güç merkezlerinden biri olan konseydir.`,
        sections: [
            ["Koşullu destek", `Yaklaşık üç bin delegesinin çoğunluğu askerdi. [[mensevikler|Menşevik]] ve [[sosyalist-devrimciler|SR]] önderliği [[gecici-hukumet|Geçici Hükümet]]'i yalnızca devrimi ilerlettiği ölçüde desteklemeye karar verdi. [[1-numarali-emir|1 Numaralı Emir]] ve ilhaksız, tazminatsız barış çağrısı ilk önemli adımlarıydı.`],
            ["Bolşevik çoğunluk", `[[kornilov-olayi|Kornilov Olayı]]'ndan sonra çoğunluk değişti. Ekim başında Troçki, 1905'teki görevine benzer biçimde başkan seçildi. Sovyetin kurduğu [[askeri-devrimci-komite|Askerî Devrimci Komite]] ayaklanmanın karargâhı oldu.`],
        ],
        see: ["sovyetler", "ikili-iktidar"],
    });

    add({
        id: "gecici-hukumet",
        title: "Geçici Hükümet",
        sub: "Rusya, Mart–Kasım 1917",
        aka: ["Rusya Geçici Hükümeti", "Prens Lvov", "Provisional Government"],
        info: [
            ["Dönem", "15 Mart – 8 Kasım 1917"],
            ["Başbakanlar", "Prens Georgi Lvov, [[aleksandr-kerenski|Aleksandr Kerenski]]"],
            ["Merkez", "Mariya Sarayı, Temmuz'dan sonra [[kislik-saray|Kışlık Saray]]"],
            ["Sonu", "[[ekim-devrimi|Ekim Devrimi]]"],
        ],
        lead: `**Geçici Hükümet**, çarın devrilmesinden sonra Rusya'yı [[rus-kurucu-meclisi|Kurucu Meclis]] toplanana kadar yönetmek üzere kurulan hükümettir. Ülkeye geniş özgürlükler getirdi; ancak savaş, toprak ve ekmek sorunlarını çözemeden sekiz ayda devrildi.`,
        sections: [
            ["Özgürlükler", `Siyasi tutuklulara genel af, basın, söz ve toplanma özgürlüğü, din ve milliyete dayalı kısıtlamaların kaldırılması, idam cezasının kaldırılması ve kadınlara oy hakkı ilk aylarda geldi. Lenin bile Rusya'nın o sırada savaşan ülkeler içinde en özgür ülke olduğunu söyledi.`],
            ["Krizler", `- **Nisan krizi:** [[pavel-milyukov|Milyukov]]'un notası üzerine sosyalistlerin katıldığı koalisyon kuruldu.
- **Temmuz krizi:** [[kerenski-taarruzu|Taarruzun]] çöküşü, Ukrayna'ya özerklik tartışması ve [[temmuz-gunleri|Temmuz Günleri]]; Lvov yerini Kerenski'ye bıraktı.
- **Eylül krizi:** [[kornilov-olayi|Kornilov Olayı]] hükümeti dayanaksız bıraktı.`],
            ["Neden başarısız oldu?", `Seçilmemişti ve otoritesi sovyetin desteğine bağlıydı. Müttefiklere bağlı kalarak savaşı sürdürdü. Toprak reformunu ve seçimleri erteledikçe köylüler toprağa kendileri el koydu. Eski polis dağıldığı için kararlarını uygulatacak gücü de yoktu.`],
        ],
        see: ["ikili-iktidar", "aleksandr-kerenski", "ekim-devrimi"],
    });

    add({
        id: "ikili-iktidar",
        title: "İkili İktidar",
        sub: "Dvoyevlastiye, 1917",
        aka: ["Çifte iktidar", "Dual power"],
        info: [
            ["Dönem", "Mart – Temmuz 1917"],
            ["Taraflar", "[[gecici-hukumet|Geçici Hükümet]] ve [[petrograd-sovyeti|Petrograd Sovyeti]]"],
        ],
        lead: `**İkili iktidar**, [[subat-devrimi|Şubat Devrimi]]'nden sonra Rusya'da resmî yetkinin [[gecici-hukumet|Geçici Hükümet]]'te, kitlelere dayanan fiilî gücün ise [[petrograd-sovyeti|Petrograd Sovyeti]]'nde bulunduğu durumu anlatan terimdir.`,
        sections: [
            ["Nasıl işliyordu?", `Savaş bakanı Guçkov, Mart 1917'de hükümetin emirlerinin yalnızca sovyetin izin verdiği ölçüde uygulandığını; askerlerin, demiryollarının ve postanın sovyetin elinde olduğunu yazdı. Sovyet ise iktidarı üstlenmeye istekli değildi.`],
            ["Lenin'in yorumu", `[[vladimir-lenin|Lenin]] bunu kalıcı olamayacak bir geçiş hâli saydı: ya biri ya öteki kazanacaktı. [[nisan-tezleri|Nisan Tezleri]]'ndeki “Bütün iktidar sovyetlere” çizgisi bu çözümlemeye dayanıyordu. Kavram daha sonra siyaset biliminde başka devrimler için de kullanıldı.`],
        ],
        see: ["gecici-hukumet", "petrograd-sovyeti"],
    });

    add({
        id: "askeri-devrimci-komite",
        title: "Askerî Devrimci Komite",
        sub: "Ekim ayaklanmasının karargâhı",
        aka: ["Milrevkom", "VRK", "Kızıl Muhafızlar"],
        info: [
            ["Kuruluş", "Ekim 1917 sonu"],
            ["Bağlı olduğu kurum", "[[petrograd-sovyeti|Petrograd Sovyeti]]"],
            ["Karargâh", "[[smolni-enstitusu|Smolni]]"],
            ["Dağıtılması", "Aralık 1917"],
        ],
        lead: `**Askerî Devrimci Komite**, [[petrograd-sovyeti|Petrograd Sovyeti]]'nin başkenti Almanlara ve yeni bir darbeye karşı savunmak gerekçesiyle kurduğu, gerçekte [[ekim-devrimi|Ekim Devrimi]]'ni yöneten organdır.`,
        sections: [
            ["Garnizonu kazanmak", `[[bolsevikler|Bolşevikler]], Sol SR'ler ve anarşistlerden oluşuyordu; ilk başkanı genç Sol SR Pavel Lazimir'di. 3–4 Kasım'da kendi komiserlerini birliklere gönderdi ve onayı olmadan hiçbir emrin geçerli olmadığını duyurdu. Peter ve Pavel Kalesi, [[lev-trocki|Troçki]]'nin konuşmasından sonra komitenin yanına geçti; böylece iktidar daha tek kurşun atılmadan el değiştirmeye başladı.`],
            ["Kızıl Muhafızlar", `Komite, askerler ve Baltık denizcilerinin yanında fabrikalardaki silahlı işçi milislerine, Kızıl Muhafızlara dayandı. Petrograd'da sayıları 20–40 bin arasında tahmin edilir. 1918'de [[kizil-ordu|Kızıl Ordu]]'nun çekirdeğini oluşturdular. Komitenin güvenlik görevleri ise [[ceka|Çeka]]'ya geçti.`],
        ],
        see: ["ekim-devrimi", "kizil-ordu"],
    });

    add({
        id: "halk-komiserleri-konseyi",
        title: "Halk Komiserleri Konseyi",
        sub: "Sovnarkom, ilk Sovyet hükümeti",
        aka: ["Sovnarkom", "Halk komiseri"],
        info: [
            ["Kuruluş", "8 Kasım 1917"],
            ["Başkan", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Merkez", "[[smolni-enstitusu|Smolni]], Mart 1918'den sonra Moskova Kremlini"],
        ],
        lead: `**Halk Komiserleri Konseyi** (*Sovnarkom*), İkinci Sovyetler Kongresi'nin onayladığı ilk Sovyet hükümetidir. “Bakan” yerine “halk komiseri” unvanını, devrimci bulduğu için [[lev-trocki|Troçki]] önermişti.`,
        sections: [
            ["İlk kadro", `İlk hükümetin tüm üyeleri [[bolsevikler|Bolşevikti]]: [[vladimir-lenin|Lenin]] başkan, Troçki dışişleri, [[josef-stalin|Stalin]] milliyetler, Anatoli Lunaçarski eğitim, kısa süre sonra [[aleksandra-kollontay|Kollontay]] sosyal yardım komiseri oldu. Sol SR'ler Aralık 1917 – Mart 1918 arasında katıldı.`],
            ["İlk kararnameler", `- [[baris-kararnamesi|Barış]] ve [[toprak-kararnamesi|Toprak]] kararnameleri
- Sekiz saatlik işgünü ve fabrikalarda işçi denetimi
- [[halklarin-haklari-bildirgesi|Rusya Halklarının Hakları Bildirgesi]]
- Zümre ve unvanların kaldırılması, medeni nikâh ve kolay boşanma
- Bankaların devletleştirilmesi, dış borçların reddi
- Kilise ile devletin ayrılması ve [[eski-ve-yeni-takvim|takvim reformu]]

Kasım 1917'deki basın kararnamesi ise muhalif gazetelerin kapatılmasının yolunu açtı.`],
        ],
        see: ["ekim-devrimi", "vladimir-lenin"],
    });

    add({
        id: "rus-kurucu-meclisi",
        title: "Rus Kurucu Meclisi",
        sub: "Tek oturumluk parlamento, 18 Ocak 1918",
        aka: ["Kurucu Meclis", "Constituent Assembly"],
        info: [
            ["Seçim", "25 Kasım 1917'den itibaren"],
            ["Oturum", "18–19 Ocak 1918 (eski takvimle 5–6 Ocak)"],
            ["Yer", "Tauride Sarayı, [[petrograd|Petrograd]]"],
            ["Başkan", "Viktor Çernov"],
            ["Oylar", "SR'ler yaklaşık %40, Bolşevikler %24, Kadetler %5"],
        ],
        lead: `**Rus Kurucu Meclisi**, Rusya'nın genel ve eşit oyla seçilen ilk parlamentosudur. Bolşeviklerin azınlıkta kaldığı meclis yalnızca bir kez, on üç saat kadar toplandı ve [[vladimir-lenin|Lenin]]'in hükümetince dağıtıldı.`,
        sections: [
            ["Seçimler", `[[gecici-hukumet|Geçici Hükümet]]'in belirlediği seçim, Ekim'den sonra yapıldı. Kadınların da katıldığı oylamada 40 milyonu aşkın kişi oy kullandı. Köylülerin oyuyla [[sosyalist-devrimciler|SR'ler]] birinci oldu. [[bolsevikler|Bolşevikler]] ise Petrograd ve Moskova'da, Kuzey ve Batı cephelerindeki askerler arasında çoğunluğu aldı.`],
            ["Tek oturum", `18 Ocak'ta meclisi destekleyen göstericilere ateş açıldı, en az on kişi öldü. Meclis, Sovyet iktidarını tanıyan bildirgeyi reddedince Bolşevikler ve Sol SR'ler salonu terk etti. Sabaha karşı muhafız komutanı denizci Jeleznyakov, başkan Çernov'a “Muhafızlar yoruldu” diyerek salonun boşaltılmasını istedi. Ertesi gün kapılar kilitliydi.`],
            ["Tartışma", `Lenin sovyet demokrasisinin parlamentodan üstün olduğunu, üstelik SR listelerinin partinin bölünmesinden önce hazırlandığını savundu. Rosa Luxemburg gibi devrimciler bile yeni seçim yapılmamasını eleştirdi. Halkın tepkisi sınırlı kaldı, ancak olay barışçı bir çözüm yolunu kapatarak [[rus-ic-savasi|iç savaşı]] hızlandırdı.`],
        ],
        see: ["sosyalist-devrimciler", "rus-ic-savasi", "ulusal-konvansiyon"],
    });

    add({
        id: "ceka",
        title: "Çeka",
        sub: "İlk Sovyet gizli polisi, 1917–1922",
        aka: ["Cheka", "VÇK", "GPU", "KGB'nin öncülü"],
        info: [
            ["Kuruluş", "20 Aralık 1917"],
            ["Başkan", "[[feliks-dzerjinski|Feliks Dzerjinski]]"],
            ["Merkez", "Petrograd; sonra Lubyanka, Moskova"],
            ["Ardılları", "GPU, OGPU, NKVD, KGB"],
        ],
        lead: `**Çeka**, “karşıdevrim ve sabotajla mücadele” için kurulan Olağanüstü Komisyon'un Rusça kısaltmasıdır. Mahkeme kararı olmadan tutuklama ve infaz yetkisiyle [[kizil-teror|Kızıl Terör]]'ün başlıca aracı oldu.`,
        sections: [
            ["Büyümesi", `Memur grevlerine karşı küçük bir soruşturma komisyonu olarak başladı. 1918'den itibaren her ilde şubeleri kuruldu; iç savaşın sonunda, silahlı birlikleriyle birlikte 200 bin dolayında kişiyi istihdam ediyordu. Karaborsa, grev ve köylü isyanlarıyla da ilgilendi, ilk kampları yönetti.`],
            ["Mirası", `1922'de GPU adıyla yeniden düzenlendi. Çalışanlarına “çekist” denmesi KGB döneminde de, bugünkü Rus güvenlik servislerinde de sürdü; 20 Aralık hâlâ bu kurumların günü olarak kutlanır.`],
        ],
        see: ["feliks-dzerjinski", "kizil-teror", "devrimci-mahkeme"],
    });

    add({
        id: "kizil-ordu",
        title: "Kızıl Ordu",
        sub: "İşçi ve Köylü Kızıl Ordusu",
        aka: ["Red Army", "Tuhaçevski", "Budyonni"],
        info: [
            ["Kuruluş", "28 Ocak 1918 (kararname)"],
            ["Kurucu", "[[lev-trocki|Lev Troçki]]"],
            ["Güç", "1920'de yaklaşık 5 milyon kişi"],
            ["Simge", "Kızıl yıldız"],
        ],
        lead: `**Kızıl Ordu**, Sovyet Rusya'nın 1918'de kurduğu ve [[rus-ic-savasi|iç savaşı]] kazanan ordudur. Gönüllü işçi milislerinden yola çıktı, [[lev-trocki|Troçki]]'nin yönetiminde zorunlu askerliğe dayanan milyonluk bir güce dönüştü.`,
        sections: [
            ["Kuruluş ilkeleri", `İlk düşünce, subaylarını kendi seçen gönüllü bir devrim ordusuydu. Yenilgiler üzerine Troçki disiplini geri getirdi: seçimle gelen komutanlık kaldırıldı, zorunlu askerlik ve ölüm cezası uygulandı. On binlerce eski çarlık subayı “askerî uzman” olarak alındı; her birinin yanına siyasi komiser verildi, bazılarının aileleri rehin sayıldı.`],
            ["Firar sorunu", `Askerlerin çoğu köylüydü ve hasat zamanı köye dönüyordu; yalnızca 1919'da bir milyonu çok aşan firar kaydedildi. Beyazlar yaklaştığında ise toprağını kaybetmek istemeyen firarilerin çoğu geri dönüyordu.`],
            ["Okul olarak ordu", `Askerlere okuma yazma, siyaset ve hijyen öğretildi. İç savaşın ordusu, sonraki Sovyet yönetici kuşağını yetiştirdi. 23 Şubat, bugün de Rusya'da ordu günü olarak kutlanır.`],
        ],
        see: ["lev-trocki", "beyaz-ordu", "rus-ic-savasi"],
    });

    add({
        id: "beyaz-ordu",
        title: "Beyaz Ordu",
        sub: "Bolşevik karşıtı güçler",
        aka: ["Beyazlar", "Beyaz Ruslar", "Beyaz Muhafızlar", "Gönüllü Ordu"],
        info: [
            ["Dönem", "1917 – 1922"],
            ["Komutanlar", "[[lavr-kornilov|Kornilov]], [[anton-denikin|Denikin]], [[aleksandr-kolcak|Kolçak]], Yudeniç, [[pyotr-vrangel|Vrangel]]"],
            ["Slogan", "“Tek ve bölünmez Rusya”"],
        ],
        lead: `**Beyaz Ordu**, [[rus-ic-savasi|iç savaşta]] [[bolsevikler|Bolşeviklere]] karşı savaşan ve çoğunlukla eski çarlık subaylarınca yönetilen orduların ortak adıdır. Monarşistlerden liberallere uzanan bu koalisyonu birleştiren tek şey Bolşevik karşıtlığıydı.`,
        sections: [
            ["Kimlerden oluşuyordu?", `Çekirdeğini subaylar, askerî öğrenciler ve Don ile Kuban Kazakları oluşturdu. “Beyaz” adı, Fransız İhtilali'nde Bourbon kralcılarının rengini çağrıştırıyordu. Resmen monarşiyi geri getirmeyi savunmadılar; rejim kararını savaştan sonraya bıraktılar.`],
            ["Zayıflıkları", `Toprak ve milliyetler konusunda söz vermekten kaçınmaları köylüleri ve ulusal hareketleri uzaklaştırdı. Cepheleri birbirinden binlerce kilometre uzaktı. Yolsuzluk, yağma ve pogromlar ele geçirdikleri bölgelerde desteği eritti; Britanya ve Fransa'dan gelen yardım bunu telafi etmedi.`],
            ["Göç", `Yenilen Beyazlar İstanbul, Belgrad, Paris, Berlin ve Harbin'e dağıldı. Bir ila iki milyon kişilik Rus diasporası arasında Bunin, Rahmaninov, Stravinski ve Nabokov gibi isimler vardı.`],
        ],
        see: ["pyotr-vrangel", "kizil-ordu", "vendee-savasi"],
    });

    add({
        id: "savas-komunizmi",
        title: "Savaş Komünizmi",
        sub: "Ekonomi politikası, 1918–1921",
        aka: ["War communism", "Prodrazvyorstka", "Tahıl el koymaları"],
        info: [
            ["Dönem", "Yaz 1918 – Mart 1921"],
            ["Araçlar", "Tahıl el koyma, devletleştirme, karne"],
            ["Yerini alan", "[[nep|NEP]]"],
        ],
        lead: `**Savaş komünizmi**, Bolşevik yönetimin [[rus-ic-savasi|iç savaş]] sırasında uyguladığı, tahıla el koyma, sanayinin tümüyle devletleştirilmesi ve özel ticaretin yasaklanmasına dayanan ekonomi politikasıdır. Orduyu besledi, ama ekonomiyi ve köylüyle ilişkileri çökertti.`,
        sections: [
            ["Uygulama", `Kentlerden gönderilen silahlı müfrezeler köylünün “fazla” tahılına el koydu. Büyük, sonra küçük işletmeler devletleştirildi; ücretler ayni ödenmeye başladı, para neredeyse değersizleşti. Zorunlu çalışma getirildi, işçiler askerî disipline alındı. Dağıtım, toplumsal sınıfa göre belirlenen karnelerle yapılıyordu.`],
            ["Sonuçları", `Köylüler ekimi azalttı. Kentliler yiyecek için sırtlarında çuvalla kırsala giden “çuvalcılar”a ve karaborsaya bağımlı kaldı. Petrograd nüfusunun yaklaşık üçte ikisini yitirdi. [[1921-kitligi|1921 Kıtlığı]] milyonlarca can aldı.`],
            ["Zorunluluk mu, ideoloji mi?", `Adını sonradan [[vladimir-lenin|Lenin]] koydu ve onu savaşın dayattığı geçici bir önlem saydı. Oysa dönemin birçok Bolşeviği paranın kalkmasını komünizme doğrudan geçiş olarak alkışlamıştı. [[tambov-ayaklanmasi|Tambov]] ve [[kronstadt-ayaklanmasi|Kronstadt]] politikadan dönüşü kaçınılmaz kıldı.`],
        ],
        see: ["nep", "tambov-ayaklanmasi"],
    });

    add({
        id: "nep",
        title: "NEP",
        sub: "Yeni Ekonomi Politikası, 1921–1928",
        aka: ["Yeni Ekonomi Politikası", "New Economic Policy", "Nepmen"],
        info: [
            ["Kabulü", "Mart 1921, Onuncu Parti Kongresi"],
            ["Öneren", "[[vladimir-lenin|Lenin]]"],
            ["Sonu", "1928, Birinci Beş Yıllık Plan"],
        ],
        lead: `**NEP** (Yeni Ekonomi Politikası), Sovyet yönetiminin 1921'de [[savas-komunizmi|savaş komünizminden]] vazgeçerek küçük özel girişime ve piyasaya sınırlı izin vermesidir. Lenin bunu “geri çekilme” olarak tanımladı.`,
        sections: [
            ["Neler değişti?", `Tahıl el koymanın yerine önceden belirli bir ayni vergi getirildi; köylü kalan ürününü satabilecekti. Küçük işletmeler ve perakende ticaret serbest bırakıldı. Ağır sanayi, bankalar ve dış ticaret, yani ekonominin “hâkim tepeleri” devlette kaldı. 1922–1924'te altına dayalı *çervonets* ile para istikrara kavuştu.`],
            ["Toplum", `Üretim 1926–1927'de savaş öncesi düzeye yaklaştı. Zenginleşen tüccarlar “Nepmen” diye alaya alındı; birçok komünist devrimin ihanete uğradığını düşündü. Kültürde ise sinema, tasarım ve edebiyat için görece özgür, parlak bir dönem yaşandı.`],
            ["Siyasette sıkılaşma", `Ekonomik gevşemeyle birlikte hizip yasağı kabul edildi, öteki partiler tasfiye edildi. [[josef-stalin|Stalin]] 1928'den itibaren NEP'i terk ederek zorla kolektifleştirmeye yöneldi.`],
        ],
        see: ["savas-komunizmi", "kronstadt-ayaklanmasi", "sovyetler-birligi"],
    });

    add({
        id: "komintern",
        title: "Komintern",
        sub: "Komünist Enternasyonal, 1919–1943",
        aka: ["Üçüncü Enternasyonal", "Komünist Enternasyonal", "Bakü Kurultayı"],
        info: [
            ["Kuruluş", "2–6 Mart 1919, Moskova"],
            ["İlk başkan", "[[grigori-zinovyev|Grigori Zinovyev]]"],
            ["Dağıtılması", "1943"],
        ],
        lead: `**Komintern**, dünya devrimini örgütlemek amacıyla Moskova'da kurulan komünist partiler birliğidir. [[bolsevikler|Bolşevikler]], devrimlerinin ancak Avrupa'ya, özellikle Almanya'ya yayılırsa ayakta kalacağına inanıyordu.`,
        sections: [
            ["Dünya devrimi umudu", `1919'da Macaristan ve Bavyera'da kısa ömürlü sovyet cumhuriyetleri kuruldu; Berlin'deki Spartakist ayaklanması ezildi. 1920'deki ikinci kongre, katılacak partilere merkeziyetçi örgütlenmeyi dayatan 21 koşulu kabul etti ve sosyalist partileri dünya çapında böldü.`],
            ["Doğu politikası", `Eylül 1920'de Bakü'de toplanan Doğu Halkları Kurultayı'na, aralarında çok sayıda Türk'ün de bulunduğu yaklaşık 1.900 delege katıldı. Türkiye Komünist Partisi de aynı ay Bakü'de Mustafa Suphi önderliğinde kuruldu.`],
            ["Sonrası", `Devrim dalgası çekilince örgüt giderek Sovyet dış politikasının aracına dönüştü. [[josef-stalin|Stalin]], savaş müttefiklerine güvence vermek için 1943'te onu dağıttı.`],
        ],
        see: ["grigori-zinovyev", "polonya-sovyet-savasi"],
    });

    add({
        id: "sovyetler-birligi",
        title: "Sovyetler Birliği",
        sub: "SSCB, 1922–1991",
        aka: ["SSCB", "Sovyet Sosyalist Cumhuriyetler Birliği", "USSR", "Orak ve çekiç"],
        info: [
            ["Kuruluş", "30 Aralık 1922"],
            ["Dağılış", "26 Aralık 1991"],
            ["Başkent", "Moskova"],
            ["Kurucu cumhuriyetler", "Rusya, Ukrayna, Belarus, Transkafkasya"],
            ["Simge", "Orak ve çekiç, kızıl yıldız"],
        ],
        lead: `**Sovyetler Birliği**, [[rus-devrimi|Rus Devrimi]] ve [[rus-ic-savasi|iç savaşın]] sonunda dört Sovyet cumhuriyetinin birleşmesiyle 30 Aralık 1922'de kurulan devlettir. XX. yüzyılın iki süper gücünden biri oldu ve 1991'de dağıldı.`,
        sections: [
            ["Kuruluş tartışması", `[[josef-stalin|Stalin]], öteki cumhuriyetlerin özerk bölgeler olarak Rusya'ya katılmasını istedi. [[vladimir-lenin|Lenin]] “büyük Rus şovenizmi” diye eleştirdiği bu plana karşı, ayrılma hakkı bulunan eşit cumhuriyetlerin birliğini kabul ettirdi. Gerçek güç ise merkezî Komünist Partisi'ndeydi. Anayasa 31 Ocak 1924'te onaylandı.`],
            ["Ulusal politika", `1920'lerde “yerlileştirme” politikasıyla yerel diller, okullar ve kadrolar desteklendi; Türk halklarının Latin alfabesine geçişi de bu dönemdedir. 1930'larda bu çizgi büyük ölçüde tersine çevrildi.`],
            ["Miras", `Kâğıt üzerinde tanınan ayrılma hakkı ve cumhuriyet sınırları, 1991'de birliğin hangi hatlar boyunca dağılacağını belirledi. Bugünkü on beş bağımsız devlet bu yapının mirasçısıdır.`],
        ],
        see: ["halklarin-haklari-bildirgesi", "nep", "josef-stalin"],
    });

    add({
        id: "rus-devriminde-kadinlar",
        title: "Rus Devrimi'nde Kadınlar",
        sub: "Grevlerden Jenotdel'e",
        aka: ["Kadınlar Günü", "8 Mart", "Jenotdel", "Kadın taburu", "Bochkareva"],
        info: [
            ["Oy hakkı", "Yaz 1917"],
            ["Önde gelenler", "[[aleksandra-kollontay|Kollontay]], [[nadejda-krupskaya|Krupskaya]], [[mariya-spiridonova|Spiridonova]], İnessa Armand"],
            ["Kurum", "Jenotdel (1919–1930)"],
        ],
        lead: `**Rus Devrimi'nde kadınlar**, yalnızca destekçi değil, başlatıcı güçtü: [[subat-devrimi|Şubat Devrimi]] 8 Mart 1917'de kadın dokuma işçilerinin greviyle başladı. Devrim, dönemin en ileri kadın hakları yasalarından bazılarını getirdi; uygulamada ise bu kazanımların çoğu sınırlı kaldı.`,
        sections: [
            ["Ekmek ve oy", `Savaş, milyonlarca erkeği cepheye götürünce kadınlar sanayi işçilerinin yaklaşık yüzde 40'ını oluşturdu ve ekmek kuyruklarının yükünü taşıdı. 1 Nisan 1917'de on binlerce kadın Petrograd'da oy hakkı için yürüdü; yaz aylarında bu hak yasalaştı. Rusya, kadınlara ulusal seçimlerde oy hakkı tanıyan ilk büyük devletlerden oldu.`],
            ["Kadın taburları", `Mariya Boçkaryova'nın kurduğu “ölüm taburu” 1917'de cephede savaştı. Başka bir kadın taburunun bir bölüğü Ekim gecesi [[kislik-saray|Kışlık Saray]]'ın savunucuları arasındaydı.`],
            ["Yasalar ve gerçeklik", `1918 Aile Yasası medeni nikâhı, eşit hakları ve kolay boşanmayı getirdi; 1920'de Rusya kürtajı isteğe bağlı olarak yasallaştıran ilk modern devlet oldu. Jenotdel okuma yazma kursları, kreşler ve ortak yemekhaneler örgütledi. Kaynak yokluğu ve erkek direnci bu planları kısıtladı. 1930'da bölüm kapatıldı, 1936'da kürtaj yeniden yasaklandı.`],
            ["8 Mart'ın tarihi", `Uluslararası Kadınlar Günü'nün 8 Mart'ta yerleşmesinde 1917 grevinin anısı belirleyici oldu.`],
        ],
        see: ["aleksandra-kollontay", "subat-devrimi", "kadin-ve-kadin-yurttas-haklari-bildirgesi"],
    });

    add({
        id: "eski-ve-yeni-takvim",
        title: "Eski ve Yeni Takvim",
        sub: "Ekim Devrimi neden Kasım'da kutlanır?",
        aka: ["Jülyen takvimi", "Gregoryen takvim", "Eski usul tarih"],
        info: [
            ["Fark", "XX. yüzyılda 13 gün (XIX. yüzyılda 12)"],
            ["Reform", "31 Ocak 1918'in ertesi günü 14 Şubat 1918 oldu"],
        ],
        lead: `**Eski ve yeni takvim** ayrımı, Rusya'nın 1918'e kadar Jülyen, Avrupa'nın çoğunun ise Gregoryen takvimi kullanmasından doğar. XX. yüzyılda aradaki fark 13 gündü; bu yüzden [[subat-devrimi|Şubat Devrimi]] bugünkü takvimle Mart'a, [[ekim-devrimi|Ekim Devrimi]] Kasım'a düşer.`,
        sections: [
            ["Reform", `[[halk-komiserleri-konseyi|Halk Komiserleri Konseyi]] 1918 başında “bütün kültürlü uluslarla aynı zaman hesabını kullanmak” için takvimi değiştirdi. 31 Ocak 1918 Çarşamba gününün ertesi 14 Şubat Perşembe oldu. Rus Ortodoks Kilisesi ise eski takvimi korudu; Noel bu yüzden 7 Ocak'ta kutlanır.`],
            ["Bu ansiklopedide", `Rus Devrimi makalelerinde ve kronolojide tarihler yeni takvime göredir; önemli olaylarda eski tarih parantez içinde verilir. Örnek: 7 Kasım 1917 (25 Ekim).`],
        ],
        see: ["devrim-takvimi", "ekim-devrimi"],
    });
})();
