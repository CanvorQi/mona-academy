/* Russian Revolution: documents, texts and places. */
(function () {
    "use strict";
    const add = (a) => WIKI.add(Object.assign({ topic: "rus-devrimi", cat: "belge" }, a));

    add({
        id: "komunist-manifesto",
        title: "Komünist Manifesto",
        sub: "Marx ve Engels, 1848",
        aka: ["Komünist Parti Manifestosu", "Manifest der Kommunistischen Partei"],
        info: [
            ["Yazarlar", "[[karl-marx|Karl Marx]], Friedrich Engels"],
            ["Yayımı", "Şubat 1848, Londra"],
            ["Dili", "Almanca"],
        ],
        lead: `**Komünist Manifesto**, [[karl-marx|Karl Marx]] ve Friedrich Engels'in Komünistler Birliği için yazdığı, [[marksizm|Marksizmin]] en çok okunan metnidir. Tarihi sınıf mücadelesiyle açıklar ve işçileri birleşmeye çağırır.`,
        quote: ["Avrupa'da bir hayalet dolaşıyor: komünizm hayaleti.", "Açılış cümlesi"],
        sections: [
            ["İçeriği", `Burjuvazinin feodal dünyayı yıkarak üretimde olağanüstü bir devrim yarattığını, ama kendi mezar kazıcısını, yani proletaryayı da doğurduğunu öne sürer. Programında artan oranlı vergi, miras hakkının kaldırılması, devlet bankası ve parasız eğitim gibi on önlem yer alır. “Bütün ülkelerin işçileri, birleşin!” çağrısıyla biter.`],
            ["Rusya'da", `İlk Rusça çevirisi 1869'da Cenevre'de basıldı. [[georgi-plehanov|Plehanov]]'un 1882 çevirisine yazdıkları önsözde Marx ve Engels, bir Rus devriminin Batı'daki işçi devrimine işaret olması durumunda köy topluluğunun komünist gelişmenin başlangıç noktası olabileceğini belirtti. Son slogan, [[sovyetler-birligi|Sovyetler Birliği]]'nin armasına yazıldı.`],
        ],
        see: ["karl-marx", "marksizm"],
    });

    add({
        id: "ne-yapmali",
        title: "Ne Yapmalı?",
        sub: "Lenin'in parti kuramı, 1902",
        aka: ["Çto delat", "What Is to Be Done"],
        info: [
            ["Yazar", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Yayımı", "Mart 1902, Stuttgart"],
        ],
        lead: `**Ne Yapmalı?**, [[vladimir-lenin|Lenin]]'in devrimin meslekten devrimcilerden oluşan, gizli ve disiplinli bir öncü parti gerektirdiğini savunduğu kitaptır. Adını Çernişevski'nin 1863 tarihli romanından alır.`,
        sections: [
            ["Tez", `Lenin'e göre işçiler kendi başlarına yalnızca sendikal bilince ulaşabilir; sosyalist bilinci onlara parti taşımalıdır. Bütün Rusya'yı kapsayan bir gazete, bu örgütün iskelesi olacaktır.`],
            ["Etkisi", `1903'teki bölünmenin düşünsel zemini oldu: [[mensevikler|Menşevikler]] bu modeli elitist buldu, genç [[lev-trocki|Troçki]] ise partinin sınıfın, merkez komitesinin partinin, sonunda bir diktatörün de merkez komitesinin yerini alacağı uyarısında bulundu. Bazı tarihçiler kitabın istisnai bir belge değil, o günkü gizlilik koşullarının ürünü olduğunu vurgular.`],
        ],
        see: ["bolsevikler", "vladimir-lenin"],
    });

    add({
        id: "ekim-bildirgesi",
        title: "Ekim Bildirgesi",
        sub: "Çarın anayasal vaatleri, 30 Ekim 1905",
        aka: ["17 Ekim Manifestosu", "October Manifesto"],
        info: [
            ["Tarih", "30 Ekim 1905 (eski takvimle 17 Ekim)"],
            ["İmzalayan", "[[ii-nikolay|II. Nikolay]]"],
            ["Hazırlayan", "Sergey Witte'nin çevresi"],
        ],
        lead: `**Ekim Bildirgesi**, [[ii-nikolay|II. Nikolay]]'ın [[1905-devrimi|1905 Devrimi]]'ni yatıştırmak için halka medeni özgürlükler ve yasama yetkisi olan bir [[duma|Duma]] vaat ettiği belgedir.`,
        sections: [
            ["Vaatler", `- Kişi dokunulmazlığı, vicdan, söz, toplanma ve örgütlenme özgürlüğü
- Seçim hakkının daha geniş kesimlere tanınması
- Duma'nın onayı olmadan hiçbir yasanın yürürlüğe girmemesi`],
            ["Yankısı", `Sokaklar sevinçle doldu; liberallerin ılımlıları “Oktobristler” adıyla bir parti kurdu. Sosyalistler aldatmaca saydı; [[lev-trocki|Troçki]] metni kalabalığın önünde yırttı. İzleyen günlerde aşırı sağcı gruplar Odessa gibi kentlerde kanlı pogromlar düzenledi. 1906 Temel Yasaları vaatlerin önemli bölümünü geri aldı.`],
        ],
        see: ["1905-devrimi", "duma"],
    });

    add({
        id: "1-numarali-emir",
        title: "1 Numaralı Emir",
        sub: "Petrograd Sovyeti, 14 Mart 1917",
        aka: ["Order No. 1", "Prikaz No. 1"],
        info: [
            ["Tarih", "14 Mart 1917 (eski takvimle 1 Mart)"],
            ["Çıkaran", "[[petrograd-sovyeti|Petrograd Sovyeti]]"],
            ["Muhatap", "Petrograd garnizonu"],
        ],
        lead: `**1 Numaralı Emir**, [[petrograd-sovyeti|Petrograd Sovyeti]]'nin askerlere, birliklerinde komiteler seçmelerini ve hükümetin emirlerine yalnızca sovyetin kararlarına aykırı değilse uymalarını bildiren kararıdır. [[ikili-iktidar|İkili iktidarın]] temel belgesidir.`,
        sections: [
            ["Maddeler", `- Her birlikte seçilmiş asker komitesi kurulacak
- Silahlar komitelerin denetiminde olacak, subaylara verilmeyecek
- Görev dışında askerler bütün yurttaşlık haklarından yararlanacak
- “Ekselansları” gibi hitaplar kalkacak, subaylar askere “sen” diyemeyecek`],
            ["Sonuçları", `Metin, sovyet üyesi Nikolay Sokolov'un etrafını saran askerlerin sözlerinden yazıya geçirildi. Yalnızca başkent için çıkarılmıştı ama günler içinde bütün cepheye yayıldı. Subaylar ordunun çöküşünü bu emre bağladı; askerler ise onu insanlık onurlarının tanınması olarak gördü.`],
        ],
        see: ["ikili-iktidar", "subat-devrimi"],
    });

    add({
        id: "nisan-tezleri",
        title: "Nisan Tezleri",
        sub: "Lenin'in dönüş programı, 1917",
        aka: ["April Theses", "Mühürlü tren", "Finlandiya İstasyonu"],
        info: [
            ["Tarih", "17 Nisan 1917 (eski takvimle 4 Nisan)"],
            ["Yazar", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Yayımı", "[[pravda|*Pravda*]], 20 Nisan 1917"],
        ],
        lead: `**Nisan Tezleri**, sürgünden dönen [[vladimir-lenin|Lenin]]'in devrimin durmaması, iktidarın [[sovyetler|sovyetlere]] geçmesi gerektiğini savunduğu on maddelik programdır. Önce kendi partisini şaşırttı, birkaç hafta içinde onun çizgisi oldu.`,
        sections: [
            ["Mühürlü tren", `Lenin ve otuz kadar yoldaşı, Rusya'yı savaştan çıkaracağını uman Alman yönetiminin izniyle Zürih'ten Almanya, İsveç ve Finlandiya üzerinden yola çıktı. 16 Nisan gecesi Petrograd'ın Finlandiya İstasyonu'nda bandolar ve [[marseillaise|Marseillaise]] ile karşılandı; zırhlı bir aracın üzerinden sosyalist dünya devrimini selamladı.`],
            ["Tezler", `- Emperyalist savaşa ve “devrimci savunmacılığa” hayır
- [[gecici-hukumet|Geçici Hükümet]]'e hiçbir destek verilmemesi
- Parlamenter cumhuriyet değil, sovyetler cumhuriyeti
- Bütün toprakların ulusallaştırılması
- Bankaların sovyet denetiminde tek bankada birleştirilmesi
- Partinin adının “Komünist” olarak değiştirilmesi`],
            ["Tepkiler", `[[mensevikler|Menşevik]] Bogdanov bunu “bir delinin sayıklaması” diye niteledi. [[lev-kamenev|Kamenev]] *Pravda*'da karşı çıktı, Petrograd parti komitesi tezleri reddetti. Buna karşın mayıs başındaki parti konferansı ana çizgiyi benimsedi.`],
        ],
        see: ["vladimir-lenin", "ikili-iktidar", "bolsevikler"],
    });

    add({
        id: "devlet-ve-devrim",
        title: "Devlet ve Devrim",
        sub: "Lenin, 1917",
        aka: ["State and Revolution"],
        info: [
            ["Yazar", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Yazılışı", "Ağustos–Eylül 1917, Finlandiya"],
            ["Yayımı", "1918"],
        ],
        lead: `**Devlet ve Devrim**, [[vladimir-lenin|Lenin]]'in saklandığı sırada yazdığı, burjuva devletin parçalanıp yerine geçici bir proletarya diktatörlüğü kurulması gerektiğini savunan kitabıdır.`,
        sections: [
            ["Ana düşünce", `1871 Paris Komünü'nü örnek alan Lenin, sürekli ordu ve bürokrasinin kaldırılmasını, seçilen ve geri çağrılabilen görevlilerin işçi ücreti almasını öngörür. Sınıflar ortadan kalktıkça devlet “sönümlenecektir”.`],
            ["Metin ve gerçeklik", `Kitap yarım kaldı; Lenin sonsözde devrim deneyimini yaşamanın onu yazmaktan daha hoş ve yararlı olduğunu söyledi. Birkaç ay sonra kurulan merkezî devlet, [[ceka|Çeka]] ve tek parti yönetimi metindeki özgürlükçü tabloyla keskin bir karşıtlık oluşturdu.`],
        ],
        see: ["marksizm", "temmuz-gunleri"],
    });

    add({
        id: "baris-kararnamesi",
        title: "Barış Kararnamesi",
        sub: "İkinci Sovyetler Kongresi, 8 Kasım 1917",
        aka: ["Decree on Peace", "Gizli antlaşmalar"],
        info: [
            ["Tarih", "8 Kasım 1917 (eski takvimle 26 Ekim)"],
            ["Yazar", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Kabul eden", "İkinci Tüm Rusya Sovyetler Kongresi"],
        ],
        lead: `**Barış Kararnamesi**, yeni Sovyet yönetiminin ilk kararnamesidir. Savaşan bütün halklara ve hükümetlere ilhaksız, tazminatsız, adil bir barış için derhâl görüşmelere başlama çağrısı yaptı.`,
        sections: [
            ["Çağrı", `Kararname gizli diplomasiyi reddediyor, en az üç aylık bir ateşkes öneriyor ve doğrudan İngiliz, Fransız ve Alman işçilerine sesleniyordu. Okunduktan sonra delegelerin ağlayarak Enternasyonal'i söylediği aktarılır.`],
            ["Gizli antlaşmaların açıklanması", `[[lev-trocki|Troçki]] çarlığın gizli antlaşmalarını yayımladı. Bunların arasında İstanbul ve Boğazlar'ı Rusya'ya bırakan 1915 anlaşması ile Osmanlı topraklarının paylaşımını düzenleyen Sykes-Picot Anlaşması da vardı.`],
            ["Sonuç", `Müttefikler çağrıyı yanıtsız bıraktı. Almanya'yla 15 Aralık'ta imzalanan ateşkesi [[brest-litovsk-antlasmasi|Brest-Litovsk]] görüşmeleri izledi. ABD başkanı Wilson'ın On Dört İlke'si kısmen bu çağrıya bir yanıttı.`],
        ],
        see: ["brest-litovsk-antlasmasi", "toprak-kararnamesi"],
    });

    add({
        id: "toprak-kararnamesi",
        title: "Toprak Kararnamesi",
        sub: "İkinci Sovyetler Kongresi, 8 Kasım 1917",
        aka: ["Decree on Land"],
        info: [
            ["Tarih", "8 Kasım 1917 (eski takvimle 26 Ekim)"],
            ["Yazar", "[[vladimir-lenin|Vladimir Lenin]]"],
            ["Kapsam", "Toprak sahiplerinin, kilisenin ve hanedanın toprakları"],
        ],
        lead: `**Toprak Kararnamesi**, toprak sahiplerinin mülkiyetini tazminatsız kaldırarak toprağı yerel köylü komitelerine ve sovyetlere bırakan Sovyet kararnamesidir. Bolşeviklere köylülerin en azından tarafsızlığını kazandırdı.`,
        sections: [
            ["Ödünç bir program", `Kararnameye eklenen “köylü talimatı”, 242 yerel dilekçeden [[sosyalist-devrimciler|SR]]'lerin derlediği metindi. SR'ler programlarının çalındığını söyleyince [[vladimir-lenin|Lenin]], bunu halkın iradesi olarak kabul ettiklerini, kimin yazdığının önemi olmadığını belirtti. Bolşevikler aslında toprağın ulusallaştırılıp büyük çiftliklerde işlenmesinden yanaydı.`],
            ["Köydeki devrim", `Köylüler 1917 yazından beri malikânelere el koyuyordu; kararname bunu yasallaştırdı. Toprak hane büyüklüğüne göre paylaşıldı, köy topluluğu yeniden canlandı. Küçük köylü tarlalarından oluşan bu düzen, 1929'daki zorla kolektifleştirmeye kadar sürdü.`],
        ],
        see: ["serfligin-kaldirilmasi", "baris-kararnamesi", "4-agustos-gecesi"],
    });

    add({
        id: "halklarin-haklari-bildirgesi",
        title: "Rusya Halklarının Hakları Bildirgesi",
        sub: "15 Kasım 1917",
        aka: ["Milliyetler Bildirgesi", "Kendi kaderini tayin hakkı", "Rusya ve Doğu'nun Müslüman Emekçilerine"],
        info: [
            ["Tarih", "15 Kasım 1917 (eski takvimle 2 Kasım)"],
            ["İmzalayanlar", "[[vladimir-lenin|Lenin]], [[josef-stalin|Stalin]]"],
        ],
        lead: `**Rusya Halklarının Hakları Bildirgesi**, Sovyet hükümetinin eski imparatorluğun halklarına eşitlik, egemenlik ve ayrılıp bağımsız devlet kurma dahil kendi kaderini tayin hakkı tanıdığı belgedir.`,
        sections: [
            ["İlkeler", `- Rusya halklarının eşitliği ve egemenliği
- Ayrılma dahil kendi kaderini özgürce tayin hakkı
- Ulusal ve dinsel ayrıcalık ve kısıtlamaların kaldırılması
- Ulusal azınlıkların özgür gelişimi`],
            ["Müslümanlara çağrı", `3 Aralık 1917'de yayımlanan ayrı bir çağrı, Rusya ve Doğu'nun Müslüman emekçilerine inançlarının ve kurumlarının dokunulmaz olduğunu bildirdi; İstanbul'un Müslümanların elinde kalması gerektiğini belirterek çarlığın paylaşım antlaşmalarını geçersiz ilan etti.`],
            ["Uygulama", `Finlandiya'nın bağımsızlığı aralık sonunda tanındı. Ukrayna, Gürcistan, Azerbaycan ve Orta Asya'da ise Kızıl Ordu bağımsızlık girişimlerine son verdi. Bildirgedeki ayrılma hakkı [[sovyetler-birligi|Sovyetler Birliği]] anayasalarında kâğıt üzerinde korundu.`],
        ],
        see: ["sovyetler-birligi", "insan-ve-yurttas-haklari-bildirgesi"],
    });

    add({
        id: "brest-litovsk-antlasmasi",
        title: "Brest-Litovsk Antlaşması",
        sub: "Rusya'nın savaştan çıkışı, 3 Mart 1918",
        aka: ["Brest-Litovsk", "Ne savaş ne barış"],
        info: [
            ["Tarih", "3 Mart 1918"],
            ["Yer", "Brest-Litovsk (bugün Brest, Belarus)"],
            ["Taraflar", "Sovyet Rusya – Almanya, Avusturya-Macaristan, Osmanlı, Bulgaristan"],
            ["Geçersiz sayılması", "13 Kasım 1918"],
        ],
        lead: `**Brest-Litovsk Antlaşması**, Sovyet Rusya'yı Birinci Dünya Savaşı'ndan çıkaran barış antlaşmasıdır. Rusya eski imparatorluğun nüfusunun yaklaşık üçte birini kaybetti; Osmanlı Devleti ise Kars, Ardahan ve Batum'u geri aldı.`,
        sections: [
            ["Görüşmeler", `[[lev-trocki|Troçki]] görüşmeleri uzatarak Almanya'da devrim çıkmasını bekledi. 10 Şubat 1918'de “ne savaş ne barış” formülüyle antlaşma imzalamadan savaştan çekildiklerini açıkladı. Almanlar bir hafta sonra saldırıya geçip hızla ilerledi.`],
            ["Partide kriz", `Nikolay Buharin'in Sol Komünistleri devrimci savaş istiyordu. [[vladimir-lenin|Lenin]] istifa tehdidiyle merkez komitesinde barışı kabul ettirdi. Heyet, metni tartışmadan imzaladı. Sol [[sosyalist-devrimciler|SR'ler]] hükümetten ayrıldı.`],
            ["Koşullar", `Polonya, Finlandiya, Ukrayna, Baltık toprakları ve Belarus'un bir kısmı elden çıktı; bunlarla birlikte tarım alanlarının yaklaşık üçte biri ve kömür madenlerinin büyük çoğunluğu da gitti. Kars, Ardahan ve Batum'un (*Elviye-i Selâse*) durumu halk oylamasıyla belirlendi ve bölge Osmanlı yönetimine geçti.`],
            ["Sonuçları", `Başkent, Alman tehdidi nedeniyle Mart 1918'de Moskova'ya taşındı. Müttefikler askerî müdahaleye başladı. Almanya yenilince Sovyet yönetimi antlaşmayı feshetti; Lenin'in “soluklanma” hesabı tutmuş sayıldı.`],
        ],
        see: ["baris-kararnamesi", "birinci-dunya-savasinda-rusya", "moskova-antlasmasi"],
    });

    add({
        id: "moskova-antlasmasi",
        title: "Moskova Antlaşması (1921)",
        sub: "Ankara–Moskova dostluğu, 16 Mart 1921",
        aka: ["Türk-Sovyet Antlaşması", "Kars Antlaşması", "Türk-Sovyet ilişkileri"],
        info: [
            ["Tarih", "16 Mart 1921"],
            ["Taraflar", "TBMM Hükümeti – Sovyet Rusya"],
            ["Türk heyeti", "Yusuf Kemal, Rıza Nur, Ali Fuat"],
            ["Tamamlayan", "Kars Antlaşması, 13 Ekim 1921"],
        ],
        lead: `**Moskova Antlaşması**, Türkiye Büyük Millet Meclisi Hükümeti ile Sovyet Rusya arasında imzalanan dostluk ve kardeşlik antlaşmasıdır. Türkiye'nin kuzeydoğu sınırının temelini çizdi ve Millî Mücadele için gelen Sovyet yardımını güçlendirdi.`,
        sections: [
            ["Arka plan", `[[baris-kararnamesi|Bolşeviklerin]] çarlığın paylaşım antlaşmalarını açıklaması Anadolu'da yankı uyandırmıştı. Mustafa Kemal 26 Nisan 1920'de Lenin'e yazarak emperyalizme karşı iş birliği önerdi. İki taraf da İtilaf Devletleri'ne karşı birbirine ihtiyaç duyuyordu.`],
            ["Hükümler", `- Rusya, Türkiye'ye zorla kabul ettirilen hiçbir barış antlaşmasını (yani Sevr'i) tanımayacaktı
- Kars ve Ardahan Türkiye'de, Batum Gürcistan'da kalacaktı
- Nahçıvan, Azerbaycan'ın koruyuculuğunda özerk bölge olacaktı
- Çarlıkla yapılmış eski antlaşmalar ve kapitülasyonlar geçersiz sayılıyordu`],
            ["Yardım", `Sovyet Rusya 1920–1922 arasında Ankara'ya altın ruble, on binlerce tüfek, mermi ve top gönderdi. İttifak ideolojik değil stratejikti; Türkiye'deki komünist hareket aynı dönemde bastırıldı.`],
            ["Kars Antlaşması", `Aynı sınır, 13 Ekim 1921'de Ermenistan, Azerbaycan ve Gürcistan Sovyet cumhuriyetleriyle imzalanan Kars Antlaşması'yla onaylandı ve bugün de geçerlidir.`],
        ],
        see: ["brest-litovsk-antlasmasi", "halklarin-haklari-bildirgesi"],
    });

    add({
        id: "pravda",
        title: "Pravda",
        sub: "Bolşeviklerin gazetesi, 1912'den itibaren",
        aka: ["Pravda gazetesi", "İskra"],
        info: [
            ["Kuruluş", "5 Mayıs 1912, St. Petersburg"],
            ["Anlamı", "“Hakikat”"],
            ["Yayımlayan", "[[bolsevikler|Bolşevik Parti]]"],
        ],
        lead: `**Pravda**, [[bolsevikler|Bolşeviklerin]] günlük işçi gazetesi olarak kurulan ve Sovyet döneminde Komünist Partisi'nin resmî sesi hâline gelen gazetedir.`,
        sections: [
            ["Yasak ve isim değişikliği", `Çarlık sansürü gazeteyi defalarca kapattı; her seferinde *Raboçaya Pravda* (İşçi Hakikati) gibi yakın bir adla yeniden çıktı. Temmuz 1914'te tümüyle yasaklandı.`],
            ["1917", `Mart'ta yeniden yayımlandı. [[josef-stalin|Stalin]] ve [[lev-kamenev|Kamenev]]'in ılımlı çizgisi, [[nisan-tezleri|Nisan Tezleri]]'nden sonra değişti. [[temmuz-gunleri|Temmuz Günleri]]'nde basılan gazete başka adlarla çıkmayı sürdürdü, Ekim'den sonra eski adına döndü.`],
            ["Sovyet döneminde", `Milyonlarca basıldı. Öteki büyük gazete *İzvestiya*'nın (Haberler) adıyla birleşen halk şakası ünlüdür: “*Pravda*'da haber yok, *İzvestiya*'da hakikat yok.”`],
        ],
        see: ["bolsevikler"],
    });

    add({
        id: "dunyayi-sarsan-on-gun",
        title: "Dünyayı Sarsan On Gün",
        sub: "John Reed, 1919",
        aka: ["John Reed", "Ten Days That Shook the World", "Reds"],
        info: [
            ["Yazar", "John Reed (1887–1920)"],
            ["Yayımı", "1919, New York"],
            ["Tür", "Tanıklık, gazetecilik"],
        ],
        lead: `**Dünyayı Sarsan On Gün**, Amerikalı gazeteci John Reed'in [[ekim-devrimi|Ekim Devrimi]]'ni Petrograd sokaklarından ve [[smolni-enstitusu|Smolni]] koridorlarından anlattığı kitaptır. Devrimin en ünlü tanıklığı sayılır.`,
        sections: [
            ["Kitap ve yazar", `Reed ve eşi, gazeteci Louise Bryant, Eylül 1917'de Petrograd'a geldi. Kitap; bildiriler, konuşmalar ve sokak sahnelerini birlikte örer. Yazar tarafsız olmadığını önsözde açıkça söyler. Reed 1920'de Moskova'da tifüsten öldü ve Kremlin duvarının dibine gömüldü.`],
            ["Yankısı", `[[vladimir-lenin|Lenin]] kitaba övgü dolu bir önsöz, [[nadejda-krupskaya|Krupskaya]] da Rusça baskı için bir giriş yazdı. Kitapta [[lev-trocki|Troçki]]'nin öne çıkıp [[josef-stalin|Stalin]]'in neredeyse hiç anılmaması, Stalin döneminde yasaklanmasına yol açtı. Warren Beatty, Reed'in yaşamını 1981'de *Reds* filminde anlattı.`],
        ],
        see: ["ekim-devrimi", "smolni-enstitusu"],
    });

    add({
        id: "petrograd",
        cat: "yer",
        title: "Petrograd",
        sub: "St. Petersburg, devrimin başkenti",
        aka: ["St. Petersburg", "Sankt Petersburg", "Leningrad"],
        info: [
            ["Kuruluş", "1703, Büyük Petro"],
            ["Adları", "St. Petersburg (1914'e kadar), Petrograd (1914–1924), Leningrad (1924–1991)"],
            ["Nüfus", "1917'de yaklaşık 2,4 milyon"],
            ["Başkentlik", "Mart 1918'e kadar"],
        ],
        lead: `**Petrograd**, bugünkü St. Petersburg'un 1914–1924 arasındaki adıdır. İmparatorluğun başkenti ve en büyük sanayi merkezi olan kent, 1905 ve 1917 devrimlerinin sahnesi oldu.`,
        sections: [
            ["Kentin haritası", `Neva'nın güney kıyısında [[kislik-saray|Kışlık Saray]], Nevski Bulvarı ve bakanlıklar; kuzeyinde Vıborg semtinin metal ve dokuma fabrikaları vardı. Güneybatıda on binlerce işçisiyle Putilov fabrikası yükseliyordu. Halk gösterilerinde yönetim köprüleri kaldırarak işçi mahallelerini merkezden ayırmaya çalışırdı; ama kışın donan nehrin üzerinden yürünebiliyordu.`],
            ["Başkentin taşınması", `Alman tehdidi yüzünden hükümet Mart 1918'de Moskova'ya geçti. İç savaşın açlığında kent nüfusunun yaklaşık üçte ikisini kaybetti. [[vladimir-lenin|Lenin]]'in ölümünden sonra Leningrad oldu; 1991'de halk oylamasıyla eski adını geri aldı.`],
        ],
        see: ["kislik-saray", "smolni-enstitusu"],
    });

    add({
        id: "kislik-saray",
        cat: "yer",
        title: "Kışlık Saray",
        sub: "Çarların sarayı, bugün Ermitaj Müzesi",
        aka: ["Winter Palace", "Ermitaj", "Hermitage"],
        info: [
            ["Yer", "[[petrograd|St. Petersburg]], Neva kıyısı"],
            ["Mimar", "Bartolomeo Rastrelli"],
            ["Tamamlanması", "1762"],
            ["Bugün", "Devlet Ermitaj Müzesi"],
        ],
        lead: `**Kışlık Saray**, Rus çarlarının St. Petersburg'daki resmî konutudur. [[kanli-pazar|Kanlı Pazar]]'da işçilerin yürüdüğü, [[ekim-devrimi|Ekim Devrimi]]'nde ise [[gecici-hukumet|Geçici Hükümet]] bakanlarının tutuklandığı yer olarak devrimin simgesi oldu.`,
        sections: [
            ["1917'de saray", `Savaş sırasında salonlarının bir bölümü askerî hastaneydi. Temmuz'da [[aleksandr-kerenski|Kerenski]] hükümeti buraya taşındı. 7–8 Kasım gecesi bakanlar Malakit Salonu'nun yanındaki küçük yemek odasında tutuklandı; odadaki saat, geleneksel anlatıya göre o anda, 02.10'da durduruldu.`],
            ["Mitin doğuşu", `1920'deki üçüncü yıldönümünde binlerce oyuncuyla sarayın önünde sahnelenen kitle gösterisi ve Eisenstein'ın 1928 tarihli *Ekim* filmi, mütevazı bir operasyonu destansı bir hücuma dönüştürdü. Filmin karelerinin zaman zaman gerçek olayın fotoğrafı gibi kullanıldığı görülür.`],
        ],
        see: ["ekim-devrimi", "avrora-kruvazoru", "tuileries-sarayi"],
    });

    add({
        id: "smolni-enstitusu",
        cat: "yer",
        title: "Smolni Enstitüsü",
        sub: "Ekim Devrimi'nin karargâhı",
        aka: ["Smolni", "Smolny"],
        info: [
            ["Yer", "[[petrograd|Petrograd]]"],
            ["Mimar", "Giacomo Quarenghi"],
            ["Yapımı", "1806–1808"],
            ["Eski işlevi", "Soylu kızlar okulu"],
        ],
        lead: `**Smolni Enstitüsü**, soylu kızlar için okul olarak yapılan, 1917'de ise [[petrograd-sovyeti|Petrograd Sovyeti]]'ne ve [[askeri-devrimci-komite|Askerî Devrimci Komite]]'ye karargâhlık eden binadır.`,
        sections: [
            ["Ekim gecesi", `İkinci Sovyetler Kongresi binanın beyaz sütunlu balo salonunda toplandı. [[dunyayi-sarsan-on-gun|John Reed]] koridorlardaki sigara dumanını, çamurlu zeminde uyuyan askerleri ve kapılarda hâlâ duran sınıf tabelalarını betimler. [[vladimir-lenin|Lenin]] Mart 1918'e kadar burada yaşadı ve çalıştı.`],
            ["Sonrası", `Hükümet Moskova'ya taşınınca parti merkezine dönüştü. 1934'te Leningrad parti başkanı Sergey Kirov burada öldürüldü; cinayet Büyük Terör'ün bahanesi oldu. Bugün kent valiliğidir.`],
        ],
        see: ["ekim-devrimi", "petrograd-sovyeti"],
    });

    add({
        id: "avrora-kruvazoru",
        cat: "yer",
        title: "Avrora Kruvazörü",
        sub: "Ekim'in işaret atışı",
        aka: ["Aurora", "Avrora"],
        info: [
            ["Denize indirilmesi", "1900, St. Petersburg"],
            ["Savaşlar", "Tsuşima (1905), Birinci Dünya Savaşı"],
            ["Bugün", "Müze gemi, St. Petersburg"],
        ],
        lead: `**Avrora**, 7 Kasım 1917 akşamı [[kislik-saray|Kışlık Saray]]'a saldırının işaretini veren kurusıkı atışıyla [[ekim-devrimi|Ekim Devrimi]]'nin simgesi olan Rus kruvazörüdür.`,
        sections: [
            ["O gece", `Tsuşima Muharebesi'nden kurtulan az sayıdaki gemiden biriydi. 1917'de onarım için Petrograd'daydı ve mürettebatı [[bolsevikler|Bolşevikleri]] destekliyordu. Saat 21.40 dolayında baş topundan kurusıkı bir atış yaptı. Sarayı bombaladığı söylentisi üzerine mürettebat gazetede bunu yalanladı; saraya isabet eden az sayıda mermi Peter ve Pavel Kalesi'nden atılmıştı.`],
            ["Müze", `İkinci Dünya Savaşı'nda limanda batırıldı, sonra çıkarılıp onarıldı. 1950'lerden beri Neva kıyısında ziyarete açıktır.`],
        ],
        see: ["kislik-saray", "ekim-devrimi"],
    });
})();
