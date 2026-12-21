/* French Revolution: concepts, institutions and groups. */
(function () {
    "use strict";
    const add = (a) => WIKI.add(Object.assign({ topic: "fransiz-ihtilali", cat: "kavram" }, a));

    add({
        id: "eski-rejim",
        title: "Eski Rejim",
        sub: "Ancien Régime, devrim öncesi Fransa'nın düzeni",
        aka: ["Ancien Régime", "Ancien Regime", "Mutlak monarşi"],
        info: [
            ["Dönem", "Yaklaşık XVI. yüzyıl – 1789"],
            ["Yönetim", "Mutlak monarşi"],
            ["Toplum", "[[uc-zumre|Üç zümre]]: ruhban sınıfı, soylular, Üçüncü Zümre"],
            ["Son hükümdarı", "[[louis-xvi|XVI. Louis]]"],
            ["Sona erişi", "[[4-agustos-gecesi|4 Ağustos 1789]] kararları"],
        ],
        lead: `**Eski Rejim** (*Ancien Régime*), devrimciler tarafından [[fransiz-ihtilali|Fransız İhtilali]]'nden önceki Fransa'nın siyasal ve toplumsal düzenini tanımlamak için kullanılan addır. Mutlak monarşi, doğuştan gelen ayrıcalıklara dayalı zümreler toplumu, senyörlük hakları ve Katolik Kilisesi'nin ayrıcalıklı konumu bu düzenin temel özellikleriydi. Kavram, devrimin yıktığı dünyayı yeni düzene karşıt olarak tanımlamak için doğdu.`,
        sections: [
            ["Mutlak monarşi", `Eski Rejim'de kral, gücünü Tanrı'dan aldığı kabul edilen, yasaların kaynağı olan mutlak bir hükümdardı. XIV. Louis (1643–1715) döneminde zirveye ulaşan bu sistemde soylular [[versay-sarayi|Versay]] sarayına çekilerek denetim altına alındı; ülke, kralın atadığı *intendant*'lar (vali benzeri görevliler) aracılığıyla yönetildi. Ancak monarşinin gücü sınırsız değildi: eyaletlerin kendi gelenekleri ve ayrıcalıkları vardı, yasaların tescil edilmesi gereken yüksek mahkemeler (*parlements*) sık sık krala direniyordu. Kral, mühürlü emirlerle (*lettres de cachet*) kişileri yargılamadan hapsedebiliyordu.`],
            ["Ayrıcalıklar toplumu", `Toplum, eşit yurttaşlardan değil, farklı hak ve yükümlülüklere sahip zümrelerden, loncalardan, kentlerden ve eyaletlerden oluşuyordu. “Ayrıcalık” (*privilège*, kelime anlamıyla “özel yasa”) bu düzenin temel kavramıydı. Ruhban sınıfı ve soylular vergi muafiyetlerine ve onur haklarına sahipti; [[uc-zumre|Üçüncü Zümre]] ise vergilerin büyük bölümünü taşıyordu. Devlet memuriyetleri satılık ve miras bırakılabilir nitelikteydi (*vénalité des offices*); zengin burjuvalar bu yolla soyluluk unvanı satın alabiliyordu.`],
            ["Ekonomi ve vergiler", `Nüfusun yaklaşık beşte dördü köylüydü. Köylüler toprağın önemli bir kısmına sahip olsa da senyörlerine aidat (*cens*), ürün payı (*champart*), değirmen, fırın ve şarap presi gibi tekelleri kullanma bedeli (*banalités*) ödüyor, angarya (*corvée*) yapıyorlardı. Kiliseye ürünün yaklaşık onda birini öşür (*dîme*) olarak veriyorlardı. Krala ödenen başlıca vergiler doğrudan vergi *taille*, nüfus vergisi *capitation*, yirmide bir vergisi *vingtième* ve nefret edilen tuz vergisi *gabelle* idi. Ülke içinde gümrük duvarları, farklı ölçü birimleri ve yasalar ticareti zorlaştırıyordu.`],
            ["Krizi", `XVIII. yüzyılın sonunda Eski Rejim, yapısal sorunlarını çözemez hâle geldi. Savaşlar nedeniyle büyüyen kamu borcu, ayrıcalıklar yüzünden adil bir vergi sistemi kurulamaması ve [[aydinlanma|Aydınlanma]]'nın geleneksel otoriteyi sorgulaması bir araya geldi. Turgot, [[jacques-necker|Necker]], Calonne ve Brienne gibi bakanların reform girişimleri ayrıcalıklı kesimlerin direnciyle karşılaştı. 1788'de devletin ödemeleri durdurması, [[etats-generaux|Genel Meclis]]'in toplanmasına ve devrime yol açtı.`],
            ["Kavramın tarihi", `“Eski Rejim” ifadesi ilk kez 1789–1790'da devrimciler tarafından, artık geride kalmış olan eski düzeni küçümseyerek tanımlamak için kullanıldı. Alexis de Tocqueville'in *Eski Rejim ve Devrim* (1856) adlı eseri, devrimin Eski Rejim'le kopuştan çok onun merkezileştirici eğilimlerinin sürdürülmesi olduğunu savunarak kavramın tarih yazımındaki yerini sağlamlaştırdı. Kavram sonradan başka ülkelerin devrim öncesi düzenleri için de kullanılmaya başlandı.`],
        ],
        see: ["uc-zumre", "aydinlanma", "louis-xvi"],
    });

    add({
        id: "uc-zumre",
        title: "Üç Zümre",
        sub: "Ruhban sınıfı, soylular ve Üçüncü Zümre",
        aka: ["Üçüncü Zümre", "Tiers état", "Birinci Zümre", "İkinci Zümre", "Zümreler", "Ruhban sınıfı", "Soylular", "Burjuvazi"],
        info: [
            ["Birinci Zümre", "Ruhban sınıfı; yaklaşık 130.000 kişi"],
            ["İkinci Zümre", "Soylular; yaklaşık 120.000–350.000 kişi"],
            ["Üçüncü Zümre", "Geri kalan herkes; nüfusun yüzde 97'sinden fazlası"],
            ["Toplam nüfus", "Yaklaşık 28 milyon (1789)"],
        ],
        lead: `**Üç Zümre** (*les trois ordres* ya da *états*), [[eski-rejim|Eski Rejim]] Fransa'sında toplumun hukuken ayrıldığı üç sınıftır: dua edenler (ruhban sınıfı), savaşanlar (soylular) ve çalışanlar (**Üçüncü Zümre**). İlk iki zümrenin ayrıcalıkları ile nüfusun ezici çoğunluğunu oluşturan Üçüncü Zümre'nin yükü arasındaki dengesizlik, [[fransiz-ihtilali|Fransız İhtilali]]'nin temel nedenlerinden biriydi.`,
        sections: [
            ["Birinci Zümre: Ruhban sınıfı", `Katolik Kilisesi'nin din adamları Birinci Zümre'yi oluşturuyordu. Kilise, Fransa topraklarının yaklaşık yüzde 6–10'una sahipti ve öşür gelirleri alıyordu. Doğrudan vergi ödemiyor, bunun yerine krala gönüllü bir “bağış” (*don gratuit*) veriyordu. Ancak zümre kendi içinde derin biçimde bölünmüştü: piskoposlar ve başrahipler neredeyse tamamen soylu ailelerden geliyor ve büyük gelirlere sahip oluyordu; köy papazları ise çoğunlukla yoksuldu ve halka yakındı. 1789'da [[uc-zumre|Üçüncü Zümre]] ile birleşen ilk din adamları bu köy papazlarıydı.`],
            ["İkinci Zümre: Soylular", `Soylular, vergi muafiyetleri, kılıç taşıma ve av hakları, kendilerine özel mahkemeler ve orduda, kilisede, yüksek yönetimde üst makamlara erişim gibi ayrıcalıklara sahipti. Köylülerden senyörlük aidatları topluyorlardı. Soylular da tek tip değildi: eski askerî soylular (*noblesse d'épée*), yüksek yargı ve idari makamları satın alarak soylulaşmış “cüppe soyluları” (*noblesse de robe*), saray soyluları ve taşradaki yoksul soylular. Bir kısmı, [[lafayette|Lafayette]] ve [[mirabeau|Mirabeau]] gibi, liberal fikirleri benimsemişti.`],
            ["Üçüncü Zümre", `Üçüncü Zümre, ayrıcalıklı olmayan herkesi kapsıyordu. İçinde çok farklı toplumsal gruplar bulunuyordu:

- **Burjuvazi:** Tüccarlar, bankerler, sanayiciler, avukatlar, hekimler ve memurlar. Zengin ve eğitimliydiler; [[aydinlanma|Aydınlanma]] fikirlerini benimsemişlerdi, ama doğuştan gelen ayrıcalıklar nedeniyle siyasal güçten ve yüksek makamlardan dışlanıyorlardı. 1789'da Üçüncü Zümre milletvekillerinin büyük çoğunluğu avukat ve hukukçuydu.
- **Kent halkı:** Zanaatkârlar, dükkâncılar, kalfalar, işçiler ve hizmetçiler. Ekmek fiyatlarındaki artıştan en çok etkilenen bu kesim, sonradan [[sans-culottes|sans-culotte]] hareketinin tabanını oluşturdu.
- **Köylüler:** Nüfusun yaklaşık yüzde 80'i. Bir kısmı toprak sahibiydi, büyük bölümü ise kiracı, ortakçı ya da tarım işçisiydi. Krala, kiliseye ve senyöre ödedikleri vergiler ve aidatlar ağır bir yüktü.`],
            ["1789'da zümreler sorunu", `[[etats-generaux|Genel Meclis]]'te her zümrenin tek oy kullanması, Üçüncü Zümre'nin her zaman azınlıkta kalması demekti. [[sieyes|Sieyès]]'nin *[[ucuncu-zumre-nedir|Üçüncü Zümre Nedir?]]* broşürü bu adaletsizliği dile getirdi. Üçüncü Zümre'nin 17 Haziran 1789'da kendini [[ulusal-meclis|Ulusal Meclis]] ilan etmesi ve [[4-agustos-gecesi|4 Ağustos]] kararları, zümre ayrımına son verdi: artık yalnızca hukuk önünde eşit yurttaşlar vardı.`],
        ],
    });

    add({
        id: "aydinlanma",
        title: "Aydınlanma",
        sub: "XVIII. yüzyıl düşünce akımı",
        aka: ["Lumières", "Aydınlanma Çağı", "Ansiklopedi", "Encyclopédie", "Filozoflar"],
        info: [
            ["Dönem", "Yaklaşık 1680–1800"],
            ["Merkezler", "Paris, Londra, Edinburgh, Amsterdam, Berlin"],
            ["Fransız düşünürler", "[[montesquieu|Montesquieu]], [[voltaire|Voltaire]], [[jean-jacques-rousseau|Rousseau]], Diderot, d'Alembert, Condorcet"],
            ["Simge eser", "*Ansiklopedi* (1751–1772)"],
        ],
        lead: `**Aydınlanma** (Fransızca *les Lumières*, “ışıklar”), XVII. yüzyılın sonundan XVIII. yüzyılın sonuna kadar Avrupa'da etkili olan; aklı, bilimsel yöntemi, bireysel özgürlüğü ve hoşgörüyü gelenek, dinî dogma ve mutlak otoriteye karşı savunan düşünce akımıdır. Fransız Aydınlanması'nın düşünürleri, “filozoflar” (*philosophes*), [[fransiz-ihtilali|Fransız İhtilali]]'nin düşünsel zeminini hazırladı.`,
        quote: ["Aydınlanma, insanın kendi suçu olan ergin olmayış durumundan kurtulmasıdır… Aklını kullanma cesaretini göster!", "Immanuel Kant, *Aydınlanma Nedir?* (1784)"],
        sections: [
            ["Temel fikirler", `Aydınlanma düşünürleri, bilimsel devrimin, özellikle Newton'un başarısından etkilenerek insan aklının doğayı olduğu kadar toplumu da anlayabileceğine ve iyileştirebileceğine inanıyordu. İngiliz filozof John Locke'un yaşam, özgürlük ve mülkiyet gibi doğal haklar ve yönetilenlerin rızasına dayanan yönetim fikirleri merkezî bir yer tutuyordu. Başlıca temalar şunlardı:

- Aklın ve deneyin otoritesi; batıl inançlara ve dogmalara karşı eleştiri
- Dinî hoşgörü ve çoğu durumda deizm; Kilisenin siyasal gücüne karşı çıkış
- Doğal haklar ve hukuk önünde eşitlik
- Keyfî iktidara karşı güçler ayrılığı ve anayasal yönetim
- İlerleme inancı; eğitimin ve bilginin yayılması`],
            ["Fransız filozoflar", `[[montesquieu|Montesquieu]], *Kanunların Ruhu*'nda güçler ayrılığını savundu. [[voltaire|Voltaire]], bağnazlığa ve keyfî adalete karşı yürüttüğü kampanyalarla Avrupa'nın vicdanı hâline geldi. [[jean-jacques-rousseau|Rousseau]], *Toplum Sözleşmesi*'nde halk egemenliği ve genel irade kavramlarını geliştirdi. Denis Diderot ve Jean le Rond d'Alembert'in yönettiği 28 ciltlik *Ansiklopedi* (1751–1772), dönemin bilgisini akılcı bir bakışla derleyerek sansüre ve Kilisenin yasaklarına rağmen Aydınlanma'nın en büyük ortak eseri oldu. Fizyokratlar ekonomide serbestliği savundu; Condorcet ilerleme ve eşit eğitim fikirlerini geliştirdi.`],
            ["Fikirlerin yayılması", `Aydınlanma fikirleri yalnızca kitaplarla değil, Paris salonları, kahvehaneler, okuma kulüpleri, taşra akademileri ve mason locaları aracılığıyla da yayıldı. XVIII. yüzyıl boyunca Fransa'da okuryazarlık arttı; yasaklı kitaplar ve hiciv broşürleri gizlice dolaşıyordu. Kamuoyu kavramı bu dönemde doğdu. Bazı hükümdarlar, Prusya'da II. Friedrich, Rusya'da II. Katerina ve Avusturya'da II. Joseph, “aydınlanmış despotizm” denilen bir anlayışla reformlar yaptı.`],
            ["Devrimle ilişkisi", `Aydınlanma ile devrim arasındaki ilişki tarihçiler arasında tartışmalıdır. Filozofların çoğu devrimden önce ölmüştü ve devrim değil reform istiyorlardı. Buna karşın [[insan-ve-yurttas-haklari-bildirgesi|İnsan ve Yurttaş Hakları Bildirgesi]]'nin dili, halk egemenliği fikri, Kilisenin ayrıcalıklarına karşı tutum ve akılcı reformlar ([[metrik-sistem|metrik sistem]], [[devrim-takvimi|Devrim Takvimi]] gibi) açıkça Aydınlanma'nın mirasıydı. Devrimciler kendilerini Aydınlanma'nın varisleri olarak görüyor, Voltaire ve Rousseau'nun naaşlarını Panthéon'a taşıyorlardı.`],
        ],
    });

    add({
        id: "ulusal-meclis",
        title: "Ulusal Kurucu Meclis",
        sub: "Assemblée nationale constituante, 1789–1791",
        aka: ["Ulusal Meclis", "Kurucu Meclis", "Assemblée nationale", "Constituante"],
        info: [
            ["Kuruluş", "17 Haziran 1789 (Ulusal Meclis); 9 Temmuz 1789 (Kurucu Meclis)"],
            ["Dağılış", "30 Eylül 1791"],
            ["Yer", "Versay, Ekim 1789'dan itibaren Paris (Salle du Manège)"],
            ["Ardılı", "[[yasama-meclisi|Yasama Meclisi]]"],
            ["Başlıca eserleri", "[[4-agustos-gecesi|Feodalitenin kaldırılması]], [[insan-ve-yurttas-haklari-bildirgesi|Bildirge]], [[1791-anayasasi|1791 Anayasası]]"],
        ],
        lead: `**Ulusal Kurucu Meclis**, [[etats-generaux|Genel Meclis]]'in [[uc-zumre|Üçüncü Zümre]] milletvekillerinin 17 Haziran 1789'da kendilerini **Ulusal Meclis** ilan etmesiyle doğan ve 9 Temmuz 1789'da Fransa'ya bir anayasa vermek amacıyla **Kurucu Meclis** adını alan meclistir. İki yılı aşkın çalışması boyunca feodal düzeni kaldırdı, [[insan-ve-yurttas-haklari-bildirgesi|İnsan ve Yurttaş Hakları Bildirgesi]]'ni kabul etti ve Fransa'nın idari, dinî, adli ve mali yapısını kökten değiştirdi.`,
        sections: [
            ["Kuruluşu", `Haftalar süren zümreler tartışmasının ardından Üçüncü Zümre, [[sieyes|Sieyès]]'nin önerisiyle 17 Haziran'da kendisini ulusun temsilcisi ilan etti. 20 Haziran'da [[tenis-kortu-yemini|Tenis Kortu Yemini]] edildi; kral 27 Haziran'da diğer iki zümreye de meclise katılmalarını emretmek zorunda kaldı. Meclis yaklaşık 1.200 üyeden oluşuyordu.`],
            ["Sol ve sağın doğuşu", `Ağustos–Eylül 1789'da kralın veto hakkı tartışılırken, kralın geniş yetkilerini savunan milletvekilleri meclis başkanının sağında, sınırlamak isteyenler solunda oturmaya başladı. Böylece siyasal “[[sol-ve-sag|sol]]” ve “sağ” kavramları doğdu. Meclis içinde monarşistler (*monarchiens*), anayasal monarşiden yana çoğunluk ve [[maximilien-robespierre|Robespierre]] gibi az sayıdaki demokrat arasında belirgin ayrılıklar vardı. Meclis dışında ise [[jakobenler|Jakoben Kulübü]] gibi siyasal kulüpler kuruldu.`],
            ["Başlıca reformları", `- **Feodalite ve ayrıcalıklar:** [[4-agustos-gecesi|4–11 Ağustos 1789]] kararları; soyluluk unvanlarının kaldırılması (Haziran 1790).
- **Haklar:** [[insan-ve-yurttas-haklari-bildirgesi|İnsan ve Yurttaş Hakları Bildirgesi]] (26 Ağustos 1789); Protestanlara ve Yahudilere yurttaşlık hakları.
- **İdare:** 83 il (*département*), bölgeler ve belediyeler; seçilmiş yerel yönetimler.
- **Kilise:** Kilise mallarının ulusallaştırılması (Kasım 1789), manastır yeminlerinin kaldırılması, [[ruhban-sinifinin-medeni-anayasasi|Ruhban Sınıfının Medeni Anayasası]] (Temmuz 1790).
- **Maliye:** [[asignat|Asignaların]] çıkarılması; eski vergilerin yerine toprak, taşınır mal ve ticaret vergileri.
- **Adalet:** Seçilmiş yargıçlar, ceza davalarında jüri, işkencenin kesin olarak yasaklanması.
- **Ekonomi:** Loncaların ve iç gümrüklerin kaldırılması; Le Chapelier Yasası.
- **Anayasa:** [[1791-anayasasi|1791 Anayasası]].`],
            ["Dağılışı", `[[varennes-kacisi|Varennes'e Kaçış]] meclisi zor bir durumda bıraktı; çoğunluk, kralın kaçırıldığı kurgusuyla anayasal monarşiyi kurtarmayı seçti. Robespierre'in önerisiyle Kurucu Meclis üyelerinin bir sonraki meclise seçilemeyeceği kararlaştırılmıştı. Meclis 30 Eylül 1791'de görevini tamamlayarak yerini [[yasama-meclisi|Yasama Meclisi]]'ne bıraktı.`],
        ],
    });

    add({
        id: "yasama-meclisi",
        title: "Yasama Meclisi",
        sub: "Assemblée législative, 1791–1792",
        aka: ["Assemblée législative", "Législative"],
        info: [
            ["Süre", "1 Ekim 1791 – 20 Eylül 1792"],
            ["Üye sayısı", "745"],
            ["Önceli", "[[ulusal-meclis|Ulusal Kurucu Meclis]]"],
            ["Ardılı", "[[ulusal-konvansiyon|Ulusal Konvansiyon]]"],
        ],
        lead: `**Yasama Meclisi**, [[1791-anayasasi|1791 Anayasası]] uyarınca seçilen ve 1 Ekim 1791'den 20 Eylül 1792'ye kadar görev yapan tek meclisli yasama organıdır. Kısa ömrü boyunca Avrupa'ya savaş ilan etti ve monarşinin çöküşüne tanıklık etti. [[10-agustos-1792|10 Ağustos 1792]]'den sonra kralı görevden uzaklaştırarak yerini [[ulusal-konvansiyon|Ulusal Konvansiyon]]'a bıraktı.`,
        sections: [
            ["Bileşimi", `Kurucu Meclis üyeleri yeniden seçilemediği için 745 milletvekilinin tamamı yeni isimlerdi; çoğu genç, yerel yönetimlerde deneyim kazanmış avukatlar ve burjuvalardı. Sağda anayasal monarşiye bağlı Feuillants'lar (yaklaşık 260), solda [[jakobenler|Jakoben]] ve Cordeliers kulüplerine yakın milletvekilleri (yaklaşık 136) oturuyordu. Ortada kalan bağımsız çoğunluğun desteği belirleyiciydi. Solun en etkili grubu, [[jacques-pierre-brissot|Brissot]] ve Gironde milletvekilleri (Vergniaud, Guadet, Gensonné) çevresinde toplanan, sonradan [[jirondenler|Jirondenler]] olarak anılacak gruptu.`],
            ["Savaş ve kriz", `Meclis, yemin etmeyen rahiplere ve göçmenlere karşı sert kararlar aldı; kral bunları veto etti. Brissot'nun önderliğinde Nisan 1792'de Avusturya'ya savaş ilan edildi ([[devrim-savaslari|Devrim Savaşları]]). Yenilgiler, kralın vetoları ve ekonomik zorluklar Paris'te gerilimi tırmandırdı. Meclis 11 Temmuz 1792'de “vatan tehlikede” ilan etti.`],
            ["Monarşinin düşüşü", `[[10-agustos-1792|10 Ağustos 1792]]'de [[tuileries-sarayi|Tuileries]] basılırken kral ailesi meclise sığındı. Meclis, ayaklanmanın baskısıyla kralı görevden uzaklaştırdı ve erkekler için genel oy ilkesiyle bir Ulusal Konvansiyon seçilmesine karar verdi. Son haftalarında boşanmayı yasallaştırdı ve medeni hal kayıtlarını kiliseden alarak belediyelere verdi. 20 Eylül 1792'de, [[valmy-muharebesi|Valmy]] zaferiyle aynı gün, yetkilerini Konvansiyon'a devretti.`],
        ],
    });

    add({
        id: "ulusal-konvansiyon",
        title: "Ulusal Konvansiyon",
        sub: "Convention nationale, 1792–1795",
        aka: ["Konvansiyon", "Convention nationale", "Convention"],
        info: [
            ["Süre", "20 Eylül 1792 – 26 Ekim 1795"],
            ["Üye sayısı", "749"],
            ["Seçim", "Erkekler için genel oy (iki dereceli)"],
            ["Gruplar", "[[jirondenler|Jirondenler]], Dağ ([[jakobenler|Montanyarlar]]), Ova"],
            ["Ardılı", "[[direktuvar|Direktuvar]] meclisleri"],
        ],
        lead: `**Ulusal Konvansiyon**, monarşinin yıkılmasından sonra yeni bir anayasa hazırlamak üzere seçilen ve 20 Eylül 1792'den 26 Ekim 1795'e kadar Fransa'yı yöneten meclistir. İlk oturumlarında monarşiyi kaldırıp [[birinci-fransiz-cumhuriyeti|Cumhuriyet]]'i ilan etti, [[louis-xvi|XVI. Louis]]'yi yargılayıp idam ettirdi. [[kamu-selameti-komitesi|Kamu Selameti Komitesi]] aracılığıyla [[teror-donemi|Terör Dönemi]]'ni yönetti; [[thermidor-darbesi|Thermidor]]'dan sonra III. Yıl Anayasası'nı hazırlayarak [[direktuvar|Direktuvar]]'ı kurdu.`,
        sections: [
            ["Seçim ve gruplar", `Konvansiyon, Fransız tarihinde erkekler için genel oyla seçilen ilk meclisti; ancak siyasal ortamın gerginliği nedeniyle katılım düşüktü. Meclis üç ana gruba ayrılıyordu:

- **[[jirondenler|Jirondenler]]:** Brissot, Vergniaud, Roland çevresindeki, taşra burjuvazisine yakın ve Paris Komünü'nün etkisinden çekinen milletvekilleri.
- **Dağ (*la Montagne*):** Meclisin yüksek sıralarında oturan, [[jakobenler|Jakoben Kulübü]]'ne ve Paris halkına yaslanan milletvekilleri: [[maximilien-robespierre|Robespierre]], [[georges-danton|Danton]], [[jean-paul-marat|Marat]], [[saint-just|Saint-Just]].
- **Ova ya da Bataklık (*la Plaine, le Marais*):** Çoğunluğu oluşturan, kararsız ve koşullara göre taraf değiştiren milletvekilleri.`],
            ["Cumhuriyet ve kralın davası", `21 Eylül 1792'de oybirliğiyle monarşiyi kaldırdı; 22 Eylül'den itibaren belgeler “Cumhuriyetin I. Yılı” tarihini taşıdı. Aralık 1792 – Ocak 1793'te kralı yargıladı ve ölüme mahkûm etti. Bkz. [[louis-xvi-nin-yargilanmasi-ve-idami|XVI. Louis'nin yargılanması ve idamı]].`],
            ["Montanyar Konvansiyon", `2 Haziran 1793'te Jirondenlerin tasfiyesinden sonra Dağ meclise hâkim oldu. Haziran 1793'te kabul edilen I. Yıl Anayasası savaş gerekçesiyle askıya alındı ve “barışa kadar devrimci hükûmet” ilan edildi. Konvansiyon bu dönemde [[kamu-selameti-komitesi|Kamu Selameti Komitesi]] ve Genel Güvenlik Komitesi aracılığıyla ülkeyi yönetti. Genel seferberlik, Şüpheliler Yasası, Genel Maksimum, [[devrim-takvimi|Devrim Takvimi]], köleliğin kaldırılması, ilköğretimin parasız ve zorunlu olmasına dair yasa ve [[metrik-sistem|metrik sistem]] çalışmaları bu dönemin eserleridir.`],
            ["Thermidorcu Konvansiyon", `[[thermidor-darbesi|9 Thermidor]]'dan sonra Konvansiyon, Terör'ün kurumlarını tasfiye etti ve geri çağrılan Jironden milletvekillerini yeniden kabul etti. Paris halkının 1795 baharındaki ayaklanmalarını bastırdı ve Ağustos 1795'te III. Yıl Anayasası'nı kabul etti. Kendi üyelerinin üçte ikisinin yeni meclislerde yer almasını şart koşan karara karşı çıkan kralcıların Vendémiaire ayaklanmasını [[napolyon-bonapart|Bonaparte]]'ın yardımıyla bastırdıktan sonra 26 Ekim 1795'te dağıldı. Konvansiyon, Louvre Müzesi'nin, Politeknik Okulu'nun ve Fransız Enstitüsü'nün kuruluşu gibi kalıcı kurumlar da bıraktı.`],
        ],
    });

    add({
        id: "kamu-selameti-komitesi",
        title: "Kamu Selameti Komitesi",
        sub: "Comité de salut public, 1793–1795",
        aka: ["Comité de salut public", "Kamu Güvenliği Komitesi", "Halkı Kurtarma Komitesi", "Büyük Komite"],
        info: [
            ["Kuruluş", "6 Nisan 1793"],
            ["Kaldırılış", "26 Ekim 1795"],
            ["Bağlı olduğu", "[[ulusal-konvansiyon|Ulusal Konvansiyon]]"],
            ["“Büyük Komite” (1793–1794)", "[[maximilien-robespierre|Robespierre]], [[saint-just|Saint-Just]], Couthon, Barère, Billaud-Varenne, Collot d'Herbois, Carnot, Prieur (Côte-d'Or), Prieur (Marne), Jeanbon Saint-André, Robert Lindet, Hérault de Séchelles"],
        ],
        lead: `**Kamu Selameti Komitesi** (*Comité de salut public*), [[ulusal-konvansiyon|Ulusal Konvansiyon]] tarafından Nisan 1793'te kurulan ve 1793–1794'te fiilen Fransa'nın hükûmeti işlevini gören yürütme kuruludur. Savaşı yönetti, orduları örgütledi, ekonomiyi denetledi ve [[teror-donemi|Terör Dönemi]]'nin politikalarını belirledi. Türkçede “Kamu Selamet Komitesi” ya da “Halkı Kurtarma Komitesi” adlarıyla da anılır.`,
        sections: [
            ["Kuruluşu", `Mart 1793'teki askerî yenilgiler, general Dumouriez'nin ihaneti ve [[vendee-savasi|Vendée]] isyanı karşısında Konvansiyon, hızlı karar alabilecek bir yürütme organına ihtiyaç duydu. 6 Nisan 1793'te dokuz üyeli olarak kurulan Komite'nin ilk döneminde [[georges-danton|Danton]] etkili bir rol oynadı ve barış görüşmeleri yoluyla savaşı sınırlamaya çalıştı. Temmuz 1793'te Danton yeniden seçilmedi.`],
            ["Büyük Komite", `Temmuz–Eylül 1793 arasında oluşan on iki kişilik “Büyük Komite”, Temmuz 1794'e kadar hiç değişmeden görev yaptı (yalnızca Hérault de Séchelles, Dantoncularla birlikte idam edildi). Üyeler arasında iş bölümü vardı: Lazare Carnot savaş ve orduların örgütlenmesini (“Zaferin Örgütleyicisi”), Prieur de la Côte-d'Or silah üretimini, Robert Lindet iaşeyi, Jeanbon Saint-André donanmayı yönetiyordu. [[maximilien-robespierre|Robespierre]], [[saint-just|Saint-Just]] ve Couthon genel siyaseti ve ideolojiyi, Barère ise Konvansiyon'a raporları sunmayı üstleniyordu. Komite'nin resmî bir başkanı yoktu ve kararlar ortak imzayla alınıyordu.`],
            ["Yetkileri ve politikaları", `Komite, bakanları ve generalleri denetliyor, taşraya gönderilen görevli milletvekillerini yönetiyor ve Konvansiyon'a yasa tasarıları sunuyordu. Polis ve tutuklama işlerinden sorumlu Genel Güvenlik Komitesi ile birlikte Terör'ün araçlarını kullandı. Genel seferberlik ile bir milyona yaklaşan asker silah altına alındı, savaş ekonomisi kuruldu ve fiyatlar denetlendi. 1794 yazında Fransız orduları her cephede zafer kazanıyordu.`],
            ["Sonu", `Komite içindeki gerilimler, özellikle Robespierre ile Billaud-Varenne, Collot d'Herbois ve Carnot arasındaki çatışma, 1794 yazında doruğa çıktı. [[thermidor-darbesi|9 Thermidor]]'da Robespierre, Saint-Just ve Couthon'un düşüşünden sonra Komite'nin yetkileri kısıldı ve üyeleri her ay yenilenmeye başlandı. Komite, Konvansiyon'un dağılmasıyla birlikte Ekim 1795'te kaldırıldı.`],
        ],
    });

    add({
        id: "devrimci-mahkeme",
        title: "Devrimci Mahkeme",
        sub: "Tribunal révolutionnaire, 1793–1795",
        aka: ["Tribunal révolutionnaire", "Devrim Mahkemesi", "Fouquier-Tinville"],
        info: [
            ["Kuruluş", "10 Mart 1793"],
            ["Kaldırılış", "31 Mayıs 1795"],
            ["Yer", "Adalet Sarayı, Paris (tutukevi: Conciergerie)"],
            ["Savcı", "Antoine Quentin Fouquier-Tinville"],
            ["Ölüm cezası", "Paris'te yaklaşık 2.600"],
        ],
        lead: `**Devrimci Mahkeme**, [[ulusal-konvansiyon|Ulusal Konvansiyon]] tarafından Mart 1793'te karşı-devrimci suçları yargılamak amacıyla Paris'te kurulan olağanüstü mahkemedir. Kararlarına itiraz edilemiyordu. [[teror-donemi|Terör Dönemi]]'nin en önemli araçlarından biri olarak [[marie-antoinette|Marie-Antoinette]]'ten [[georges-danton|Danton]]'a kadar devrimin en tanınmış kurbanlarını giyotine gönderdi.`,
        sections: [
            ["Kuruluşu ve işleyişi", `Mahkeme, [[eylul-katliamlari|Eylül Katliamları]] gibi kontrolsüz halk şiddetinin tekrarlanmasını önlemek amacıyla da savunuldu; [[georges-danton|Danton]]'un ifadesiyle “Halk korkunç olmasın diye biz korkunç olalım.” Yargıçlar ve jüri üyeleri Konvansiyon tarafından atanıyordu. Kamu savcısı Fouquier-Tinville, Terör boyunca mahkemenin ürkütücü simgesi oldu. Sanıklar Conciergerie hapishanesinde tutuluyor, mahkûm edilenler genellikle aynı gün idam ediliyordu.`],
            ["Büyük Terör", `10 Haziran 1794 tarihli 22 Prairial Yasası mahkemenin işleyişini kökten değiştirdi: ön sorgulama kaldırıldı, sanıkların avukat tutma ve tanık çağırma hakkı ortadan kalktı, mahkeme yalnızca beraat ya da ölüm kararı verebilir oldu. “Halkın düşmanları” tanımı son derece genişletildi. Bu yasadan sonraki yedi haftada Paris'te verilen ölüm cezalarının sayısı, mahkemenin önceki on beş ayındaki toplamı geçti.`],
            ["Sonu", `[[thermidor-darbesi|Thermidor]]'dan sonra mahkeme yeniden düzenlendi ve sanıklara güvenceler tanındı. Fouquier-Tinville bizzat yargılanarak Mayıs 1795'te idam edildi. Mahkeme 31 Mayıs 1795'te kaldırıldı.`],
        ],
    });

    add({
        id: "direktuvar",
        title: "Direktuvar",
        sub: "Directoire, 1795–1799",
        aka: ["Directoire", "Direktörlük", "Yönetim Kurulu", "III. Yıl Anayasası"],
        info: [
            ["Süre", "2 Kasım 1795 – 10 Kasım 1799"],
            ["Anayasa", "III. Yıl Anayasası (1795)"],
            ["Yürütme", "Beş direktör"],
            ["Yasama", "Beşyüzler Meclisi ve Yaşlılar Meclisi"],
            ["Önemli isimler", "Barras, Carnot, Reubell, La Révellière-Lépeaux, [[sieyes|Sieyès]]"],
            ["Sona eriş", "[[18-brumaire-darbesi|18 Brumaire Darbesi]]"],
        ],
        lead: `**Direktuvar** (*Directoire*), [[ulusal-konvansiyon|Ulusal Konvansiyon]]'un ardından 1795'ten 1799'a kadar Fransa'yı yöneten rejimdir. Adını yürütmeyi üstlenen beş kişilik “direktörler” kurulundan alır. Hem kralcı hem Jakoben muhalefete karşı ayakta kalmaya çalışan rejim, iç istikrarsızlık, mali çöküş ve yolsuzluklarla anıldı; askerî başarılar ise generallerin, özellikle [[napolyon-bonapart|Bonaparte]]'ın gücünü artırdı. [[18-brumaire-darbesi|18 Brumaire Darbesi]] ile sona erdi.`,
        sections: [
            ["III. Yıl Anayasası", `[[teror-donemi|Terör]] deneyiminden ders çıkaran Thermidorcular, gücün tek elde toplanmasını önleyecek bir anayasa hazırladı. Yasama iki meclise bölündü: yasaları öneren Beşyüzler Meclisi ve onları onaylayan ya da reddeden 250 üyeli Yaşlılar Meclisi. Yürütme, Yaşlılar Meclisi'nin Beşyüzler'in hazırladığı listeden seçtiği beş direktöre verildi; her yıl bir direktör değişiyordu. Oy hakkı yeniden vergi ödeyenlerle sınırlandırıldı ve anayasanın önüne haklar bildirgesinin yanında bir “ödevler bildirgesi” eklendi.`],
            ["Siyasal istikrarsızlık", `Rejim iki cepheye karşı savaştı. Solda, Gracchus Babeuf'ün özel mülkiyetin kaldırılmasını hedefleyen “Eşitler Komplosu” 1796'da açığa çıkarıldı; Babeuf 1797'de idam edildi. Sağda kralcılar 1797 seçimlerini kazanınca direktörler orduya dayanarak 18 Fructidor V (4 Eylül 1797) darbesiyle seçimleri iptal ettiler, birçok milletvekilini Guyana'ya sürdüler. 1798'de bu kez seçilen Jakobenlerin seçimleri 22 Floréal darbesiyle iptal edildi. 1799'da ise meclisler, 30 Prairial'da direktörleri değiştirdi. Anayasa her seferinde çiğnendi ve rejimin meşruiyeti aşındı.`],
            ["Ekonomi ve toplum", `[[asignat|Asignaların]] çöküşünün ardından 1796'da çıkarılan yeni kâğıt para da kısa sürede değer kaybetti; 1797'de madenî paraya dönüldü ve devlet borçlarının üçte ikisi silindi. Savaş vurguncuları ve yeni zenginler gösterişli yaşamlarıyla dikkat çekti; “İnanılmazlar” (*Incroyables*) ve “Harikulade Kadınlar” (*Merveilleuses*) denilen moda düşkünleri dönemin simgesi oldu. Buna karşın Direktuvar, maliye ve idarede Konsüllük dönemine temel olacak bazı reformlar da yaptı.`],
            ["Savaşlar ve sonu", `Dış politikada Direktuvar büyük başarılar elde etti: Bonaparte'ın İtalya seferi Campo Formio Antlaşması'yla (1797) Birinci Koalisyon'u dağıttı, Fransa'nın çevresinde kardeş cumhuriyetler kuruldu. Ancak 1798'deki Mısır seferi İkinci Koalisyon'un oluşmasına yol açtı ve 1799'daki yenilgiler rejimin sonunu hazırladı. Direktör [[sieyes|Sieyès]], Bonaparte ile birlikte [[18-brumaire-darbesi|18 Brumaire Darbesi]]'ni düzenleyerek Direktuvar'a son verdi.`],
        ],
    });

    add({
        id: "jakobenler",
        title: "Jakobenler",
        sub: "Jakoben Kulübü, 1789–1794",
        aka: ["Jakoben Kulübü", "Jacobins", "Jakoben", "Montanyarlar", "Dağ", "La Montagne", "Montagnards"],
        info: [
            ["Kuruluş", "1789 (Breton Kulübü olarak)"],
            ["Kapatılış", "12 Kasım 1794"],
            ["Toplantı yeri", "Saint-Honoré sokağındaki Dominiken (Jakoben) manastırı, Paris"],
            ["Önemli üyeler", "[[maximilien-robespierre|Robespierre]], [[saint-just|Saint-Just]], [[georges-danton|Danton]], [[camille-desmoulins|Desmoulins]], [[jean-paul-marat|Marat]]"],
            ["Resmî adı", "Anayasa Dostları Derneği; 1792'den sonra Özgürlük ve Eşitlik Dostları, Jakobenler Derneği"],
        ],
        lead: `**Jakobenler**, [[fransiz-ihtilali|Fransız İhtilali]]'nin en etkili siyasal kulübünün üyeleridir. Adlarını Paris'te toplandıkları Dominiken manastırından (Fransa'da Dominikenlere *Jacobins* denirdi) alırlar. Başlangıçta geniş bir yurtsever cephe olan kulüp, zamanla radikal cumhuriyetçiliğin ve [[maximilien-robespierre|Robespierre]] önderliğindeki Montanyar hükûmetin dayanağı oldu. “Jakobenlik” sözcüğü bugün güçlü merkezî devlet, radikal eşitlikçilik ve tepeden inme reform anlayışını anlatmak için kullanılır.`,
        sections: [
            ["Kuruluşu ve yayılması", `Kulüp, 1789'da Versay'da Bretanyalı milletvekillerinin toplantılarıyla “Breton Kulübü” olarak doğdu. Meclis Paris'e taşınınca Saint-Honoré sokağındaki manastırda toplanan kulüp, “Anayasa Dostları Derneği” adını aldı. Üyelik aidatı yüksek olduğu için başlangıçta milletvekilleri, avukatlar ve varlıklı burjuvalardan oluşuyordu. Kısa sürede Fransa genelinde binlerce bağlı kulüple bir ağ oluşturdu; Paris'teki merkezle yazışan bu kulüpler, kamuoyunu yönlendiren ve devrimci politikaları taşraya yayan güçlü bir örgüte dönüştü.`],
            ["Bölünmeler", `Kulüp birçok kez bölündü. Temmuz 1791'de [[varennes-kacisi|Varennes]]'den sonra kralın görevden alınmasına karşı çıkan ılımlılar ayrılarak Feuillants Kulübü'nü kurdu. 1792'de savaş tartışması [[jirondenler|Jirondenler]] ile Robespierre çevresi arasında derin bir kopuşa yol açtı; Jirondenler Ekim 1792'de kulüpten ihraç edildi.`],
            ["Dağ ve iktidar", `[[ulusal-konvansiyon|Konvansiyon]]'da Jakoben milletvekilleri meclisin yüksek sıralarında oturdukları için **Dağ** (*la Montagne*), kendileri ise **Montanyarlar** olarak anıldı. Paris halkıyla ve [[sans-culottes|sans-culotte]]'larla ittifak kuran Montanyarlar, Haziran 1793'te Jirondenlerin tasfiyesiyle iktidarı ele geçirdi. Kulüp, [[teror-donemi|Terör]] döneminde hükûmetin politikalarının tartışıldığı ve onaylandığı bir forum oldu; Robespierre'in konuşmalarının çoğu burada yapıldı.`],
            ["Kapatılması ve mirası", `[[thermidor-darbesi|Thermidor]]'dan sonra kulüp “altın gençlik” çetelerinin saldırısına uğradı ve 12 Kasım 1794'te Konvansiyon kararıyla kapatıldı. Bununla birlikte Jakoben gelenek, XIX. yüzyıl Fransız cumhuriyetçiliğinde ve sosyalizminde yaşamaya devam etti. Siyasal düşüncede “Jakoben” sıfatı, güçlü merkezî devlet ve tek tip yurttaşlık anlayışını tanımlamak için kullanılır; Türkiye'de de cumhuriyetin kuruluş dönemi reformlarını tartışırken sıkça başvurulan bir kavramdır.`],
        ],
    });

    add({
        id: "jirondenler",
        title: "Jirondenler",
        sub: "Girondins, ılımlı cumhuriyetçiler",
        aka: ["Girondins", "Jironden", "Brissotçular", "Girondenler"],
        info: [
            ["Etkin olduğu dönem", "1791–1793"],
            ["Ad kaynağı", "Gironde ili milletvekilleri"],
            ["Önemli isimler", "[[jacques-pierre-brissot|Brissot]], Vergniaud, Guadet, Gensonné, Roland, [[madame-roland|Madame Roland]], [[condorcet|Condorcet]], Pétion"],
            ["Düşüşü", "31 Mayıs – 2 Haziran 1793"],
            ["Önderlerin idamı", "31 Ekim 1793"],
        ],
        lead: `**Jirondenler** (*Girondins*), [[yasama-meclisi|Yasama Meclisi]] ve [[ulusal-konvansiyon|Ulusal Konvansiyon]]'da etkin olan, cumhuriyetçi ama Paris halkının ve [[jakobenler|Montanyarların]] radikalizmine karşı daha ılımlı bir çizgi izleyen siyasal gruptur. Adlarını en ünlü hatiplerinin seçildiği Gironde ilinden (Bordeaux) alırlar. 1792'de savaşın başlamasına önderlik ettiler; Haziran 1793'te Paris ayaklanmasıyla iktidardan düşürüldüler ve önderlerinin çoğu idam edildi.`,
        sections: [
            ["Kimlikleri", `Jirondenler resmî bir parti değil, kişisel dostluklar ve ortak görüşlerle birbirine bağlı gevşek bir gruptu. Çoğu taşralı, eğitimli burjuva ve avukatlardan oluşuyordu. Bakan Roland'ın eşi Madame Roland'ın salonu grubun buluşma yeriydi. Dönemin kaynakları onları sıklıkla önderleri [[jacques-pierre-brissot|Brissot]]'nun adıyla “Brissotçular” diye anar. Ekonomik serbestliği savunuyor, Paris'in diğer illere egemen olmasından ve sokak şiddetinden çekiniyorlardı.`],
            ["Savaş ve iktidar", `1791–1792'de devrimi Avrupa'ya yaymak ve iç düşmanları açığa çıkarmak için savaşı savundular. Mart 1792'de kral Jironden bakanlar atadı; Haziran'da onları görevden alması [[10-agustos-1792|10 Ağustos]]'a giden süreci hızlandırdı. Konvansiyon'un ilk aylarında meclise hâkim oldular, ancak [[eylul-katliamlari|Eylül Katliamları]] konusunda Montanyarları suçlamaları ve Paris Komünü'ne karşı tutumları gerilimi artırdı. Kralın davasında cezanın halkoylamasına sunulmasını önermeleri, onlara “kralcılık” suçlamasını getirdi.`],
            ["Düşüşü", `1793 baharındaki askerî yenilgiler, Jironden yanlısı general Dumouriez'nin ihaneti ve ekonomik kriz, Jirondenlerin konumunu zayıflattı. [[jean-paul-marat|Marat]]'yı mahkemeye sevk etmeleri ve Paris Komünü'nü soruşturmak için kurdukları komisyon, Paris'in mahallelerini ayağa kaldırdı. 31 Mayıs – 2 Haziran 1793'te Ulusal Muhafız ve [[sans-culottes|sans-culotte]]'lar Konvansiyon'u toplarla kuşattı ve 29 Jironden milletvekili ile iki bakanın tutuklanmasını sağladı.

Kaçmayı başaran Jirondenler taşrada “federalist” isyanları desteklediler. Ekim 1793'teki davada yirmi bir Jironden ölüme mahkûm edildi ve 31 Ekim'de idam edildi. Madame Roland, 8 Kasım'da giyotine giderken “Ey Özgürlük, senin adına ne suçlar işleniyor!” dedi. Kaçanların birçoğu intihar etti ya da yakalanarak öldürüldü; filozof Condorcet hapishanede ölü bulundu.`],
            ["Mirası", `XIX. yüzyılda Lamartine'in *Jirondenlerin Tarihi* (1847) adlı eseri, onları özgürlüğün romantik şehitleri olarak yüceltti. Jirondenler, Fransız siyasal geleneğinde merkezîleşmeye karşı yerel özerkliği ve ılımlı liberal cumhuriyetçiliği temsil eden bir figür olarak anılır.`],
        ],
    });

    add({
        id: "sans-culottes",
        title: "Sans-culotte'lar",
        sub: "Paris'in devrimci halk hareketi",
        aka: ["Sans-culottes", "Sankülot", "Sans culotte", "Sankülotlar"],
        info: [
            ["Anlamı", "“Kısa pantolonsuzlar” (*culotte* giymeyenler)"],
            ["Toplumsal taban", "Zanaatkârlar, dükkâncılar, kalfalar, işçiler"],
            ["Örgütlenme", "Paris'in 48 mahallesi (*sections*), kulüpler, [[paris-komunu|Paris Komünü]]"],
            ["Simgeler", "Kırmızı Frigya başlığı, uzun pantolon, karmaniyol ceket, mızrak"],
            ["Etkin dönem", "1792–1795"],
        ],
        lead: `**Sans-culotte'lar**, [[fransiz-ihtilali|Fransız İhtilali]] sırasında Paris'in ve diğer büyük kentlerin zanaatkâr, dükkâncı ve işçilerinden oluşan radikal halk hareketinin üyelerine verilen addır. Ad, aristokratların giydiği diz boyu kısa pantolon (*culotte*) yerine uzun pantolon giymelerinden gelir. Sans-culotte'lar 1792–1794 yıllarında devrimin seyrini belirleyen büyük ayaklanmaların itici gücü oldu.`,
        sections: [
            ["Kimlikleri", `Sans-culotte'lar bir sınıftan çok bir siyasal kimlikti: çoğu küçük atölye sahibi, kalfa, dükkâncı ve işçiydi; aralarında küçük burjuvalar da vardı. Ekmek fiyatları onların başlıca kaygısıydı. Doğrudan demokrasiyi, halkın temsilcileri görevden alabilmesini, vurguncuların ve istifçilerin cezalandırılmasını ve temel gıdalara fiyat tavanı getirilmesini savunuyorlardı. Zenginlere ve “aristokratlara” karşı derin bir güvensizlikleri vardı.

Kendilerine özgü bir görünüş ve davranış kültürü yarattılar: kırmızı Frigya başlığı (özgürlük takkesi), kısa ceket (*carmagnole*), mızrak, herkese “yurttaş” diye seslenmek ve “sen” diye hitap etmek. “La Carmagnole” ve “Ça ira” onların şarkılarıydı.`],
            ["Siyasal rolü", `Sans-culotte'lar Paris'in 48 mahallesinin (*sections*) genel kurullarında, halk derneklerinde ve Cordeliers Kulübü'nde örgütlendi. 20 Haziran ve [[10-agustos-1792|10 Ağustos 1792]] ayaklanmalarında, Jirondenleri deviren 31 Mayıs – 2 Haziran 1793 ayaklanmasında ve “terörü günün gündemine” aldıran 5 Eylül 1793 gösterisinde belirleyici rol oynadılar. Genel Maksimum ve Şüpheliler Yasası onların talepleriydi.`],
            ["Düşüşü", `[[kamu-selameti-komitesi|Kamu Selameti Komitesi]] iktidarını sağlamlaştırdıkça halk hareketini denetim altına aldı: mahalle toplantıları sınırlandırıldı, sans-culotte'ların radikal sözcüleri olan Hébertçiler Mart 1794'te idam edildi. [[thermidor-darbesi|Thermidor]]'dan sonra fiyat kontrollerinin kaldırılması ve açlık, 1795 baharında Germinal ve Prairial ayaklanmalarına yol açtı. Bu ayaklanmaların ordu tarafından bastırılması ve ardından gelen silahsızlandırma, sans-culotte hareketinin sonunu getirdi.`],
        ],
    });

    add({
        id: "paris-komunu",
        title: "Paris Komünü (1789–1795)",
        sub: "Devrimci Paris belediyesi",
        aka: ["Paris Komünü", "Commune de Paris", "Ayaklanma Komünü", "Commune insurrectionnelle"],
        info: [
            ["Kuruluş", "Temmuz 1789"],
            ["Ayaklanma Komünü", "9–10 Ağustos 1792"],
            ["Kaldırılış", "1795"],
            ["Yer", "Hôtel de Ville (belediye binası)"],
            ["Önemli isimler", "Bailly, Pétion, Hébert, Chaumette, Hanriot"],
        ],
        lead: `**Paris Komünü**, [[fransiz-ihtilali|Fransız İhtilali]] sırasında Paris'i yöneten devrimci belediyedir. 1789'da [[bastille-baskini|Bastille]] günlerinde kurulan Komün, [[10-agustos-1792|10 Ağustos 1792]]'de yerini Paris mahallelerinin temsilcilerinden oluşan “Ayaklanma Komünü”ne bıraktı ve 1792–1794'te [[ulusal-konvansiyon|Konvansiyon]] üzerinde büyük bir baskı gücü oldu. 1871'deki ünlü Paris Komünü ile karıştırılmamalıdır.`,
        sections: [
            ["Kuruluşu", `Temmuz 1789'da Paris'in seçmenleri eski kraliyet belediye yönetimini devirerek yeni bir belediye kurdu. Astronom Jean Sylvain Bailly ilk belediye başkanı, [[lafayette|Lafayette]] ise Ulusal Muhafız komutanı oldu. 1790'da kent 48 mahalleye (*sections*) bölündü; mahalleler kısa sürede halk hareketinin örgütlenme merkezleri hâline geldi.`],
            ["Ayaklanma Komünü", `9–10 Ağustos 1792 gecesi mahallelerin temsilcileri belediye binasını ele geçirerek Ayaklanma Komünü'nü kurdu ve Tuileries saldırısını yönetti. Komün, kral ailesini Temple'a kapattı ve [[eylul-katliamlari|Eylül Katliamları]] sırasında olayları durdurmak için ciddi bir çaba göstermedi. Sonraki dönemde Hébert ve Chaumette gibi radikal isimlerin etkisi altında Hristiyanlıktan arındırma kampanyasının ve sans-culotte taleplerinin öncüsü oldu. 2 Haziran 1793'te Konvansiyon'u kuşatarak Jirondenlerin tasfiyesini sağladı.`],
            ["Sonu", `Hébertçilerin Mart 1794'te idamından sonra Komün, Robespierre'e bağlı isimlerle yeniden düzenlendi. [[thermidor-darbesi|9 Thermidor]]'da Robespierre'i desteklediği için yetmişten fazla üyesi idam edildi. Paris'in tek bir belediye başkanı ile yönetilmesi tehlikeli görülerek kent on iki belediyeye bölündü. Paris ancak 1977'de yeniden seçilmiş bir belediye başkanına kavuştu.`],
        ],
    });

    add({
        id: "giyotin",
        title: "Giyotin",
        sub: "Devrimin idam makinesi",
        aka: ["Guillotine", "Gilyotin", "Joseph-Ignace Guillotin", "Guillotin", "Louisette"],
        info: [
            ["Önerildiği yıl", "1789"],
            ["Adını aldığı kişi", "Dr. Joseph-Ignace Guillotin"],
            ["Tasarlayan", "Dr. Antoine Louis"],
            ["İlk kullanım", "25 Nisan 1792, Paris"],
            ["Fransa'da son kullanım", "10 Eylül 1977"],
            ["İdam cezasının kaldırılışı", "1981"],
        ],
        lead: `**Giyotin**, ağır ve eğik bir bıçağın iki dikey direk arasında yukarıdan düşürülmesiyle başı bedenden ayıran idam aracıdır. [[fransiz-ihtilali|Fransız İhtilali]] sırasında, idamların herkes için eşit, hızlı ve acısız olması amacıyla kabul edildi; ancak [[teror-donemi|Terör Dönemi]]'nin simgesi oldu. Fransa'da 1977'ye kadar kullanıldı.`,
        sections: [
            ["Kökeni", `Eski Rejim'de idam yöntemi suçluya ve onun zümresine göre değişirdi: soylular kılıçla başları kesilerek, sıradan insanlar asılarak, bazı suçlular tekerlekte işkenceyle ya da yakılarak öldürülürdü. Hekim ve Paris milletvekili Joseph-Ignace Guillotin, Ekim ve Aralık 1789'da [[ulusal-meclis|Kurucu Meclis]]'e, aynı suça aynı cezanın verilmesini ve idamın “basit bir mekanizma” ile acısız biçimde yapılmasını önerdi. Guillotin aslında idam cezasına karşıydı; önerisi bir insani reform olarak düşünülmüştü.

1791'de meclis, “Ölüme mahkûm edilen herkesin başı kesilecektir” diyen yasayı kabul etti. Makineyi Cerrahi Akademisi sekreteri Dr. Antoine Louis tasarladı, Alman piyano yapımcısı Tobias Schmidt inşa etti. Benzer makineler daha önce İskoçya ve İtalya'da da kullanılmıştı; Fransız tasarımının yeniliği eğik bıçaktı. Makineye başlangıçta tasarımcısının adıyla “Louisette” ya da “Louison” denildi, ancak gazeteler kısa sürede onu Guillotin'in adıyla anmaya başladı.`],
            ["Devrim sırasında", `Giyotin ilk kez 25 Nisan 1792'de Paris'te Nicolas Jacques Pelletier adlı bir hırsızın idamında kullanıldı. Kalabalık, idamın çok hızlı bitmesinden hayal kırıklığına uğradı. [[louis-xvi|XVI. Louis]], [[marie-antoinette|Marie-Antoinette]], [[georges-danton|Danton]], [[maximilien-robespierre|Robespierre]] ve binlerce başka insan giyotinle idam edildi. Paris'te giyotin önce Devrim Meydanı'na (bugün Concorde), sonra kentin doğusundaki meydanlara kuruldu. Giyotine “ulusal usturası”, “Madam Giyotin” gibi lakaplar takıldı; minyatür giyotinler oyuncak ve süs eşyası olarak satıldı.

Dr. Guillotin, adının bu makineyle anılmasından büyük üzüntü duydu. 1814'teki ölümünden sonra ailesi soyadını değiştirmek için hükûmete başvurdu; izin verilmeyince kendileri adlarını değiştirdi.`],
            ["Sonraki tarihi", `Giyotin, Fransa'da XIX. ve XX. yüzyıllarda da tek resmî idam aracı olarak kullanıldı; halka açık idamlar 1939'a kadar sürdü. Fransa'da giyotinle yapılan son idam 10 Eylül 1977'de Marsilya'da gerçekleşti. İdam cezası, Adalet Bakanı Robert Badinter'in girişimiyle 1981'de kaldırıldı.`],
        ],
    });

    add({
        id: "devrim-takvimi",
        title: "Devrim Takvimi",
        sub: "Cumhuriyet takvimi, 1793–1805",
        aka: ["Fransız Cumhuriyet Takvimi", "Calendrier républicain", "Thermidor", "Brumaire", "Vendémiaire"],
        info: [
            ["Kabul", "24 Ekim 1793 (5 Ekim 1793 kararıyla)"],
            ["Başlangıç tarihi", "22 Eylül 1792 (I. Yıl, 1 Vendémiaire)"],
            ["Kaldırılış", "1 Ocak 1806"],
            ["Hazırlayanlar", "Gilbert Romme (yapı), Fabre d'Églantine (adlar)"],
            ["Ay sayısı", "12 ay × 30 gün + 5 ya da 6 ek gün"],
        ],
        lead: `**Devrim Takvimi** ya da **Fransız Cumhuriyet Takvimi**, [[ulusal-konvansiyon|Ulusal Konvansiyon]] tarafından 1793'te kabul edilen ve Hristiyan takviminin yerine geçmesi amaçlanan takvimdir. Yılın başlangıcı, [[birinci-fransiz-cumhuriyeti|Cumhuriyet]]'in ilan edildiği 22 Eylül 1792 olarak kabul edildi. Ayların adları doğadan alındı, haftalar on günlük “dekad”lara dönüştürüldü. Takvim, [[napolyon-bonapart|Napolyon]] tarafından 1806'da kaldırıldı; ancak “[[thermidor-darbesi|9 Thermidor]]” ve “[[18-brumaire-darbesi|18 Brumaire]]” gibi tarihler sayesinde bugün de hatırlanmaktadır.`,
        sections: [
            ["Amaçları", `Devrimciler, zamanın ölçülmesini de akıl ilkelerine göre yeniden düzenlemek ve takvimi Kilisenin etkisinden kurtarmak istiyordu. Azizlerin günleri, Pazar ayinleri ve dinî bayramlar yerine doğaya, tarıma ve yurttaşlık erdemlerine dayalı bir zaman düzeni kurulacaktı. Takvim, aynı dönemde geliştirilen [[metrik-sistem|metrik sistem]] gibi ondalık bir mantık taşıyordu.`],
            ["Yapısı", `Yıl, her biri 30 gün olan 12 aya bölündü. Her ay üç “dekad”dan (on günlük hafta) oluşuyordu; günlerin adları sırasıyla *primidi, duodi, tridi…* biçiminde onuncu gün *décadi*'ye kadar gidiyordu ve dinlenme günü décadi idi. Yılın sonuna eklenen beş (artık yıllarda altı) gün, *sans-culottides* adıyla yurttaşlık bayramlarına ayrıldı. Ayrıca gün on saate, saat yüz dakikaya, dakika yüz saniyeye bölünerek ondalık saat getirildi; ancak bu uygulama çok kısa sürede terk edildi.`],
            ["Ayların adları", `Şair Fabre d'Églantine'in bulduğu ay adları, Paris'in iklimini ve tarım takvimini yansıtıyordu; aynı mevsimin ayları aynı sesle bitiyordu:

- **Sonbahar:** Vendémiaire (bağbozumu), Brumaire (sis), Frimaire (kırağı)
- **Kış:** Nivôse (kar), Pluviôse (yağmur), Ventôse (rüzgâr)
- **İlkbahar:** Germinal (filizlenme), Floréal (çiçek), Prairial (çayır)
- **Yaz:** Messidor (hasat), Thermidor (sıcak), Fructidor (meyve)

Yılın her günü, bir azizin yerine bir bitkiye, hayvana, mineral ya da tarım aletine adandı: örneğin 1 Vendémiaire “üzüm”, beşinci günler hayvanlara, onuncu günler aletlere ayrılmıştı.`],
            ["Uygulama ve terk edilmesi", `Takvim resmî belgelerde, yönetimde ve basında kullanıldı, ancak halk arasında hiçbir zaman tam olarak benimsenmedi. On günlük haftanın dokuz gün çalışıp bir gün dinlenmek anlamına gelmesi işçiler arasında hoşnutsuzluk yarattı; köylüler ve inançlı Katolikler Pazar gününü kutlamayı sürdürdü. 1802'de Pazar günü yeniden resmî dinlenme günü oldu. Napolyon, Papalıkla uzlaştıktan sonra takvimi kaldırdı ve 1 Ocak 1806'dan itibaren Miladi takvime dönüldü. Takvim 1871 Paris Komünü sırasında kısa bir süre yeniden kullanıldı.`],
        ],
    });

    add({
        id: "ruhban-sinifinin-medeni-anayasasi",
        title: "Ruhban Sınıfının Medeni Anayasası",
        sub: "Constitution civile du clergé, 12 Temmuz 1790",
        aka: ["Constitution civile du clergé", "Rahiplerin medeni anayasası", "Yeminli rahipler", "Yeminsiz rahipler"],
        info: [
            ["Kabul", "12 Temmuz 1790"],
            ["Yemin zorunluluğu", "27 Kasım 1790"],
            ["Papalık kınaması", "Mart–Nisan 1791 (VI. Pius)"],
            ["Yürürlükten kalkış", "1801 Konkordatosu"],
        ],
        lead: `**Ruhban Sınıfının Medeni Anayasası**, [[ulusal-meclis|Ulusal Kurucu Meclis]]'in 12 Temmuz 1790'da kabul ettiği ve Fransa'daki Katolik Kilisesi'ni devlete bağlı olarak yeniden düzenleyen yasadır. Piskopos ve rahiplerin seçimle göreve gelmesini ve devletten maaş almasını öngördü. Din adamlarından bu yasaya bağlılık yemini istenmesi Kiliseyi ikiye böldü ve [[fransiz-ihtilali|devrimin]] en derin çatlaklarından birini yarattı.`,
        sections: [
            ["Arka plan", `Kasım 1789'da Kilise malları devletin borçlarını ödemek için ulusallaştırılmış, Şubat 1790'da manastır yeminleri yasaklanmıştı. Kilise gelirlerini kaybettiğine göre din adamlarının maaşlarını devletin ödemesi gerekiyordu. Kurucu Meclis, bu fırsatı Kiliseyi yeni idari düzene uydurmak ve Papalığın etkisini sınırlamak için kullandı. Bu yaklaşımın kökleri, Fransız Kilisesi'nin Roma'dan bağımsızlığını savunan Galikan geleneğine dayanıyordu.`],
            ["İçeriği", `- Piskoposlukların sınırları illerle eşitlendi; 135 piskoposluk 83'e indirildi.
- Piskoposlar il seçmenleri, papazlar bölge seçmenleri tarafından seçilecekti; seçmenler arasında Katolik olmayanlar da bulunabiliyordu.
- Seçilen piskoposlar Papa'dan onay almayacak, yalnızca ona bağlılıklarını bildireceklerdi.
- Din adamları devletten maaş alacaktı.`],
            ["Yemin ve bölünme", `Kral yasayı istemeyerek onayladı. Kasım 1790'da meclis tüm din adamlarının anayasaya bağlılık yemini etmesini zorunlu kıldı. Piskoposların yalnızca yedisi yemin etti; papazların ise yaklaşık yarısı yemin etti, ancak oran bölgeden bölgeye büyük farklılık gösteriyordu: Paris havzasında ve güneydoğuda çoğunluk yemin ederken, batıda, kuzeyde ve doğuda büyük çoğunluk reddetti. Mart ve Nisan 1791'de Papa VI. Pius, Medeni Anayasa'yı ve devrimin ilkelerini resmen kınadı; bazı rahipler yeminlerini geri aldı.

Fransa'da artık iki kilise vardı: devlete bağlı “anayasal” ya da “yeminli” rahipler ile Roma'ya bağlı kalan “yeminsiz” (*réfractaires*) rahipler. İnançlı Katolikler için bu, devrim ile dinleri arasında seçim yapmak anlamına geliyordu.`],
            ["Sonuçları", `Medeni Anayasa, devrime karşı ilk büyük halk muhalefetini doğurdu. Kral, dinî vicdanına ters düşen bu yasa nedeniyle devrimden uzaklaştı; bu durum [[varennes-kacisi|Varennes'e Kaçış]] kararında etkili oldu. Yeminsiz rahipler 1792'den itibaren sürgüne gönderildi, birçoğu [[eylul-katliamlari|Eylül Katliamları]]'nda öldürüldü. Dinî öfke, [[vendee-savasi|Vendée Savaşı]]'nın başlıca nedenlerinden biri oldu. Bölünme ancak [[napolyon-bonapart|Napolyon]]'un 1801'de Papalıkla imzaladığı Konkordato ile sona erdi.`],
        ],
    });

    add({
        id: "asignat",
        title: "Asigna",
        sub: "Devrimin kâğıt parası, 1789–1796",
        aka: ["Assignat", "Asignalar", "Assignats"],
        info: [
            ["İlk çıkarılış", "Aralık 1789"],
            ["Güvence", "Ulusallaştırılan Kilise malları (*biens nationaux*)"],
            ["Kâğıt para olması", "Nisan 1790"],
            ["Kaldırılış", "1796"],
        ],
        lead: `**Asigna** (*assignat*), [[fransiz-ihtilali|Fransız İhtilali]] sırasında ulusallaştırılan Kilise mallarının değerine dayanarak çıkarılan ve zamanla kâğıt paraya dönüşen tahvildir. Başlangıçta devletin borçlarını ödemek için akılcı bir çözüm olarak görülen asigna, aşırı basılması sonucunda hızla değer kaybetti ve yaşanan hiperenflasyon devrimin ekonomik ve toplumsal krizlerinin başlıca nedenlerinden biri oldu.`,
        sections: [
            ["Ortaya çıkışı", `Kasım 1789'da Kilise malları ulusa devredildi. [[ulusal-meclis|Kurucu Meclis]], bu malların satışından elde edilecek gelire dayanarak Aralık 1789'da faizli tahviller çıkardı: alıcılar bu tahvillerle ulusal malları satın alabilecekti. Nisan 1790'da asignalar zorunlu kabul gören kâğıt paraya dönüştürüldü ve faiz kaldırıldı. [[jacques-necker|Necker]] bu uygulamaya karşı çıktı ve istifa etti.`],
            ["Enflasyon", `Savaş ve devletin artan harcamaları karşısında hükûmet sürekli yeni asigna bastı. Sahtecilik, özellikle İngiltere'den ve göçmenlerden gelen sahte banknotlar sorunu büyüttü. Halk asignaya güvenmedi; madenî para saklandı, köylüler ürünlerini kâğıt para karşılığında satmak istemedi ve bu da kentlerde kıtlığı derinleştirdi. Terör döneminde fiyat tavanı ve sert cezalarla değer kaybı yavaşlatıldı, ancak [[thermidor-darbesi|Thermidor]]'dan sonra fiyat kontrollerinin kaldırılmasıyla asigna çöktü: 1796'da nominal değerinin yüzde birinin bile altına düşmüştü.`],
            ["Sonu ve etkileri", `Şubat 1796'da asigna baskı kalıpları törenle kırıldı; yerine çıkarılan “toprak senetleri” (*mandats territoriaux*) de kısa sürede değer kaybetti ve 1797'de madenî paraya dönüldü. Asigna deneyimi, uzun süre kâğıt paraya karşı derin bir güvensizlik bıraktı. Öte yandan ulusal malların satışı, köylülerin ve burjuvazinin toprak sahibi olmasını sağlayarak bu kesimleri devrimin kazanımlarına bağladı.`],
        ],
    });

    add({
        id: "en-yuce-varlik-kultu",
        title: "En Yüce Varlık Kültü",
        sub: "Culte de l'Être suprême, 1794",
        aka: ["Culte de l'Être suprême", "Yüce Varlık", "Akıl Kültü", "Culte de la Raison", "Hristiyanlıktan arındırma"],
        info: [
            ["Kararname", "7 Mayıs 1794 (18 Floréal II)"],
            ["Bayram", "8 Haziran 1794 (20 Prairial II)"],
            ["Öncüsü", "[[maximilien-robespierre|Robespierre]]"],
            ["Bayram tasarımcısı", "Jacques-Louis David"],
        ],
        lead: `**En Yüce Varlık Kültü**, [[maximilien-robespierre|Robespierre]]'in önerisiyle 1794'te Fransız Cumhuriyeti'nin resmî dinî inancı olarak ilan edilen deist kült. Tanrı'nın varlığına ve ruhun ölümsüzlüğüne olan inancı yurttaşlık erdemleriyle birleştirmeyi amaçladı. Daha önce yayılan ateist eğilimli **Akıl Kültü**'nün yerine geçmesi düşünüldü, ancak Robespierre'in düşüşüyle birlikte terk edildi.`,
        sections: [
            ["Hristiyanlıktan arındırma ve Akıl Kültü", `1793 sonbaharında Paris Komünü'ndeki Hébert ve Chaumette gibi radikaller ile bazı görevli milletvekilleri, Hristiyanlığı Fransa'dan silmek amacıyla bir kampanya başlattı (*déchristianisation*). Kiliseler kapatıldı ya da “Akıl Tapınağı”na dönüştürüldü, din adamları rahipliği bırakmaya zorlandı, çanlar eritildi. 10 Kasım 1793'te Notre-Dame Katedrali'nde Özgürlük ve Akıl Bayramı düzenlendi.

Robespierre bu kampanyaya karşı çıktı. Ateizmi aristokratik bir tutum olarak görüyor ve dinî inancın toplumsal düzen ile erdem için gerekli olduğuna inanıyordu; ayrıca kampanyanın halkı Cumhuriyet'e düşman edeceğinden korkuyordu. Hébertçilerin Mart 1794'te idamı, Akıl Kültü'nün de sonu oldu.`],
            ["Kültün ilanı", `7 Mayıs 1794'te Robespierre'in raporu üzerine [[ulusal-konvansiyon|Konvansiyon]], “Fransız halkı En Yüce Varlık'ın varlığını ve ruhun ölümsüzlüğünü tanır” diyen kararnameyi kabul etti. [[jean-jacques-rousseau|Rousseau]]'nun “sivil din” fikrinden esinlenen kült, adalet, özgürlük, doğa, insanlık gibi erdemlere adanmış bir dizi ulusal bayram öngörüyordu.`],
            ["En Yüce Varlık Bayramı", `8 Haziran 1794'te, o günlerde Konvansiyon başkanı olan Robespierre, ressam Jacques-Louis David'in tasarladığı görkemli bir bayrama başkanlık etti. Tuileries bahçelerinde Robespierre, Ateizm'i simgeleyen bir heykeli ateşe verdi; yanan heykelin içinden Bilgelik heykeli ortaya çıktı. Ardından büyük bir kalabalık, Champ-de-Mars'ta (o günkü adıyla Birlik Alanı) yapay bir dağın etrafında toplandı.

Bayramda Robespierre'in diğer milletvekillerinin önünde yürümesi, bazı milletvekillerinin alaylı ve düşmanca yorumlarına yol açtı; onun kendini bir “yüce rahip” ya da diktatör gibi gördüğü söylentileri yayıldı. İki gün sonra çıkarılan 22 Prairial Yasası bu kuşkuları derinleştirdi ve [[thermidor-darbesi|Thermidor]]'a giden süreci hızlandırdı.`],
        ],
    });

    add({
        id: "sol-ve-sag",
        title: "Sol ve sağ",
        sub: "Siyasal yelpazenin devrimci kökeni",
        aka: ["Sol", "Sağ", "Solcu", "Sağcı", "Siyasal yelpaze", "Gauche et droite"],
        info: [
            ["Doğuşu", "Ağustos–Eylül 1789"],
            ["Yer", "[[ulusal-meclis|Ulusal Kurucu Meclis]]"],
            ["Tetikleyen tartışma", "Kralın veto hakkı"],
        ],
        lead: `**Sol** ve **sağ** kavramları, siyasal görüşleri tanımlamak için kullanılan yönler olarak [[fransiz-ihtilali|Fransız İhtilali]] sırasında, 1789'da [[ulusal-meclis|Ulusal Kurucu Meclis]]'te doğdu. Kralın yetkilerini ve geleneksel düzeni savunan milletvekilleri meclis başkanının sağında, değişimi ve halk egemenliğini savunanlar ise solunda oturmaya başladı.`,
        sections: [
            ["Doğuşu", `Ağustos ve Eylül 1789'da meclis, kralın yasaları veto edip edemeyeceğini tartışıyordu. Kralın mutlak veto hakkını savunanlar, başkan kürsüsünün sağ tarafında toplandı; vetoya karşı çıkanlar ya da onu sınırlamak isteyenler sol tarafa geçti. Bu düzen, oylamalarda kimin hangi tarafta olduğunu görmeyi kolaylaştırıyordu ve kısa sürede kalıcı hâle geldi. Bir monarşist milletvekili, Gauville Baronu, anılarında şöyle yazdı: “Birbirimizi tanımaya başladık: dine ve krala bağlı olanlar başkanın sağına yerleşti… karşı taraf ise sola.” Meclis sonunda kral için yalnızca “geciktirici” bir veto hakkı kabul etti.`],
            ["Devrim boyunca", `Sonraki meclislerde de oturma düzeni siyasal ayrımları yansıttı. [[yasama-meclisi|Yasama Meclisi]]'nde anayasal monarşiye bağlı Feuillants sağda, [[jakobenler|Jakobenler]] ve [[jirondenler|Jirondenler]] solda oturuyordu. [[ulusal-konvansiyon|Konvansiyon]]'da ise yükseklik de bir anlam kazandı: radikal Montanyarlar üst sıralarda oturdukları için “Dağ”, ortadaki kararsızlar ise “Ova” ya da “Bataklık” olarak adlandırıldı.`],
            ["Yayılması", `XIX. yüzyıl boyunca Fransız meclislerinde “sol” cumhuriyetçiliği, laikliği ve toplumsal reformu; “sağ” monarşiyi, Kiliseyi ve geleneksel düzeni temsil etti. Kavramlar XX. yüzyılda tüm dünyaya yayıldı ve anlamları bağlama göre değişse de genellikle sol eşitlik ve değişimle, sağ düzen, gelenek ve hiyerarşiyle ilişkilendirildi. Bugün Türkiye Büyük Millet Meclisi dahil pek çok parlamentoda bu yelpaze, siyasal tartışmanın temel dilidir.`],
        ],
    });

    add({
        id: "ozgurluk-esitlik-kardeslik",
        title: "Özgürlük, Eşitlik, Kardeşlik",
        sub: "Liberté, Égalité, Fraternité",
        aka: ["Liberté, Égalité, Fraternité", "Hürriyet, Müsavat, Uhuvvet", "Fransa'nın ilkesi"],
        info: [
            ["Kökeni", "1790'lar, Fransız İhtilali"],
            ["Resmî ilke oluşu", "1848 (İkinci Cumhuriyet)"],
            ["Bugünkü yeri", "1958 Fransız Anayasası, 2. madde"],
        ],
        lead: `**Özgürlük, Eşitlik, Kardeşlik** (*Liberté, Égalité, Fraternité*), [[fransiz-ihtilali|Fransız İhtilali]] sırasında ortaya çıkan ve bugün Fransız Cumhuriyeti'nin resmî ilkesi olan şiardır. Devrim döneminde kullanılan birçok sloganın arasından yavaş yavaş öne çıkmış, ancak 1848'de resmî ilke hâline gelmiştir. Osmanlı aydınları arasında “Hürriyet, Müsavat, Uhuvvet” biçiminde yaygınlaşmıştır.`,
        sections: [
            ["Kökeni", `Devrim sırasında “Özgürlük” ve “Eşitlik” sıklıkla birlikte kullanılıyordu; 1792'den sonra devlet belgelerinde “Özgürlük, Eşitlik” ibaresi görülür. Üçlü formülün ilk önerilerinden biri [[maximilien-robespierre|Robespierre]]'in Aralık 1790'da Ulusal Muhafız'ın örgütlenmesi üzerine hazırladığı konuşmadır: muhafızların üniformalarına ve bayraklarına “Fransız halkı” ve “Özgürlük, Eşitlik, Kardeşlik” yazılmasını önermişti. 1793'te Paris'te bazı binaların cephelerine “Cumhuriyetin birliği ve bölünmezliği; özgürlük, eşitlik, kardeşlik ya da ölüm” yazılması isteniyordu. “Ya da ölüm” ibaresi [[teror-donemi|Terör]]'den sonra hatırlatıcılığı nedeniyle terk edildi.`],
            ["Resmî ilke", `Napolyon döneminde ve Restorasyon'da şiar kullanılmadı. 1848 Devrimi ile kurulan İkinci Cumhuriyet onu resmî ilke olarak benimsedi. Üçüncü Cumhuriyet döneminde, 1880'den itibaren kamu binalarının cephelerine yazıldı. 1946 ve 1958 anayasalarında Cumhuriyet'in ilkesi olarak yer aldı. Bugün Fransız madenî paralarında, pullarda ve resmî belgelerde görülür.`],
            ["Anlamı ve etkisi", `Üç kavram arasındaki ilişki her zaman tartışma konusu olmuştur: özgürlük ile eşitlik nasıl dengelenecek, kardeşlik (dayanışma) devletin bir görevi mi yoksa yurttaşların bir erdemi mi? Liberaller özgürlüğü, sosyalistler eşitliği öne çıkardı. Şiar, Fransız İhtilali'nin evrensel mesajının özeti olarak tüm dünyada, Osmanlı İmparatorluğu'nda 1908 Meşrutiyeti'nin “Hürriyet, Müsavat, Uhuvvet, Adalet” sloganı dahil, birçok siyasal harekete ilham verdi.`],
        ],
    });

    add({
        id: "metrik-sistem",
        title: "Metrik sistem",
        sub: "Devrimin ölçü birliği",
        aka: ["Metre", "Kilogram", "Ondalık ölçü sistemi", "Système métrique"],
        info: [
            ["Metrenin ilk tanımı", "1791: Dünya'nın çeyrek meridyeninin on milyonda biri"],
            ["Ölçüm seferi", "1792–1798, Dunkerque–Barselona (Delambre ve Méchain)"],
            ["Yasal kabul", "7 Nisan 1795 (18 Germinal III)"],
            ["Fransa'da zorunlu oluşu", "1840"],
        ],
        lead: `**Metrik sistem**, [[fransiz-ihtilali|Fransız İhtilali]] sırasında geliştirilen, uzunluk birimi metreye ve ondalık bölünmeye dayanan ölçü sistemidir. Eski Rejim'deki yüzlerce farklı yerel ölçü biriminin yerine “tüm zamanlar ve tüm halklar için” akılcı bir sistem kurma amacıyla yaratıldı. Bugün Uluslararası Birimler Sistemi (SI) adıyla dünyanın neredeyse tamamında kullanılmaktadır.`,
        sections: [
            ["Ölçü karmaşası", `[[eski-rejim|Eski Rejim]] Fransa'sında ölçü birimleri bölgeden bölgeye, hatta kasabadan kasabaya değişiyordu. Aynı adı taşıyan bir arpan (*arpent*) ya da bir livre farklı yerlerde farklı büyüklükleri anlatabiliyordu. Bu durum ticareti zorlaştırıyor, senyörlerin köylüleri aldatmasına imkân veriyordu. 1789 [[sikayet-defterleri|şikâyet defterlerinin]] birçoğu ölçü birliği talep ediyordu.`],
            ["Metrenin doğuşu", `1790'da [[ulusal-meclis|Kurucu Meclis]], Bilimler Akademisi'ni yeni bir sistem hazırlamakla görevlendirdi. Borda, Lagrange, Laplace, Monge ve [[condorcet|Condorcet]]'den oluşan komisyon, 1791'de uzunluk biriminin Dünya'nın kuzey kutbundan ekvatora uzanan meridyen yayının on milyonda biri olmasını önerdi ve bu birime Yunanca “ölçü” anlamına gelen *metron*'dan türetilen “metre” adını verdi.

Gökbilimciler Jean-Baptiste Delambre ve Pierre Méchain, 1792–1798 yıllarında Dunkerque ile Barselona arasındaki meridyen yayını üçgenleme yöntemiyle ölçtü. Devrimin ve savaşın ortasında süren bu sefer, casuslukla suçlanma ve tutuklanma gibi pek çok zorlukla karşılaştı.`],
            ["Kabulü ve yayılması", `7 Nisan 1795 tarihli yasa metre, gram, litre ve ar birimlerini ve ondalık önekleri (kilo-, santi-, mili- gibi) belirledi. 1799'da platinden yapılmış standart metre ve kilogram Ulusal Arşiv'e konuldu. Halk eski ölçüleri kullanmayı sürdürdüğü için [[napolyon-bonapart|Napolyon]] 1812'de geçici olarak geleneksel birimlere izin verdi; metrik sistem Fransa'da ancak 1840'ta zorunlu oldu.

XIX. yüzyılda sistem Avrupa'ya ve dünyaya yayıldı; 1875 Metre Sözleşmesi ile uluslararası bir kurum oluşturuldu. Osmanlı Devleti metrik sistemi 1869'da kabul etti; Türkiye'de ise 1931'de çıkarılan yasayla tek yasal ölçü sistemi oldu. Bugün metre, ışığın boşlukta belirli bir sürede aldığı yol olarak tanımlanmaktadır.`],
        ],
    });

    add({
        id: "birinci-fransiz-cumhuriyeti",
        title: "Birinci Fransız Cumhuriyeti",
        sub: "1792–1804",
        aka: ["Birinci Cumhuriyet", "Première République", "Fransız Cumhuriyeti"],
        info: [
            ["İlan", "21–22 Eylül 1792"],
            ["Sona eriş", "18 Mayıs 1804 (İmparatorluğun ilanı)"],
            ["Rejimler", "[[ulusal-konvansiyon|Konvansiyon]] (1792–1795), [[direktuvar|Direktuvar]] (1795–1799), Konsüllük (1799–1804)"],
            ["Başkent", "Paris"],
            ["Marş", "[[marseillaise|La Marseillaise]] (1795'ten itibaren)"],
        ],
        lead: `**Birinci Fransız Cumhuriyeti**, monarşinin kaldırılmasıyla Eylül 1792'de ilan edilen ve 1804'te [[napolyon-bonapart|Napolyon]]'un imparatorluğunun kurulmasına kadar süren Fransız devletidir. Bu süre içinde Fransa'yı sırasıyla [[ulusal-konvansiyon|Ulusal Konvansiyon]], [[direktuvar|Direktuvar]] ve Konsüllük rejimleri yönetti.`,
        sections: [
            ["İlanı", `[[10-agustos-1792|10 Ağustos 1792]]'de kralın görevden uzaklaştırılmasından sonra seçilen Ulusal Konvansiyon, 21 Eylül 1792'deki ilk oturumunda oybirliğiyle monarşiyi kaldırdı. Ertesi gün itibarıyla resmî belgeler “Fransız Cumhuriyeti'nin I. Yılı” tarihiyle yazılmaya başlandı. 25 Eylül'de Cumhuriyet'in “bir ve bölünmez” olduğu ilan edildi. [[devrim-takvimi|Devrim Takvimi]] de yıllarını bu tarihten itibaren saydı.`],
            ["Evreleri", `- **Konvansiyon (1792–1795):** Kralın yargılanması ve idamı, Avrupa'yla savaş, [[jirondenler|Jirondenler]] ile [[jakobenler|Montanyarlar]] arasındaki mücadele, [[teror-donemi|Terör]] ve [[thermidor-darbesi|Thermidor]].
- **Direktuvar (1795–1799):** Beş direktörlü yürütme, iki meclisli yasama; iç istikrarsızlık ve askerî zaferler.
- **Konsüllük (1799–1804):** [[18-brumaire-darbesi|18 Brumaire]]'den sonra Birinci Konsül Bonaparte'ın yönetimi; Medeni Kanun, Konkordato, merkezî idare.`],
            ["Anayasaları", `Birinci Cumhuriyet döneminde dört anayasa hazırlandı: hiç uygulanmayan 1793 Anayasası (I. Yıl), Direktuvar'ı kuran 1795 Anayasası (III. Yıl), Konsüllüğü kuran 1799 Anayasası (VIII. Yıl) ve Bonaparte'ı ömür boyu konsül yapan 1802 değişikliği (X. Yıl). Senato kararıyla 18 Mayıs 1804'te “Cumhuriyet hükûmeti bir imparatora emanet edildi” ve Napolyon Fransızların İmparatoru ilan edildi; resmî belgelerde bir süre daha “Fransız Cumhuriyeti” ifadesi kullanılsa da cumhuriyet fiilen sona ermişti.`],
            ["Mirası", `Birinci Cumhuriyet kısa ve çalkantılı olsa da cumhuriyetçi geleneğin kurucu dönemi oldu. Sonraki Fransız cumhuriyetleri (1848, 1870, 1946, 1958) simgelerini, [[marseillaise|La Marseillaise]]'i, üç renkli bayrağı ve “[[ozgurluk-esitlik-kardeslik|Özgürlük, Eşitlik, Kardeşlik]]” ilkesini büyük ölçüde bu döneme borçludur.`],
        ],
    });
})();
