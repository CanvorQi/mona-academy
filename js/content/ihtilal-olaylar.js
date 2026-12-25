/* French Revolution: events. */
(function () {
    "use strict";
    const add = (a) => WIKI.add(Object.assign({ topic: "fransiz-ihtilali", cat: "olay" }, a));

    add({
        id: "etats-generaux",
        title: "1789 Genel Meclisi",
        sub: "États généraux, Versay, Mayıs–Haziran 1789",
        aka: ["États généraux", "Genel Meclis", "Etats Generaux", "Zümreler Meclisi"],
        info: [
            ["Tarih", "5 Mayıs – 27 Haziran 1789"],
            ["Yer", "Hôtel des Menus-Plaisirs, [[versay-sarayi|Versay]]"],
            ["Toplayan", "[[louis-xvi|XVI. Louis]]"],
            ["Üye sayısı", "Yaklaşık 1.200 milletvekili"],
            ["Sonuç", "[[ulusal-meclis|Ulusal Meclis]]'in ilanı"],
        ],
        lead: `**1789 Genel Meclisi** (*États généraux*), Fransa krallığının üç zümresinin temsilcilerinden oluşan danışma meclisinin, 1614'ten sonra ilk kez toplandığı oturumdur. Devletin iflasın eşiğine gelmesi üzerine kral [[louis-xvi|XVI. Louis]] tarafından toplanan meclis, 5 Mayıs 1789'da [[versay-sarayi|Versay]]'da açıldı ve birkaç hafta içinde [[fransiz-ihtilali|Fransız İhtilali]]'nin başlangıç noktası oldu.`,
        sections: [
            ["Toplanma nedenleri", `[[eski-rejim|Eski Rejim]] maliyesi 1780'lerde çökmüştü. Yeni vergiler için 1787'de toplanan Eşraf Meclisi ve ardından yüksek mahkemeler (*parlements*), vergi koyma yetkisinin yalnızca ulusu temsil eden Genel Meclis'e ait olduğunu savundu. 1788 yazında Grenoble'daki “Kiremitler Günü” gibi olaylar monarşiye karşı tepkiyi büyüttü. Ağustos 1788'de kral meclisi 1 Mayıs 1789'da toplamaya söz verdi; tarih daha sonra 5 Mayıs'a ertelendi.`],
            ["Temsil ve oylama sorunu", `Geleneğe göre her zümre ayrı toplanır ve tek oy kullanırdı. Bu düzende ruhban sınıfı ve soylular, nüfusun yüzde 97'sinden fazlasını temsil eden [[uc-zumre|Üçüncü Zümre]]'yi her zaman 2'ye 1 yenebilirdi. Kamuoyu baskısıyla kral, Aralık 1788'de Üçüncü Zümre'nin milletvekili sayısını iki katına çıkardı. Ancak oylamanın kişi başına mı yapılacağı belirsiz bırakıldı; bu sessizlik meclisin ilk haftalarını kilitledi.

Seçimler sırasında köylerden kentlere kadar her topluluk [[sikayet-defterleri|şikâyet defterleri]] hazırladı. [[sieyes|Sieyès]]'nin *[[ucuncu-zumre-nedir|Üçüncü Zümre Nedir?]]* broşürü bu dönemde yayımlandı.`],
            ["Açılış ve tıkanma", `Meclis 5 Mayıs'ta görkemli bir törenle açıldı. Kral ve maliye bakanı [[jacques-necker|Necker]]'in konuşmaları siyasal reform yerine mali sorunlara odaklandı ve Üçüncü Zümre'yi hayal kırıklığına uğrattı. Üçüncü Zümre, milletvekillerinin itimatnamelerinin tüm zümrelerce ortak incelenmesini istedi ve ayrı toplanmayı reddetti. Altı hafta süren bu tıkanıklık sırasında [[mirabeau|Mirabeau]] ve Sieyès gibi isimler öne çıktı.`],
            ["Ulusal Meclis'e dönüşüm", `10 Haziran'da Üçüncü Zümre diğer zümreleri son kez ortak çalışmaya çağırdı; birkaç köy papazı bu çağrıya uydu. 17 Haziran 1789'da Sieyès'nin önerisiyle Üçüncü Zümre milletvekilleri kendilerini [[ulusal-meclis|Ulusal Meclis]] ilan etti. Bu adım, egemenliğin kraldan ulusa geçtiği ilk devrimci eylem sayılır. Üç gün sonra [[tenis-kortu-yemini|Tenis Kortu Yemini]] geldi. Kral 27 Haziran'da ruhban sınıfı ve soylulardan da Ulusal Meclis'e katılmalarını istemek zorunda kaldı; böylece Genel Meclis tarihe karıştı.`],
        ],
        see: ["ulusal-meclis", "tenis-kortu-yemini", "uc-zumre"],
    });

    add({
        id: "tenis-kortu-yemini",
        title: "Tenis Kortu Yemini",
        sub: "Serment du Jeu de paume, 20 Haziran 1789",
        aka: ["Jeu de paume", "Serment du Jeu de paume", "Top Salonu Yemini"],
        info: [
            ["Tarih", "20 Haziran 1789"],
            ["Yer", "Jeu de paume salonu, [[versay-sarayi|Versay]]"],
            ["Başkan", "Jean Sylvain Bailly"],
            ["İmzacı", "576 milletvekili (1 karşı oy)"],
        ],
        lead: `**Tenis Kortu Yemini**, [[ulusal-meclis|Ulusal Meclis]] üyelerinin 20 Haziran 1789'da [[versay-sarayi|Versay]]'daki kapalı top oyunu (*jeu de paume*) salonunda, Fransa'ya bir anayasa verilene kadar dağılmayacaklarına dair ettikleri yemindir. Kralın iradesine karşı ulusal egemenliğin ilk açık ilanlarından biri kabul edilir.`,
        quote: ["Ulusal Meclis üyelerinin hiçbir zaman ayrılmayacakları ve krallığın anayasası kurulup sağlam temellere oturtulana kadar koşullar gerektirdiği her yerde toplanacakları kararlaştırılmıştır.", "Yemin metninden"],
        sections: [
            ["Olaylar", `17 Haziran'da kendilerini Ulusal Meclis ilan eden [[uc-zumre|Üçüncü Zümre]] milletvekilleri, 20 Haziran sabahı toplantı salonlarının kapılarını kapalı ve askerler tarafından korunur buldu. Resmî gerekçe, 23 Haziran'daki kraliyet oturumu için salonda hazırlık yapılmasıydı; ama milletvekilleri bunu meclisi dağıtma girişimi olarak yorumladı.

Doktor [[giyotin|Guillotin]]'in önerisiyle milletvekilleri yakındaki kapalı top oyunu salonuna geçti. Meclis başkanı astronom Jean Sylvain Bailly bir masanın üzerine çıkarak yemin metnini okudu. Orada bulunan milletvekilleri tek tek yemin etti; yalnızca Castelnaudary milletvekili Joseph Martin-Dauch, kralın onayı olmadan alınan bir karara katılamayacağını söyleyerek “karşı” diye imza attı.`],
            ["Sonuçları", `23 Haziran'daki kraliyet oturumunda kral zümrelerin ayrı toplanmasını emretti ve salondan çıkılmasını istedi. Üçüncü Zümre yerinden kalkmadı; teşrifatçı Dreux-Brézé'ye [[mirabeau|Mirabeau]]'nun verdiği yanıt efsaneleşti: “Biz burada halkın iradesiyle bulunuyoruz ve ancak süngü zoruyla çıkarız.” Birkaç gün içinde ruhban sınıfının çoğunluğu ve liberal soylular meclise katıldı, kral geri adım attı.`],
            ["Bellekteki yeri", `Ressam Jacques-Louis David, yemini 1791'de büyük bir tablo olarak tasarladı ama devrimin hızlı değişen koşulları yüzünden eser tamamlanamadı; bugün yalnızca hazırlık çizimleri bilinir. Jeu de paume salonu, 1880'den beri devrim müzesi olarak korunmaktadır.`],
        ],
    });

    add({
        id: "bastille-baskini",
        title: "Bastille Baskını",
        sub: "Prise de la Bastille, 14 Temmuz 1789",
        aka: ["Bastille", "Bastille'in Alınışı", "Prise de la Bastille", "14 Temmuz"],
        info: [
            ["Tarih", "14 Temmuz 1789"],
            ["Yer", "Bastille kalesi, Paris"],
            ["Saldıranlar", "Paris halkı, Fransız Muhafızlarından askerler"],
            ["Savunanlar", "Yaklaşık 80 emekli asker ve 32 İsviçreli"],
            ["Kayıplar", "Saldıranlardan yaklaşık 100 ölü; savunanlardan birkaç kişi ve komutan de Launay"],
            ["Sonuç", "Kalenin düşüşü; kral birlikleri geri çeker"],
        ],
        lead: `**Bastille Baskını**, 14 Temmuz 1789'da Paris halkının, kraliyet hapishanesi ve cephaneliği olarak kullanılan ortaçağ kalesi Bastille'i kuşatıp ele geçirmesidir. Olay, mutlak monarşinin keyfî gücüne karşı halkın zaferinin simgesi oldu ve [[fransiz-ihtilali|Fransız İhtilali]]'nin en tanınmış anı hâline geldi. 14 Temmuz, 1880'den beri Fransa'nın ulusal bayramıdır.`,
        sections: [
            ["Bastille kalesi", `Bastille, XIV. yüzyılda Paris'in doğu kapısını korumak için yapılmış, sekiz kuleli bir kaleydi. XVII. yüzyıldan itibaren kralın imzalı mühürlü emirleriyle (*lettres de cachet*), yargılanmadan hapsedilen kişilerin tutulduğu bir devlet hapishanesine dönüştü. [[voltaire|Voltaire]] gençliğinde burada iki kez yattı. Kale bu yüzden keyfî iktidarın simgesiydi; ancak 1789'da içeride yalnızca yedi mahkûm vardı: dört sahtekâr, akıl hastası olduğu düşünülen iki kişi ve ailesinin isteğiyle tutulan bir soylu.`],
            ["Arka plan", `Temmuz 1789'un başında kral, Paris ve [[versay-sarayi|Versay]] çevresinde yaklaşık 20.000 asker toplamıştı. [[ulusal-meclis|Ulusal Meclis]]'in dağıtılacağı korkusu, 11 Temmuz'da maliye bakanı [[jacques-necker|Necker]]'in görevden alınmasıyla doruğa çıktı. Haber 12 Temmuz'da Paris'e ulaştığında [[camille-desmoulins|Camille Desmoulins]] Palais-Royal'de halkı silaha çağırdı. Kentin kapılarındaki gümrük binaları yakıldı, silah dükkânları yağmalandı. 13 Temmuz'da seçmenler belediye yönetimini ele aldı ve kentsel bir milis (sonraki adıyla Ulusal Muhafız) kurdu. Bu milisin tüfeklerine barut ve mermi gerekiyordu.`],
            ["14 Temmuz", `14 Temmuz sabahı kalabalık Invalides'e girerek yaklaşık 30.000 tüfek ve birkaç top aldı. Barut ise Bastille'e taşınmıştı. Kalabalık öğlene doğru kalenin önünde toplandı; kale komutanı Bernard-René de Launay ile görüşmeler sonuçsuz kaldı. Saat bire doğru dış avlunun asma köprüsünün zincirleri kırıldı ve savunanlar ateş açtı.

Öğleden sonra kraliyet ordusundan ayrılan Fransız Muhafızları birliklerinden askerler toplarla halka katıldı. Kayıplar artarken de Launay kaleyi barutla havaya uçurmakla tehdit etti, ama sonunda saat beş buçuk civarında teslim oldu. Saldıranlardan yaklaşık yüz kişi hayatını kaybetmişti. De Launay belediye binasına götürülürken öldürüldü; başı ve tüccarlar başkanı Flesselles'in başı mızraklara takılarak kentte dolaştırıldı.`],
            ["Sonuçları", `Kral, akşam haberi aldığında “Bu bir isyan mı?” diye sorduğunda La Rochefoucauld-Liancourt'un “Hayır efendimiz, bu bir devrim” dediği anlatılır. Ertesi gün kral birlikleri geri çektiğini meclise bildirdi, Necker'i yeniden çağırdı ve 17 Temmuz'da Paris belediye binasında kırmızı-mavi kokardı taktı. Jean Sylvain Bailly belediye başkanı, [[lafayette|Lafayette]] Ulusal Muhafız komutanı oldu. Kralın kardeşi Artois Kontu gibi bazı soylular yurtdışına kaçarak ilk “göçmen”leri (*émigrés*) oluşturdu.

Olay taşrada “belediye devrimleri”ni ve [[buyuk-korku|Büyük Korku]]'yu tetikledi. Kale, girişimci Pierre-François Palloy tarafından sonraki aylarda yıkıldı; taşları hatıra olarak satıldı, bir kısmı Concorde köprüsünün yapımında kullanıldı. Kalenin anahtarlarından biri Lafayette tarafından George Washington'a gönderildi ve bugün Mount Vernon'da sergilenmektedir.`],
            ["Anma", `Devrimin ilk yıldönümünde, 14 Temmuz 1790'da [[federasyon-bayrami|Federasyon Bayramı]] düzenlendi. 1880'de Üçüncü Cumhuriyet, 14 Temmuz'u ulusal bayram ilan etti; bayram hem Bastille'in alınışını hem de Federasyon Bayramı'nın ulusal birlik ruhunu anar. Bastille'in yerinde bugün Bastille Meydanı ve ortasında 1830 devrimini anan Temmuz Sütunu bulunur.`],
        ],
        see: ["buyuk-korku", "lafayette", "camille-desmoulins"],
    });

    add({
        id: "buyuk-korku",
        title: "Büyük Korku",
        sub: "Grande Peur, Temmuz–Ağustos 1789",
        aka: ["Grande Peur", "Büyük Panik"],
        info: [
            ["Tarih", "Yaklaşık 20 Temmuz – 6 Ağustos 1789"],
            ["Yer", "Fransız kırsalının büyük bölümü"],
            ["Sonuç", "Şato saldırıları; [[4-agustos-gecesi|4 Ağustos kararları]]"],
        ],
        lead: `**Büyük Korku** (*Grande Peur*), [[bastille-baskini|Bastille Baskını]]'nın ardından 1789 yazında Fransız kırsalını saran, haydutların ve soyluların köylülere saldıracağı söylentilerine dayalı panik ve isyan dalgasıdır. Köylülerin senyörlerin şatolarına saldırdığı bu olaylar, [[ulusal-meclis|Ulusal Meclis]]'i [[4-agustos-gecesi|4 Ağustos Gecesi]] feodal ayrıcalıkları kaldırmaya yöneltti.`,
        sections: [
            ["Nedenleri", `1789 yazı, hasat öncesinde tahılın en kıt olduğu dönemdi. Yollarda iş ve ekmek arayan serseri kalabalıklar artmıştı. Paris'teki olayların haberleri gecikmeli ve çarpıtılmış biçimde ulaşıyordu. Köylüler arasında, soyluların devrimi cezalandırmak için haydutlar tutarak olgunlaşan ekinleri yaktıracağı, yabancı orduların sınırı geçtiği gibi söylentiler yayıldı. Tarihçi Georges Lefebvre'in 1932 tarihli klasik çalışması, korkunun birkaç ayrı merkezden başlayıp kilise çanları ve ulaklar aracılığıyla ülkeye nasıl yayıldığını göstermiştir.`],
            ["Olaylar", `Haydut beklenen köylerde köylüler silahlandı; haydutlar gelmeyince öfkelerini yerel senyörlere yönelttiler. Birçok bölgede, özellikle Franche-Comté, Mâconnais, Normandiya ve Dauphiné'de şatolar basıldı. Köylülerin asıl hedefi senyörlük haklarının ve aidatlarının kayıtlı olduğu arşivlerdi (*terriers*); bu belgeler meydanlarda yakıldı. Bazı şatolar ateşe verildi, ancak can kaybı görece sınırlı kaldı.`],
            ["Sonuçları", `Kırsaldaki kargaşa, mülkiyetin genel olarak tehlikeye gireceği endişesiyle meclisi harekete geçirdi. Bir grup liberal milletvekili, köylüleri yatıştırmanın tek yolunun feodal hakları kaldırmak olduğuna karar verdi; bu karar 4 Ağustos gecesi meclis kürsüsünde gerçekleşti. Büyük Korku, köylülüğün devrime kendi talepleriyle katıldığını gösteren en önemli olaydır.`],
        ],
    });

    add({
        id: "4-agustos-gecesi",
        title: "4 Ağustos Gecesi",
        sub: "Feodal ayrıcalıkların kaldırılması, 1789",
        aka: ["Nuit du 4 août", "Feodalitenin kaldırılması", "Ayrıcalıkların kaldırılması"],
        info: [
            ["Tarih", "4 Ağustos 1789 (kararnameler 5–11 Ağustos)"],
            ["Yer", "[[ulusal-meclis|Ulusal Kurucu Meclis]], Versay"],
            ["Önerenler", "Noailles Vikontu, Aiguillon Dükü"],
            ["Sonuç", "Feodal rejimin kaldırılması"],
        ],
        lead: `**4 Ağustos Gecesi**, [[ulusal-meclis|Ulusal Kurucu Meclis]]'in 4 Ağustos 1789 gecesi yaptığı oturumda soyluların, din adamlarının, kentlerin ve eyaletlerin ayrıcalıklarının birbiri ardına kaldırıldığı tarihî toplantıdır. Bu gece ve onu izleyen 11 Ağustos kararnameleriyle [[eski-rejim|Eski Rejim]]'in toplumsal temeli olan feodal düzen hukuken yıkıldı.`,
        quote: ["Ulusal Meclis feodal rejimi tamamen yıkar.", "11 Ağustos 1789 kararnamesinin ilk maddesi"],
        sections: [
            ["Arka plan", `[[buyuk-korku|Büyük Korku]] sırasında köylülerin şatolara saldırması, mecliste düzenin nasıl yeniden kurulacağı tartışmasını başlattı. Bastırma yerine uzlaşmayı savunan Breton Kulübü üyeleri (sonradan [[jakobenler|Jakoben Kulübü]]), zengin ve liberal bir soylunun ayrıcalıklardan vazgeçmeyi önermesini planladı.`],
            ["Gece oturumu", `Akşam saatlerinde Noailles Vikontu, vergide eşitlik ve senyörlük haklarının bedel karşılığı kaldırılmasını, kişisel angaryaların ise bedelsiz olarak sona ermesini önerdi. Fransa'nın en büyük toprak sahiplerinden Aiguillon Dükü öneriyi destekledi. Bunu bir coşku dalgası izledi: soylular av haklarından ve senyörlük mahkemelerinden, din adamları öşürden, kentler ve eyaletler kendi ayrıcalıklarından vazgeçti. Sabaha karşı meclis [[louis-xvi|XVI. Louis]]'yi “Fransız özgürlüğünün yeniden kurucusu” ilan etti.`],
            ["Kaldırılanlar", `5–11 Ağustos arasında yazıya geçirilen kararnamelerle şunlar kaldırıldı:

- Serflik ve kişisel bağımlılık ilişkileri, angaryalar
- Senyörlük mahkemeleri, özel av ve güvercinlik hakları
- Kiliseye ödenen öşür (*dîme*)
- Vergi muafiyetleri; vergilerin herkese eşit uygulanması
- Memuriyetlerin satın alınması (*vénalité des offices*)
- Eyaletlerin, kentlerin ve loncaların özel ayrıcalıkları

Bundan böyle tüm yurttaşlar, doğumlarından bağımsız olarak tüm kamu görevlerine girebilecekti.`],
            ["Sınırları", `Toprağa bağlı senyörlük aidatları “satın alınabilir” ilan edildi; yani köylüler bunlardan ancak yüklü bir bedel ödeyerek kurtulabilecekti. Çoğu köylü bu bedeli ödeyemedi ve ödemeyi reddetti. Bu yükümlülükler ancak Temmuz 1793'te [[ulusal-konvansiyon|Konvansiyon]] tarafından bedelsiz olarak kaldırıldı. Yine de 4 Ağustos, [[insan-ve-yurttas-haklari-bildirgesi|İnsan ve Yurttaş Hakları Bildirgesi]]'nin eşitlik ilkesine zemin hazırlayan kararlar bütünü olarak tarihe geçti.`],
        ],
    });

    add({
        id: "ekim-gunleri",
        title: "Ekim Günleri",
        sub: "Versay'a kadın yürüyüşü, 5–6 Ekim 1789",
        aka: ["Versay yürüyüşü", "Kadınların Versay Yürüyüşü", "Journées des 5 et 6 octobre"],
        info: [
            ["Tarih", "5–6 Ekim 1789"],
            ["Yer", "Paris ve [[versay-sarayi|Versay]]"],
            ["Katılımcılar", "6.000–7.000 kadın, ardından yaklaşık 20.000 Ulusal Muhafız"],
            ["Sonuç", "Kral ailesinin ve meclisin Paris'e taşınması"],
        ],
        lead: `**Ekim Günleri**, 5–6 Ekim 1789'da binlerce Parisli kadının ekmek kıtlığını protesto ederek [[versay-sarayi|Versay]]'a yürümesi ve kral ailesini Paris'e gelmeye zorlamasıyla sonuçlanan olaylardır. Bu olaydan sonra kral fiilen Paris halkının gözetimi altına girdi; kadınlar da devrimin etkin özneleri olarak sahneye çıktı.`,
        sections: [
            ["Nedenleri", `1789 sonbaharında ekmek hâlâ pahalı ve kıttı. [[louis-xvi|XVI. Louis]], [[4-agustos-gecesi|4 Ağustos kararlarını]] ve [[insan-ve-yurttas-haklari-bildirgesi|İnsan Hakları Bildirgesi]]'ni onaylamayı geciktiriyordu. 1 Ekim'de Versay'da Flandre alayı için verilen bir ziyafette subayların üç renkli kokardı ayaklar altına aldığı haberi Paris basınında büyük öfke yarattı.`],
            ["Yürüyüş", `5 Ekim sabahı Paris'in doğusundaki pazar kadınları belediye binası önünde toplandı. Davullar eşliğinde, yanlarına aldıkları birkaç topla yağmur altında yaklaşık 20 kilometrelik yolu yürüyerek Versay'a gittiler. Saatler sonra [[lafayette|Lafayette]], kendi askerlerinin baskısıyla Ulusal Muhafız'ın başında onları izledi. Kadınlardan bir heyet kral tarafından kabul edildi; kral Paris'e tahıl gönderilmesine söz verdi ve akşam meclisin kararlarını onayladı.`],
            ["6 Ekim ve Paris'e dönüş", `6 Ekim sabahının erken saatlerinde kalabalığın bir bölümü saraya girdi; iki muhafız öldürüldü ve kraliçe [[marie-antoinette|Marie-Antoinette]] kralın odasına kaçarak kurtuldu. Lafayette'in araya girmesiyle kral ailesi balkona çıktı ve kalabalık “Paris'e!” diye bağırdı. Öğleden sonra kral ailesi, ekmek arabaları ve kalabalıkla birlikte Paris'e doğru yola çıktı. Kalabalık “fırıncıyı, fırıncının karısını ve fırıncının çırağını getiriyoruz” diye bağırıyordu. Aile [[tuileries-sarayi|Tuileries Sarayı]]'na yerleşti; birkaç gün sonra meclis de Paris'e taşındı.`],
            ["Önemi", `Ekim Günleri, kralın Versay'daki bağımsızlığına son verdi ve siyasal yaşamın merkezini Paris'e taşıdı. Bundan sonra Paris halkı, mahalle örgütleri ve kulüpler aracılığıyla meclis üzerinde sürekli bir baskı unsuru olacaktı. Olaylardan rahatsız olan bazı ılımlı milletvekilleri meclisten çekildi.`],
        ],
    });

    add({
        id: "federasyon-bayrami",
        title: "Federasyon Bayramı",
        sub: "Fête de la Fédération, 14 Temmuz 1790",
        aka: ["Fête de la Fédération"],
        info: [
            ["Tarih", "14 Temmuz 1790"],
            ["Yer", "Champ-de-Mars, Paris"],
            ["Katılım", "Yüz binlerce kişi; tüm illerden gelen federeler"],
        ],
        lead: `**Federasyon Bayramı**, [[bastille-baskini|Bastille Baskını]]'nın ilk yıldönümünde, 14 Temmuz 1790'da Paris'te Champ-de-Mars'ta düzenlenen büyük ulusal bayramdır. Fransa'nın dört bir yanından gelen Ulusal Muhafız temsilcileri (federeler), kral ve meclis ulusa, yasaya ve krala bağlılık yemini etti. Bayram, devrimin ulusal birlik ve uzlaşma ruhunun doruk noktası olarak hatırlanır.`,
        sections: [
            ["Hazırlıklar ve tören", `1789–1790 boyunca taşrada Ulusal Muhafız birlikleri birbirleriyle “federasyon”lar kurmuştu. Paris'te bunların tümünü bir araya getirecek bir bayram kararlaştırıldı. Champ-de-Mars'ı dev bir amfitiyatroya dönüştürmek için binlerce gönüllü Parisli, her sınıftan insanla birlikte, kürek salladı.

Yağmurlu bir günde Autun piskoposu Talleyrand “Vatan Sunağı” üzerinde ayin yönetti. [[lafayette|Lafayette]] federeler adına, ardından kral ve meclis başkanı yemin etti. Kral, “Ben, Fransızların Kralı, devletin anayasal yasasının bana verdiği tüm yetkiyi, ulusal meclis tarafından kararlaştırılan ve benim tarafımdan kabul edilen anayasayı korumak için kullanacağıma yemin ederim” dedi.`],
            ["Önemi", `Bayram, devrimin henüz birleştirici olduğu kısa bir anın simgesidir; bir yıl sonra aynı alanda [[champ-de-mars-katliami|Champ-de-Mars Katliamı]] yaşanacaktı. Bugünkü 14 Temmuz ulusal bayramı, hem Bastille'in alınışını hem de Federasyon Bayramı'nı anar.`],
        ],
    });

    add({
        id: "varennes-kacisi",
        title: "Varennes'e Kaçış",
        sub: "Kral ailesinin kaçma girişimi, 20–25 Haziran 1791",
        aka: ["Varennes", "Fuite à Varennes", "Kralın kaçışı"],
        info: [
            ["Tarih", "20–21 Haziran 1791 (Paris'e dönüş 25 Haziran)"],
            ["Hedef", "Montmédy kalesi, doğu sınırı"],
            ["Yakalanma yeri", "Varennes-en-Argonne"],
            ["Tanıyan", "Posta müdürü Jean-Baptiste Drouet"],
            ["Sonuç", "Monarşiye güvenin çöküşü; cumhuriyetçi hareketin doğuşu"],
        ],
        lead: `**Varennes'e Kaçış**, kral [[louis-xvi|XVI. Louis]], kraliçe [[marie-antoinette|Marie-Antoinette]] ve çocuklarının 20–21 Haziran 1791 gecesi Paris'ten gizlice kaçarak doğu sınırındaki kralcı birliklere ulaşma girişimidir. Kral ailesi Varennes kasabasında yakalanarak Paris'e geri getirildi. Olay, kralın anayasal monarşiye bağlılığına olan güveni yıktı ve [[fransiz-ihtilali|devrimin]] cumhuriyete yönelmesinde dönüm noktası oldu.`,
        sections: [
            ["Hazırlık", `[[ekim-gunleri|Ekim Günleri]]'nden beri [[tuileries-sarayi|Tuileries]]'de fiilen gözetim altında yaşayan kral, özellikle [[ruhban-sinifinin-medeni-anayasasi|Ruhban Sınıfının Medeni Anayasası]]'nı onaylamak zorunda kalmasından derin rahatsızlık duyuyordu. Nisan 1791'de Paskalya için Saint-Cloud'a gitmesinin kalabalık tarafından engellenmesi, kaçma kararını kesinleştirdi. Plan, kraliçenin yakın dostu İsveçli kont Axel von Fersen ve general Bouillé tarafından hazırlandı: aile Montmédy kalesine gidecek, sadık birliklerin koruması altında meclisle pazarlık yapacaktı.`],
            ["Kaçış", `20 Haziran gecesi aile kılık değiştirerek saraydan çıktı; kral bir uşak, kraliçe bir mürebbiye kılığındaydı. Büyük ve gösterişli bir yolculuk arabası (*berline*) ile yola çıkıldı, ama gecikmeler birikti: sınıra doğru yerleştirilen süvari birlikleri kral ailesini bekleyemeyip dağıldı. Sainte-Menehould'da posta müdürü Jean-Baptiste Drouet, yolcuyu asignaların üzerindeki portreden tanıdı. Drouet kestirme yoldan Varennes'e ulaşarak alarm verdi; 21 Haziran gecesi araba Varennes'te durduruldu.`],
            ["Dönüş", `Meclisin gönderdiği milletvekilleri, aralarında Barnave ve Pétion'un bulunduğu bir heyet, aileyi Paris'e geri getirdi. 25 Haziran'da kral ailesi, yol boyunca toplanan sessiz kalabalıkların arasından Paris'e girdi; halka kralı alkışlamaması da yuhalaması da söylenmişti. Kral, Tuileries'de bıraktığı bildiride devrimin kendisine zorla kabul ettirdiği kararları kınamıştı.`],
            ["Sonuçları", `Meclis, anayasal monarşiyi kurtarmak için kralın “kaçırıldığı” kurgusunu benimsedi ve kralı geçici olarak görevden uzaklaştırmakla yetindi. Ancak kamuoyunda kralın ihaneti tartışılmaz hâle geldi; ilk kez açıkça cumhuriyet talebi yükseldi. Kralın görevden alınmasını isteyen dilekçe kampanyası [[champ-de-mars-katliami|Champ-de-Mars Katliamı]] ile sonuçlandı ve [[jakobenler|Jakoben Kulübü]]'nde bölünmeye yol açtı. Yurtdışında Avusturya ve Prusya, Ağustos 1791'de Pillnitz Bildirisi ile kral ailesine destek verdi; bu da [[devrim-savaslari|savaşa]] giden yolu açtı.`],
        ],
    });

    add({
        id: "champ-de-mars-katliami",
        title: "Champ-de-Mars Katliamı",
        sub: "17 Temmuz 1791",
        aka: ["Fusillade du Champ-de-Mars"],
        info: [
            ["Tarih", "17 Temmuz 1791"],
            ["Yer", "Champ-de-Mars, Paris"],
            ["Sorumlular", "Belediye başkanı Bailly, Ulusal Muhafız komutanı [[lafayette|Lafayette]]"],
            ["Kayıplar", "Tahminen 12 ile 50 arası ölü"],
        ],
        lead: `**Champ-de-Mars Katliamı**, 17 Temmuz 1791'de, [[varennes-kacisi|Varennes'e Kaçış]]'tan sonra kralın tahttan indirilmesini isteyen dilekçeyi imzalamak için Champ-de-Mars'ta toplanan kalabalığa Ulusal Muhafız'ın ateş açmasıdır. Olay, ılımlı anayasal monarşistler ile demokratlar ve cumhuriyetçiler arasındaki kopuşu kesinleştirdi.`,
        sections: [
            ["Olaylar", `Meclis 15 Temmuz'da kralı aklayan bir karar alınca Cordeliers Kulübü, kralın görevden alınmasını isteyen bir dilekçe hazırladı. 17 Temmuz Pazar günü binlerce kişi Vatan Sunağı'nda dilekçeyi imzalamak için toplandı. Sabah sunağın altında saklanan iki adamın linç edilmesi üzerine belediye başkanı Bailly sıkıyönetim ilan edip kırmızı bayrağı çekti. Lafayette komutasındaki Ulusal Muhafız alana girdi; taş atılması üzerine askerler kalabalığa ateş açtı.`],
            ["Sonuçları", `Ardından gelen baskı döneminde radikal gazeteler kapatıldı; [[georges-danton|Danton]] kısa süreliğine İngiltere'ye, [[jean-paul-marat|Marat]] yeraltına geçti. Bir gün önce ılımlılar [[jakobenler|Jakoben Kulübü]]'nden ayrılarak Feuillants Kulübü'nü kurmuştu. Lafayette ve Bailly'nin halk arasındaki itibarı bir daha düzelmedi; Bailly Kasım 1793'te bu olaydan dolayı aynı alanda idam edildi.`],
        ],
    });

    add({
        id: "devrim-savaslari",
        title: "Fransız Devrim Savaşları",
        sub: "Avrupa koalisyonlarına karşı savaşlar, 1792–1802",
        aka: ["Devrim Savaşları", "Birinci Koalisyon", "İkinci Koalisyon", "Guerres de la Révolution"],
        info: [
            ["Tarih", "20 Nisan 1792 – 25 Mart 1802"],
            ["Taraflar", "Fransa ve müttefik cumhuriyetler / Avusturya, Prusya, Büyük Britanya, İspanya, Hollanda, Sardinya, Rusya, Osmanlı Devleti ve diğerleri"],
            ["Önemli muharebeler", "[[valmy-muharebesi|Valmy]], Jemmapes, Fleurus, Rivoli, Piramitler, Marengo"],
            ["Sonuç", "Campo Formio (1797), Lunéville (1801), Amiens (1802) antlaşmaları"],
        ],
        lead: `**Fransız Devrim Savaşları**, devrimci Fransa ile Avrupa monarşilerinin oluşturduğu koalisyonlar arasında 1792–1802 yıllarında yapılan savaşlardır. Savunma savaşı olarak başlayan çatışmalar, Fransa'nın sınırlarını genişletmesi ve çevresinde “kardeş cumhuriyetler” kurmasıyla sonuçlandı; ardından gelen [[napolyon-savaslari|Napolyon Savaşları]] ile birlikte Avrupa'yı yirmi üç yıl boyunca savaşa sürükledi.`,
        sections: [
            ["Savaşın kökenleri", `Devrim, Avrupa'nın taçlı başlarını ve Fransa'dan kaçan göçmen soyluları kaygılandırıyordu. Ağustos 1791'de Avusturya ve Prusya, Pillnitz Bildirisi ile Fransız kral ailesine destek verdiklerini duyurdu. Fransa'da ise [[jacques-pierre-brissot|Brissot]] ve [[jirondenler|Jirondenler]], halkları zorbalara karşı özgürleştirecek bir “özgürlük haçlı seferi” istiyordu. Saray da Fransa'nın yenilip monarşinin yeniden güçleneceğini umuyordu. [[maximilien-robespierre|Robespierre]], “Kimse silahlı misyonerleri sevmez” diyerek savaşa karşı çıktı. 20 Nisan 1792'de [[yasama-meclisi|Yasama Meclisi]] Avusturya'ya savaş ilan etti; Prusya da Avusturya'nın yanında savaşa girdi.`],
            ["Birinci Koalisyon (1792–1797)", `İlk aylarda Fransız ordusu, subaylarının birçoğu yurtdışına kaçmış olduğundan ağır yenilgiler aldı. Prusya ordusunun ilerleyişi Paris'te [[10-agustos-1792|10 Ağustos ayaklanması]]na ve [[eylul-katliamlari|Eylül Katliamları]]na yol açtı. 20 Eylül 1792'de [[valmy-muharebesi|Valmy]]'de Prusyalılar durduruldu; Kasım'da Jemmapes zaferiyle Avusturya Hollandası (Belçika) ele geçirildi.

[[louis-xvi-nin-yargilanmasi-ve-idami|Kralın idamından]] sonra Büyük Britanya, Hollanda, İspanya ve İtalyan devletleri koalisyona katıldı. 1793 baharındaki yenilgiler ve iç isyanlar karşısında Cumhuriyet, Ağustos 1793'te tarihte ilk kez bütün bir ulusu seferber eden *levée en masse* (genel seferberlik) kararını aldı. Lazare Carnot'nun örgütlediği kitlesel ordular, 1794'te Fleurus'te zafer kazandı. 1795'te Prusya ve İspanya barış yaptı. [[napolyon-bonapart|Bonaparte]]'ın 1796–1797 İtalya seferi Avusturya'yı Campo Formio Antlaşması'na zorladı; Birinci Koalisyon dağıldı ve yalnızca Büyük Britanya savaşmaya devam etti.`],
            ["Mısır seferi ve İkinci Koalisyon (1798–1802)", `1798'de Bonaparte, İngiltere'nin Hindistan ile bağlantısını kesmek için Osmanlı'ya bağlı Mısır'a sefer düzenledi. Piramitler Muharebesi'ni kazandı, ancak Amiral Nelson Fransız donanmasını Ebukır'da (Aboukir) yok etti. Osmanlı Devleti Fransa'ya savaş açtı; Bonaparte'ın Suriye seferi Akka önlerinde durduruldu. Rusya, Avusturya, Büyük Britanya ve Osmanlı'nın oluşturduğu İkinci Koalisyon 1799'da İtalya'da ve Almanya'da Fransızları geriletti.

Bonaparte 1799'da Fransa'ya dönüp [[18-brumaire-darbesi|iktidarı ele geçirdi]]. Marengo (1800) ve Hohenlinden (1800) zaferlerinden sonra Avusturya ile Lunéville (1801), Büyük Britanya ile Amiens (1802) barışları imzalandı.`],
            ["Önemi", `Devrim savaşları savaşın doğasını değiştirdi. Paralı askerler ve küçük profesyonel ordular yerine yurttaş-askerlerden oluşan, vatanseverlik ve ideolojiyle güdülenen kitlesel ulusal ordular doğdu. Liyakatle yükselen genç generaller, Bonaparte gibi, siyasal güç kazandı. Savaş, devrimin iç siyasetini de derinden etkiledi: dış tehlike [[teror-donemi|Terör]]'ün başlıca gerekçesi oldu.`],
        ],
        see: ["valmy-muharebesi", "napolyon-bonapart", "brunswick-manifestosu"],
    });

    add({
        id: "10-agustos-1792",
        title: "10 Ağustos 1792 Ayaklanması",
        sub: "Tuileries Sarayı'nın basılması ve monarşinin düşüşü",
        aka: ["10 Ağustos", "Tuileries baskını", "Journée du 10 août"],
        info: [
            ["Tarih", "10 Ağustos 1792"],
            ["Yer", "[[tuileries-sarayi|Tuileries Sarayı]], Paris"],
            ["Saldıranlar", "Paris mahalleleri (sections), federeler, [[sans-culottes|sans-culotte]]'lar"],
            ["Savunanlar", "İsviçre Muhafızları, bazı Ulusal Muhafız birlikleri"],
            ["Sonuç", "Kralın görevden uzaklaştırılması; [[ulusal-konvansiyon|Konvansiyon]] seçimlerine karar"],
        ],
        lead: `**10 Ağustos 1792 Ayaklanması**, Paris halkı ve taşradan gelen gönüllülerin [[tuileries-sarayi|Tuileries Sarayı]]'nı basarak monarşiyi fiilen yıktığı olaydır. Ayaklanmanın ardından [[yasama-meclisi|Yasama Meclisi]] kralı görevden uzaklaştırdı ve genel oyla bir [[ulusal-konvansiyon|Ulusal Konvansiyon]] seçilmesine karar verdi. Bazı tarihçiler bu olayı “ikinci devrim” olarak adlandırır.`,
        sections: [
            ["Arka plan", `Savaşın kötü gidişi, kralın meclis kararlarını veto etmesi ve 20 Haziran 1792'deki ilk Tuileries baskınının sonuçsuz kalması Paris'te gerilimi artırdı. 11 Temmuz'da meclis “vatan tehlikede” ilan etti. Taşradan gelen federeler, aralarında [[marseillaise|La Marseillaise]]'i söyleyen Marsilyalılar, Paris'te toplandı. 1 Ağustos'ta Paris'te yayımlanan [[brunswick-manifestosu|Brunswick Bildirisi]], kral ailesine zarar verilirse Paris'in cezalandırılacağını açıkça tehdit ediyordu. Paris'in 48 mahallesinin çoğu kralın tahttan indirilmesini istedi.`],
            ["Ayaklanma", `9–10 Ağustos gecesi mahallelerin temsilcileri belediye binasında yasal belediye yönetimini devirerek “Ayaklanma Komünü”nü kurdu ([[paris-komunu|Paris Komünü]]). Sabah saatlerinde on binlerce silahlı kişi Tuileries'ye yürüdü. Kral ailesi, saray savunmasını bırakarak sabah erken saatlerde meclise sığındı. Sarayı savunan yaklaşık 900 İsviçre Muhafızı ile saldıranlar arasında çatışma çıktı. Kralın ateşkes emri geldiğinde İsviçrelilerin büyük bölümü katledilmişti. Saldıranlardan da yaklaşık 400 kişi öldü ya da yaralandı.`],
            ["Sonuçları", `Meclis, kralı görevden uzaklaştırdı; kral ailesi Temple kulesine hapsedildi. [[georges-danton|Danton]] adalet bakanı oldu. Erkekler için genel oy ilkesiyle bir Ulusal Konvansiyon seçilmesine karar verildi; “etkin” ve “edilgin” yurttaş ayrımı kaldırıldı. [[lafayette|Lafayette]] ordusunu Paris'e yürütmeyi denedi, başaramayınca Avusturyalılara sığındı. Ayaklanma, Eylül'de [[eylul-katliamlari|Eylül Katliamları]]'na ve 21 Eylül'de monarşinin resmen kaldırılmasına giden yolu açtı.`],
        ],
    });

    add({
        id: "eylul-katliamlari",
        title: "Eylül Katliamları",
        sub: "Paris hapishanelerinde toplu öldürmeler, 2–6 Eylül 1792",
        aka: ["Massacres de Septembre", "Eylül katliamı"],
        info: [
            ["Tarih", "2–6 Eylül 1792"],
            ["Yer", "Paris hapishaneleri (Abbaye, Carmes, La Force, Conciergerie, Bicêtre…)"],
            ["Ölü sayısı", "Yaklaşık 1.100–1.400"],
            ["Kurbanlar", "Çoğunluğu adi mahkûmlar; ayrıca rahipler, İsviçreli subaylar, soylular"],
        ],
        lead: `**Eylül Katliamları**, 2–6 Eylül 1792'de Paris hapishanelerinde tutulan mahkûmların kalabalıklar tarafından düzenlenen derme çatma “halk mahkemeleri” kararıyla toplu biçimde öldürülmesidir. Yaklaşık 1.100 ile 1.400 arasında insanın hayatını kaybettiği olaylar, devrimin şiddetinin ilk büyük örneği olarak Avrupa kamuoyunu dehşete düşürdü ve sonraki yıllarda siyasal bir silah olarak kullanıldı.`,
        sections: [
            ["Arka plan", `[[10-agustos-1792|10 Ağustos]]'tan sonra hapishaneler kralcı olduğundan şüphelenilenler ve yemin etmeyi reddeden rahiplerle doldu. Prusya ordusu Longwy'yi (23 Ağustos) ve Verdun'u (2 Eylül) aldı; Paris'e giden yol açık görünüyordu. Gönüllüler cepheye giderken, hapishanelerdeki “hainlerin” ayaklanıp savunmasız kalan kenti ele geçireceği korkusu yayıldı. [[jean-paul-marat|Marat]] gibi gazeteciler, cepheye gitmeden önce içerideki düşmanların temizlenmesi çağrısında bulunuyordu.`],
            ["Olaylar", `2 Eylül öğleden sonra, Abbaye hapishanesine götürülen rahiplerin taşındığı arabalar kalabalık tarafından durduruldu ve rahipler öldürüldü. Bunu Carmes manastırındaki tutuklu rahiplerin katliamı izledi. Sonraki dört gün boyunca kalabalıklar hapishaneleri dolaştı; birkaç dakikalık sorgulamaların ardından mahkûmların bir kısmı serbest bırakıldı, büyük bölümü ise avluda öldürüldü. Kraliçenin yakın dostu Lamballe Prensesi 3 Eylül'de La Force hapishanesinde öldürüldü ve başı bir mızrağa takılarak Temple önünde dolaştırıldı. Kurbanların yaklaşık dörtte üçü siyasal mahkûm değil, hırsızlar, sahtekârlar, fahişeler ve hatta Bicêtre'deki çocuklardı.`],
            ["Sorumluluk tartışması", `Ne meclis ne de Paris Komünü katliamları durdurmak için ciddi bir girişimde bulundu. Adalet bakanı [[georges-danton|Danton]]'un sessizliği sonradan çok eleştirildi. [[jirondenler|Jirondenler]], [[ulusal-konvansiyon|Konvansiyon]]'da “Eylülcüler” olarak adlandırdıkları [[jakobenler|Montanyarları]], özellikle Marat ve Danton'u katliamlardan sorumlu tutarak saldırdı; bu suçlamalar iki grup arasındaki düşmanlığın başlıca kaynaklarından biri oldu.`],
        ],
    });

    add({
        id: "valmy-muharebesi",
        title: "Valmy Muharebesi",
        sub: "20 Eylül 1792",
        aka: ["Valmy", "Bataille de Valmy"],
        info: [
            ["Tarih", "20 Eylül 1792"],
            ["Yer", "Valmy, Marne"],
            ["Fransız komutanlar", "Kellermann, Dumouriez"],
            ["Prusya komutanı", "Brunswick Dükü"],
            ["Kayıplar", "Fransız yaklaşık 300, Prusya yaklaşık 180"],
            ["Sonuç", "Fransız zaferi; Prusya geri çekilir"],
        ],
        lead: `**Valmy Muharebesi**, 20 Eylül 1792'de kuzeydoğu Fransa'daki Valmy köyü yakınında Fransız devrim ordusunun Brunswick Dükü komutasındaki Prusya ordusunu durdurduğu çarpışmadır. Askerî açıdan sınırlı bir topçu düellosu olmasına rağmen, Paris'e yönelen işgali durdurması ve Cumhuriyet'in ilanından bir gün önce gerçekleşmesi nedeniyle [[fransiz-ihtilali|devrimin]] kurtuluşu olarak görülür.`,
        quote: ["Bugün buradan ve bu günden itibaren dünya tarihinin yeni bir çağı başlıyor; siz de “oradaydım” diyebileceksiniz.", "Johann Wolfgang von Goethe"],
        sections: [
            ["Muharebe", `Verdun'u aldıktan sonra Argonne ormanlarını geçen Prusya ordusu, Paris yolunda Kellermann ve Dumouriez'nin ordularıyla karşılaştı. Sabah sisinin dağılmasıyla iki taraf arasında yoğun bir topçu düellosu başladı. Fransız topçusu, Eski Rejim döneminde Gribeauval tarafından geliştirilmiş üstün toplarıyla etkili oldu. Kellermann'ın kılıcının ucuna şapkasını takıp “Yaşasın ulus!” diye bağırdığı ve askerlerin bu çığlığı tekrarlayarak saflarını koruduğu anlatılır. Fransız piyadesinin dağılmayacağını gören Brunswick saldırı emrini vermekten vazgeçti.`],
            ["Sonuçları", `Hastalık, yağmur ve ikmal sorunları içindeki Prusya ordusu kısa süre sonra Fransa'dan çekildi. Aynı gün Paris'te toplanan [[ulusal-konvansiyon|Ulusal Konvansiyon]], ertesi gün monarşiyi kaldırdı. Valmy, gönüllülerden ve eski kraliyet birliklerinden oluşan yeni ordunun Avrupa'nın en saygın ordularından birine karşı direnebildiğini gösterdi. Muharebede genç bir subay olarak bulunan Chartres Dükü, sonradan 1830'da Fransızların Kralı Louis-Philippe olacaktı.`],
        ],
    });

    add({
        id: "louis-xvi-nin-yargilanmasi-ve-idami",
        title: "XVI. Louis'nin yargılanması ve idamı",
        sub: "Aralık 1792 – 21 Ocak 1793",
        aka: ["Kralın idamı", "Louis Capet davası", "Kralın yargılanması"],
        info: [
            ["Yargılama", "11 Aralık 1792 – 20 Ocak 1793"],
            ["Mahkeme", "[[ulusal-konvansiyon|Ulusal Konvansiyon]]"],
            ["Suçlama", "Ulusa ihanet ve devletin güvenliğine karşı suikast"],
            ["Avukatlar", "Malesherbes, Tronchet, de Sèze"],
            ["İdam", "21 Ocak 1793, Devrim Meydanı (bugün Concorde)"],
        ],
        lead: `**XVI. Louis'nin yargılanması ve idamı**, tahttan indirilen kral [[louis-xvi|XVI. Louis]]'nin Aralık 1792'den itibaren “Louis Capet” adıyla [[ulusal-konvansiyon|Ulusal Konvansiyon]] önünde yargılanması, ölüme mahkûm edilmesi ve 21 Ocak 1793'te Paris'te [[giyotin|giyotinle]] idam edilmesidir. Bir kralın kendi ulusu tarafından yargılanıp idam edilmesi, monarşilerin kutsallığına vurulmuş bir darbe olarak Avrupa'yı sarstı.`,
        quote: ["Hiç kimse masum olarak hüküm süremez.", "[[saint-just|Saint-Just]], Konvansiyon'daki konuşması, 13 Kasım 1792"],
        sections: [
            ["Yargılanma kararı", `Kralın yargılanıp yargılanamayacağı Konvansiyon'da uzun tartışmalara yol açtı. 1791 Anayasası kralın dokunulmazlığını öngörüyordu. [[saint-just|Saint-Just]] ve [[maximilien-robespierre|Robespierre]] ise kralın bir sanık değil bir düşman olduğunu, onu yargılamanın değil ulusun güvenliği için ortadan kaldırmanın söz konusu olduğunu savundu. 20 Kasım 1792'de [[tuileries-sarayi|Tuileries]]'de kralın gizli yazışmalarını içeren “demir dolap”ın (*armoire de fer*) bulunması, kralın yabancı güçlerle ve karşı-devrimcilerle ilişkisini ortaya koyarak dengeyi değiştirdi.`],
            ["Yargılama", `Kral 11 Aralık'ta Konvansiyon önüne çıkarıldı ve suçlamaları dinledi. Kendisini eski bakan Malesherbes, Tronchet ve genç avukat Raymond de Sèze savundu. De Sèze 26 Aralık'taki savunmasında, “Aranızda yargıç arıyorum ama yalnızca suçlayıcılar görüyorum” dedi. [[jirondenler|Jirondenler]], cezanın halk oylamasına sunulmasını önererek kralın hayatını kurtarmayı denedi.`],
            ["Oylamalar", `Konvansiyon dört ayrı oylama yaptı ve milletvekilleri oylarını kürsüden yüksek sesle açıkladı:

- **Suçluluk (15 Ocak 1793):** Neredeyse oybirliğiyle suçlu bulundu.
- **Halk oylaması (15 Ocak):** Kararın halka sunulması önerisi büyük çoğunlukla reddedildi.
- **Ceza (16–17 Ocak):** 721 milletvekilinden 387'si ölüm cezası yönünde (bunların bir kısmı ertelenmesi tartışılmak kaydıyla), 334'ü hapis, sürgün ya da koşullu ölüm yönünde oy verdi.
- **Erteleme (19 Ocak):** Cezanın ertelenmesi 380'e karşı 310 oyla reddedildi.

Kralın kuzeni Orléans Dükü, “Philippe Égalité” adını almış bir milletvekili olarak ölüm cezası yönünde oy verdi.`],
            ["İdam", `21 Ocak 1793 sabahı kral, Temple'dan kapalı bir arabayla Devrim Meydanı'na götürüldü. Yanında İrlandalı rahip Edgeworth de Firmont vardı. İskelede halka seslenmeye çalıştı: “Suçlandığım tüm suçlardan masum olarak ölüyorum. Ölümüme sebep olanları bağışlıyorum…” Davullar sesini bastırdı. Saat 10.22'de [[giyotin|giyotin]] düştü; cellat Charles-Henri Sanson kralın başını kalabalığa gösterdi. Kralın cesedi Madeleine mezarlığına gömüldü; kalıntıları 1815'te Saint-Denis Bazilikası'na taşındı.`],
            ["Sonuçları", `Kralın idamı Avrupa'da büyük bir öfkeye yol açtı ve birkaç hafta içinde Büyük Britanya, Hollanda ve İspanya ile savaş başladı ([[devrim-savaslari|Birinci Koalisyon]]). Fransa'da ise kralın ölümüne oy verenler (*régicides*) ile vermeyenler arasındaki ayrılık kalıcı oldu; 1815'te monarşi geri geldiğinde kral katili milletvekilleri sürgüne gönderildi. Kraliçe [[marie-antoinette|Marie-Antoinette]] dokuz ay sonra aynı meydanda idam edildi.`],
        ],
    });

    add({
        id: "vendee-savasi",
        title: "Vendée Savaşı",
        sub: "Batı Fransa'da kralcı ve katolik ayaklanma, 1793–1796",
        aka: ["Vendée", "Vandé savaşı", "Guerre de Vendée", "Vendée isyanı"],
        info: [
            ["Tarih", "Mart 1793 – 1796 (aralıklı olarak 1800'e kadar)"],
            ["Yer", "Vendée ve çevresi (Anjou, Poitou, Bretanya sınırı)"],
            ["İsyancılar", "Katolik ve Kraliyet Ordusu"],
            ["Önderler", "Cathelineau, d'Elbée, La Rochejaquelein, Charette, Stofflet"],
            ["Kayıplar", "Tahminen 150.000–200.000 (her iki taraf, siviller dahil)"],
            ["Sonuç", "Cumhuriyet'in zaferi; ağır yıkım"],
        ],
        lead: `**Vendée Savaşı**, Mart 1793'te batı Fransa'daki Vendée bölgesinde zorunlu asker toplamaya karşı başlayan ve kısa sürede katolik ve kralcı bir iç savaşa dönüşen ayaklanmadır. Cumhuriyet'in isyanı son derece sert yöntemlerle bastırması, on binlerce sivilin ölümüne yol açtı. Savaş, [[fransiz-ihtilali|devrimin]] en kanlı ve en çok tartışılan bölümlerinden biridir.`,
        sections: [
            ["Nedenleri", `Vendée'nin bocage denilen, çitlerle bölünmüş kırsal bölgesinde köylüler, din adamlarına güçlü biçimde bağlıydı. [[ruhban-sinifinin-medeni-anayasasi|Ruhban Sınıfının Medeni Anayasası]]'na yemin etmeyi reddeden rahiplerin görevden alınması ve yerlerine “anayasal” rahiplerin getirilmesi derin bir öfke yarattı. Ulusal mallar satışından burjuvazinin yararlanması, yeni vergiler ve [[louis-xvi-nin-yargilanmasi-ve-idami|kralın idamı]] bu öfkeyi büyüttü. Kıvılcım, Şubat 1793'te [[ulusal-konvansiyon|Konvansiyon]]'un 300.000 kişilik asker toplama kararı oldu: kura ile asker seçilmesi Mart başında ayaklanmayı başlattı.`],
            ["Savaşın seyri", `İsyancılar başlangıçta yerel önderler, Cathelineau gibi bir arabacı ya da Stofflet gibi bir bekçi etrafında örgütlendi; ardından askerî deneyimi olan soylular, d'Elbée, Bonchamps, La Rochejaquelein ve Charette, komutayı üstlendi. “Katolik ve Kraliyet Ordusu” göğüslerine İsa'nın Kutsal Kalbi armasını taktı. 1793 baharında ve yazında Cholet, Fontenay, Saumur gibi kentleri aldılar, ancak Haziran'da Nantes kuşatmasında başarısız oldular; Cathelineau ölümcül biçimde yaralandı.

Ekim 1793'te Cholet'de yenilen isyancılar, on binlerce sivil ile birlikte Loire nehrini geçerek İngiliz yardımı almak için Granville limanına yürüdü (*Virée de Galerne*). Limanı alamayan ordu Le Mans'da (12–13 Aralık) ve Savenay'de (23 Aralık 1793) yok edildi.`],
            ["Baskı", `İsyanın askerî olarak çöküşünden sonra baskı en ağır biçimini aldı. Nantes'ta görevli milletvekili Carrier, mahkûmları Loire nehrine sürüklenen teknelerde toplu olarak boğdurdu (*noyades*). Ocak–Mayıs 1794'te general Turreau komutasındaki “cehennem kolları” (*colonnes infernales*) bölgeyi baştan başa dolaşarak köyleri yaktı, kadın ve çocuklar dahil binlerce sivili öldürdü. Charette ve Stofflet önderliğindeki direniş 1796'ya kadar sürdü; ikisi de yakalanıp kurşuna dizildi. Kuzeyde Bretanya'da ise *Chouannerie* adı verilen kralcı gerilla hareketi devam etti.`],
            ["Bilanço ve tartışmalar", `Vendée savaşında hayatını kaybedenlerin sayısı kesin olarak bilinmemekle birlikte, araştırmalar her iki taraftan 150.000 ile 200.000 arasında bir kayıp öngörür. Bazı yazarlar 1980'lerden itibaren yaşananları “soykırım” olarak nitelendirmiş; tarihçilerin çoğu ise bu kavramı uygun bulmayarak olayları iç savaş koşullarında işlenmiş kitlesel savaş suçları olarak değerlendirmiştir. Vendée, Fransız belleğinde devrimin karanlık yüzünün simgesi olarak kalmıştır.`],
        ],
        see: ["teror-donemi", "ruhban-sinifinin-medeni-anayasasi"],
    });

    add({
        id: "teror-donemi",
        title: "Terör Dönemi",
        sub: "La Terreur, Eylül 1793 – Temmuz 1794",
        aka: ["Terör", "La Terreur", "Büyük Terör", "Şüpheliler Yasası", "Dehşet Dönemi"],
        info: [
            ["Tarih", "5 Eylül 1793 – 27 Temmuz 1794 (yaygın kabul)"],
            ["Yönetim", "[[kamu-selameti-komitesi|Kamu Selameti Komitesi]], Genel Güvenlik Komitesi"],
            ["Başlıca isimler", "[[maximilien-robespierre|Robespierre]], [[saint-just|Saint-Just]], Couthon, Billaud-Varenne, Collot d'Herbois"],
            ["Araçlar", "[[devrimci-mahkeme|Devrimci Mahkeme]], Şüpheliler Yasası, [[giyotin|giyotin]]"],
            ["Resmî idamlar", "Yaklaşık 17.000"],
            ["Sona eriş", "[[thermidor-darbesi|Thermidor Darbesi]]"],
        ],
        lead: `**Terör Dönemi** (*la Terreur*), [[fransiz-ihtilali|Fransız İhtilali]] sırasında, yaklaşık Eylül 1793'ten Temmuz 1794'e kadar süren ve devrimci hükûmetin iç ve dış tehlikelere karşı olağanüstü baskı yöntemlerine başvurduğu dönemdir. [[kamu-selameti-komitesi|Kamu Selameti Komitesi]]'nin yönetimi altında on binlerce kişi tutuklandı, yaklaşık 17.000 kişi resmî mahkeme kararıyla idam edildi; yargısız infazlar ve hapishanelerde ölenlerle birlikte kurban sayısının çok daha yüksek olduğu tahmin edilir. “Terörizm” sözcüğü de bu dönemden türemiştir.`,
        quote: ["Barışta halk yönetiminin dayanağı erdemse, devrim sırasında halk yönetiminin dayanağı hem erdem hem terördür: erdem olmadan terör uğursuzdur; terör olmadan erdem güçsüzdür.", "[[maximilien-robespierre|Robespierre]], 5 Şubat 1794"],
        sections: [
            ["Nedenleri", `1793 yazında Cumhuriyet varlık mücadelesi veriyordu. Sınırlarda Avrupa koalisyonunun orduları ilerliyor, batıda [[vendee-savasi|Vendée]] isyanı sürüyor, Lyon, Marsilya ve Bordeaux gibi kentler [[jirondenler|Jirondenlerin]] tasfiyesinden sonra Paris'e karşı ayaklanmış bulunuyordu. Toulon limanı İngilizlere teslim edilmişti. [[jean-paul-marat|Marat]]'nın öldürülmesi, ekmek kıtlığı ve [[asignat|asignaların]] değer kaybı Paris halkını radikalleştiriyordu. [[sans-culottes|Sans-culotte]]'lar “hainlerin” cezalandırılmasını ve fiyat kontrollerini talep ediyordu.

Tarihçiler, Terör'ün nedenlerini savaş ve iç savaş koşullarına mı (“koşullar tezi”), yoksa devrimci ideolojinin kendi iç mantığına mı bağlamak gerektiğini uzun süre tartışmıştır.`],
            ["Kurumlar ve yasalar", `- **[[devrimci-mahkeme|Devrimci Mahkeme]] (Mart 1793):** Karşı-devrimci suçları yargılamak için kuruldu; kararlarına itiraz edilemiyordu.
- **[[kamu-selameti-komitesi|Kamu Selameti Komitesi]] (Nisan 1793):** Savaş ve yürütmeyi yöneten, fiilen hükûmet işlevi gören kurul.
- **5 Eylül 1793:** Sans-culotte'ların Konvansiyon'u kuşatması üzerine “terör günün gündemine” alındı; devrimci ordular kuruldu.
- **Şüpheliler Yasası (17 Eylül 1793):** Soylular, göçmenlerin akrabaları, eski memurlar ve “davranışlarıyla, ilişkileriyle, söz ya da yazılarıyla zorbalığın ya da federalizmin yandaşı” olduğunu gösteren herkesin tutuklanmasına imkân verdi.
- **Genel Maksimum (29 Eylül 1793):** Temel gıda maddelerinin fiyatlarına ve ücretlere tavan getirildi.
- **14 Frimaire Yasası (4 Aralık 1793):** Devrimci hükûmetin merkezileşmesini kurumsallaştırdı.
- **22 Prairial Yasası (10 Haziran 1794):** Sanıkların avukat tutma ve tanık çağırma hakkını kaldırdı, tek ceza olarak ölümü bıraktı; “Büyük Terör”ü başlattı.`],
            ["Terörün kurbanları", `Paris'te Devrimci Mahkeme yaklaşık 2.600 kişiyi ölüme mahkûm etti. Kraliçe [[marie-antoinette|Marie-Antoinette]] (16 Ekim 1793), Jironden milletvekilleri (31 Ekim 1793), [[olympe-de-gouges|Olympe de Gouges]] (3 Kasım 1793), Madame Roland (8 Kasım 1793), eski belediye başkanı Bailly, kimyager Lavoisier (8 Mayıs 1794) en tanınmış kurbanlar arasındadır. Devrimin önderleri de kurtulamadı: Hébertçiler (Mart 1794), [[georges-danton|Danton]] ve [[camille-desmoulins|Desmoulins]] (5 Nisan 1794).

İdamların büyük çoğunluğu taşrada, özellikle isyan bölgelerinde gerçekleşti. Lyon'da yüzlerce kişi toplu kurşuna dizildi, kentin adı “Özgürleşmiş Kent” (*Ville-Affranchie*) yapıldı. Nantes'ta mahkûmlar Loire'da boğuldu. Toulon'da İngilizlerden geri alındıktan sonra yüzlerce kişi kurşuna dizildi. Tarihçi Donald Greer'in klasik araştırmasına göre idam edilenlerin büyük çoğunluğu soylu ya da rahip değil, köylü ve işçilerdi.`],
            ["Kültürel devrim", `Terör yalnızca bir baskı politikası değildi; Cumhuriyet aynı zamanda “yeni insan”ı yaratmaya çalıştı. [[devrim-takvimi|Devrim Takvimi]] Ekim 1793'te kabul edildi. Hristiyanlıktan arındırma kampanyası sırasında kiliseler kapatıldı, çan ve gümüş eşyalar eritildi, Notre-Dame'da Akıl Bayramı düzenlendi (10 Kasım 1793). Robespierre bu ateist eğilime karşı Haziran 1794'te [[en-yuce-varlik-kultu|En Yüce Varlık Kültü]]'nü başlattı. Sokak ve kent adları değiştirildi, insanlar birbirine “yurttaş” diye seslenmeye ve “sen” diye hitap etmeye başladı. Aynı dönemde 4 Şubat 1794'te sömürgelerde kölelik kaldırıldı.`],
            ["Sonu", `1794 yazında Fleurus zaferi dış tehlikeyi büyük ölçüde ortadan kaldırdı; buna karşın Büyük Terör hız kazandı. Komite içindeki ve Konvansiyon'daki gerilimler, Robespierre'in yeni bir tasfiye listesi hazırladığı korkusuyla birleşti. 9 Thermidor II'de (27 Temmuz 1794) Robespierre ve yandaşları devrildi ve ertesi gün idam edildi. [[thermidor-darbesi|Thermidor]]'dan sonra hapishaneler boşaltıldı, Terör'ün kurumları tasfiye edildi.`],
        ],
        see: ["kamu-selameti-komitesi", "devrimci-mahkeme", "maximilien-robespierre", "giyotin"],
    });

    add({
        id: "thermidor-darbesi",
        title: "Thermidor Darbesi",
        sub: "9 Thermidor II, 27 Temmuz 1794",
        aka: ["9 Thermidor", "Thermidor", "Thermidorcu tepki", "Robespierre'in düşüşü"],
        info: [
            ["Tarih", "9–10 Thermidor II (27–28 Temmuz 1794)"],
            ["Yer", "[[ulusal-konvansiyon|Ulusal Konvansiyon]] ve Paris belediye binası"],
            ["Devrilenler", "[[maximilien-robespierre|Robespierre]], [[saint-just|Saint-Just]], Couthon ve yandaşları"],
            ["Önde gelen muhalifler", "Tallien, Fouché, Barras, Billaud-Varenne, Collot d'Herbois"],
            ["Sonuç", "[[teror-donemi|Terör]]'ün sonu; Thermidorcu tepki"],
        ],
        lead: `**Thermidor Darbesi**, [[devrim-takvimi|Devrim Takvimi]]'ne göre II. Yıl'ın 9 Thermidor'unda (27 Temmuz 1794) [[ulusal-konvansiyon|Ulusal Konvansiyon]]'un [[maximilien-robespierre|Robespierre]] ve yandaşlarını tutuklatarak devirdiği olaydır. Robespierre ve yirmi bir arkadaşı ertesi gün yargılanmadan giyotine gönderildi. Darbe, [[teror-donemi|Terör Dönemi]]'ni sona erdirdi ve “Thermidorcu tepki” adıyla anılan ılımlılaşma dönemini başlattı. “Thermidor” sözcüğü o günden beri bir devrimin geri çekilme evresini anlatmak için kullanılır.`,
        sections: [
            ["Arka plan", `1794 yazında [[kamu-selameti-komitesi|Kamu Selameti Komitesi]] içinde derin ayrılıklar vardı. Carnot gibi üyeler Robespierre'in askerî işlere karışmasından, Billaud-Varenne ve Collot d'Herbois onun kişisel otoritesinden, Genel Güvenlik Komitesi ise yetkilerinin elinden alınmasından rahatsızdı. Taşrada aşırılıklarıyla tanınan ve Paris'e geri çağrılan Tallien, Fouché ve Barras gibi görevli milletvekilleri, Robespierre'in kendilerini hedef alacağından korkuyordu. [[en-yuce-varlik-kultu|En Yüce Varlık Bayramı]]'nda Robespierre'in öne çıkması, onun bir diktatör olmak istediği söylentilerini besledi. Robespierre ise Haziran sonundan itibaren Komite toplantılarına katılmayı bıraktı.`],
            ["8 Thermidor", `26 Temmuz'da Robespierre Konvansiyon'da uzun bir konuşma yaparak, isim vermeden, Komitelerde ve mecliste “arındırılması” gereken hainlerin bulunduğunu söyledi. İsimleri açıklaması istendiğinde reddetti. Bu belirsiz tehdit, kendini tehlikede hisseden herkesi birleştirdi; gece boyunca muhalifler Ova'nın ılımlı milletvekillerini ikna etti.`],
            ["9 Thermidor", `27 Temmuz'da [[saint-just|Saint-Just]] kürsüye çıktığında Tallien sözünü kesti. Robespierre'in konuşmasına izin verilmedi; boğuk sesi üzerine bir milletvekili “Danton'un kanı seni boğuyor!” diye bağırdı. Konvansiyon, Robespierre, kardeşi Augustin, Saint-Just, Couthon ve Le Bas'nın tutuklanmasına karar verdi.

[[paris-komunu|Paris Komünü]] tutukluları serbest bıraktırarak belediye binasına götürdü ve ayaklanma çağrısı yaptı, ancak mahallelerin çoğu harekete geçmedi. Konvansiyon tutukluları “kanun dışı” ilan etti. Gece Barras komutasındaki birlikler belediye binasına girdi. Robespierre'in çenesi bir kurşunla parçalandı (kendini vurmaya mı çalıştığı, yoksa bir jandarmanın mı vurduğu tartışmalıdır); Le Bas intihar etti, Augustin Robespierre pencereden atladı.`],
            ["İdamlar", `10 Thermidor (28 Temmuz) akşamı Robespierre, Saint-Just, Couthon ve diğerleri, kimlik tespitinden başka bir yargılama yapılmadan Devrim Meydanı'nda giyotinle idam edildi. Ertesi gün Komün'ün 70'ten fazla üyesi de idam edildi; bu, devrim tarihinin en büyük toplu idamıydı.`],
            ["Thermidorcu tepki", `Darbeyi yapanların çoğu Terör'ün aktif uygulayıcılarıydı ve başlangıçta terörü sona erdirmeyi amaçlamıyorlardı. Ancak kamuoyunun baskısıyla hapishaneler boşaltıldı, 22 Prairial Yasası kaldırıldı, [[jakobenler|Jakoben Kulübü]] Kasım 1794'te kapatıldı, Genel Maksimum kaldırıldı. “Altın gençlik” (*jeunesse dorée*) denilen genç burjuvalar sokaklarda eski Jakobenlere saldırdı. Nantes'taki boğdurmaların sorumlusu Carrier ve Devrimci Mahkeme savcısı Fouquier-Tinville yargılanıp idam edildi.

Fiyat serbestliği ve sert kış korkunç bir enflasyon ve açlık getirdi. 1795 baharındaki Germinal ve Prairial ayaklanmalarının bastırılması, Paris halk hareketinin sonunu getirdi. Konvansiyon, yeni bir anayasa ile [[direktuvar|Direktuvar]] rejimini kurdu.`],
        ],
    });

    add({
        id: "18-brumaire-darbesi",
        title: "18 Brumaire Darbesi",
        sub: "9–10 Kasım 1799",
        aka: ["18 Brumaire", "Brumaire darbesi", "Coup d'État du 18 Brumaire"],
        info: [
            ["Tarih", "18–19 Brumaire VIII (9–10 Kasım 1799)"],
            ["Yer", "Paris ve Saint-Cloud Şatosu"],
            ["Düzenleyenler", "[[napolyon-bonapart|Napolyon Bonapart]], [[sieyes|Sieyès]], Roger Ducos, Lucien Bonaparte, Talleyrand, Fouché"],
            ["Devrilen", "[[direktuvar|Direktuvar]]"],
            ["Sonuç", "Konsüllük rejimi; [[fransiz-ihtilali|devrimin]] sonu"],
        ],
        lead: `**18 Brumaire Darbesi**, [[napolyon-bonapart|Napolyon Bonapart]]'ın direktör [[sieyes|Sieyès]] ile birlikte 9–10 Kasım 1799'da [[direktuvar|Direktuvar]] rejimini devirerek iktidarı ele geçirdiği darbedir. Darbe sonucunda üç konsüllü Konsüllük rejimi kuruldu ve Birinci Konsül olarak Bonaparte Fransa'nın fiilî hâkimi oldu. Bu olay genellikle [[fransiz-ihtilali|Fransız İhtilali]]'nin bitişi olarak kabul edilir.`,
        quote: ["Yurttaşlar, devrim kendisini başlatan ilkelere bağlanmıştır. Devrim sona ermiştir.", "Konsüllerin bildirisi, 15 Aralık 1799"],
        sections: [
            ["Arka plan", `1799'da Direktuvar her yönden kriz içindeydi: İkinci Koalisyon karşısında İtalya ve Almanya'da yenilgiler alınmış, hazine boşalmış, batıda kralcı ayaklanmalar yeniden başlamıştı. Meclislerde güçlenen yeni Jakoben grup, zorunlu borç ve rehine yasası gibi sert önlemler aldırmıştı. Direktör Sieyès, anayasayı değiştirip yürütmeyi güçlendirmek için ordudan bir “kılıç” arıyordu; aday olarak düşündüğü general Joubert savaşta öldü.

Bonaparte, Mısır'daki ordusunu bırakarak Ekim 1799'da Fransa'ya döndü ve kahraman gibi karşılandı. Kardeşi Lucien Beşyüzler Meclisi başkanıydı. Sieyès ile Bonaparte'ın ittifakı kısa sürede kuruldu.`],
            ["18 Brumaire (9 Kasım)", `Yaşlılar Meclisi, uydurma bir “Jakoben komplosu” bahanesiyle meclislerin Paris dışındaki Saint-Cloud Şatosu'na taşınmasına ve Paris birliklerinin komutasının Bonaparte'a verilmesine karar verdi. Beş direktörden Sieyès ve Roger Ducos önceden istifa etmişti; Barras ikna edilerek istifa ettirildi, diğer iki direktör gözetim altına alındı.`],
            ["19 Brumaire (10 Kasım)", `Saint-Cloud'da işler planlandığı gibi gitmedi. Bonaparte'ın Yaşlılar Meclisi'ndeki konuşması karışık ve etkisizdi. Beşyüzler Meclisi'ne girdiğinde ise milletvekilleri “Kahrolsun diktatör!”, “Kanun dışı!” diye bağırarak üzerine yürüdü; Bonaparte salondan sürüklenerek çıkarıldı. Durumu Lucien Bonaparte kurtardı: askerlere, meclisin “hançerli milletvekilleri” tarafından tehdit altında olduğunu söyledi ve gerekirse kendi kardeşini öldüreceğine yemin etti. Murat komutasındaki grenadiyeler salonu boşalttı. Gece toplanan küçük bir milletvekili grubu Direktuvar'ı kaldırarak geçici bir konsüllük kurdu: Bonaparte, Sieyès ve Roger Ducos.`],
            ["Sonuçları", `Aralık 1799'da kabul edilen VIII. Yıl Anayasası, gücü Birinci Konsül Bonaparte'ın elinde topladı; halkoylamasında büyük bir çoğunlukla onaylandığı açıklandı, ancak sonuçlar sonradan şişirilmişti. Bonaparte 1802'de ömür boyu konsül, 2 Aralık 1804'te imparator oldu. 18 Brumaire, bir devrimin ordu tarafından “tamamlanmasının” klasik örneği olarak siyasal düşüncede yerini aldı; [[karl-marx|Karl Marx]], 1851'de III. Napolyon'un darbesini anlattığı eserine *Louis Bonaparte'ın 18 Brumaire'i* adını verdi.`],
        ],
    });
})();
