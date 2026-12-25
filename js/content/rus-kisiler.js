/* Russian Revolution: people. */
(function () {
    "use strict";
    const add = (a) => WIKI.add(Object.assign({ topic: "rus-devrimi", cat: "kisi" }, a));

    add({
        id: "ii-nikolay",
        title: "II. Nikolay",
        sub: "Son Rus çarı (1894–1917)",
        aka: ["Nikolay Romanov", "Çar Nikola", "Nicholas II", "2. Nikolay"],
        info: [
            ["Doğum", "18 Mayıs 1868, Tsarskoye Selo"],
            ["Ölüm", "17 Temmuz 1918, Yekaterinburg"],
            ["Hükümdarlık", "1 Kasım 1894 – 15 Mart 1917"],
            ["Hanedan", "Romanov"],
            ["Eşi", "[[aleksandra-fyodorovna|Aleksandra Fyodorovna]]"],
            ["Çocukları", "Olga, Tatyana, Mariya, Anastasiya, Aleksey"],
        ],
        lead: `**II. Nikolay** (1868–1918), Rusya'nın son çarıdır. Otokrasiyi kutsal bir görev sayarak korumaya çalıştı; [[1905-devrimi|1905 Devrimi]]'nde ödün vermek zorunda kaldı, [[subat-devrimi|Şubat Devrimi]]'nde tahttan çekildi ve 1918'de [[romanovlarin-oldurulmesi|ailesiyle birlikte öldürüldü]].`,
        sections: [
            ["Tahta çıkışı", `Babası III. Aleksandr'ın beklenmedik ölümüyle 26 yaşında, hazırlıksız çar oldu. 1895'te temsilî yönetim umutlarını “anlamsız hayaller” diye geri çevirdi. Mayıs 1896'da taç giyme şenliklerinde Hodinka meydanındaki izdihamda binden fazla kişi öldü; çarın o akşam baloya katılması kötü bir işaret sayıldı.`],
            ["Hükümdarlığı", `Nazik, ailesine düşkün ve kararsız bir insandı; güçlü bakanlardan hoşlanmazdı. Japonya'yla savaş ve [[kanli-pazar|Kanlı Pazar]] ona “Kanlı Nikolay” lakabını getirdi. [[ekim-bildirgesi|Ekim Bildirgesi]]'ni istemeyerek imzaladı ve [[duma|Duma]]'yı iki kez erken dağıttı. Oğlu Aleksey'in hemofili hastası olması aileyi [[grigori-rasputin|Rasputin]]'e bağladı.`],
            ["Savaş ve düşüş", `1915'te başkomutanlığı üstlenmesi onu her yenilginin sorumlusu yaptı. Mart 1917'de generallerinin tavsiyesiyle Pskov'da bir tren vagonunda tahttan çekildi. O gece günlüğüne, çevresinde “ihanet, korkaklık ve aldatma” olduğunu yazdı. Britanya'nın sığınma önerisi, Kral V. George'un çekincesiyle geri alındı.`],
        ],
        see: ["romanovlarin-oldurulmesi", "aleksandra-fyodorovna", "louis-xvi"],
    });

    add({
        id: "aleksandra-fyodorovna",
        title: "Aleksandra Fyodorovna",
        sub: "Son Rus imparatoriçesi",
        aka: ["Alix von Hessen", "Çariçe Aleksandra", "Alexandra"],
        info: [
            ["Doğum", "6 Haziran 1872, Darmstadt"],
            ["Ölüm", "17 Temmuz 1918, Yekaterinburg"],
            ["Eşi", "[[ii-nikolay|II. Nikolay]]"],
            ["Büyükannesi", "Britanya Kraliçesi Victoria"],
        ],
        lead: `**Aleksandra Fyodorovna** (1872–1918), Hessen prensesi olarak doğan son Rus imparatoriçesidir. Oğlunun hastalığı yüzünden [[grigori-rasputin|Rasputin]]'e bağlanması ve savaş yıllarında hükümet işlerine karışması, monarşinin saygınlığını büyük ölçüde zedeledi.`,
        sections: [
            ["Aile ve hemofili", `Kraliçe Victoria'nın torunu olan Alix, 1894'te Nikolay'la evlenip Ortodoks oldu. Dört kızdan sonra 1904'te doğan veliaht Aleksey'de hemofili ortaya çıktı. Hastalık devlet sırrı gibi saklandı; bu yüzden halk Rasputin'in saraydaki yerini anlayamadı.`],
            ["Savaş yılları", `Çar 1915'te cepheye gidince imparatoriçe bakan atamalarında söz sahibi oldu. Mektuplarında eşine Büyük Petro ve Korkunç İvan gibi olmasını öğütledi. Kızlarıyla hemşirelik yapmasına karşın Alman kökeni yüzünden casuslukla suçlandı; bu iddia asılsızdı.`],
            ["Karşılaştırma", `Yabancı kökenli, savurganlık ve ihanetle suçlanan bir kraliçe olarak sık sık [[marie-antoinette|Marie-Antoinette]] ile karşılaştırılır.`],
        ],
        see: ["grigori-rasputin", "romanovlarin-oldurulmesi"],
    });

    add({
        id: "grigori-rasputin",
        title: "Grigori Rasputin",
        sub: "Sibiryalı gezgin din adamı, sarayın gözdesi",
        aka: ["Rasputin", "Yusupov"],
        info: [
            ["Doğum", "21 Ocak 1869, Pokrovskoye"],
            ["Ölüm", "30 Aralık 1916, [[petrograd|Petrograd]] (cinayet)"],
            ["Bilinen yönü", "Çar ailesi üzerindeki etkisi"],
        ],
        lead: `**Grigori Rasputin** (1869–1916), köylü kökenli bir gezgin din adamıdır. Veliaht Aleksey'in kanamalarını yatıştırdığına inanılması sayesinde çar ailesinin güvenini kazandı. Etrafındaki skandallar Romanovların itibarını yıktı; soylular tarafından öldürülmesinden on hafta sonra [[subat-devrimi|çarlık devrildi]].`,
        sections: [
            ["Saraya girişi", `1905'te çar ailesiyle tanıştırıldı. Kilisede hiçbir resmî görevi yoktu. 1912'de Aleksey ölümün eşiğindeyken gönderdiği telgrafın ardından çocuğun iyileşmesi, [[aleksandra-fyodorovna|Aleksandra]]'yı onun Tanrı tarafından gönderildiğine kesin olarak inandırdı.`],
            ["Söylenti ve gerçek", `İçki âlemleri ve kadınlarla ilişkileri başkentin diline düştü. Savaş sırasında bazı atamalara etki etti; ancak imparatoriçenin sevgilisi ya da Alman ajanı olduğu söylentilerinin kanıtı yoktur. Siyasal etkisi çoğu kez abartılmıştır, ama halkın buna inanması yeterince yıkıcıydı.`],
            ["Cinayet", `Prens Feliks Yusupov, Grandük Dmitri Pavloviç ve milletvekili Purişkeviç onu Yusupov sarayına davet etti. Yusupov'un anılarındaki siyanürlü pastaların etki etmediği öyküsü efsaneye dönüştü. Otopsi, ölümün yakından ateşlenen bir kurşundan olduğunu gösterdi; cesedi Neva'nın bir kolundan çıkarıldı.`],
        ],
        see: ["aleksandra-fyodorovna", "ii-nikolay"],
    });

    add({
        id: "pyotr-stolipin",
        title: "Pyotr Stolipin",
        sub: "Başbakan ve reformcu (1906–1911)",
        aka: ["Stolipin", "Stolypin", "Stolipin Reformu"],
        info: [
            ["Doğum", "14 Nisan 1862, Dresden"],
            ["Ölüm", "18 Eylül 1911, Kiev (suikast)"],
            ["Görevi", "Rusya başbakanı, 1906–1911"],
        ],
        lead: `**Pyotr Stolipin** (1862–1911), [[1905-devrimi|1905 Devrimi]]'nin ardından Rusya'yı hem baskı hem reformla istikrara kavuşturmaya çalışan başbakandır. Toprak reformuyla mülk sahibi, düzene bağlı bir köylü sınıfı yaratmak istedi.`,
        quote: ["Sizin büyük sarsıntılara ihtiyacınız var; bizim ise büyük bir Rusya'ya ihtiyacımız var.", "İkinci Duma'da konuşma, 1907"],
        sections: [
            ["Baskı", `1906'da yazlığına düzenlenen bombalı saldırıda onlarca kişi öldü, çocukları yaralandı. Ardından kurduğu sahra mahkemeleri hızla idam kararları verdi; darağacındaki ilmeğe “Stolipin kravatı” dendi. 1907'de İkinci [[duma|Duma]]'yı dağıtıp seçim yasasını varlıklılar lehine değiştirdi.`],
            ["Toprak reformu", `Köylülere köy topluluğundan ayrılıp toprağını kişisel mülk edinme hakkı tanındı; “güçlü ve ayık” köylüye oynadığını söyledi. Milyonlarca kişi Sibirya'ya göçe özendirildi. Reform yirmi yıl barış istiyordu, ama o süre olmadı.`],
            ["Ölümü", `14 Eylül 1911'de Kiev operasında, çarın da bulunduğu bir gösteride, hem devrimcilerle hem gizli polisle ilişkisi olan Dmitri Bogrov tarafından vuruldu.`],
        ],
        see: ["serfligin-kaldirilmasi", "duma"],
    });

    add({
        id: "pavel-milyukov",
        title: "Pavel Milyukov",
        sub: "Tarihçi ve Kadet önderi",
        aka: ["Milyukov", "Miliukov"],
        info: [
            ["Doğum", "27 Ocak 1859, Moskova"],
            ["Ölüm", "31 Mart 1943, Aix-les-Bains"],
            ["Parti", "[[kadetler|Kadetler]]"],
            ["Görevi", "[[gecici-hukumet|Geçici Hükümet]] dışişleri bakanı"],
        ],
        lead: `**Pavel Milyukov** (1859–1943), Rus liberalizminin önde gelen siyasetçisi ve tarihçisidir. Duma'da çarlığı sarsan konuşmasıyla tanındı; dışişleri bakanı olarak savaşı sürdürme ısrarı ise [[gecici-hukumet|Geçici Hükümet]]'in ilk büyük krizine yol açtı.`,
        sections: [
            ["“Aptallık mı, ihanet mi?”", `14 Kasım 1916'da Duma kürsüsünden hükümetin yanlışlarını tek tek saydı ve her birinin ardından “Bu aptallık mı, yoksa ihanet mi?” diye sordu. Sansüre karşın elden ele dolaşan konuşma, devrimin habercisi sayıldı.`],
            ["Nisan krizi", `Bakan olarak müttefiklere, Rusya'nın savaş hedeflerine ve İstanbul ile Boğazlar üzerindeki isteklerine bağlı kaldığını bildiren nota gönderdi. “Boğazların Milyukov'u” diye alay edildi. Mayıs 1917 başında askerler ve işçiler sokağa çıktı; 15 Mayıs'ta istifa etti.`],
            ["Sürgün", `Ekim'den sonra Beyazları destekledi, ardından Paris'te göçmenlerin gazetesini yönetti. 1922'de Berlin'de kendisine yönelik suikastta, yazar Vladimir Nabokov'un babası onu korurken öldü.`],
        ],
        see: ["kadetler", "gecici-hukumet"],
    });

    add({
        id: "aleksandr-kerenski",
        title: "Aleksandr Kerenski",
        sub: "Geçici Hükümet'in başbakanı",
        aka: ["Kerenski", "Kerensky"],
        info: [
            ["Doğum", "4 Mayıs 1881, Simbirsk"],
            ["Ölüm", "11 Haziran 1970, New York"],
            ["Meslek", "Avukat, siyasetçi"],
            ["Görevleri", "Adalet bakanı, savaş bakanı, başbakan (Temmuz–Kasım 1917)"],
        ],
        lead: `**Aleksandr Kerenski** (1881–1970), 1917'de hem [[gecici-hukumet|Geçici Hükümet]]'te hem [[petrograd-sovyeti|Petrograd Sovyeti]]'nde yer alan ve yazın başbakan olan ılımlı sosyalist siyasetçidir. Savaşı sürdürme kararı ve sağla sol arasında sıkışması sonunu getirdi; [[ekim-devrimi|Ekim Devrimi]]'yle devrildi.`,
        sections: [
            ["Yükselişi", `Simbirsk'te doğdu; babası, [[vladimir-lenin|Lenin]]'in okuduğu lisenin müdürüydü. Siyasi davalarda avukatlık yaparak ün kazandı ve Dördüncü [[duma|Duma]]'ya seçildi. [[subat-devrimi|Şubat Devrimi]]'nin coşkulu hatibi olarak adalet bakanı oldu, ölüm cezasını kaldıran hükümette yer aldı.`],
            ["Başbakanlığı", `Savaş bakanıyken başlattığı [[kerenski-taarruzu|taarruz]] bozgunla bitti. [[temmuz-gunleri|Temmuz Günleri]]'nden sonra başbakan oldu ve Kışlık Saray'a yerleşti. [[kornilov-olayi|Kornilov Olayı]]'nda sovyetlere dayanmak zorunda kalınca iki tarafı da kaybetti. 14 Eylül'de Rusya'yı cumhuriyet ilan etti.`],
            ["Sürgün", `7 Kasım'da kentten ayrıldı; kadın kılığında kaçtığı söylentisi Bolşevik propagandasıdır. Fransa'da ve ABD'de yaşadı, anılarını yazdı ve üniversitede ders verdi. 1917'nin başrol oyuncularından en uzun yaşayanlardan biri oldu.`],
        ],
        see: ["gecici-hukumet", "kornilov-olayi"],
    });

    add({
        id: "lavr-kornilov",
        title: "Lavr Kornilov",
        sub: "General, Beyaz hareketin kurucularından",
        aka: ["Kornilov", "General Kornilov"],
        info: [
            ["Doğum", "30 Ağustos 1870, Ust-Kamenogorsk"],
            ["Ölüm", "13 Nisan 1918, Yekaterinodar yakını"],
            ["Görevi", "Başkomutan (Temmuz–Eylül 1917)"],
        ],
        lead: `**Lavr Kornilov** (1870–1918), Kazak kökenli Rus generalidir. Başkomutanken Petrograd'a asker göndererek [[kornilov-olayi|Kornilov Olayı]]'na yol açtı, ardından Gönüllü Ordu'nun ilk komutanı olarak [[beyaz-ordu|Beyaz hareketi]] başlattı.`,
        sections: [
            ["Askerlik yaşamı", `Orta Asya'da keşif görevleri yaptı, birkaç doğu dili öğrendi. 1915'te Avusturyalılara esir düştü ve ertesi yıl kaçarak ulusal kahraman oldu. General Alekseyev onun için “aslan yürekli, koyun beyinli” demişti.`],
            ["Buz Yürüyüşü", `Hapisten çıkıp Don bölgesine geçti. Şubat 1918'de birkaç bin gönüllüyle kışın ortasında Kuban'a yaptığı “Buz Yürüyüşü” Beyazların kuruluş efsanesi oldu. Yekaterinodar kuşatmasında karargâhına düşen bir top mermisiyle öldü; yerine [[anton-denikin|Denikin]] geçti.`],
        ],
        see: ["kornilov-olayi", "beyaz-ordu"],
    });

    add({
        id: "vladimir-lenin",
        title: "Vladimir Lenin",
        sub: "Bolşeviklerin önderi, Sovyet devletinin kurucusu",
        aka: ["Lenin", "Vladimir İlyiç Ulyanov", "Ulyanov", "Leninizm"],
        info: [
            ["Doğum", "22 Nisan 1870, Simbirsk"],
            ["Ölüm", "21 Ocak 1924, Gorki"],
            ["Asıl adı", "Vladimir İlyiç Ulyanov"],
            ["Eşi", "[[nadejda-krupskaya|Nadejda Krupskaya]]"],
            ["Görevi", "[[halk-komiserleri-konseyi|Halk Komiserleri Konseyi]] başkanı (1917–1924)"],
            ["Başlıca eserleri", "[[ne-yapmali|*Ne Yapmalı?*]], *Emperyalizm*, [[devlet-ve-devrim|*Devlet ve Devrim*]]"],
        ],
        lead: `**Vladimir Lenin** (1870–1924), [[bolsevikler|Bolşeviklerin]] önderi, [[ekim-devrimi|Ekim Devrimi]]'nin baş mimarı ve Sovyet devletinin ilk hükümet başkanıdır. [[marksizm|Marksizmi]] Rusya koşullarına uyarlayan öncü parti kuramı, XX. yüzyıl komünizminin temelini oluşturdu.`,
        sections: [
            ["Gençliği", `Bir okul müfettişinin oğlu olarak Simbirsk'te doğdu. Ağabeyi Aleksandr, çara suikast hazırlığı nedeniyle 1887'de asıldı; bu olay ailesinin yaşamını değiştirdi. Aynı yıl Kazan Üniversitesi'nden atıldı, hukuk sınavlarını dışarıdan verdi. 1895'te tutuklandı, 1897–1900 arasında Sibirya'da sürgünde kaldı.`],
            ["Parti kurucusu", `Yurtdışında *İskra* gazetesini çıkaranlar arasındaydı. 1902'deki [[ne-yapmali|*Ne Yapmalı?*]] kitabında meslekten devrimcilerden oluşan disiplinli bir parti önerdi. 1903 kongresinde üyelik tanımı tartışması partiyi Bolşevikler ve [[mensevikler|Menşevikler]] olarak böldü. 1917'ye kadarki yılların çoğunu Münih, Londra, Cenevre, Paris, Krakov ve Zürih'te geçirdi.`],
            ["1917", `Alman yönetiminin izniyle “mühürlü tren”le Almanya'dan geçip 16 Nisan 1917'de Petrograd'a ulaştı ve [[nisan-tezleri|Nisan Tezleri]]'ni açıkladı. [[temmuz-gunleri|Temmuz Günleri]]'nden sonra saklandı; sonbaharda ısrarlı mektuplarıyla partisini ayaklanmaya ikna etti.`],
            ["İktidarda", `[[brest-litovsk-antlasmasi|Brest-Litovsk]] barışını istifa tehdidiyle kabul ettirdi. [[rus-kurucu-meclisi|Kurucu Meclis]]'in dağıtılmasını, [[ceka|Çeka]]'yı ve [[kizil-teror|Kızıl Terör]]'ü savundu; 1918'de bir suikastta ağır yaralandı. Ekonomi çökünce de geri adım atarak [[nep|NEP]]'i başlattı.`],
            ["Son yılları ve “vasiyeti”", `Mayıs 1922'den itibaren geçirdiği felçler onu siyasetten kopardı. Aralık 1922 – Ocak 1923'te yazdırdığı notlarda önde gelen yöneticileri değerlendirdi, [[josef-stalin|Stalin]]'in fazla kaba olduğunu belirterek genel sekreterlikten alınmasını önerdi. Notlar parti kongresinin delegelerine okundu ama uygulanmadı. Ölümünden sonra, Krupskaya'nın itirazına karşın naaşı mumyalanarak Kızıl Meydan'daki mozoleye kondu; [[petrograd|Petrograd]] Leningrad adını aldı.`],
            ["Değerlendirme", `Kimileri onu ezilenlerin kurtuluşu için savaşan büyük bir stratejist, kimileri tek parti diktatörlüğünün ve devlet terörünün kurucusu olarak görür. Çoğu tarihçi, iradesi olmasaydı Ekim'in o biçimde gerçekleşmeyeceğinde birleşir.`],
        ],
        see: ["bolsevikler", "nisan-tezleri", "lev-trocki", "josef-stalin"],
    });

    add({
        id: "nadejda-krupskaya",
        title: "Nadejda Krupskaya",
        sub: "Devrimci ve eğitimci",
        aka: ["Krupskaya"],
        info: [
            ["Doğum", "26 Şubat 1869, St. Petersburg"],
            ["Ölüm", "27 Şubat 1939, Moskova"],
            ["Eşi", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Görevi", "Eğitim halk komiseri yardımcısı"],
        ],
        lead: `**Nadejda Krupskaya** (1869–1939), Bolşevik partisinin yurtdışı örgütünü ayakta tutan devrimci ve Sovyet eğitim sisteminin kurucularından biridir. Aynı zamanda [[vladimir-lenin|Lenin]]'in eşi ve en yakın çalışma arkadaşıydı.`,
        sections: [
            ["Devrimci çalışma", `Pazar okullarında işçilere ders verirken Marksist çevrelere katıldı. 1898'de sürgündeki Lenin'in yanına gidip onunla evlendi. *İskra*'nın sekreteri olarak Rusya'daki gizli hücrelerle şifreli yazışmaları yürüttü.`],
            ["Devrimden sonra", `Yetişkinlerin okuryazarlığı ve kütüphaneler için çalıştı. 1922 sonunda [[josef-stalin|Stalin]]'in telefonda ona hakaret etmesi, Lenin'le Stalin arasındaki kopuşu derinleştirdi. Lenin'in ölümünden sonra anıtlar yerine kreş ve okul yapılmasını istedi. Bir süre muhalefeti destekledi, sonra sustu.`],
        ],
        see: ["vladimir-lenin", "rus-devriminde-kadinlar"],
    });

    add({
        id: "lev-trocki",
        title: "Lev Troçki",
        sub: "Ekim'in örgütleyicisi, Kızıl Ordu'nun kurucusu",
        aka: ["Troçki", "Trotsky", "Lev Davidoviç Bronştayn", "Sürekli devrim", "Büyükada"],
        info: [
            ["Doğum", "7 Kasım 1879, Yanovka (Ukrayna)"],
            ["Ölüm", "21 Ağustos 1940, Coyoacán, Meksika (suikast)"],
            ["Asıl adı", "Lev Davidoviç Bronştayn"],
            ["Görevleri", "[[petrograd-sovyeti|Petrograd Sovyeti]] başkanı; dışişleri, ardından savaş halk komiseri"],
        ],
        lead: `**Lev Troçki** (1879–1940), [[ekim-devrimi|Ekim Devrimi]]'nin örgütleyicisi ve [[kizil-ordu|Kızıl Ordu]]'nun kurucusudur. Lenin'in ölümünün ardından iktidar mücadelesini [[josef-stalin|Stalin]]'e kaybetti; sürgün yıllarının dördünü İstanbul'da Büyükada'da geçirdi ve Meksika'da bir Stalin ajanı tarafından öldürüldü.`,
        sections: [
            ["1905 ve sürgün", `Varlıklı bir Yahudi çiftçi ailesindendi. “Troçki” adını, sahte pasaportuna yazdığı bir gardiyandan aldı. 1905'te Petersburg Sovyeti'nin önderlerinden oldu. Bolşeviklerle [[mensevikler|Menşevikler]] arasında uzun süre bağımsız kaldı; geri kalmış bir ülkede burjuva devriminin durmadan sosyalist devrime büyüyeceğini savunan “sürekli devrim” kuramını geliştirdi.`],
            ["1917", `Mayıs'ta New York'tan döndü, yazın Bolşeviklere katıldı. Ekim'de sovyetin başkanı olarak [[askeri-devrimci-komite|Askerî Devrimci Komite]]'yi yönetti. Parlak bir hatipti.`],
            ["Savaş komiseri", `[[brest-litovsk-antlasmasi|Brest-Litovsk]]'ta “ne savaş ne barış” taktiğini denedi, ama başarısız oldu. Eski çarlık subaylarını siyasi komiserlerin gözetiminde kullanarak dağınık müfrezelerden düzenli bir ordu yarattı. Zırhlı treniyle cepheden cepheye gitti, firarilere karşı acımasız cezalar uyguladı. [[kronstadt-ayaklanmasi|Kronstadt]]'ın bastırılmasını savundu.`],
            ["Yenilgi ve Büyükada", `1923'ten itibaren bürokratikleşmeyi eleştirdi. 1927'de partiden atıldı, 1928'de Alma-Ata'ya sürüldü, Şubat 1929'da Türkiye'ye gönderildi. Temmuz 1933'e kadar kaldığı Büyükada'da *Hayatım*'ı ve *Rus Devriminin Tarihi*'ni yazdı.`],
            ["Suikast", `Fransa ve Norveç'ten sonra 1937'de Meksika'ya sığındı, 1938'de Dördüncü Enternasyonal'i kurdu. 20 Ağustos 1940'ta Ramón Mercader onu buz kazmasıyla yaraladı; ertesi gün öldü.`],
        ],
        see: ["kizil-ordu", "ekim-devrimi", "josef-stalin"],
    });

    add({
        id: "josef-stalin",
        title: "Josef Stalin",
        sub: "Parti genel sekreteri, sonraki Sovyet önderi",
        aka: ["Stalin", "Koba", "Cugaşvili", "Stalinizm"],
        info: [
            ["Doğum", "18 Aralık 1878, Gori (Gürcistan)"],
            ["Ölüm", "5 Mart 1953, Moskova yakını"],
            ["Asıl adı", "İoseb Cugaşvili"],
            ["Görevleri", "Milliyetler halk komiseri; 1922'den itibaren genel sekreter"],
        ],
        lead: `**Josef Stalin** (1878–1953), devrim sırasında ikinci planda bir [[bolsevikler|Bolşevik]] yöneticiyken parti aygıtını eline geçirerek 1920'lerin sonunda Sovyetler Birliği'nin tartışmasız hâkimi olan siyasetçidir.`,
        sections: [
            ["Devrimden önce", `Bir kunduracının oğluydu, Tiflis papaz okulunda okudu. Kafkasya'da gizli örgütçülük yaptı; 1907 Tiflis banka soygunu gibi “kamulaştırma” eylemlerinin düzenlenmesinde rol aldı. 1913'te milliyetler sorunu üzerine bir kitapçık yazdı, ardından Sibirya'ya sürüldü.`],
            ["1917 ve iç savaş", `Mart 1917'de Petrograd'a dönüp [[pravda|*Pravda*]]'yı yönetti. Ekim'deki rolü sınırlıydı; menşevik tanık Suhanov onu “gri bir leke” olarak hatırladı. Yeni hükümette milliyetler komiseri oldu. Tsaritsın cephesinde [[lev-trocki|Troçki]]'yle çatıştı.`],
            ["İktidara yürüyüş", `3 Nisan 1922'de genel sekreter oldu ve kadro atamalarını denetimine aldı. [[vladimir-lenin|Lenin]]'in uyarısına karşın [[grigori-zinovyev|Zinovyev]] ve [[lev-kamenev|Kamenev]]'le birleşip Troçki'yi, sonra da onları saf dışı bıraktı. “Tek ülkede sosyalizm” tezini savundu.`],
            ["Sonrası", `1928'den itibaren [[nep|NEP]]'i bitirdi, zorla kolektifleştirme ve hızlı sanayileşmeye geçti. 1930'ların kıtlığı ve 1937–1938 Büyük Terörü milyonlarca can aldı; Ekim'i yapan Bolşevik önderlerin çoğu da öldürüldü.`],
        ],
        see: ["lev-trocki", "sovyetler-birligi"],
    });

    add({
        id: "grigori-zinovyev",
        title: "Grigori Zinovyev",
        sub: "Petrograd'ın ve Komintern'in başı",
        aka: ["Zinovyev", "Zinoviev"],
        info: [
            ["Doğum", "23 Eylül 1883, Yelisavetgrad"],
            ["Ölüm", "25 Ağustos 1936, Moskova (idam)"],
            ["Görevleri", "Petrograd Sovyeti başkanı; [[komintern|Komintern]] başkanı (1919–1926)"],
        ],
        lead: `**Grigori Zinovyev** (1883–1936), sürgün yıllarında [[vladimir-lenin|Lenin]]'in en yakın yardımcısı, devrimden sonra Petrograd'ın yöneticisi ve [[komintern|Komintern]]'in ilk başkanıdır. Stalin döneminin ilk büyük gösteri davasında ölüme mahkûm edildi.`,
        sections: [
            ["Ekim'e itiraz", `Lenin'le birlikte Rusya'ya döndü ve Temmuz'da onunla Razliv gölü kıyısında saklandı. Ancak [[lev-kamenev|Kamenev]]'le birlikte silahlı ayaklanmaya karşı çıktı. Lenin partiden atılmalarını istedi; affedildiler, ama bu “Ekim günahı” hep yüzlerine vuruldu.`],
            ["Yükseliş ve düşüş", `1920 Eylül'ünde Bakü'deki Doğu Halkları Kurultayı'nı yönetti. Lenin'in hastalığında [[josef-stalin|Stalin]] ve Kamenev'le [[lev-trocki|Troçki]]'ye karşı birleşti; 1926'da bu kez Troçki'yle Stalin'e karşı ittifak kurdu, yenildi. Ağustos 1936'da uydurma suçlamalarla kurşuna dizildi. 1988'de itibarı iade edildi.`],
        ],
        see: ["lev-kamenev", "komintern"],
    });

    add({
        id: "lev-kamenev",
        title: "Lev Kamenev",
        sub: "Ilımlı Bolşevik önder",
        aka: ["Kamenev", "Rozenfeld"],
        info: [
            ["Doğum", "18 Temmuz 1883, Moskova"],
            ["Ölüm", "25 Ağustos 1936, Moskova (idam)"],
            ["Asıl adı", "Lev Rozenfeld"],
            ["Görevi", "Moskova Sovyeti başkanı"],
        ],
        lead: `**Lev Kamenev** (1883–1936), Bolşeviklerin uzlaşmacı kanadının önderidir. 1917'de [[nisan-tezleri|Nisan Tezleri]]'ne ve silahlı ayaklanmaya karşı çıktı, sosyalist partilerin ortak hükümetini savundu.`,
        sections: [
            ["1917'de", `Mart'ta Sibirya sürgününden dönüp [[pravda|*Pravda*]]'da [[gecici-hukumet|Geçici Hükümet]]'e koşullu destek çizgisini savundu. Ekim'de [[grigori-zinovyev|Zinovyev]]'le birlikte ayaklanmanın erken olduğunu Gorki'nin gazetesinde açıkladı. Buna karşın İkinci Sovyetler Kongresi'nin başkanlığını yaptı ve kısa süre devlet başkanı konumunda kaldı.`],
            ["Son", `[[lev-trocki|Troçki]]'nin kız kardeşi Olga'yla evliydi, ama 1923'te Stalin'in yanında yer aldı. Aralık 1925'te Stalin'in önderliğine açıkça karşı çıktı. 1936'da Zinovyev'le aynı davada mahkûm edilip öldürüldü.`],
        ],
        see: ["grigori-zinovyev", "bolsevikler"],
    });

    add({
        id: "yakov-sverdlov",
        title: "Yakov Sverdlov",
        sub: "Partinin örgütçüsü",
        aka: ["Sverdlov"],
        info: [
            ["Doğum", "3 Haziran 1885, Nijni Novgorod"],
            ["Ölüm", "16 Mart 1919, Moskova"],
            ["Görevi", "Tüm Rusya Merkez Yürütme Komitesi başkanı (1917–1919)"],
        ],
        lead: `**Yakov Sverdlov** (1885–1919), Bolşevik partisinin örgütsel beyni ve Kasım 1917'den ölümüne kadar Sovyet Rusya'nın resmî devlet başkanı konumundaki yöneticidir.`,
        sections: [
            ["Örgütçü", `Partinin kadrolarını neredeyse tek başına, belleğinden yönetirdi. [[rus-kurucu-meclisi|Kurucu Meclis]]'i Bolşevikler adına açtı. 1918'deki suikasttan sonra [[vladimir-lenin|Lenin]]'in yerine toplantıları yönetti ve [[kizil-teror|Kızıl Terör]] çağrısını imzaladı.`],
            ["Tartışmalı kararlar", `[[romanovlarin-oldurulmesi|Romanovların öldürülmesi]] kararındaki payı tartışılır. Ocak 1919'da Don Kazaklarına karşı kitlesel terör öngören yönerge onun imzasını taşır. Otuz üç yaşında, büyük olasılıkla İspanyol gribinden öldü. Yekaterinburg 1924–1991 arasında Sverdlovsk adını taşıdı.`],
        ],
        see: ["romanovlarin-oldurulmesi"],
    });

    add({
        id: "feliks-dzerjinski",
        title: "Feliks Dzerjinski",
        sub: "Çeka'nın kurucusu, “Demir Feliks”",
        aka: ["Dzerjinski", "Dzerzhinsky", "Demir Feliks"],
        info: [
            ["Doğum", "11 Eylül 1877, Vilna bölgesi"],
            ["Ölüm", "20 Temmuz 1926, Moskova"],
            ["Köken", "Polonyalı küçük soylu"],
            ["Görevi", "[[ceka|Çeka]] başkanı"],
        ],
        lead: `**Feliks Dzerjinski** (1877–1926), Sovyet gizli polisinin ilki olan [[ceka|Çeka]]'yı kuran ve yöneten Polonya kökenli devrimcidir. Kişisel sadeliği ve acımasızlığıyla “Demir Feliks” diye anıldı.`,
        sections: [
            ["Yaşamı", `Gençliğinde papaz olmayı düşünmüştü. Çarlık döneminde on yılı aşkın süreyi hapis ve sürgünde geçirdi; [[subat-devrimi|Şubat Devrimi]]'yle Moskova'da özgürlüğüne kavuştu. Aralık 1917'de Çeka'nın başına geçti ve [[kizil-teror|Kızıl Terör]]'ü yönetti.`],
            ["Sonraki görevleri", `Ulaştırma komiserliği yaptı, sokak çocukları için kurulan komisyonu ve ekonomi yüksek konseyini yönetti. Hararetli bir parti toplantısının ardından kalp krizinden öldü. Moskova'da gizli polis merkezinin önündeki heykelinin Ağustos 1991'de sökülmesi, Sovyet düzeninin sonunun simgelerinden oldu.`],
        ],
        see: ["ceka", "kizil-teror"],
    });

    add({
        id: "aleksandra-kollontay",
        title: "Aleksandra Kollontay",
        sub: "Kadın hakları savunucusu, ilk kadın bakanlardan",
        aka: ["Kollontay", "Kollontai"],
        info: [
            ["Doğum", "31 Mart 1872, St. Petersburg"],
            ["Ölüm", "9 Mart 1952, Moskova"],
            ["Görevleri", "Sosyal yardım halk komiseri (1917–1918); elçi"],
        ],
        lead: `**Aleksandra Kollontay** (1872–1952), sosyalist kadın hareketinin kuramcısı ve [[halk-komiserleri-konseyi|ilk Sovyet hükümetinin]] tek kadın üyesidir. Modern tarihin ilk kadın bakanlarından ve ilk kadın elçilerinden biri kabul edilir.`,
        sections: [
            ["Komiser", `Bir generalin kızıydı. Lenin'in [[nisan-tezleri|Nisan Tezleri]]'ni ilk destekleyen az sayıdaki kişidendi. Komiserliği sırasında evlilik dışı çocuklara eşit hak, kolay boşanma ve anne sağlığı için çalıştı. [[brest-litovsk-antlasmasi|Brest-Litovsk]]'u protesto ederek görevden ayrıldı.`],
            ["Kadın bölümü ve muhalefet", `1919'da kurulan parti kadın bölümü Jenotdel'i, İnessa Armand'ın 1920'deki ölümünden sonra yönetti. 1921'de fabrikaların sendikalarca yönetilmesini isteyen İşçi Muhalefeti'nin sözcüsü oldu. Aşkın ve ailenin dönüşümü üzerine yazıları hâlâ okunur.`],
            ["Diplomat", `Norveç, Meksika ve İsveç'te görev yaptı; 1944'te Finlandiya'yla ateşkes görüşmelerinde rol oynadı. Eski Bolşeviklerin çoğunun aksine Stalin döneminden sağ çıktı.`],
        ],
        see: ["rus-devriminde-kadinlar", "olympe-de-gouges"],
    });

    add({
        id: "yuliy-martov",
        title: "Yuliy Martov",
        sub: "Menşeviklerin önderi",
        aka: ["Martov", "Julius Martov", "Tsederbaum"],
        info: [
            ["Doğum", "24 Kasım 1873, İstanbul"],
            ["Ölüm", "4 Nisan 1923, Schömberg (Almanya)"],
            ["Parti", "[[mensevikler|Menşevikler]]"],
        ],
        lead: `**Yuliy Martov** (1873–1923), İstanbul doğumlu Rus sosyalist, [[mensevikler|Menşeviklerin]] en saygın önderidir. Gençlik dostu [[vladimir-lenin|Lenin]]'in başlıca rakibi oldu ve Bolşevik diktatörlüğünü soldan eleştirdi.`,
        sections: [
            ["Ayrılık", `Lenin'le birlikte *İskra*'yı kurdu. 1903'te parti üyeliğinin daha geniş tanımlanmasını savundu ve yolları ayrıldı. Savaş sırasında enternasyonalist kanatta kaldı, 1917'de [[gecici-hukumet|Geçici Hükümet]]'e katılan partisini eleştirdi.`],
            ["Ekim gecesi", `İkinci Sovyetler Kongresi'nde bütün sosyalist partilerin ortak hükümetini önerdi; önerisi oybirliğiyle kabul edildi, fakat delegelerin salonu terk etmesiyle anlamını yitirdi. 1918'de geri getirilen idam cezasına karşı çıktı. 1920'de ağır hasta olarak Almanya'ya gitti. Lenin'in son aylarında onun sağlığını sorduğu anlatılır.`],
        ],
        see: ["mensevikler", "vladimir-lenin"],
    });

    add({
        id: "georgi-plehanov",
        title: "Georgi Plehanov",
        sub: "“Rus Marksizminin babası”",
        aka: ["Plehanov", "Plekhanov"],
        info: [
            ["Doğum", "11 Aralık 1856, Gudalovka"],
            ["Ölüm", "30 Mayıs 1918, Terijoki (Finlandiya)"],
            ["Örgütü", "Emeğin Kurtuluşu grubu (1883)"],
        ],
        lead: `**Georgi Plehanov** (1856–1918), [[marksizm|Marksizmi]] Rusya'ya tanıtan düşünürdür. [[narodnikler|Narodnik]] hareketinden koparak 1883'te Cenevre'de ilk Rus Marksist grubunu kurdu.`,
        sections: [
            ["Düşüncesi", `Rusya'nın köy topluluğu üzerinden doğrudan sosyalizme atlayamayacağını, önce kapitalizmden ve burjuva devriminden geçmesi gerektiğini savundu. Bu aşamalı görüş [[mensevikler|Menşeviklerin]] temel tezi oldu. *İskra*'da [[vladimir-lenin|Lenin]]'le çalıştı, sonra ondan ayrıldı.`],
            ["1917", `Savaşta Rusya'nın savunulmasını destekledi. Otuz yedi yıllık sürgünden sonra ülkesine döndü, [[nisan-tezleri|Nisan Tezleri]]'ni “sayıklama” diye niteledi ve Ekim'i erken, tehlikeli bir macera saydı. Kısa süre sonra veremden öldü.`],
        ],
        see: ["marksizm", "mensevikler"],
    });

    add({
        id: "mariya-spiridonova",
        title: "Mariya Spiridonova",
        sub: "Sol Sosyalist Devrimcilerin önderi",
        aka: ["Spiridonova"],
        info: [
            ["Doğum", "16 Ekim 1884, Tambov"],
            ["Ölüm", "11 Eylül 1941, Oryol yakını (idam)"],
            ["Parti", "[[sosyalist-devrimciler|Sol SR]]"],
        ],
        lead: `**Mariya Spiridonova** (1884–1941), köylülerin gözünde neredeyse bir azize olan devrimci ve [[sosyalist-devrimciler|Sol Sosyalist Devrimcilerin]] önderidir. Hem çarlığın hem Sovyet yönetiminin hapishanelerinde onlarca yıl geçirdi.`,
        sections: [
            ["1906 suikastı", `Köylü isyanlarını kanla bastıran görevli Lujenovski'yi vurdu. Gözaltında uğradığı işkencenin basına yansıması büyük tepki yarattı; idam cezası Sibirya'da ömür boyu küreğe çevrildi. [[subat-devrimi|Şubat Devrimi]]'yle serbest kaldı.`],
            ["Bolşeviklerle ittifak ve kopuş", `Ekim'i destekledi. Ancak [[brest-litovsk-antlasmasi|Brest-Litovsk]] ve tahıl el koymaları yüzünden kopuş geldi. Temmuz 1918'de Sol SR'ler Alman elçisi Mirbach'ı öldürdü, ayaklanma bastırıldı. Bundan sonraki yaşamı hapis ve sürgünde geçti; 1941'de Almanlar yaklaşırken öteki tutuklularla birlikte kurşuna dizildi.`],
        ],
        see: ["sosyalist-devrimciler", "charlotte-corday"],
    });

    add({
        id: "aleksandr-kolcak",
        title: "Aleksandr Kolçak",
        sub: "Amiral, Beyazların “Yüce Yöneticisi”",
        aka: ["Kolçak", "Kolchak", "Amiral Kolçak"],
        info: [
            ["Doğum", "16 Kasım 1874, St. Petersburg"],
            ["Ölüm", "7 Şubat 1920, İrkutsk (idam)"],
            ["Görevi", "Rusya'nın “Yüce Yöneticisi”, 1918–1920"],
        ],
        lead: `**Aleksandr Kolçak** (1874–1920), kutup kâşifi, Karadeniz Filosu komutanı ve [[rus-ic-savasi|iç savaşta]] [[beyaz-ordu|Beyazların]] resmî önderidir. Omsk'taki hükümeti 1919'da çöktü, kendisi Bolşeviklerce kurşuna dizildi.`,
        sections: [
            ["Denizci", `Genç bir subayken kutup keşiflerine katıldı. 1916'da Karadeniz Filosu'nun başına geçti ve Osmanlı kıyılarına, İstanbul Boğazı ağzına mayın döşeme harekâtını yönetti. 1917'de denizciler silahını teslim etmesini isteyince kılıcını denize attı.`],
            ["Omsk hükümeti", `18 Kasım 1918'de Omsk'ta bir darbeyle yönetime getirildi. İlkbahar 1919 saldırısı Volga'ya yaklaştı. Ancak deneyimsiz idare, yolsuzluk ve köylülere uygulanan şiddet cephe gerisinde ayaklanmalar doğurdu.`],
            ["Sonu", `Omsk'un düşüşünden sonra trenle doğuya çekilirken [[cekoslovak-lejyonu|Çekoslovak Lejyonu]] onu İrkutsk'taki devrimcilere teslim etti. Sorgusunun ardından sabaha karşı öldürüldü, cesedi Angara nehrinin kolundaki buz deliğine atıldı.`],
        ],
        see: ["beyaz-ordu", "rus-ic-savasi"],
    });

    add({
        id: "anton-denikin",
        title: "Anton Denikin",
        sub: "Güney Rusya'daki Beyaz komutan",
        aka: ["Denikin"],
        info: [
            ["Doğum", "16 Aralık 1872, Włocławek yakını"],
            ["Ölüm", "7 Ağustos 1947, Ann Arbor (ABD)"],
            ["Görevi", "Güney Rusya Silahlı Kuvvetleri komutanı"],
        ],
        lead: `**Anton Denikin** (1872–1947), serf olarak doğmuş bir askerin oğlu ve güney Rusya'daki [[beyaz-ordu|Beyaz orduların]] başkomutanıdır. 1919'da Moskova'ya en çok yaklaşan Beyaz general oldu.`,
        sections: [
            ["Moskova yönergesi", `[[lavr-kornilov|Kornilov]]'un ölümünden sonra Gönüllü Ordu'nun başına geçti. Temmuz 1919'da Moskova'ya üç koldan yürüyüş emri verdi. Ekim'de Oryol alındı, ama uzayan ikmal hatları, [[nestor-mahno|Mahno]]'nun cephe gerisi baskınları ve Kızıl süvarilerin karşı saldırısı orduyu çökertti.`],
            ["Neden kaybetti?", `Toprak sorununda net söz veremedi, ulusal hareketlerle anlaşmayı reddetti ve askerlerinin yağma ile pogromlarını önleyemedi. Nisan 1920'de komutayı [[pyotr-vrangel|Vrangel]]'e bırakıp İstanbul üzerinden sürgüne gitti. Sürgünde *Rus Karışıklıkları Üzerine Yazılar*'ı yazdı; Nazilerle iş birliğini reddetti.`],
        ],
        see: ["beyaz-ordu", "pyotr-vrangel"],
    });

    add({
        id: "pyotr-vrangel",
        title: "Pyotr Vrangel",
        sub: "Kırım'daki son Beyaz komutan, “Kara Baron”",
        aka: ["Vrangel", "Wrangel", "Kara Baron", "Beyaz Ruslar"],
        info: [
            ["Doğum", "27 Ağustos 1878, Novoaleksandrovsk"],
            ["Ölüm", "25 Nisan 1928, Brüksel"],
            ["Görevi", "Rus Ordusu komutanı, 1920"],
        ],
        lead: `**Pyotr Vrangel** (1878–1928), [[beyaz-ordu|Beyaz hareketin]] Kırım'daki son komutanıdır. Kasım 1920'de yaklaşık 150 bin asker ve sivili gemilerle İstanbul'a taşıyan tahliyeyi yönetti.`,
        sections: [
            ["Kırım", `Nisan 1920'de [[anton-denikin|Denikin]]'in yerini aldı. Selefinin hatalarından ders çıkararak köylülere toprak veren bir yasa çıkardı, ama artık çok geçti. [[polonya-sovyet-savasi|Polonya savaşı]] bitince Kızıl Ordu bütün gücüyle Perekop kıstağına yüklendi.`],
            ["Beyaz Ruslar İstanbul'da", `126 kadar gemiyle gelen mülteciler İstanbul, Gelibolu ve Limni'deki kamplara yerleştirildi. “Beyaz Ruslar” kente lokantalar, pastaneler, bale ve deniz banyosu alışkanlığı getirdi. Çoğu birkaç yıl içinde Balkanlar'a, Paris'e ve Berlin'e dağıldı. Kırım'da kalan binlerce subay ise Bolşeviklerce öldürüldü.`],
        ],
        see: ["beyaz-ordu", "rus-ic-savasi"],
    });

    add({
        id: "nestor-mahno",
        title: "Nestor Mahno",
        sub: "Ukraynalı anarşist köylü önderi",
        aka: ["Mahno", "Makhno", "Mahnovşçina", "Kara Ordu"],
        info: [
            ["Doğum", "7 Kasım 1888, Gulyaypole"],
            ["Ölüm", "25 Temmuz 1934, Paris"],
            ["Örgütü", "Ukrayna Devrimci İsyan Ordusu"],
        ],
        lead: `**Nestor Mahno** (1888–1934), güney Ukrayna'da on binlerce köylüyü siyah bayrak altında toplayan anarşist komutandır. İç savaşta Almanlara, Beyazlara ve sonunda Bolşeviklere karşı savaştı.`,
        sections: [
            ["Kara Ordu", `Gençliğinde silahlı eylemler nedeniyle ömür boyu hapse mahkûm edildi, 1917'de serbest kaldı. Gulyaypole çevresinde toprağı köylülere dağıttı, devletsiz “özgür sovyetler” düzenini denedi. Yaylı atlı arabalara makineli tüfek yerleştiren *taçanka*larıyla ünlendi.`],
            ["Bolşeviklerle ilişki", `1919 sonbaharında [[anton-denikin|Denikin]]'in ikmal hatlarını keserek Beyazların çöküşünde önemli rol oynadı. Kızıl Ordu'yla iki kez ittifak yaptı; [[pyotr-vrangel|Vrangel]] yenilir yenilmez Kasım 1920'de saldırıya uğradı. Ağustos 1921'de ağır yaralı olarak Romanya'ya geçti ve yoksulluk içinde Paris'te öldü.`],
        ],
        see: ["rus-ic-savasi", "sovyetler"],
    });

    add({
        id: "karl-marx",
        title: "Karl Marx",
        sub: "Alman filozof ve iktisatçı",
        aka: ["Marx", "Marks", "Kapital", "Friedrich Engels"],
        info: [
            ["Doğum", "5 Mayıs 1818, Trier"],
            ["Ölüm", "14 Mart 1883, Londra"],
            ["Başlıca eserleri", "[[komunist-manifesto|*Komünist Manifesto*]], *Kapital*"],
            ["Çalışma arkadaşı", "Friedrich Engels"],
        ],
        lead: `**Karl Marx** (1818–1883), kapitalizmin eleştirisi ve sınıf mücadelesi kuramıyla modern sosyalizmin en etkili düşünürüdür. [[rus-devrimi|Rus Devrimi]]'ni göremedi, ama devrim onun adına yapıldı.`,
        quote: ["Filozoflar dünyayı yalnızca çeşitli biçimlerde yorumladılar; oysa sorun onu değiştirmektir.", "Feuerbach Üzerine Tezler, 1845"],
        sections: [
            ["Yaşamı", `Hukuk ve felsefe okudu, gazetecilik yaptı, birkaç ülkeden sınır dışı edildi. 1849'dan itibaren Londra'da yaşadı; ailesini büyük ölçüde Friedrich Engels'in desteğiyle geçindirdi. *Kapital*'in ilk cildi 1867'de yayımlandı.`],
            ["Marx ve Rusya", `*Kapital*'in ilk yabancı dil çevirisi 1872'de Rusça yapıldı; sansür kitabı zor ve etkisiz bularak izin vermişti. Marx, devrimi önce gelişmiş sanayi ülkelerinde bekliyordu. Ancak 1881'de Vera Zasuliç'e yazdığı mektupta Rus köy topluluğunun özel koşullarda toplumsal yenilenmenin dayanağı olabileceğini kabul etti.`],
            ["Fransız İhtilali'ne bakışı", `[[fransiz-ihtilali|Fransız İhtilali]]'ni burjuvazinin feodalizme karşı zaferi olarak yorumladı. Bu şema, Rus Marksistlerinin kendi devrimlerinin “aşamasını” tartışırken başvurduğu ölçüt oldu.`],
        ],
        see: ["marksizm", "komunist-manifesto"],
    });

    add({
        id: "maksim-gorki",
        title: "Maksim Gorki",
        sub: "Yazar, devrimin vicdanı ve eleştirmeni",
        aka: ["Gorki", "Gorky", "Peşkov"],
        info: [
            ["Doğum", "28 Mart 1868, Nijni Novgorod"],
            ["Ölüm", "18 Haziran 1936, Gorki"],
            ["Asıl adı", "Aleksey Peşkov"],
            ["Başlıca eserleri", "*Ana*, *Ayaktakımı Arasında*, *Çocukluğum*"],
        ],
        lead: `**Maksim Gorki** (1868–1936), yoksulların yaşamını anlatan Rus yazardır. Bolşevikleri uzun süre destekledi, 1917–1918'de ise şiddetlerini en sert biçimde eleştiren aydınlardan oldu.`,
        sections: [
            ["Zamansız Düşünceler", `Takma adı “acı” anlamına gelir. Romanı *Ana* 1906'da yayımlandı. 1917'de *Novaya Jizn* gazetesindeki yazılarında [[vladimir-lenin|Lenin]]'i işçilerin kanı üzerinde deney yapmakla suçladı; gazete Temmuz 1918'de kapatıldı.`],
            ["Aydınların koruyucusu", `İç savaşın açlığında bilim insanları ve yazarlar için yiyecek, iş ve af sağladı. [[1921-kitligi|1921 Kıtlığı]] için dünyaya yardım çağrısı yaptı. Aynı yıl Lenin'in ısrarıyla yurtdışına gitti; 1930'larda ülkesine dönüp [[josef-stalin|Stalin]] rejiminin gözde yazarı oldu.`],
        ],
        see: ["1921-kitligi"],
    });
})();
