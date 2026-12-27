(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[`Beklerseniz`,`If you wait`],t=[`Önlem alırsanız`,`If you act`],n={baraj:{o:[`11. ay. Plana göre işin %57’si bitmeliydi, bütçenin de %57’si harcandı. Asıl soru: o parayla ne kadar iş yapıldı? Cevap %59.`,`Month 11. The plan expected 57% of the work, and 57% of the budget is spent. The real question is how much work that money bought. The answer is 59%.`],a:[[`Her beton bloğu bir keşif kalemine ve bir işe bağlıdır.`,`Every concrete block is linked to a quantity item and an activity.`],[`Dökülen blok, bütçedeki değerini kazanır.`,`A block that is poured earns its budget value.`],[`Planlanan, kazanılan ve harcanan yan yana durur.`,`Planned, earned and spent stand side by side.`]],g:{t:`cubuk`,b:[`11. ayda durum`,`Where it stands in month 11`],s:[[[`Planlanan iş`,`Work planned`],57,`%57`,`g`],[[`Harcanan bütçe`,`Budget spent`],57,`%57`,`d`],[[`Yapılan iş`,`Work done`],59,`%59`,`i`]]}},metro:{o:[`1.200 halkalık tünelde 540 halka örüldü. Yumuşak zeminde her 100 ₺ gelirden 10 ₺ kalıyor, sert kayada yalnız 1,7 ₺. Ortalama %8,4 olunca nedeni görünmüyor.`,`540 of 1,200 rings are in place. In soft ground, TRY 10 is left from every TRY 100 earned. In hard rock it is only TRY 1.7. The 8.4% average hides the reason.`],a:[[`Her halka sözleşmedeki kalemine bağlanır, geliri o gün yazılır.`,`Every ring is linked to its contract item and earns revenue that day.`],[`Makine, ekip ve malzeme gideri aynı halkaya iner.`,`Machine, crew and material costs land on the same ring.`],[`Kârı eriten bölüm işaretlenir, ek bedel için belge hazır olur.`,`The stretch that melts the margin is flagged, with records ready for a claim.`]],g:{t:`tablo`,b:[`Kâr nerede eridi?`,`Where did the margin melt?`],s:[[``,[`Halka`,`Rings`],[`Kâr`,`Margin`]],[[`Planlanan`,`Planned`],`1.200`,`%12`],[[`Yumuşak zemin`,`Soft ground`],`426`,`*%10,2`],[[`Sert kaya`,`Hard rock`],`114`,`!%1,7`],[[`Bugüne kadar`,`To date`],`540`,`~%8,4`]]}},gokdelen:{o:[`1.200 milyon ₺ bütçenin 783 milyonu harcandı, yapılan işin bütçesi 720 milyon ₺. Yani harcanan her 100 ₺, 92 ₺’lik iş yaptı.`,`TRY 783 million of the TRY 1,200 million budget is spent, and the work done is worth TRY 720 million. Every TRY 100 spent bought TRY 92 of work.`],a:[[`Yapılan iş, harcanan paraya bölünür: 720 ÷ 783 = 0,92.`,`Work done is divided by money spent: 720 ÷ 783 = 0.92.`],[`Bütçe bu verime bölünür: 1.200 ÷ 0,92 = 1.304.`,`The budget is divided by that efficiency: 1,200 ÷ 0.92 = 1,304.`],[`Aşım 12. katta görünür, önlem için 8 kat vardır.`,`The overrun shows on floor 12, with 8 floors left to act.`]],g:{t:`cizgi`,b:[`Bitiş tahmini`,`Final cost forecast`],x:[[`Başlangıç`,`Start`],[`Bitiş`,`Finish`]],k:.52,s:[[e,`k`,[1200,1215,1255,1304,1304,1304],`1.304 milyon ₺`],[t,`i`,[1200,1215,1255,1295,1245,1236],`1.236 milyon ₺`]],z:[1200,[`Bütçe 1.200 milyon ₺`,`Budget TRY 1,200 million`]]}},havalimani:{o:[`24 aylık projede 14. ay. “%9 gerideyiz” cümlesi kimseye bir şey anlatmaz. “Bir buçuk ay gerideyiz, bu gidişle 27. ayda biter” anlatır.`,`Month 14 of a 24-month project. “We are 9% behind” tells nobody anything. “We are a month and a half late and will finish in month 27” does.`],a:[[`Bugün yapılmış iş, planda hangi güne denk geliyor diye bakılır.`,`Work done today is matched to the day the plan expected it.`],[`Aradaki fark ay olarak yazılır: 14 − 12,5 = 1,5 ay.`,`The gap is given in months: 14 − 12.5 = 1.5 months.`],[`Bu hızla bitiş ayı hesaplanır, geciken iş öne çıkar.`,`The finish at this pace is calculated and the late work stands out.`]],g:{t:`cubuk`,b:[`Takvim ne diyor?`,`What the calendar says`],s:[[[`Geçen süre`,`Time passed`],14,[`14 ay`,`14 months`],`g`],[[`Kazanılan süre`,`Time earned`],12.5,[`12,5 ay`,`12.5 months`],`d`],[[`Planlanan bitiş`,`Planned finish`],24,[`24. ay`,`Month 24`],`m`],[[`Bu gidişle bitiş`,`Finish at this pace`],26.9,[`27. ay`,`Month 27`],`k`]]}},ikiz:{o:[`1,85 milyar ₺ bütçeli iki kule. Bütçede 100 ₺ olan iş 103 ₺’ye çıkmaya başladı. Fark küçük görünür ama her katta büyür.`,`Two towers with a TRY 1.85 billion budget. Work budgeted at TRY 100 has started to cost TRY 103. The gap looks small, yet it grows with every floor.`],a:[[`Yapılan iş, bütçedeki karşılığıyla ölçülür.`,`Work done is measured at its budget value.`],[`Harcanan para yanına konur, aradaki fark her gün görünür.`,`Money spent sits beside it, so the gap shows every day.`],[`Kalan iş bugünkü verimle hesaplanır, bitiş tahmini çıkar.`,`Remaining work is priced at today’s efficiency to forecast the final cost.`]],g:{t:`cizgi`,b:[`Bitiş tahmini`,`Final cost forecast`],x:[[`Başlangıç`,`Start`],[`Bitiş`,`Finish`]],k:.36,s:[[e,`k`,[1.85,1.86,1.89,1.95,2,2.02],`2,02 milyar ₺`],[t,`i`,[1.85,1.86,1.89,1.91,1.905,1.905],`1,91 milyar ₺`]],z:[1.85,[`Bütçe 1,85 milyar ₺`,`Budget TRY 1.85 billion`]]}},finans:{o:[`Teklifte 1 m³ betonun maliyeti 4.500 ₺, satış fiyatı 5.000 ₺. Sahada maliyet 4.660 ₺ oldu. Hangi kalemden kaydığı teklif dosyasında yazmaz.`,`The tender priced 1 m³ of concrete at TRY 4,500 and sold it at TRY 5,000. On site it costs TRY 4,660. The tender file cannot say which part slipped.`],a:[[`Poz malzeme, işçilik ve makineye ayrılır.`,`The item is split into material, labor and equipment.`],[`Her parçanın gerçekleşen maliyeti yanına yazılır.`,`The actual cost of each part goes beside it.`],[`Kaydıran parça işaretlenir: burada pompa.`,`The part that slipped is flagged: here, pumping.`]],g:{t:`tablo`,b:[`1 m³ beton nereye gidiyor?`,`Where 1 m³ of concrete goes`],s:[[``,[`Teklif`,`Tender`],[`Gerçek`,`Actual`]],[[`Beton`,`Concrete`],`3.600 ₺`,`3.640 ₺`],[[`İşçilik`,`Labor`],`360 ₺`,`370 ₺`],[[`Pompa`,`Pumping`],`540 ₺`,`!650 ₺`],[[`Size kalan`,`What you keep`],`500 ₺`,`!340 ₺`]]}},kup:{o:[`993 kalemlik bir keşif var. Her kalem elle bir işe bağlanıyor. Üç haftadır uğraşılıyor, 640 kalem hâlâ açıkta.`,`The bill has 993 items and each one is linked to an activity by hand. After three weeks, 640 items are still loose.`],a:[[`Yapay zekâ keşfi okur, bir plan yapısı önerir.`,`AI reads the bill and suggests a plan structure.`],[`Geliri yüksek kalemler ayrı iş olur, küçükler gruplanır.`,`High-value items become their own activities, small ones are grouped.`],[`Miktarları sistem hesaplar, siz kabul eder ya da düzeltirsiniz.`,`The system calculates quantities. You accept or edit.`]],g:{t:`cubuk`,b:[`Yüzlerce kalemden yönetilebilir bir plana`,`From hundreds of items to a plan you can manage`],s:[[[`Keşifteki kalem`,`Items in the BOQ`],993,`993`,`g`],[[`Önerilen iş`,`Suggested activities`],141,`141`,`i`]]}},kutuphane:{o:[`Tasarım değişti, beton 1.800 m³ arttı. Keşif dosyası yenilendi ama bütçe 186 milyon ₺’de kaldı. Aradaki 9 milyon ₺ kimsenin tablosunda yok.`,`The design changed and concrete grew by 1,800 m³. The bill was updated but the budget stayed at TRY 186 million. The missing TRY 9 million is on nobody’s sheet.`],a:[[`Yeni keşif yüklenir, değişen kalemler listelenir.`,`The new bill is loaded and changed items are listed.`],[`Değişiklik iş paketine ve maliyete taşınır.`,`The change moves on to work packages and costs.`],[`Yeni bütçe onaya gelir, eskisi kilitli kalır.`,`The new budget comes for approval, the old one stays locked.`]],g:{t:`tablo`,b:[`Tek değişiklik, bütün zincir`,`One change, the whole chain`],s:[[``,[`Eski`,`Old`],[`Yeni`,`New`]],[[`Beton miktarı`,`Concrete`],`12.000 m³`,`13.800 m³`],[[`İş paketi`,`Work package`],`60 milyon ₺`,`69 milyon ₺`],[[`Bütçe`,`Budget`],`186 milyon ₺`,`~195 milyon ₺`]]}},kubbe:{o:[`Yönetim soruyor: bütçe neden 40 milyon ₺ arttı? Eski dosyanın üzerine yazılmış, karşılaştıracak bir şey kalmamış.`,`Management asks why the budget grew by TRY 40 million. The old file was overwritten, so there is nothing to compare with.`],a:[[`Onaylanan her bütçe sürümü dondurulur.`,`Every approved budget version is frozen.`],[`İki sürüm kalem kalem karşılaştırılır.`,`Two versions are compared item by item.`],[`Fark fiyat, kapsam, miktar ve süre diye ayrılır.`,`The difference is split into price, scope, quantity and time.`]],g:{t:`pay`,b:[`40 milyon ₺ artışın nedenleri`,`What drove the TRY 40 million increase`],s:[[[`Birim fiyat`,`Unit price`],22,`22 milyon ₺`,`m`],[[`Yeni kapsam`,`New scope`],10,`10 milyon ₺`,`d`],[[`Miktar ve süre`,`Quantity and time`],8,`8 milyon ₺`,`p`]]}},sarmal:{o:[`Vinç bu ay 180 saat çalıştı ve 900.000 ₺ tuttu. Üç ekip kullandı, faturayı kimse üstlenmedi.`,`The crane worked 180 hours this month and cost TRY 900,000. Three crews used it and nobody took the bill.`],a:[[`Operatör vincin karekodunu telefonla okutur.`,`The operator scans the crane’s QR code by phone.`],[`Hangi iş için kaç saat çalıştığını girer.`,`They enter the hours worked for each activity.`],[`Ay sonunda gider, saat oranında işlere dağılır.`,`At month end the cost is shared by hours.`]],g:{t:`cubuk`,b:[`900.000 ₺ kimin işine yazıldı?`,`Who pays for the TRY 900,000?`],s:[[[`Kalıp · 90 saat`,`Formwork · 90 h`],450,`450.000 ₺`,`m`],[[`Demir · 60 saat`,`Rebar · 60 h`],300,`300.000 ₺`,`m`],[[`Cephe · 30 saat`,`Facade · 30 h`],150,`150.000 ₺`,`m`]]}},kampus:{o:[`Sekiz haftada 22 iş söz verildiği hafta bitmedi. Her toplantıda ekip suçlandı, ama nedenler hiç yan yana yazılmadı.`,`In eight weeks, 22 activities missed their promised week. Every meeting blamed the crew, yet nobody wrote the reasons side by side.`],a:[[`Her hafta sonunda tutulmayan sözün nedeni seçilir.`,`At week end, a reason is picked for each missed promise.`],[`Nedenler sayılır, en sık tekrar eden öne çıkar.`,`Reasons are counted and the most frequent comes first.`],[`O nedene bir sorumlu ve bir tarih atanır.`,`That reason gets an owner and a date.`]],g:{t:`cubuk`,b:[`22 aksamanın nedenleri`,`Reasons for the 22 misses`],s:[[[`Malzeme geç geldi`,`Material was late`],11,`11`,`k`],[[`Ekip yetmedi`,`Crew too small`],5,`5`,`g`],[[`Önceki iş bitmedi`,`Previous work open`],4,`4`,`g`],[[`Hava`,`Weather`],2,`2`,`g`]]}},viyaduk:{o:[`Bugün bir dilim dökülemedi. Ekip bekledi, sonraki dilimin kalıbı da kaydı. Bir günlük aksama haftaya telafi edilecek diye not düşüldü.`,`One slice was not poured today. The crew waited and the next formwork slipped too. Someone noted that the day would be made up next week.`],a:[[`Formen dökülen miktarı telefondan yazar.`,`The foreman enters the poured quantity by phone.`],[`Miktar o günün planıyla karşılaştırılır.`,`It is compared with the plan for that day.`],[`Açık aynı gün görünür, ekip başka ayağa kaydırılır.`,`The gap shows the same day and the crew moves to another pier.`]],g:{t:`cizgi`,b:[`Planın gerisinde kalan gün`,`Days behind plan`],x:[[`Başlangıç`,`Start`],[`Bitiş`,`Finish`]],k:.33,s:[[e,`k`,[0,0,5,14,21,24],`24 gün`],[t,`i`,[0,0,3,4,4,4],`4 gün`]]}},stadyum:{o:[`Tribünün bir bölümü bitti ama hakedişi ay sonunu bekliyor. 45 günlük bekleme, yaklaşık 148 milyon ₺’lik işi sizin finanse etmeniz demek.`,`A section of the stand is finished but its claim waits for month end. A 45-day wait means you finance about TRY 148 million of work yourself.`],a:[[`Onaylanan metraj sözleşme kalemiyle eşleşir.`,`Approved quantities are matched to contract items.`],[`Miktar sözleşme fiyatıyla çarpılır, taslak çıkar.`,`Quantity times contract price gives a draft claim.`],[`Siz kontrol eder, onaylar ve gönderirsiniz.`,`You check it, approve it and send it.`]],g:{t:`cubuk`,b:[`Sizin finanse ettiğiniz iş`,`Work you are financing`],s:[[[`Ay sonunda · 45 gün`,`At month end · 45 days`],148,`148 milyon ₺`,`k`],[[`İş bittikçe · 10 gün`,`As work finishes · 10 days`],33,`33 milyon ₺`,`i`]]}},istasyon:{o:[`Sahada 50 kemer kuruldu, hakedişte 47 kemer var. Kalan üçünü kimse fark etmezse parası bir ay daha gecikir.`,`Fifty arches stand on site and 47 are in the claim. If nobody notices the other three, their money waits another month.`],a:[[`Yapılan iş onaylı ilerlemeden gelir.`,`Work done comes from approved progress.`],[`Hakedişteki miktarla kalem kalem karşılaştırılır.`,`It is compared with the claim, item by item.`],[`Eksik kalan, sonraki hakedişin listesine düşer.`,`Whatever is missing goes on the list for the next claim.`]],g:{t:`nokta`,b:[`50 kemerin durumu`,`Status of the 50 arches`],s:[[[`Hakedişte`,`In the claim`],47,`i`],[[`Parası istenmemiş`,`Not yet claimed`],3,`k`]]}},hastane:{o:[`Bugün 120 m³ beton döküldü, karşılığı 600.000 ₺. Miktar defterde kalırsa hakedişe girmesi 38 günü buluyor.`,`Today 120 m³ of concrete was poured, worth TRY 600,000. If the figure stays in the notebook, it takes 38 days to reach a claim.`],a:[[`Formen 120 m³’ü telefondan yazar.`,`The foreman enters 120 m³ by phone.`],[`Şef bakar, onaylar.`,`The site chief checks and approves it.`],[`İlerleme ve gelir kendiliğinden hesaplanır.`,`Progress and revenue are calculated.`],[`İş, döküldüğü ayın hakedişinde görünür.`,`The work appears in that month’s claim.`]],g:{t:`cubuk`,b:[`Dökümden hakedişe geçen süre`,`Time from pour to claim`],s:[[[`Defterden`,`From the notebook`],38,`38 gün`,`k`],[[`Telefondan`,`By phone`],6,`6 gün`,`i`]]}},kopru:{o:[`Anadolu yakasında 14 iş söz verildiği hafta bitmedi. “Ekip yavaş” dendi. Oysa dokuzunda parça sahaya geç gelmişti.`,`On the Asian side 14 activities missed their week. People said the crew was slow. In nine of them, the parts had arrived late.`],a:[[`Ekipler haftalık sözlerini yazar.`,`Crews enter their promises for the week.`],[`Hafta sonunda tutulan ve tutulmayan işaretlenir.`,`At week end, kept and missed promises are marked.`],[`Tekrar eden nedene bir sorumlu ve tarih atanır.`,`The recurring reason gets an owner and a date.`]],g:{t:`cizgi`,b:[`Haftalık planın tutma oranı`,`Weekly plan kept`],x:[[`Başlangıç`,`Start`],[`Bitiş`,`Finish`]],k:.48,s:[[[`Ekibi sıkıştırırsanız`,`If you push the crew`],`k`,[81,80,71,65,62,62],`%62`],[[`Nedeni çözerseniz`,`If you fix the cause`],`i`,[81,80,71,80,86,86],`%86`]]}},kavsak:{o:[`Taşeronla birim fiyat 500 ₺ diye anlaşıldı. İlk hakediş 540, ikincisi 570 ₺’den geldi. Tek tek bakınca ikisi de makul duruyor.`,`You agreed on a unit price of TRY 500. The first claim came at 540, the second at 570. One by one, both look reasonable.`],a:[[`Sözleşme fiyatı ile bütün hakedişler yan yana gelir.`,`The contract price is set beside every claim.`],[`Kabul edeceğiniz sınırı siz koyarsınız, örneğin %10.`,`You set the limit you accept, for example 10%.`],[`Sınırı aşan kalem ödemeden önce işaretlenir.`,`Items over the limit are flagged before payment.`]],g:{t:`cubuk`,b:[`Birim fiyat hakediş hakediş`,`Unit price, claim by claim`],s:[[[`Anlaşılan`,`Agreed`],500,`500 ₺`,`g`],[[`1. hakediş`,`Claim 1`],540,`540 ₺`,`d`],[[`2. hakediş · sınırı aştı`,`Claim 2 · over limit`],570,`570 ₺`,`k`],[[`3. hakediş · sınırı aştı`,`Claim 3 · over limit`],620,`620 ₺`,`k`]]}},lojistik:{o:[`Taşeron 3,1 milyon ₺ istedi. Sahada onaylanan işin karşılığı 2,7 milyon ₺. Aradaki 400.000 ₺ ancak imzadan önce bakılırsa görünür.`,`The subcontractor claimed TRY 3.1 million. Approved work on site is worth TRY 2.7 million. The TRY 400,000 gap shows only if you look before signing.`],a:[[`Hakediş sözleşme kalemleriyle eşleşir.`,`The claim is matched to the contract items.`],[`Miktar onaylı ilerlemeyle, fiyat sözleşmeyle karşılaştırılır.`,`Quantity is checked against progress, price against the contract.`],[`Fazlası gerekçesiyle geri döner, kalanını siz onaylarsınız.`,`The excess goes back with a reason. You approve the rest.`]],g:{t:`tablo`,b:[`İmzadan önce beş kontrol`,`Five checks before you sign`],s:[[[`Sözleşme`,`Contract`],[`*Uygun`,`*OK`]],[[`Kalemler`,`Items`],[`*Uygun`,`*OK`]],[[`Miktar`,`Quantity`],[`!200 m² fazla`,`!200 m² too many`]],[[`Birim fiyat`,`Unit price`],[`!Bir kalem yüksek`,`!One item too high`]],[[`Yazılacağı iş`,`Charged to`],[`*Zemin betonu`,`*Floor slab`]],[[`Ödenecek`,`To pay`],`2,7 milyon ₺`]],son:1}},fabrika:{o:[`Çimento zammı projeye 14 milyon ₺ yük getirdi. Sözleşmede fiyat farkı hakkı var, ama hesabı zamanında yapılmazsa çoğu sizde kalıyor.`,`The cement increase adds TRY 14 million. The contract lets you recover part of it, but if the claim is late, most of it stays with you.`],a:[[`Her malzeme kendi fiyat endeksine bağlanır.`,`Each material is tied to its price index.`],[`Zammın etkisi kalan aylara yayılır.`,`The effect is spread over the remaining months.`],[`Sözleşme formülü işverenden alınacak kısmı ayırır.`,`The contract formula separates what the client owes.`]],g:{t:`pay`,b:[`14 milyon ₺ zammı kim ödüyor?`,`Who pays the TRY 14 million?`],s:[[[`İşverenden alınacak`,`Recovered from the client`],11,`11 milyon ₺`,`i`],[[`Sizde kalan`,`You keep`],3,`3 milyon ₺`,`k`]]}},gazdepo:{o:[`ERP’den 6 milyon ₺’lik bir kayıt geldi. Kodu yeni, hangi tanka ait olduğu yazmıyor. Muhasebe sahaya, saha muhasebeye soruyor.`,`A TRY 6 million record came from the ERP. Its code is new and names no tank. Accounting asks the site and the site asks accounting.`],a:[[`ERP kayıtları içeri alınır, bilinen kodlar işini bulur.`,`ERP records come in and known codes find their work.`],[`Bilinmeyen kod ayrı bir listeye düşer.`,`Unknown codes go to a separate list.`],[`Siz kodu bir kez tanıtırsınız, sonraki aylarda tanınır.`,`You define the code once and it is known from then on.`],[`Toplam, muhasebeyle karşılaştırılır.`,`The total is reconciled with accounting.`]],g:{t:`tablo`,b:[`Her satırın bir adresi var`,`Every line has an address`],s:[[[`Kayıt`,`Record`],[`İş`,`Work`],[`Tutar`,`Amount`]],[[`Beton`,`Concrete`],[`Temel`,`Foundation`],`9 milyon ₺`],[[`Çelik`,`Steel`],[`Tank gövdesi`,`Tank shell`],`14 milyon ₺`],[[`Yeni kod`,`New code`],[`*Boru hattı`,`*Pipework`],`6 milyon ₺`]]}},fuar:{o:[`Bu ay üç demir faturası geldi, üçünün fiyatı da farklı. Bütçede ton fiyatı 27.500 ₺. Alınacak 2.000 ton daha var.`,`Three rebar invoices came this month at three prices. The budget says TRY 27,500 per ton, and 2,000 tons are still to be bought.`],a:[[`Her faturanın fiyatı, miktarıyla ağırlıklandırılır.`,`Each invoice price is weighted by its quantity.`],[`Ortalama, bütçedeki fiyatla karşılaştırılır: 900 ₺ fark.`,`The average is compared with the budget: TRY 900 apart.`],[`Fark kalan 2.000 tonla çarpılır: 1,8 milyon ₺.`,`The gap times the remaining 2,000 tons is TRY 1.8 million.`]],g:{t:`tablo`,b:[`Gerçek alım fiyatı`,`The real purchase price`],s:[[``,[`Miktar`,`Quantity`],[`Ton fiyatı`,`Per ton`]],[[`1. fatura`,`Invoice 1`],`200 ton`,`27.800 ₺`],[[`2. fatura`,`Invoice 2`],`300 ton`,`28.200 ₺`],[[`3. fatura`,`Invoice 3`],`500 ton`,`28.760 ₺`],[[`Ağırlıklı`,`Weighted`],`1.000 ton`,`!28.400 ₺`]],son:1}},opera:{o:[`Aynı betonun üç dosyada üç ayrı miktarı var. Saha birine, satın alma ötekine bakıyor. 38 kalemin miktarı birbirini tutmuyor.`,`The same concrete has three quantities in three files. The site uses one, purchasing another. The quantities of 38 items do not match.`],a:[[`Her değişiklik yeni bir revizyon olarak kaydedilir.`,`Each change is saved as a new revision.`],[`Onaylanan revizyon kilitlenir.`,`The approved revision is locked.`],[`Bütün raporlar yalnız onaylı olanı kullanır.`,`Every report uses only the approved one.`]],g:{t:`tablo`,b:[`Aynı kalem, üç dosya`,`One item, three files`],s:[[[`Dosya`,`File`],[`Beton`,`Concrete`],[`Durum`,`Status`]],[[`Revizyon 1`,`Revision 1`],`1.240 m³`,[`Eski`,`Old`]],[[`Revizyon 2`,`Revision 2`],`1.310 m³`,[`Eski`,`Old`]],[[`Revizyon 3`,`Revision 3`],`1.280 m³`,[`*Onaylı, kilitli`,`*Approved, locked`]]]}},kongre:{o:[`Toplantıda beş karar alındı. Ertesi hafta beş kişi beş ayrı şey hatırlıyor, hiçbirinin sorumlusu yazılı değil.`,`The meeting took five decisions. A week later five people remember five different things, and no owner is on record.`],a:[[`Tutanak yazılır, yapay zekâ aksiyonları önerir.`,`Minutes are written and AI suggests the actions.`],[`Hangi cümleden çıkardığını gösterir, siz onaylarsınız.`,`It shows the sentence each came from. You approve.`],[`Yayımlanan tutanak kilitlenir, karar silinmez.`,`Published minutes are locked. Decisions are not deleted.`]],g:{t:`tablo`,b:[`Kararlar sahibiyle`,`Decisions with owners`],s:[[[`Karar`,`Decision`],[`Sahibi`,`Owner`],[`Tarih`,`Date`]],[[`Kalıp planı`,`Formwork plan`],[`Şantiye şefi`,`Site chief`],[`12 Mart`,`12 March`]],[[`Vinç yeri`,`Crane position`],[`Planlama`,`Planning`],[`15 Mart`,`15 March`]],[[`Cephe numunesi`,`Facade sample`],[`Satın alma`,`Purchasing`],[`20 Mart`,`20 March`]]]}},muze:{o:[`Maliyet tablosu e-postayla 12 kişiye gitti, oradan da iletildi. Bugün dokuz kişi görmemesi gereken rakamları görüyor.`,`The cost sheet was emailed to 12 people and forwarded from there. Today nine people see figures they should not.`],a:[[`Herkes kendi hesabıyla girer.`,`Everyone signs in with their own account.`],[`Yalnız üyesi olduğu projeyi, rolü kadar görür.`,`They see only their projects, as far as their role allows.`],[`Önemli işlemler kişisi ve zamanıyla kaydedilir.`,`Key actions are logged with person and time.`],[`Ayrılanın erişimi kapatılır.`,`Access is closed when someone leaves.`]],g:{t:`tablo`,b:[`Kim neyi görüyor?`,`Who sees what?`],s:[[[`Rol`,`Role`],[`Miktar`,`Quantity`],[`Maliyet`,`Cost`],[`Kâr`,`Profit`]],[[`Formen`,`Foreman`],[`*Açık`,`*Open`],[`Kapalı`,`Closed`],[`Kapalı`,`Closed`]],[[`Saha şefi`,`Site chief`],[`*Açık`,`*Open`],[`*Açık`,`*Open`],[`Kapalı`,`Closed`]],[[`Proje müdürü`,`Project manager`],[`*Açık`,`*Open`],[`*Açık`,`*Open`],[`*Açık`,`*Open`]]]}},amfi:{o:[`Klasörde üç dosya var: “son”, “son2”, “enson”. Ekip birini açıp çalışıyor. İmzalı olanın hangisi olduğu ancak sorun çıkınca aranıyor.`,`The folder holds “final”, “final2” and “really final”. The crew opens one and starts. Which one was signed is checked only after a problem.`],a:[[`Sözleşme tek yerde durur.`,`The contract lives in one place.`],[`Yeni sürüm eskisini silmez, üstüne gelir.`,`A new version sits on top and does not erase the old one.`],[`Kimin okuyup kimin yükleyeceğini siz belirlersiniz.`,`You decide who can read and who can upload.`]],g:{t:`tablo`,b:[`Tek belge, bütün sürümleri`,`One document, all its versions`],s:[[[`Sürüm`,`Version`],[`Tarih`,`Date`],[`Durum`,`Status`]],[[`Sürüm 3`,`Version 3`],[`20 Mayıs`,`20 May`],[`*Geçerli`,`*Valid`]],[[`Sürüm 2`,`Version 2`],[`4 Nisan`,`4 April`],[`Eski`,`Old`]],[[`Sürüm 1`,`Version 1`],[`11 Şubat`,`11 February`],[`Eski`,`Old`]]]}},piramit:{o:[`Cephe onayı üçüncü toplantıda da gündemde. Her seferinde biri “ben hallederim” dedi. Yazılı bir isim ve tarih yok.`,`The facade approval is on the agenda for the third time. Each time someone said “I’ll handle it”. There is no name and no date in writing.`],a:[[`Konu bir kişiye ve bir tarihe bağlanır.`,`The issue is tied to one person and one date.`],[`Üç gün kala hatırlatma gider.`,`A reminder goes out three days before.`],[`Bitince kısa bir notla kapanır, kaydı kalır.`,`It closes with a short note and stays on record.`]],g:{t:`tablo`,b:[`Dört açık konunun sonu`,`How the four issues ended`],s:[[[`Konu`,`Issue`],[`Son tarih`,`Due`],[`Kapandı`,`Closed`]],[[`Cephe onayı`,`Facade approval`],[`19 Eylül`,`19 Sept`],[`*17 Eylül`,`*17 Sept`]],[[`Cam siparişi`,`Glass order`],[`22 Eylül`,`22 Sept`],[`*21 Eylül`,`*21 Sept`]],[[`Giriş rampası`,`Entrance ramp`],[`25 Eylül`,`25 Sept`],[`*24 Eylül`,`*24 Sept`]],[[`Yangın kapısı`,`Fire door`],[`30 Eylül`,`30 Sept`],[`*28 Eylül`,`*28 Sept`]]]}},radar:{o:[`İşveren sahada “şu duvarı da yapın” dedi. 6 milyon ₺’lik iş başladı. İş bittiğinde elde yazılı bir şey yoksa bedeli tartışma konusu olur.`,`On site the client said “build that wall too”. Work worth TRY 6 million began. With nothing in writing, the price becomes an argument later.`],a:[[`Ek iş, söylendiği gün deftere girer.`,`The extra work is recorded the day it is asked for.`],[`Bedeli, süresi ve belgesi eklenir.`,`Its cost, time and document are attached.`],[`İşverene sunulur, onaya kadar izlenir.`,`It goes to the client and is tracked until approved.`]],g:{t:`tablo`,b:[`Ek iş defteri`,`Extra work register`],s:[[[`İş`,`Work`],[`Bedel`,`Cost`],[`Durum`,`Status`]],[[`İstinat duvarı`,`Retaining wall`],`6 milyon ₺`,[`*Onaylı`,`*Approved`]],[[`Yol genişletme`,`Road widening`],`5 milyon ₺`,[`*Onaylı`,`*Approved`]],[[`Kablo kanalı`,`Cable duct`],`4 milyon ₺`,[`*Onaylı`,`*Approved`]],[[`Toplam`,`Total`],`15 milyon ₺`,``]],son:1}},gozlemevi:{o:[`Raporda 48,2 milyon ₺ yazıyor. “Bu nereden çıktı?” sorusuna kimse cevap veremiyor, 11 milyon ₺’sinin belgesi bulunamıyor.`,`The report says TRY 48.2 million. Nobody can say where it came from, and no document is found for TRY 11 million of it.`],a:[[`Rapordaki rakama tıklarsınız.`,`You click the figure in the report.`],[`Önce bölümlerine, sonra iş kalemlerine ayrılır.`,`It opens into sections, then into work items.`],[`Sonunda fatura çıkar: numarası, tarihi, tutarı.`,`At the end is the invoice: number, date and amount.`]],g:{t:`cubuk`,b:[`Toplamdan faturaya`,`From the total to the invoice`],s:[[[`Rapor toplamı`,`Report total`],48.2,`48,2 milyon ₺`,`m`],[[`Kaba yapı`,`Structure`],21.4,`21,4 milyon ₺`,`m`],[[`Beton işleri`,`Concrete works`],11,`11 milyon ₺`,`m`],[[`Tek fatura`,`Single invoice`],2.6,`2,6 milyon ₺`,`i`]]}},kule:{o:[`İrsaliyelere göre sahaya 848 ton demir geldi, yapıya giren 800 ton. 48 tonun bir bölümü olağan fire, gerisini kimse açıklayamıyor.`,`Delivery notes show 848 tons of rebar on site and 800 tons in the structure. Part of the 48 tons is normal waste. Nobody can explain the rest.`],a:[[`İrsaliyedeki tonaj kaydedilir.`,`The delivered tonnage is recorded.`],[`Projedeki tonaj ve yapılan imalat yanına konur.`,`Design tonnage and work done go beside it.`],[`Olağan fireyi aşan kısım araştırılmak üzere ayrılır.`,`Anything above normal waste is set aside to investigate.`]],g:{t:`pay`,b:[`48 ton fark nereden geliyor?`,`Where the 48-ton gap comes from`],s:[[[`Fazla kesim`,`Overcutting`],28,`28 ton`,`k`],[[`Olağan fire`,`Normal waste`],20,`20 ton`,`g`]]}},veri:{o:[`“Maliyet neden saptı?” sorusu için beş kişi arandı. Rakam birinin bilgisayarında, o kişi de sahada.`,`Five people were called to ask why the cost slipped. The figure is on someone’s computer and that person is on site.`],a:[[`Soruyu kendi cümlenizle yazarsınız.`,`You type the question in your own words.`],[`Rakamı sistem hesaplar.`,`The system calculates the figure.`],[`Asistan nedenini açıklar. Tutarlar varsayılan olarak ona gönderilmez.`,`The assistant explains why. Amounts are not sent to it by default.`]],g:{t:`sohbet`,b:[`Bir soru, bir cevap`,`One question, one answer`],s:[[`Maliyet neden saptı?`,`Why did the cost slip?`],[`Bu gidişle bütçe 12 milyon ₺ aşılacak. En büyük pay demirde: 8 milyon ₺.`,`At this pace the budget will be exceeded by TRY 12 million. Rebar is the largest part: TRY 8 million.`]]}},gunes:{o:[`Cam montajına 7 milyon ₺ yazılmış, ama tek cam takılmamış. Binlerce satırın arasında bunu gözle bulmak neredeyse imkânsız.`,`Glass installation shows TRY 7 million spent, yet no pane is in place. Among thousands of rows this is almost impossible to spot by eye.`],a:[[`Kural her satırı tarar: harcama var, ilerleme yok.`,`A rule scans every row for spending without progress.`],[`Bulunan iş sorumlusuna düşer.`,`What it finds goes to the person responsible.`],[`Kayıt düzeltilir ya da nedeni yazılır.`,`The record is corrected or the reason is noted.`]],g:{t:`tablo`,b:[`Kuralın yakaladığı satır`,`The row the rule caught`],s:[[[`İş`,`Work`],[`Harcanan`,`Spent`],[`İlerleme`,`Progress`]],[[`Temel`,`Foundation`],`42 milyon ₺`,`%80`],[[`Gövde`,`Shaft`],`31 milyon ₺`,`%55`],[[`Cam montajı`,`Glass installation`],`7 milyon ₺`,`!%0`]]}},atlama:{o:[`Ekip sahaya indi, işler başladı. Üç ay sonra “bütçeye göre neredeyiz?” sorusu gelir ve ortada karşılaştıracak bir bütçe olmadığı anlaşılır.`,`The crew is on site and work has begun. Three months later someone asks how you stand against the budget, and there is no budget to compare with.`],a:[[`Proje kartı açılır.`,`Open the project card.`],[`Ekip rolleriyle eklenir.`,`Add the team with roles.`],[`Keşif içeri alınır.`,`Import the bill of quantities.`],[`İş paketleri kurulur.`,`Set up work packages.`],[`Tarihler bağlanır.`,`Link the dates.`],[`İlk bütçe dondurulur.`,`Freeze the first budget.`]],g:{t:`nokta`,b:[`Kurulumun bugünkü yeri`,`Where setup stands today`],s:[[[`Tamamlandı`,`Done`],2,`i`],[[`Sırada`,`To do`],4,`g`]]}},teras:{o:[`Aynı taşeron yine en iyi fiyatı verdi. Geçen projede 18 gün geciktiğini bilen kişi artık şirkette değil.`,`The same subcontractor offers the best price again. The person who knew they were 18 days late last time has left the company.`],a:[[`Anlaşılan fiyat, miktar ve süre kayıtlıdır.`,`Agreed price, quantity and time are on record.`],[`Gerçekleşenler yanına yazılır.`,`The actual figures go beside them.`],[`Ekip beş ölçütte puan verir, karne oluşur.`,`The team scores five criteria to make a report card.`]],g:{t:`tablo`,b:[`Taşeron karnesi: 3,4 / 5`,`Subcontractor score: 3.4 / 5`],s:[[``,[`Anlaşılan`,`Agreed`],[`Gerçekleşen`,`Actual`]],[[`Birim fiyat`,`Unit price`],`500 ₺`,`*510 ₺`],[[`Miktar`,`Quantity`],`1.200 m²`,`*1.190 m²`],[[`Süre`,`Time`],`60 gün`,`!78 gün`]]}},otel:{o:[`Maliyet 12 milyon ₺ arttı ve herkes doları gösteriyor. Hepsi kurdansa yapacak bir şey yok. Peki gerçekten hepsi kurdan mı?`,`Costs rose by TRY 12 million and everyone points at the dollar. If it is all exchange rate, nothing can be done. But is it?`],a:[[`Her belge kendi gününün kuruyla çevrilir.`,`Each document is converted at its own day’s rate.`],[`Aynı iş, sabit kurla bir kez daha hesaplanır.`,`The same work is calculated again at a fixed rate.`],[`Aradaki fark kurdur, kalanı sizin yönetebileceğiniz artıştır.`,`The difference is exchange rate. The rest is yours to manage.`]],g:{t:`pay`,b:[`12 milyon ₺ artışın içi`,`Inside the TRY 12 million increase`],s:[[[`Kurdan gelen`,`From the exchange rate`],9,`9 milyon ₺`,`g`],[[`Gerçek artış`,`Real increase`],3,`3 milyon ₺`,`k`]]}},liman:{o:[`Vinç 20 gün geç gelecek. Montaj, konteyner sahası ve ilk gemi onu bekliyor. Tek satırlık bir gecikme bütün açılışı iter.`,`The crane will be 20 days late. Its erection, the container yard and the first ship all wait for it. One late line pushes the whole opening.`],a:[[`Yeni teslim tarihi programa girilir.`,`The new delivery date goes into the schedule.`],[`Ona bağlı bütün işlerin nereye kaydığı görünür.`,`You see where every dependent activity moves.`],[`Beklemeyen işler öne alınır, kayıp 6 güne iner.`,`Work that need not wait moves forward and the loss falls to 6 days.`]],g:{t:`gantt`,b:[`20 günlük gecikmenin yayılması`,`How a 20-day delay spreads`],s:[[[`Rıhtım`,`Quay`],0,.34,0],[[`Saha betonu`,`Yard concrete`],.12,.46,0],[[`Vinç montajı`,`Crane erection`],.42,.66,.06],[[`Konteyner sahası`,`Container yard`],.6,.82,.06],[[`İlk gemi`,`First ship`],.84,.94,.06]]}},cark:{o:[`Yeni iş programı geldi, planlamacı biliyor. Bütçe ve şantiye eski tarihe bakıyor. 34 iş için iki ayrı tarih dolaşıyor.`,`A new schedule arrived and the planner knows. The budget and the site still use the old one. Two dates are in circulation for 34 activities.`],a:[[`Yeni program dosyası bir kez yüklenir.`,`The new schedule file is loaded once.`],[`Değişen tarihler listelenir, sormadan hiçbiri değişmez.`,`Changed dates are listed. None moves without asking.`],[`Onaylayınca bütçe ve üç haftalık plan yenilenir.`,`On approval, the budget and three-week plan are updated.`]],g:{t:`tablo`,b:[`Onaydan önce gördüğünüz fark`,`The changes you see before approving`],s:[[[`İş`,`Activity`],[`Eski`,`Old`],[`Yeni`,`New`]],[[`Ayak montajı`,`Leg erection`],[`5 Mayıs`,`5 May`],[`~12 Mayıs`,`~12 May`]],[[`Tekerlek`,`Wheel`],[`26 Mayıs`,`26 May`],[`~9 Haziran`,`~9 June`]],[[`Kabinler`,`Cabins`],[`20 Haziran`,`20 June`],[`~4 Temmuz`,`~4 July`]]]}},halka:{o:[`Toplantıda “biraz gerideyiz” dendi. Oysa yapılan iş plana göre 45 gün geride. Aynı hızla gidilirse bitiş 90 gün kayar.`,`The meeting heard “we are a little behind”. In fact the work done is 45 days behind plan. At this pace the finish slips by 90 days.`],a:[[`Yapılan işin planda hangi güne denk geldiği bulunur.`,`Work done is matched to its day in the plan.`],[`Kalan iş bugünkü hızla hesaplanır.`,`Remaining work is calculated at today’s pace.`],[`Bitiş, gün olarak yazılır ve her ay yenilenir.`,`The finish is stated in days and updated every month.`]],g:{t:`cizgi`,b:[`Beklenen gecikme`,`Expected delay`],x:[[`Başlangıç`,`Start`],[`Bitiş`,`Finish`]],k:.45,s:[[e,`k`,[0,12,38,66,84,90],`90 gün`],[t,`i`,[0,12,38,36,24,20],`20 gün`]]}},aritma:{o:[`Ekim ayı kasımın yirmisinde kapandı. Rapor geldiğinde yeni ayın yarısı geçmişti. Herkes bir başkasının işini bekliyordu.`,`October closed on 20 November. By the time the report arrived, more than half of the next month had gone. Everyone was waiting for someone else.`],a:[[`Kapanışın altı adımı sırasıyla listelenir.`,`The six closing steps are listed in order.`],[`Onay bekleyen ve dağıtılmamış gider görünür.`,`Pending approvals and unallocated costs are visible.`],[`Eksik kalmayınca ay kilitlenir, rapor aynı gün çıkar.`,`When nothing is missing, the month is locked and the report is ready that day.`]],g:{t:`tablo`,b:[`Kapanış listesi`,`Closing list`],s:[[[`1. İlerleme onayı`,`1. Progress approved`],[`*Tamam`,`*Done`]],[[`2. Maliyet ve puantaj`,`2. Costs and timesheets`],[`*Tamam`,`*Done`]],[[`3. Ortak gider dağıtımı`,`3. Shared costs allocated`],[`~2 kayıt bekliyor`,`~2 records waiting`]],[[`4. Eksiklerin çözümü`,`4. Open points solved`],[`Sırada`,`Next`]],[[`5. Ayın kilitlenmesi`,`5. Month locked`],[`Sırada`,`Next`]],[[`6. Rapor`,`6. Report`],[`Sırada`,`Next`]]],son:0}},roket:{o:[`Harcanan 220 milyon ₺, yapılan işin bütçedeki karşılığı 200 milyon ₺. Yani her 1 ₺, 91 kuruşluk iş yapıyor.`,`TRY 220 million is spent and the work done is worth TRY 200 million in the budget. Every lira buys 91 kuruş of work.`],a:[[`Yapılan işin bütçedeki karşılığı hesaplanır.`,`The budget value of the work done is calculated.`],[`Harcanan paraya bölünür, verim çıkar.`,`Divided by money spent, it gives the efficiency.`],[`Kalan iş aynı verimle hesaplanır: 550 milyon ₺.`,`Remaining work is priced at that efficiency: TRY 550 million.`],[`Verimi düşüren iş listenin başına gelir.`,`The work that lowers it goes to the top of the list.`]],g:{t:`cubuk`,b:[`Bugünkü verim, sondaki fatura`,`Today’s efficiency, the final bill`],s:[[[`Yapılan işin bütçesi`,`Budget for work done`],200,`200 milyon ₺`,`m`],[[`Harcanan`,`Spent`],220,`220 milyon ₺`,`k`],[[`Toplam bütçe`,`Total budget`],500,`500 milyon ₺`,`m`],[[`Bitiş tahmini`,`Final forecast`],550,`550 milyon ₺`,`k`]]}},akvaryum:{o:[`Bu ay işçiliğe 5,4 milyon ₺ gitti. Puantaj kâğıtları ay sonunda yığıldı. Hangi işin kaç saat aldığı artık hatırlanmıyor.`,`Labor cost TRY 5.4 million this month. Timesheets piled up at month end and nobody remembers which work took how many hours.`],a:[[`Ekip listesi her sabah hazır gelir.`,`The crew list is ready every morning.`],[`Formen yalnız gelmeyeni işaretler, saatleri işine yazar.`,`The foreman marks only who is absent and books the hours.`],[`Saatler ay sonunda ücretle çarpılır, işin maliyeti çıkar.`,`At month end, hours times rates give the cost of each activity.`]],g:{t:`cubuk`,b:[`21.600 saat hangi işe gitti?`,`Where 21,600 hours went`],s:[[[`Kalıp`,`Formwork`],10800,`10.800 saat`,`m`],[[`Demir`,`Rebar`],6200,`6.200 saat`,`m`],[[`Beton`,`Concrete`],4600,`4.600 saat`,`m`]]}},mendirek:{o:[`Risk listesinde “kaya geç gelebilir” yazıyor. Yanında tutar olmadığı için 2 milyon ₺’lik önlem pahalı görünüyor.`,`The risk list says “rock may arrive late”. With no amount beside it, a TRY 2 million precaution looks expensive.`],a:[[`Olasılık ve üç tutar yazılır: en az, olası, en çok.`,`Enter the probability and three amounts: low, likely, high.`],[`Beklenen kayıp hesaplanır: 9,6 milyon ₺.`,`The expected loss is calculated: TRY 9.6 million.`],[`Önlemin bedeli yanına konur, karar kolaylaşır.`,`The cost of prevention goes beside it and the choice is easier.`]],g:{t:`cubuk`,b:[`Risk ile önlem yan yana`,`Risk beside prevention`],s:[[[`En az kayıp`,`Low`],8,`8 milyon ₺`,`g`],[[`Olası kayıp`,`Likely`],15,`15 milyon ₺`,`g`],[[`En çok kayıp`,`High`],28,`28 milyon ₺`,`g`],[[`Beklenen · %60`,`Expected · 60%`],9.6,`9,6 milyon ₺`,`k`],[[`Önlemin bedeli`,`Prevention`],2,`2 milyon ₺`,`i`]]}},tersane:{o:[`12 milyon ₺’lik ek iş bitti, ekip dağıldı. Sözleşmede hâlâ yok. Sözleşmeye girmeyen iş hakedişe de giremez.`,`Extra work worth TRY 12 million is finished and the crew has gone. It is still not in the contract, so it cannot go into a claim.`],a:[[`Ek iş kaydedilir, bedel ve süre etkisi yazılır.`,`The work is recorded with its cost and time effect.`],[`Onaya sunulur. İstenen ve onaylanan ayrı durur.`,`It goes for approval. Claimed and approved are kept apart.`],[`Onaylanan sözleşmeye eklenir, sıradaki hakedişe girer.`,`The approved amount joins the contract and the next claim.`]],g:{t:`tablo`,b:[`Ek iş hangi adımda?`,`Which step is it at?`],s:[[[`Kayıt`,`Recorded`],`12 milyon ₺`],[[`Etki`,`Effect`],[`Bedel ve süre yazıldı`,`Cost and time noted`]],[[`Onay`,`Approval`],[`*10 milyon ₺ onaylandı`,`*TRY 10 million approved`]],[[`Sözleşme`,`Contract`],[`*Eklendi`,`*Added`]],[[`Hakediş`,`Claim`],[`Sıradaki`,`Next one`]]]}},ayasofya:{o:[`Kubbede 1.240 m² kurşun kaplama yenilendi. 450 m²’nin altındaki onarımı gösteren tek bir fotoğraf yok. Denetim sorarsa kaplamayı yeniden sökmek gerekir.`,`1,240 m² of lead on the dome was renewed. Not one photo shows the repair under 450 m² of it. If inspectors ask, the lead must come off again.`],a:[[`Formen yaptığı miktarı telefondan yazar, fotoğrafını ekler.`,`The foreman enters the quantity on a phone and adds the photo.`],[`Şef miktarı ve fotoğrafı birlikte görür, sonra onaylar.`,`The chief sees the quantity and the photo together, then approves.`],[`Fotoğrafı eksik iş, üstü kapanmadan görünür.`,`Work without a photo shows up before it is covered.`]],g:{t:`pay`,b:[`Yenilenen 1.240 m²`,`1,240 m² renewed`],s:[[[`Fotoğraflı`,`With a photo`],790,`790 m²`,`i`],[[`Fotoğrafı yok`,`No photo`],450,`450 m²`,`k`]]}},avrasya:{o:[`1.600 halka 400 günde bitecekti. 160 günde 560 halka örüldü: günde 4 yerine 3,5. Aynı hızla kalan 1.040 halka 297 gün sürer, oysa 240 gün var.`,`1,600 rings were due in 400 days. In 160 days 560 were built: 3.5 a day instead of 4. At this pace the remaining 1,040 take 297 days, and there are 240.`],a:[[`Örülen halka her gün sahadan girilir.`,`Rings built are entered from the site every day.`],[`Kalan halka kalan güne bölünür: gereken hız günde 4,3.`,`Remaining rings are divided by remaining days: 4.3 a day are needed.`],[`Son 28 günün hızı yanına yazılır, açık hemen görünür.`,`The pace of the last 28 days goes beside it and the gap is plain.`]],g:{t:`cubuk`,b:[`Günde örülen halka`,`Rings built per day`],s:[[[`Planlanan`,`Planned`],4,[`4 halka`,`4 rings`],`g`],[[`Son 28 gün`,`Last 28 days`],3.5,[`3,5 halka`,`3.5 rings`],`k`],[[`Gereken`,`Required`],4.33,[`4,3 halka`,`4.3 rings`],`i`]]}},pist:{o:[`Taşeronların hepsi “%90 bitti” diyor. Oysa asfaltın %40’ı, pit binasının yarısı duruyor. Bütçedeki paylarıyla toplayınca pist %64’te.`,`Every subcontractor says “90% done”. Yet 40% of the asphalt and half of the pit building remain. Weighted by budget, the track is at 64%.`],a:[[`Her iş sahada ölçülür, yalnız onaylanan miktar sayılır.`,`Each activity is measured on site and only approved quantities count.`],[`Her işin ilerlemesi bütçedeki payıyla toplanır: %64.`,`Progress is added up by share of the budget: 64%.`],[`Plan ile ölçülen yan yana durur, geride kalan iş belli olur.`,`Plan and measurement stand side by side and the late work is clear.`]],g:{t:`tablo`,b:[`Plan ile ölçülen`,`Plan and measurement`],s:[[``,[`Plan`,`Plan`],[`Ölçülen`,`Measured`]],[[`Tribünler`,`Grandstands`],`%90`,`~%80`],[[`Asfalt`,`Asphalt`],`%85`,`!%60`],[[`Pit binası`,`Pit building`],`%80`,`!%50`],[[`Çevre ve yollar`,`Grounds and roads`],`%75`,`!%40`],[[`Bütün pist`,`Whole track`],`%85`,`!%64`]]}},santral:{o:[`4.000 milyon ₺’lik santralde 1.600 milyon ₺’lik iş yapıldı, 1.700 milyon ₺ harcandı. Toplantıda tek tahmin konuşuldu: 4.250. Kötü ihtimali kimse sormadı.`,`The plant has a budget of TRY 4,000 million. Work worth 1,600 is done and 1,700 is spent. The meeting discussed one forecast, 4,250. Nobody asked about the worst case.`],a:[[`İyi ihtimal: kalan iş bütçedeki fiyatla biter.`,`Best case: the remaining work costs what the budget says.`],[`Bu gidişle: kalan iş bugünkü verimle biter.`,`At this pace: the remaining work keeps today’s efficiency.`],[`Kötü ihtimal: gecikmenin baskısı da eklenir, üçü yan yana durur.`,`Worst case: schedule pressure is added too. All three stand side by side.`]],g:{t:`cubuk`,b:[`Bitiş maliyeti, üç ihtimal`,`Final cost, three cases`],s:[[[`Bütçe`,`Budget`],4e3,[`4.000 milyon ₺`,`TRY 4,000 million`],`g`],[[`İyi ihtimal`,`Best case`],4100,[`4.100 milyon ₺`,`TRY 4,100 million`],`i`],[[`Bu gidişle`,`At this pace`],4250,[`4.250 milyon ₺`,`TRY 4,250 million`],`d`],[[`Kötü ihtimal`,`Worst case`],4410,[`4.410 milyon ₺`,`TRY 4,410 million`],`k`]]}},cip:{o:[`Önümüzdeki üç haftada 26 iş planlı. 3’ü başlamadı, 4’ü bitmedi, yani 7’si şimdiden gecikmiş. Temiz oda ekibi yine de üç hafta sonra geliyor.`,`26 activities are planned for the next three weeks. 3 have not started and 4 are not finished, so 7 are already late. The clean room crew still arrives in three weeks.`],a:[[`Önümüzdeki üç haftanın işleri tek listede toplanır.`,`The next three weeks’ activities are gathered in one list.`],[`Her işin planlanan ve gerçekleşen ilerlemesi yan yana durur.`,`Planned and actual progress stand side by side for each activity.`],[`Liste taşerona göre gruplanır, kimi arayacağınız belli olur.`,`The list is grouped by subcontractor, so you know whom to call.`]],g:{t:`nokta`,b:[`Üç haftanın 26 işi`,`26 activities in three weeks`],s:[[[`Yolunda`,`On track`],19,`g`],[[`Bitmedi`,`Not finished`],4,`d`],[[`Başlamadı`,`Not started`],3,`k`]]}},adalar:{o:[`Beş proje, beş ayrı rapor biçimi. Yan yana koymak günler sürüyor. O sırada dördüncü ada bütçesini sessizce %8 aşıyor.`,`Five projects, five report formats. Lining them up takes days. Meanwhile the fourth island quietly runs 8% over budget.`],a:[[`Bütün projeler aynı ay ve aynı ölçüyle okunur.`,`All projects are read for the same month and measure.`],[`Tek tabloda yan yana gelir, alarm veren öne çıkar.`,`They sit in one table and the one in trouble stands out.`],[`Tıklayınca projeye, oradan kalemine inersiniz.`,`Click to go into the project, then down to the item.`]],g:{t:`tablo`,b:[`Beş proje, tek tablo`,`Five projects, one table`],s:[[[`Proje`,`Project`],[`İlerleme`,`Progress`],[`Bütçe farkı`,`Over budget`]],[[`1. ada`,`Island 1`],`%62`,`%1`],[[`2. ada`,`Island 2`],`%48`,`%0`],[[`3. ada`,`Island 3`],`%71`,`%2`],[[`4. ada`,`Island 4`],`%55`,`!%8`],[[`5. ada`,`Island 5`],`%39`,`%1`]]}},fener:{o:[`Uyarı gruba atıldı, altına üç “tamam” geldi. Sahada 42 kişi var. Vincin altında çalışan ekip mesajı gördü mü, bilinmiyor.`,`The warning went to the group chat and three people replied “OK”. There are 42 people on site. Did the crew under the crane see it? Nobody knows.`],a:[[`Duyuru kişilere tek tek gider.`,`The notice goes to each person.`],[`Okuyan onaylar, liste kendiliğinden güncellenir.`,`Readers confirm and the list updates itself.`],[`Okumayan görünür. 42 değil, üç telefon yeter.`,`Those who have not read it show up. Three calls are enough.`]],g:{t:`nokta`,b:[`42 kişiden kim haberdar?`,`Who among the 42 knows?`],s:[[[`Okudu, onayladı`,`Read and confirmed`],39,`i`],[[`Telefonla aranacak`,`To be called`],3,`d`]]}},ruzgar:{o:[`Akşam dört kişi aranıyor, notlar toplanıyor, biri oturup dört saat rapor yazıyor. Ertesi sabah hâlâ eksik satırlar var.`,`In the evening four people are called, notes are gathered and someone writes for four hours. The next morning, lines are still missing.`],a:[[`Her kayıt, girildiği anda günün akışına düşer.`,`Each entry joins the day’s log as it is made.`],[`Gün kapanınca rapor hazırlanır, numara alır.`,`When the day closes, the report is built and numbered.`],[`Rapor kilitlenir, yarına kalan işler listelenir.`,`The report is locked and work left for tomorrow is listed.`]],g:{t:`tablo`,b:[`Sabah ekranınızdaki rapor`,`The report on your screen in the morning`],s:[[[`Kayıt`,`Entries`],`46 işlem`],[[`Yapılan iş`,`Work done`],`1,4 milyon ₺`],[[`Rapora harcanan süre`,`Time spent on it`],[`*Yok`,`*None`]],[[`Durum`,`Status`],[`*Kilitli`,`*Locked`]]]}}},r={baraj:[`Arch Dam`,`Work done and money spent`,`The money is spent. What was built for it?`,`Looked at alone, spending makes even a healthy project look bad.`,`57% of the budget is spent. Management wants to cut spending.`,`Cut the spending`,`Work that was ahead of plan slowed down for nothing. 30 days were lost.`,`Compare it with work done`,`59% of the work is done: ahead of plan and within budget.`,`Janus shows planned, earned and spent on one chart. A healthy project shows it with evidence.`],metro:[`Metro Line`,`Margin per item`,`On which meter did the margin melt?`,`The total still looks profitable. The part that is melting stays hidden below.`,`Hard rock slowed the machine. The margin fell from 12% to 8.4%.`,`Total is fine, carry on`,`The margin kept melting and the cause surfaced only at the end.`,`Open the item, find the cause`,`The hard rock was claimed with evidence and the margin recovered.`,`Janus links every tunnel ring to a contract item. You see which item earns and which one melts the margin.`],gokdelen:[`Terraced Towers`,`Cost forecast`,`What will it cost at this pace?`,`What can be seen on floor twelve is learned on the last floor in most projects.`,`12 floors are up: 60% of the work is done and 65% of the budget is spent.`,`The last floors will fix it`,`They did not. The budget was exceeded by TRY 104 million.`,`Act from today`,`The remaining work was renegotiated and the overrun fell to TRY 36 million.`,`Janus prices the remaining work at today’s efficiency. The overrun shows on floor twelve, not on the last one.`],havalimani:[`Airport`,`Earned schedule`,`Do you know how many months late you are?`,`Terminal, apron and tower move at once. When delay is told in money, nobody knows how many months it means.`,`It is month 14, but the work done is what the plan expected by month 12.5.`,`We will catch up at the end`,`The gap grew and the finish moved from month 24 to month 27.`,`Bring critical work forward`,`The roof was brought forward and the loss fell to two weeks.`,`Janus tells delay in time, not money: how many months late you are and when you will finish at this pace.`],ikiz:[`Twin Towers`,`Budget`,`What will this tower finally cost?`,`The cost slips a little on every floor. Most projects find out when the job is done.`,`Spending has started to outrun the value of the work done.`,`Wait for the month-end report`,`The slip went on. By the time the report came, the gap could not be closed.`,`Act today`,`Caught while the gap was small. It finished close to budget.`,`Janus compares work done with money spent every day and forecasts the final cost.`],finans:[`Finance Center`,`Unit cost`,`What do you keep from 1 m³ of concrete?`,`Everyone knows the unit price. The unit cost is often a guess left behind in the tender file.`,`The real cost of concrete has passed the figure in the tender.`,`Carry on with the tender price`,`The cost kept rising and the margin fell to about a third.`,`Open the item, find the cause`,`Pumping and waste were fixed, and the margin recovered.`,`Janus splits every item into material, labor and equipment, and sets it beside the actual cost.`],kup:[`Cube Homes`,`From BOQ to plan`,`How does a bill of quantities become a plan?`,`Hundreds of items and a blank page. Every project starts again, grouping them by hand.`,`More than half of the items are still not linked to any activity.`,`Group them by hand, one by one`,`Site work started and the plan is still incomplete.`,`Review a ready-made draft`,`The draft was corrected and approved. Every item has an activity.`,`AI drafts a plan from the bill of quantities and the system calculates the quantities. You accept, edit or reject.`],kutuphane:[`Library`,`From BOQ to budget`,`The quantities changed. Does the budget know?`,`When quantities, work packages, costs and budget live in separate files, the chain breaks at the first change.`,`The quantities changed, but the budget still uses the old ones.`,`Fix it all at month end`,`Changes piled up and the budget no longer shows the truth.`,`Update the chain today`,`The new quantities reached the budget and the approved version was locked.`,`In Janus, quantities, work packages, costs and budget form one chain. A change at the start is visible to the end.`],kubbe:[`Botanical Garden`,`Budget change`,`Why did the budget grow by 40 million?`,`If the old budget is overwritten, nobody can answer this question.`,`The budget is growing. How should the new figure be saved?`,`Overwrite the old one`,`It grew by TRY 40 million and no record shows why.`,`Freeze it, split the difference`,`Every lira of the increase has a reason. Most of it is price.`,`Janus freezes every budget version and splits the difference between two versions by cause.`],sarmal:[`Garden Tower`,`Crane cost`,`Which work pays for the crane?`,`A tower crane costs TRY 900,000 a month. On most projects it becomes “overhead” that nobody owns.`,`Crane cost is building up. Where should it go?`,`Book it as overhead`,`Nobody owns the cost, and the real cost of each activity stays hidden.`,`Book the hours to the work`,`The cost went to the work that used the crane.`,`Scan the crane’s QR code and enter the hours. Janus shares the cost across the work that used it.`],kampus:[`University Campus`,`Missed work`,`Why does the weekly plan slip?`,`Promised on Monday, forgotten by Friday. A miss with no recorded reason comes back.`,`11 of the 22 misses share one reason: material arrives late.`,`Push the crew harder`,`The crew sped up, but the material was late again.`,`Fix the supply`,`The obstacle is gone. Only one activity slips each week.`,`Janus records the reason for every miss and brings the most frequent one to the front.`],kopru:[`Bosphorus Bridge`,`Weekly plan`,`Did we keep this week’s promise?`,`Two shores, two crews. The bridge meets only if both reach the middle together.`,`The Asian side is falling behind. For 9 of the 14 missed activities, parts came late.`,`Tell them to work faster`,`Parts were late again and the closure slipped by 35 days.`,`Give the cause an owner`,`Parts came on time and 86% of the weekly plan was kept.`,`Janus records each week’s promises and why any were missed, and highlights the reason that keeps coming back.`],stadyum:[`Stadium`,`Progress payment`,`Where is the money for your work?`,`The work is finished on site, but the payment claim is prepared weeks later.`,`Another section is complete. When should the claim be prepared?`,`At month end, by hand`,`Finished work waits 45 days on average without an invoice.`,`As the work is finished`,`The wait fell to 10 days and the money comes sooner.`,`Janus matches approved quantities with contract prices and drafts the payment claim. Approval stays with you.`],viyaduk:[`Valley Viaduct`,`Daily concrete`,`Is the concrete on plan?`,`The deck is poured slice by slice, both ways from each pier. A lost day holds up the next slice.`,`Today’s pour was missed.`,`We’ll catch up next week`,`It was never recovered. The gap grew to 24 days.`,`Move the crew today`,`Work went on at the other pier and the loss stayed at 4 days.`,`Janus compares the concrete poured with the plan every day, so a slip shows the same day.`],istasyon:[`Train Station`,`Payment check`,`Is every arch you built in the claim?`,`Work that is done but left out of the claim is work you are financing yourself.`,`Three finished arches are missing from the claim.`,`Leave it to next month`,`The gap grew: seven arches are waiting for their money.`,`Add them today`,`Every finished arch is in the claim.`,`Janus compares work done with work claimed, item by item, and lists what is missing.`],hastane:[`City Hospital`,`From concrete to cash`,`When does your concrete turn into cash?`,`The road from the site notebook to the payment claim can take weeks.`,`120 m³ was poured today. How should the quantity reach the office?`,`From the notebook, at month end`,`Quantities came late and every claim was delayed.`,`By phone, the same day`,`The supervisor approved it, and the work went into the claim for the month it was poured.`,`A quantity is entered once. Janus calculates progress, revenue and the claim from it.`],kavsak:[`Cloverleaf Interchange`,`Subcontract price`,`Is your subcontractor working at the agreed price?`,`Each payment looks reasonable on its own. If nobody checks the total, the gap grows.`,`The unit price on the latest claim is a little high again.`,`Looks reasonable, pay it`,`It added up: 24% above the agreed price.`,`Set a limit, check what exceeds it`,`Items over the limit were sent back and the gap stayed at 5%.`,`Janus compares the contract price with every payment. Any item over the limit you set is flagged.`],lojistik:[`Logistics Center`,`Subcontractor claim`,`Should this claim be paid?`,`Before signing, you need to check the contract, the quantity, the price and the approved progress.`,`The subcontractor claimed TRY 3.1 million. The approved work is worth TRY 2.7 million.`,`Sign it, check later`,`The overpayment came back every month.`,`Run the five checks`,`TRY 2.7 million was paid and the rest went back with a reason.`,`Janus puts the claim beside the contract, the approved quantity and the unit price. Approval stays with you.`],fabrika:[`Cement Plant`,`Price increase`,`Who will pay for the price increase?`,`If the budget still uses old prices, you see the effect only when the invoice arrives.`,`The price of cement has gone up.`,`Wait for the invoice`,`The claim was late, and you kept most of the increase.`,`Calculate it every month`,`The contract formula applied. Most of it will be recovered from the client.`,`Janus ties each material to its index and splits the increase into what the client owes and what you keep.`],gazdepo:[`Gas Tanks`,`Invoice allocation`,`Which work does this invoice belong to?`,`Accounting asks the site, the site asks accounting. The invoice is left in between.`,`A new cost code has arrived and matches no activity.`,`Put it in overhead`,`The same code came every month and the unowned cost grew.`,`Define the code once`,`Later invoices found their place on their own.`,`Janus shares ERP records across the work using rules you define, and lists the ones it cannot place.`],fuar:[`Expo Center`,`Purchase price`,`What did we really pay for rebar?`,`Three invoices, three prices. A simple average misleads: larger purchases should count for more.`,`The weighted purchase price is TRY 900 per ton above budget.`,`Keep buying at this price`,`The gap continued on the remaining purchases.`,`Negotiate with this figure`,`The remaining 2,000 tons were secured at a better price.`,`Janus weights the real purchase price by quantity, then multiplies the gap by what is left to buy.`],opera:[`Concert Hall`,`BOQ revision`,`Which quantity file is current?`,`When three people open three files, the same item has three different quantities.`,`Three different quantity files are going around the site.`,`Use the latest date`,`Some items were built to old quantities.`,`Lock the approved one`,`Everyone is looking at the same quantity.`,`In Janus every change is a new revision. The approved one is locked and every report uses it.`],kongre:[`Congress Center`,`Meeting decisions`,`What did we decide at the last meeting?`,`Ask five people, get five different answers.`,`Nobody knows who owns five of the decisions.`,`Everyone checks their notes`,`Decisions were forgotten and the same topics came back.`,`Minute each one with an owner`,`Every decision has an owner and a date.`,`In Janus, published minutes are locked. AI suggests the actions, and approval stays with you.`],muze:[`Museum`,`Access rights`,`Who can see your figures?`,`Nobody knows how many copies exist of a file sent by email.`,`Nine people can see figures they should not.`,`Keep emailing the file`,`Copies multiplied. Even people who left still have one.`,`Give access by role`,`Everyone sees only their own work.`,`In Janus you decide who sees what. Important actions are logged with the user and the time.`],amfi:[`Open-air Theater`,`Contract version`,`Which contract is the signed one?`,`“Final”, “final2”, “really-final”. A file name is not proof.`,`The team has three different contract files.`,`Open the one named “final”`,`Work was done to an old version.`,`Keep it in one place, by version`,`The valid one is always on top and the old ones are kept.`,`Janus keeps contract documents in one place with their versions. The valid one is always on top.`],piramit:[`Glass Pyramid`,`Follow-up`,`Why is the same issue still open?`,`“I’ll take care of it” is not a way to follow up.`,`Four issues are open for the third meeting in a row.`,`Look at it next meeting`,`Open issues piled up.`,`Give each a person and a date`,`Reminders went out and the issues were closed ahead of time.`,`Janus ties every task to a person and a date, and sends reminders for what is due or late.`],kule:[`Broadcast Tower`,`Rebar`,`Where did the delivered rebar go?`,`The tonnage on the trucks and the tonnage in the structure are rarely the same.`,`Clearly more rebar has reached the site than has gone into the structure.`,`Check at the end of the job`,`The gap grew on every floor and the cause was never found.`,`Ask about the gap today`,`Overcutting was found and waste fell to a normal level.`,`Janus sets delivery notes, design tonnage and installed work side by side.`],radar:[`Radar Station`,`Extra work`,`Who will pay for the extra work?`,`The client says “do it” and the work gets done. With nothing in writing, it is hard to ask for the money.`,`The client asked for extra work on site, only in words.`,`Their word is enough, start`,`The work is done and its price is still disputed.`,`Record it the same day`,`It was approved with its price and duration.`,`Janus logs extra work with its price, duration and documents, and follows it to approval.`],gozlemevi:[`Observatory`,`Source of a figure`,`Where does this figure come from?`,`Everyone in the meeting looks at each other. The answer waits for the next one.`,`No document was found for TRY 11 million of the report.`,`Leave it to the next meeting`,`The undocumented amount grew and trust in the report fell.`,`Trace it to the invoice`,`There is a document behind every amount.`,`In Janus, click a figure to go down to the work item, and from there to the invoice.`],veri:[`Data Center`,`Assistant`,`How many people do you call for one answer?`,`The person who knows why the cost moved is on site. The file is on their computer.`,`Management asks: why did the cost move?`,`Call around`,`Seven people were called and the answer waited until the next day.`,`Ask the assistant`,`The system calculated the figures and the assistant explained them.`,`In Janus, AI does not produce figures. By default, unit prices and amounts are not sent to it.`],gunes:[`Solar Tower`,`Early warning`,`The money is spent. Where is the work?`,`Among thousands of rows, one has spending and no progress. It is hard to spot by eye.`,`One activity has spending but zero progress.`,`Look at month end`,`By the time it was noticed, it had spread to three more activities.`,`Send it to the owner today`,`The misposted cost was corrected the same week.`,`Janus rules find work with spending but no progress and show it to the person responsible.`],atlama:[`Ski Jump Tower`,`New project`,`Where do you start a new project?`,`The first month often goes to empty spreadsheets. A clear order makes it shorter.`,`The crew is on site and there is no first budget to compare with.`,`Work first, order later`,`Without a budget, the variance cannot be measured.`,`Finish the six steps in order`,`The first budget is frozen and everything can be measured.`,`Janus takes you from the project card to the first budget in six steps.`],teras:[`Terrace Homes`,`Subcontractor scorecard`,`Would you hire this subcontractor again?`,`The answer is usually in someone’s memory. When they leave, it leaves with them.`,`The same subcontractor has bid again.`,`Good price, sign`,`They missed the schedule again.`,`Read the scorecard, add a deadline clause`,`The weak point was known, so the delay stayed small.`,`Janus writes agreed and actual price, quantity and time to the subcontractor’s scorecard.`],otel:[`Bosphorus Hotel`,`Exchange rate`,`Is it all the exchange rate?`,`When the dollar rises, every increase is blamed on it and the real cause gets lost.`,`The cost went up and everyone points to the dollar.`,`It’s the dollar, move on`,`The cause of the TRY 12 million increase was never split.`,`Split it at each day’s rate`,`TRY 9 million came from the rate, TRY 3 million was a real increase.`,`Janus converts each document at its own day’s rate and separates the currency effect from real increases.`],liman:[`Container Port`,`Schedule`,`What happens if one delivery is late?`,`Quay, rails, cranes, first ship: each step waits for the one before.`,`The crane delivery will be 20 days late.`,`Wait for the delivery`,`Everything behind it slipped by 20 days.`,`Change the order of work`,`Yard work was brought forward and the loss fell to 6 days.`,`Janus shows on one screen which activities a delay will push and what it will cost.`],cark:[`Ferris Wheel`,`New schedule`,`Does everyone know the new schedule?`,`The planner knows the new date. The budget and the site are still on the old one.`,`A new schedule has arrived and 34 activities are still on old dates.`,`Everyone fixes their own file`,`Some did, some forgot.`,`See the changes, approve once`,`The budget and the three-week plan were updated at the same moment.`,`Janus shows you what changed in the new schedule first. Once you approve, it updates the budget and the site plan.`],halka:[`Ring Terminal`,`Finish date`,`When will this project finish?`,`“A little behind” is not a date.`,`Work done is a month and a half behind plan.`,`We’ll make up the time`,`The pace did not change and the finish slipped by 90 days.`,`Act from today`,`Crews were added to critical work and the loss fell to 20 days.`,`Janus calculates the delay from today’s pace and gives it to you in days.`],aritma:[`Treatment Plant`,`Month-end close`,`Why does the month close on the twentieth?`,`Not because it is hard, but because nobody has set the order.`,`Nobody knows what is missing for the close.`,`Ask for each missing item`,`The close dragged on to the twentieth.`,`Follow the closing list`,`Nothing was missing and the month was locked on the third day.`,`Janus lists pending approvals and unallocated costs, then locks the month.`],roket:[`Launch Pad`,`Efficiency`,`How much work did each lira buy?`,`Until spending and work done sit side by side, you cannot tell if the project is doing well.`,`Every TRY 1 spent is buying 91 kuruş of work.`,`It will recover by the end`,`Efficiency fell and the final cost forecast grew.`,`Find the work that loses money`,`The loss was found and efficiency recovered.`,`Janus measures the money spent against the budgeted value of the work done, and forecasts the final cost from it.`],akvaryum:[`Aquarium`,`Timesheets`,`Which work did the labor go to?`,`When paper timesheets pile up until month end, the answer is a guess.`,`Nobody knows which work took 4,200 of this month’s hours.`,`Estimate at month end`,`Half of the hours were shared out by eye.`,`Book them to the work daily`,`Half went to formwork, and now it is known.`,`The foreman marks only who is absent. Janus ties the hours to work and to wages.`],mendirek:[`Marina`,`Risk`,`What do we lose if the rock is late?`,`Everyone knows the risk. Nobody knows the amount.`,`There is a 60% chance that the rock delivery will be late.`,`Leave it on the list`,`The rock came late and the calculated loss became real.`,`Spend TRY 2 million to prevent it`,`A second quarry was contracted and the risk shrank.`,`Janus records a risk with its probability and amount, so you can compare it with the cost of preventing it.`],tersane:[`Shipyard`,`Variation approval`,`When will the extra work be paid?`,`The money for extra work starts to come the day it enters the contract.`,`TRY 12 million of extra work is done and the contract does not know.`,`Discuss it at final account`,`The money was left to the end of the project.`,`Submit it today`,`TRY 10 million was approved and went into the next claim.`,`Janus follows extra work from the first record to the contract and shows the step where it is waiting.`],ayasofya:[`Hagia Sophia Mosque`,`Site photos`,`Who saw what lies under the finished work?`,`Once the lead sheets are laid, the repair beneath them is never seen again.`,`1,240 m² of the dome is renewed. 450 m² of it has no photo.`,`The notebook is enough, carry on`,`The inspectors asked for evidence and parts of the lead were stripped again.`,`Photograph before covering`,`Every repair on record has its photo.`,`In Janus the site crew enters progress on a phone and adds the photo. The chief sees both when approving.`],avrasya:[`Eurasia Tunnel`,`Required pace`,`Will the tunnel open on time at this pace?`,`If the machine advances every day, everyone assumes all is well.`,`560 rings were built in 160 days. The plan had 640.`,`The machine is running, carry on`,`The pace did not change and the tunnel opened 57 days late.`,`Check the required pace`,`Maintenance hours were rearranged, the pace rose and the delay fell to 8 days.`,`Janus divides the remaining work by the remaining days and shows the required daily pace beside the site’s pace over the last 28 days.`],pist:[`Race Track`,`Measured progress`,`Everyone says “90% done”. Will it be ready to race?`,`Ten subcontractors give ten percentages. The race date does not move.`,`Tickets are about to go on sale. Subcontractors say “90% done”.`,`Trust them and sell`,`The asphalt was not ready and the race went to another track.`,`Measure on site first`,`The real figure was 64%. Crews moved to the asphalt and the delay fell to 6 days.`,`Janus measures progress from approved quantities and weights each activity by its share of the budget.`],santral:[`Power Plant`,`Best and worst case`,`What will the plant cost in the worst case?`,`Give one figure and everyone takes it as certain.`,`40% of the work is done and 42.5% of the budget is spent.`,`Carry on with one forecast`,`Nobody discussed the worst case, and it came true.`,`Put all three cases on the table`,`Action came early and the cost moved close to the best case.`,`Janus shows the final cost in three cases: optimistic, at this pace and pessimistic.`],cip:[`Chip Factory`,`The next three weeks`,`Are you ready for the next three weeks?`,`The schedule hangs on the wall. What next week lacks is noticed next week.`,`The clean room starts in three weeks. 7 activities are already late.`,`Wait for month end`,`The clean room crew arrived and the site was not ready.`,`Deal with the 7 late ones today`,`The clean room started on time and the delay stayed at 4 days.`,`Janus gathers the coming weeks’ activities in one list and puts the late ones on top.`],adalar:[`Five Islands`,`Portfolio`,`Which of the five projects is in trouble?`,`Five reports in five formats. Comparing them is a job in itself.`,`One of the projects is quietly going over budget.`,`Wait for the reports`,`The problem was seen only the following month.`,`Put them in one table`,`The project in trouble was found in two days.`,`Janus shows every project in one table, on the same measures. From there you go down to a project’s items.`],fener:[`Lighthouse`,`Announcements`,`Did everyone hear the storm warning?`,`A message goes to the group. Nobody can tell who has read it.`,`There is a storm tomorrow at 14:00. The cranes will stop.`,`Message the group`,`Nobody knows whether 17 people read it.`,`Send it by name, see who read it`,`39 people confirmed and three were reached by phone.`,`Janus sends the announcement to each person and shows who has read it and who has not.`],ruzgar:[`Wind Farm`,`Daily report`,`What happened on site today?`,`Four people are called for the answer. Then someone sits down and writes the report.`,`The daily report takes hours of the crew’s time every evening.`,`Keep writing it by hand`,`The report got longer and on some days it was never written.`,`Let the day write its own report`,`Entries came in during the day and the report is ready.`,`Janus builds the daily report from the day’s entries and locks it when the day closes.`]},i={kuzey:[`North Bosphorus`,`Earned, spent, remaining`],levent:[`Levent`,`Budget and planning`],besiktas:[`Beşiktaş`,`Site work and payments`],eyup:[`Eyüp`,`Purchasing and subcontractors`],fatih:[`Historic Peninsula`,`Records and decisions`],uskudar:[`Üsküdar`,`Tracking and early warning`],kadikoy:[`Kadıköy`,`Time and resources`],tuzla:[`Tuzla`,`Measuring and foreseeing`],adalar:[`The Islands`,`Portfolio and reports`]},a={"Açılış gösterisi":`Opening show`,"İyi ihtimal":`Best case`,"Kötü ihtimal":`Worst case`,"Geciken iş":`Late activities`,"Üç haftada planlanan":`Planned in three weeks`,"Fotoğrafı olmayan iş":`Work without a photo`,"Yenilenen kaplama":`Lead renewed`,"Fotoğraflı kayıt":`Recorded with a photo`,"Bir günde örülen halka":`Rings built per day`,"Planlanan hız":`Planned pace`,"Söylenen ilerleme":`Reported progress`,"Ölçülen ilerleme":`Measured progress`,"Bütçe aşımı":`Budget overrun`,Projeler:`Projects`,"Sabah turu":`Morning round`,"Bugün 3 proje kararınızı bekliyor":`3 projects need your decision today`,"Bugünün turu tamam":`Today’s round is done`,"Yarın üç yeni proje kararınızı bekliyor.":`Three new projects will need your decision tomorrow.`,"Sabah turuna başla":`Start the morning round`,"Turu yeniden gez":`Take the round again`,"Şehre dön":`Back to the city`,"Janus’ta gün böyle başlar: sapma sabah önünüze gelir, kararı siz verirsiniz.":`This is how a day starts in Janus: the variance comes to you in the morning, and you make the call.`,Semtler:`Districts`,Gecikme:`Delay`,Hakediş:`Progress payment`,"Taşeron ve alım":`Subcontractors and purchasing`,Raporlama:`Reporting`,"Sizin derdiniz hangisi":`What keeps you up at night`,"Sizin derdiniz hangisi?":`What keeps you up at night?`,"Birini seçin. Dört şantiyede kararı siz verin, iki dakikada sonucu görün.":`Pick one. Make the call on four sites and see the outcome in two minutes.`,"Haftanın sorunu":`Problem of the week`,"Kendi rakamınızı deneyin":`Try your own numbers`,Karneniz:`Your score`,"şantiyeyi kendiniz gezin":`sites to explore yourself`,"Sizin rakamınız":`Your numbers`,"Turdan çık":`Leave tour`,"Sıradaki şantiye":`Next site`,"Sonucu gör":`See the outcome`,"Janus’suz ve Janus’la":`Without and with Janus`,"Janus’suz":`Without Janus`,"Janus’la":`With Janus`,Paylaş:`Share`,Kapat:`Close`,"Karşılaştırmayı kapat":`Close comparison`,"Karar anı yaklaşıyor":`The decision is coming up`,tamamlandı:`complete`,"Karar vermediniz":`You made no decisions`,"Bir karar verdiniz":`You made one decision`,"İki karar verdiniz":`You made two decisions`,"Üç karar verdiniz":`You made three decisions`,"Dört karar verdiniz":`You made four decisions`,"Hepsinde sorunu büyümeden yakaladınız.":`You caught every problem before it grew.`,"Bir kısmında sorun büyümeden yakalandı. Kaçanların bedeli aşağıda.":`Some problems were caught before they grew. The cost of the others is below.`,"Bu yolun bedeli aşağıda. Janus’la aynı projeler böyle bitmezdi.":`The cost of this path is below. With Janus the same projects would not end like this.`,"Diğer karar:":`Other choice:`,"Janus’la:":`With Janus:`,"Bunu kendi projenizde görün":`See this on your own project`,"Başka bir dert seç":`Pick another problem`,"Turu paylaş":`Share this tour`,"Şehir karneniz":`Your city score`,"sorunu ilk kararda çözdünüz":`problems solved on the first decision`,Çözüldü:`Solved`,Kaçtı:`Missed`,Gezilmedi:`Not visited`,"Karneyi paylaş":`Share your score`,"Resmi indir":`Download image`,"Baştan başla":`Start over`,"Kararlarınız yalnız bu tarayıcıda saklanır.":`Your decisions are kept only in this browser.`,"Şantiyede verdiğim kararlar":`My decisions on site`,"sorunu ilk seferde çözdüm":`problems solved on the first try`,"Bağlantı kopyalandı":`Link copied`,"Resim indirildi":`Image downloaded`,Gece:`Night`,Gündüz:`Day`,"Işık otomatik: zaman çubuğunu izler":`Automatic light: follows the time bar`,"Bağlantıyı kopyalayın":`Copy the link`,"Üç rakam girin, projenizin bu gidişle kaça biteceğini görün. Kule de girdiğiniz işe göre yükselir.":`Enter three numbers to see what your project will cost at this pace. The tower rises with the work you enter.`,"Onaylı bütçe (milyon)":`Approved budget (million)`,"Yapılan iş (%)":`Work done (%)`,"Bugüne kadar harcanan (milyon)":`Spent to date (million)`,"Bu gidişle bitiş":`Final cost at this pace`,"Harcanan her 100 karşılığı yapılan iş":`Work done per 100 spent`,"Bitirmek için gereken":`Needed to finish`,"Rakamlarınız bu sayfadan çıkmaz.":`Your numbers never leave this page.`,"Bütçe ve harcanan sıfırdan büyük, yapılan iş 1 ile 100 arasında olmalı.":`Budget and spending must be above zero, and work done between 1 and 100.`,"Kalan kâr oranı":`Margin left`,"Planlanan kâr oranı":`Planned margin`,"Örülen halka":`Rings built`,"Janus Şehri":`Janus City`,"proje, tek şehir":`projects, one city`,"Bir semt seçin, bir yapıya gidin ve inşaatı ileri geri sarın.":`Pick a district, go to a building and wind its construction back and forth.`,"Örnek proje verisi":`Sample project data`,"Diğer kararı dene":`Try the other choice`,"Janus’u inceleyin":`Explore Janus`,"Tüm şehir":`Whole city`,"Janus gözü":`Janus view`,"Şehir kuruluyor":`Building the city`,"Geçen süre":`Time elapsed`,Oynat:`Play`,Sorun:`Problem`,"Janus’un çözümü":`Janus solution`,"Kartın bölümü":`Card section`,"Örnek:":`Example:`,"Janus bunu nasıl çözer?":`How does Janus solve it?`,"Kartı aç":`Open card`,"Kartı küçült":`Minimize card`,Durdur:`Pause`,"Önceki yapı":`Previous`,"Sonraki yapı":`Next`,Yapılar:`Buildings`,"İnşaat zamanı":`Construction time`,"Üç boyutlu şehir. Yapılar arasında alttaki düğmelerle de gezilebilir.":`3D city. You can also move between buildings with the buttons below.`,"NABU Intelligence ana sayfa":`NABU Intelligence home page`,"Bu tarayıcı üç boyutlu şehri açamıyor. Başka bir tarayıcı deneyin.":`This browser cannot open the 3D city. Please try another one.`,"Şehir yüklenemedi. Sayfayı yenileyin.":`The city could not be loaded. Please refresh the page.`,Tamamlanan:`Completed`,"Kalan iş":`Remaining work`,"Geciken iş":`Delayed work`,"Hakedişi hazır":`Claim ready`,"Yapıldı, faturası bekliyor":`Done, waiting for invoice`,Dökülen:`Poured`,"Bitiş tahmini":`Final cost forecast`,"Onaylı bütçe":`Approved budget`,"Bütçeden fark":`Difference from budget`,"Yapılan işin bütçesi":`Budget for work done`,Harcanan:`Spent`,"m³ başına kâr":`Margin per m³`,"Satış fiyatı":`Selling price`,"Gerçek maliyet":`Actual cost`,"Plana bağlanmamış kalem":`Not linked to the plan`,"Keşifteki kalem":`Items in the BOQ`,"Önerilen aktivite":`Suggested activities`,"Bütçeye yansımayan değişiklik":`Change missing from budget`,"Nedeni bilinmeyen artış":`Unexplained increase`,"Toplam artış":`Total increase`,"Birim fiyat":`Unit price`,"Yeni kapsam":`New scope`,"Miktar ve süre":`Quantity and time`,"Sahipsiz vinç gideri":`Unowned crane cost`,"Aylık vinç gideri":`Monthly crane cost`,"Saat ücreti":`Hourly rate`,"Haftada aksayan iş":`Missed per week`,"İncelenen süre":`Period reviewed`,"Haftalık planın tutma oranı":`Weekly plan kept`,"Planlanan birleşme":`Planned closure`,"Beklenen birleşme":`Expected closure`,"Avrupa yakası":`European side`,"Anadolu yakası":`Asian side`,"Faturasız bekleyen":`Waiting without invoice`,"Sözleşme tutarı":`Contract value`,"Ortalama bekleme":`Average wait`,"Yapılan iş":`Work done`,"Planın gerisinde":`Behind plan`,"Toplam beton":`Total concrete`,Bitiş:`Finish`,"Planlanan beton":`Planned concrete`,"Dökülen beton":`Concrete poured`,"Hakedişe girmeyen":`Missing from the claim`,Toplam:`Total`,"Kurulan kemer":`Arches built`,"Hakedişteki kemer":`Arches claimed`,"Dökümden hakedişe":`From pour to claim`,"Bugünkü döküm":`Poured today`,Karşılığı:`Worth`,"Anlaşılan fiyatın üzerinde":`Above the agreed price`,"Anlaşılan birim fiyat":`Agreed unit price`,Gerçekleşen:`Actual`,"Fazla ödenen":`Overpaid`,İstenen:`Claimed`,"Onaylı iş":`Approved work`,"Sizde kalan zam":`Increase you keep`,"Toplam zam etkisi":`Total price effect`,"İşi belli olmayan gider":`Cost with no activity`,Kaynak:`Source`,"ERP kayıtları":`ERP records`,"Ton başına fark":`Gap per ton`,"Bütçedeki fiyat":`Budget price`,"Ortalama alım":`Average purchase`,"Miktarı tutmayan":`With the wrong quantity`,"Sahibi olmayan karar":`Decisions with no owner`,"Toplantı sıklığı":`Meetings`,"Haftada bir":`Once a week`,"Gereksiz erişim":`Unneeded access`,Ekip:`Team`,"Dolaşan eski sürüm":`Old versions around`,"Geçerli sürüm":`Valid version`,"Sürüm 3":`Version 3`,"Açık kalan konu":`Still open`,Hatırlatma:`Reminder`,"3 gün önce":`3 days before`,"Açıklanamayan demir":`Unexplained rebar`,"Projedeki demir":`Rebar in the design`,"Fark oranı":`Gap`,"Yapıya giren":`In the structure`,"Sahaya gelen":`Delivered to site`,"Kaydı olmayan ek iş":`Unrecorded extra work`,"Ek işlerin toplamı":`Total extra work`,"Belgesi bulunamayan":`Without a document`,"Rapordaki toplam":`Total in the report`,"Cevap için aranan":`Called for an answer`,"Hesabı yapan":`Calculated by`,Sistem:`The system`,Açıklayan:`Explained by`,Asistan:`The assistant`,"İlerlemesi olmayan harcama":`Spending without progress`,"Taranan satır":`Rows scanned`,Binlerce:`Thousands`,"Tamamlanan kurulum":`Setup completed`,"Son adım":`Last step`,"İlk bütçeyi dondur":`Freeze the first budget`,"Taşerondan gelen gecikme":`Delay from subcontractor`,"Karne puanı":`Score`,"Zayıf yanı":`Weak point`,Takvim:`Schedule`,"Nedeni ayrılmamış artış":`Increase not yet split`,"Kurdan gelen":`From the exchange rate`,"Gerçek artış":`Real increase`,Açılış:`Opening`,"Planlanan açılış":`Planned opening`,"Gecikmenin bedeli":`Cost of the delay`,Rıhtım:`Quay`,"Saha betonu":`Yard concrete`,"Vinç montajı":`Crane erection`,"Konteyner sahası":`Container yard`,"İlk gemi":`First ship`,"Eski tarihte kalan":`Still on old dates`,Güncelleme:`Update`,"Tek dosya":`One file`,"Beklenen gecikme":`Expected delay`,"Planlanan bitiş":`Planned finish`,"Beklenen bitiş":`Expected finish`,"Kapanış için geçen süre":`Time to close`,"Kapanış adımı":`Closing steps`,"1 ₺ ile yapılan iş":`Work bought by TRY 1`,Bütçe:`Budget`,"İşi belli olmayan":`Hours with no activity`,"Aylık işçilik":`Monthly labor`,"Beklenen kayıp":`Expected loss`,Olasılık:`Probability`,"Önlemin bedeli":`Cost of prevention`,"Onay bekleyen":`Awaiting approval`,Onaylanan:`Approved`,"Henüz yok":`Nothing yet`,"Sorunun görülme süresi":`Time to spot the problem`,Proje:`Projects`,"Haberi olmayan":`Not yet informed`,"Sahadaki ekip":`Team on site`,"Rapora harcanan süre":`Time spent on the report`,"Süre harcanmıyor":`None`,"Bugünkü kayıt":`Entries today`},o={halka:[`ring`,`rings`],"m²":[`m²`,`m²`],gün:[`day`,`days`],kalem:[`item`,`items`],iş:[`activity`,`activities`],kemer:[`arch`,`arches`],karar:[`decision`,`decisions`],kişi:[`person`,`people`],dosya:[`file`,`files`],konu:[`issue`,`issues`],saat:[`hour`,`hours`],ton:[`ton`,`tons`],hafta:[`week`,`weeks`],işlem:[`entry`,`entries`],parça:[`piece`,`pieces`],adım:[`step`,`steps`],yapı:[`building`,`buildings`],"m³":[`m³`,`m³`],kuruş:[`kuruş`,`kuruş`],puan:[`point`,`points`]},s=new URLSearchParams(location.search).get(`dil`),c=s?s===`en`:/^\/en(\/|$)/.test(location.pathname),l=new Map(Object.entries(a)),u=new Set,d=()=>c,f=e=>{c=e===`en`},p=e=>c?e.en.ad:e.ad,m=e=>c?e.en.konu:e.konu;function h(e){if(!c||!e)return e;let t=l.get(e);return t===void 0?y(e)??(u.add(e),e):t}var g=`[+-]?[\\d.]+(?:,\\d+)?`,_=e=>e.replace(/[.,]/g,e=>e===`.`?`,`:`.`),v=(e,t)=>`${/^[+-]/.test(e)?e[0]:``}TRY ${_(e.replace(/^[+-]/,``))}${t}`;function y(e){let t;return(t=e.match(RegExp(`^(${g}) (?:(milyon|milyar) )?₺$`)))?v(t[1],t[2]?t[2]===`milyon`?` million`:` billion`:``):(t=e.match(RegExp(`^%(${g})$`)))?`${_(t[1])}%`:(t=e.match(/^(\d+)\. gün$/))?`Day ${t[1]}`:(t=e.match(RegExp(`^(${g})( / \\d+)? (\\S+)$`)))&&o[t[3]]?`${_(t[1])}${t[2]||``} ${o[t[3]][t[1]===`1`&&!t[2]?0:1]}`:(t=e.match(RegExp(`^(${g})( / \\d+)?$`)))?_(t[1])+(t[2]||``):null}var b=e=>Array.isArray(e)?e[+!!d()]:h(e),x=e=>{let t=Array.isArray(e),n=t?b(e):e,r={"!":`k`,"*":`i`,"~":`d`}[n[0]]||``,i=r?n.slice(1):n;return[t?i:h(i),r]},S={cubuk(e){let t=Math.max(...e.s.map(e=>e[1]));return e.s.map(([e,n,r,i])=>`<div class="gc"><span>${b(e)}</span><b>${b(r)}</b><i><u class="r${i}" style="width:${n/t*100}%"></u></i></div>`).join(``)},pay(e){return`<div class="gp">${e.s.map(([,e,,t])=>`<u class="r${t}" style="flex:${e}"></u>`).join(``)}</div>`+e.s.map(([e,,t,n])=>`<div class="gl"><u class="r${n}"></u><span>${b(e)}</span><b>${b(t)}</b></div>`).join(``)},nokta(e){return`<div class="gn">${e.s.map(([,e,t])=>`<u class="r${t}"></u>`.repeat(e)).join(``)}</div>`+e.s.map(([e,t,n])=>`<div class="gl"><u class="r${n}"></u><span>${b(e)}</span><b>${t}</b></div>`).join(``)},tablo(e){let t=+(e.s[0].length>2&&e.son!==0),n=(t,n,r)=>`<tr${e.son&&r===e.s.length-1?` class="tson"`:``}>${t.map((e,t)=>{let[r,i]=x(e);return`<${n}${i?` class="y${i}"`:``}${n===`th`&&t?` scope="col"`:``}>${r}</${n}>`}).join(``)}</tr>`;return`<table class="s${e.s[0].length}">${t?`<thead>${n(e.s[0],`th`)}</thead>`:``}<tbody>${e.s.map((e,r)=>r<t?``:n(e,`td`,r)).join(``)}</tbody></table>`},gantt(e){return e.s.map(([e,t,n,r])=>`<div class="gg"><span>${b(e)}</span><i>${r?`<s style="left:${t*100}%;width:${(n-t)*100}%"></s>`:``}<u class="r${r?`k`:`m`}" style="left:${(t+r)*100}%;width:${(n-t)*100}%"></u></i></div>`).join(``)+`<div class="gl"><s></s><span>${b([`Planlanan yer`,`Planned position`])}</span></div><div class="gl"><u class="rk"></u><span>${b([`20 gün kayan iş`,`Moved by 20 days`])}</span></div>`},sohbet(e){return`<p class="gs">${b(e.s[0])}</p><p class="gs c">${b(e.s[1])}</p>`},cizgi(e){let t=e.s.flatMap(e=>e[2]).concat(e.z?[e.z[0]]:[]),n=Math.min(...t),r=Math.max(...t),i=e=>8+(1-(e-n)/(r-n))*80,a=e.s[0][2].length-1,o=e=>e.map((e,t)=>`${t?`L`:`M`}${(t/a*292+2).toFixed(1)} ${i(e).toFixed(1)}`).join(``);return`<svg viewBox="0 0 300 96" role="img" aria-label="${b(e.b)}: ${e.s.map(e=>`${b(e[0])} ${b(e[3])}`).join(`, `)}"><path class="kr" d="M${e.k*292+2} 0V96"/>${e.z?`<path class="kr z" d="M2 ${i(e.z[0])}H294"/>`:``}${e.s.map(([,e,t])=>`<path class="l${e}" pathLength="1" d="${o(t)}"/><circle class="l${e}" cx="294" cy="${i(t[a])}" r="4"/>`).join(``)}</svg><div class="gx"><span>${b(e.x[0])}</span><span style="left:${e.k*97}%">${b([`Karar`,`Decision`])}</span><span>${b(e.x[1])}</span></div>`+e.s.map(([e,t,,n])=>`<div class="gl"><u class="r${t}"></u><span>${b(e)}</span><b>${b(n)}</b></div>`).join(``)+(e.z?`<div class="gl"><s class="z"></s><span>${b(e.z[1])}</span></div>`:``)}},C=[`G`],w={baraj:[[`T`,`#;11. ay|Month 11`,`Harcanan bütçe|Budget spent;%57`,`O parayla yapılan iş|Work it bought;!Raporda yok|Not in the report`],[`K`,`Beton bloğu|Concrete block`,`Keşif kalemi|BOQ item`,`*Döküm işi|Pour activity`],[`S`,`*Dökülen blok|Poured block;Değerini kazandı|Value earned`,`*Dökülen blok|Poured block;Değerini kazandı|Value earned`,`Bekleyen blok|Waiting block;0 ₺`],C],metro:[[`A`,`!Ortalama kâr %8,4|Average margin 8.4%`,`Planlanan|Planned;%12`,`Eriyen bölüm|Where it melted;Görünmüyor|Hidden`],[`K`,`Halka|Ring`,`Sözleşme kalemi|Contract item`,`*O günün geliri|That day’s revenue`],[`M`,`Makine|Machine`,`Ekip|Crew`,`Malzeme|Material`,`*Aynı halka|The same ring`],C],gokdelen:[[`B`,`Harcanan|Spent:783:783 milyon ₺:k`,`Yapılan işin bütçesi|Budget for work done:720:720 milyon ₺:i`],[`H`,`720;Yapılan iş|Work done`,`÷`,`783;Harcanan|Spent`,`=`,`!0,92;Verim|Efficiency`],[`H`,`1.200;Bütçe|Budget`,`÷`,`0,92;Verim|Efficiency`,`=`,`!1.304;Bitiş, milyon ₺|Final, TRY million`],C],havalimani:[[`Q`,`%9 gerideyiz.|We are 9% behind.`,`Bu kaç ay demek?|How many months is that?`],[`B`,`Geçen süre|Time passed:14:14 ay|14 months:g`,`Yapılan işin plandaki yeri|Where the work sits in the plan:12.5:12,5 ay|12.5 months:d`],[`H`,`14;Geçen ay|Months passed`,`−`,`12,5;Kazanılan ay|Months earned`,`=`,`!1,5;Ay gecikme|Months late`],C],ikiz:[[`H`,`100 ₺;Bütçede|In the budget`,`→`,`!103 ₺;Sahada|On site`],[`K`,`Biten kat|Finished floor`,`Bütçedeki fiyatı|Its budget price`,`*Yapılan işin değeri|Value of work done`],[`B`,`Yapılan işin değeri|Value of work done:100:100 ₺:i`,`Harcanan|Spent:103:103 ₺:k`],C],finans:[[`B`,`Teklifteki maliyet|Cost in the tender:4500:4.500 ₺:g`,`Sahadaki maliyet|Cost on site:4660:4.660 ₺:k`],[`Y`,`Beton|Concrete:3600:3.600 ₺:m`,`İşçilik|Labor:360:360 ₺:p`,`Pompa|Pumping:540:540 ₺:d`],C,[`A`,`!Pompa|Pumping`,`Teklif|Tender;540 ₺`,`Gerçek|Actual;650 ₺`,`Fark|Difference;+110 ₺`]],kup:[[`B`,`Keşifteki kalem|Items in the BOQ:993:993:g`,`Hâlâ açıkta|Still loose:640:640:k`],[`K`,`Keşif dosyası|BOQ file`,`Yapay zekâ|AI`,`*Plan önerisi|Suggested plan`],[`M`,`Küçük kalem|Small item`,`Küçük kalem|Small item`,`Küçük kalem|Small item`,`*Tek iş|One activity`],C],kutuphane:[[`T`,`Keşif dosyası|BOQ file;*Yenilendi|Updated`,`Bütçe|Budget;!Eski hâlinde|Still the old one`,`Aradaki fark|Gap;!9 milyon ₺`],[`T`,`#Değişen kalem|Changed item;Eski|Old;Yeni|New`,`Beton|Concrete;12.000 m³;~13.800 m³`],C,[`D`,`186 milyon ₺;^Eski bütçe|Old budget`,`~195 milyon ₺;Onayınızı bekliyor|Waiting for you`]],kubbe:[[`D`,`Eski bütçe|Old budget;!Üzerine yazılmış|Overwritten`,`Yeni bütçe|New budget;+40 milyon ₺`],[`D`,`1. sürüm|Version 1;^Donduruldu|Frozen`,`2. sürüm|Version 2;^Donduruldu|Frozen`],[`T`,`#Kalem|Item;1. sürüm|V1;2. sürüm|V2`,`Birim fiyat|Unit price;Aynı|Same;~Arttı|Up`,`Kapsam|Scope;Aynı|Same;~Yeni iş|New work`,`Miktar, süre|Quantity, time;Aynı|Same;~Arttı|Up`],C],sarmal:[[`M`,`Ekip 1|Crew 1`,`Ekip 2|Crew 2`,`Ekip 3|Crew 3`,`!900.000 ₺ kimin?|Whose TRY 900,000?`],[`P`,`Kule vinç|Tower crane`,`@`,`Okutuldu|Scanned`],[`P`,`Vinç hangi işte?|Which work?`,`Kalıp|Formwork;90 saat`,`Demir|Rebar;60 saat`,`Cephe|Facade;30 saat`,`Kaydet|Save`],C],kampus:[[`S`,`!Tutulmayan söz|Missed promises;22`,`!Yazılı neden|Written reasons;Yok|None`,`!Suçlanan|Blamed;Ekip|The crew`],[`P`,`Neden bitmedi?|Why was it missed?`,`*Malzeme geç geldi|Material was late`,`Ekip yetmedi|Crew too small`,`Önceki iş bitmedi|Previous work open`,`Kaydet|Save`],C,[`A`,`*Malzeme geç geldi|Material was late`,`Sorumlu|Owner;Satın alma|Purchasing`,`Son tarih|Due;12 Mart|12 March`]],viyaduk:[[`S`,`!Bugünkü dilim|Today’s slice;Dökülemedi|Not poured`,`!Sonraki kalıp|Next formwork;Kaydı|Slipped`,`~Telafi|Catch-up;“Haftaya”|“Next week”`],[`P`,`Bugünkü döküm|Today’s pour`,`Planlanan|Planned;1 dilim|1 slice`,`!Dökülen|Poured;0 dilim|0 slices`,`Gönder|Send`],[`B`,`Bugünün planı|Plan for today:1:1 dilim|1 slice:g`,`Dökülen|Poured:0:0 dilim|0 slices:k`],C],stadyum:[[`K`,`Tribün bitti|Stand finished`,`!45 gün bekleme|45-day wait`,`Hakediş|Claim`],[`K`,`Onaylı metraj|Approved quantity`,`*Sözleşme kalemi|Contract item`],[`H`,`Miktar|Quantity;Sahadan|From site`,`×`,`Fiyat|Price;Sözleşmeden|From contract`,`=`,`*Taslak|Draft;Hakediş|Claim`],C],istasyon:[[`B`,`Sahada kurulan|Standing on site:50:50 kemer|50 arches:g`,`Hakedişte|In the claim:47:47 kemer|47 arches:k`],[`K`,`Saha kaydı|Site record`,`Şefin onayı|Chief’s approval`,`*50 kemer|50 arches`],C,[`S`,`*47 kemer|47 arches;Bu hakedişte|In this claim`,`~3 kemer|3 arches;Sonrakinin listesinde|On the next list`]],hastane:[[`K`,`Döküm|Pour`,`!Defterde 38 gün|38 days in a notebook`,`Hakediş|Claim`],[`P`,`Bugünkü beton|Today’s concrete`,`Miktar|Quantity;120 m³`,`Gönder|Send`],[`S`,`*Formen yazdı|Foreman entered;120 m³`,`*Şef onayladı|Chief approved;120 m³`],[`H`,`120 m³;Miktar|Quantity`,`×`,`5.000 ₺;Fiyat|Price`,`=`,`*600.000 ₺;Gelir|Revenue`],C],kopru:[[`Q`,`Ekip yavaş.|The crew is slow.`,`14 işin 9’unda parça geç geldi.|In 9 of 14 activities the parts were late.`],[`P`,`Bu haftanın sözü|This week’s promise`,`*Parça montajı|Segment erection`,`*Halat gergisi|Cable tensioning`,`Söz ver|Promise`],[`N`,`Parça geç geldi|Parts were late:9:k`,`Diğer nedenler|Other reasons:5:g`],C],kavsak:[[`S`,`~1. hakediş|Claim 1;540 ₺`,`~2. hakediş|Claim 2;570 ₺`,`!Anlaşılan fiyat|Agreed price;Bakan yok|Nobody checks`],[`T`,`#;Sözleşme|Contract;Hakediş|Claim`,`1. hakediş|Claim 1;500 ₺;~540 ₺`,`2. hakediş|Claim 2;500 ₺;!570 ₺`],[`H`,`500 ₺;Sözleşme|Contract`,`+`,`%10;Sınırınız|Your limit`,`=`,`*550 ₺;En çok|Maximum`],C],lojistik:[[`B`,`Taşeronun istediği|Claimed:3.1:3,1 milyon ₺:k`,`Onaylanan iş|Approved work:2.7:2,7 milyon ₺:i`],[`K`,`Taşeron hakedişi|Subcontractor claim`,`*Sözleşme kalemleri|Contract items`],C,[`Y`,`Ödenecek|To pay:2.7:2,7 milyon ₺:i`,`Gerekçesiyle dönen|Sent back with reason:0.4:0,4 milyon ₺:k`]],fabrika:[[`A`,`!Çimento zammı|Cement increase`,`Projeye yükü|Cost to the project;14 milyon ₺`,`Fiyat farkı hesabı|Recovery claim;Yapılmadı|Not made`],[`T`,`#Malzeme|Material;Endeksi|Its index`,`Çimento|Cement;*Çimento endeksi|Cement index`,`Demir|Rebar;*Demir endeksi|Steel index`],[`H`,`14 milyon ₺;Toplam etki|Total effect`,`→`,`Ay ay|By month;Kalan süreye|Over time left`],C],gazdepo:[[`A`,`!6 milyon ₺|TRY 6 million`,`Kodu|Code;Yeni|New`,`Hangi tank|Which tank;Yazmıyor|Not stated`],[`K`,`ERP kaydı|ERP record`,`Kodu|Its code`,`*Ait olduğu iş|Its work`],[`S`,`*Beton|Concrete;Temel|Foundation`,`*Çelik|Steel;Tank gövdesi|Tank shell`,`~Yeni kod|New code;Ayrı listede|On a separate list`],C,[`B`,`Janus toplamı|Total in Janus:29:29 milyon ₺:i`,`Muhasebe toplamı|Total in accounting:29:29 milyon ₺:m`]],fuar:[[`T`,`Bütçedeki fiyat|Budget price;27.500 ₺`,`1. fatura|Invoice 1;~27.800 ₺`,`2. fatura|Invoice 2;~28.200 ₺`,`3. fatura|Invoice 3;!28.760 ₺`],C,[`H`,`28.400 ₺;Ortalama|Average`,`−`,`27.500 ₺;Bütçe|Budget`,`=`,`!900 ₺;Ton başına|Per ton`],[`H`,`900 ₺;Fark|Gap`,`×`,`2.000 ton;Alınacak|To buy`,`=`,`!1,8 milyon ₺;Ek maliyet|Extra cost`]],opera:[[`B`,`1. dosya|File 1:1240:1.240 m³:g`,`2. dosya|File 2:1310:1.310 m³:k`,`3. dosya|File 3:1280:1.280 m³:d`],[`D`,`Revizyon 1|Revision 1;1.240 m³`,`Revizyon 2|Revision 2;1.310 m³`,`~Revizyon 3|Revision 3;1.280 m³`],C,[`K`,`*Revizyon 3|Revision 3`,`Bütçe|Budget`,`Saha|Site`,`Satın alma|Purchasing`]],kongre:[[`S`,`!Alınan karar|Decisions taken;5`,`!Yazılı sorumlu|Owners on record;0`,`!Farklı hatırlayan|Different memories;5`],[`Q`,`Kalıp planını şantiye şefi hazırlasın.|The site chief should prepare the formwork plan.`,`Öneri: Kalıp planı, şantiye şefi, 12 Mart|Suggestion: formwork plan, site chief, 12 March`],[`A`,`*Kalıp planı|Formwork plan`,`Kaynağı|Source;Tutanaktaki cümle|Sentence in the minutes`,`Onaylayan|Approved by;Siz|You`],C],muze:[[`B`,`Tabloyu alan|Received the sheet:12:12 kişi|12 people:g`,`Görmemesi gereken|Should not see it:9:9 kişi|9 people:k`],[`P`,`Giriş|Sign in`,`Hesap|Account;Formen|Foreman`,`Şifre|Password;••••••|••••••`,`Gir|Enter`],C,[`T`,`#Kim|Who;İşlem|Action;Saat|Time`,`Saha şefi|Site chief;Onay|Approval;09.42|09:42`,`Müdür|Manager;Rapor|Report;11.05|11:05`],[`S`,`*Ekipteki kişi|In the team;Erişimi açık|Access open`,`*Ayrılan kişi|Left the team;Erişimi kapalı|Access closed`]],amfi:[[`D`,`son|final;Hangisi imzalı?|Which is signed?`,`son2|final2;Hangisi imzalı?|Which is signed?`,`enson|really final;!Hangisi imzalı?|Which is signed?`],[`M`,`E-posta|Email`,`Klasör|Folder`,`Masaüstü|Desktop`,`*Tek sözleşme|One contract`],C,[`T`,`#Rol|Role;Okur|Reads;Yükler|Uploads`,`Formen|Foreman;*Evet|Yes;Hayır|No`,`Saha şefi|Site chief;*Evet|Yes;*Evet|Yes`]],piramit:[[`S`,`!1. toplantı|Meeting 1;“Ben hallederim”|“I’ll handle it”`,`!2. toplantı|Meeting 2;“Ben hallederim”|“I’ll handle it”`,`!3. toplantı|Meeting 3;Hâlâ açık|Still open`],[`A`,`*Cephe onayı|Facade approval`,`Sorumlu|Owner;Saha şefi|Site chief`,`Son tarih|Due;19 Eylül|19 Sept`],[`A`,`~Hatırlatma|Reminder`,`Konu|Issue;Cephe onayı|Facade approval`,`Kalan süre|Time left;3 gün`],C],radar:[[`A`,`!“Şu duvarı da yapın”|“Build that wall too”`,`Bedeli|Cost;6 milyon ₺`,`Yazılı belge|In writing;Yok|Nothing`],[`P`,`Yeni ek iş|New extra work`,`İş|Work;İstinat duvarı|Retaining wall`,`İsteyen|Asked by;İşveren|Client`,`Deftere yaz|Record`],[`S`,`*Bedeli|Cost;6 milyon ₺`,`*Süresi|Time;Eklendi|Added`,`*Belgesi|Document;Eklendi|Added`],C],gozlemevi:[[`Q`,`48,2 milyon ₺ nereden çıktı?|Where did TRY 48.2 million come from?`,`11 milyon ₺’sinin belgesi bulunamadı.|No document found for TRY 11 million.`],[`H`,`*48,2 milyon ₺;Rapordaki rakama tıklayın|Click the figure in the report`],[`K`,`Rapor toplamı|Report total`,`Kaba yapı|Structure`,`*Beton işleri|Concrete works`],C],kule:[[`B`,`Sahaya gelen|Delivered:848:848 ton:k`,`Yapıya giren|In the structure:800:800 ton:i`],[`P`,`İrsaliye|Delivery note`,`Malzeme|Material;Demir|Rebar`,`Toplam|Total;848 ton`,`Kaydet|Save`],[`H`,`848;Gelen|Delivered`,`−`,`800;Yapıya giren|In the structure`,`=`,`!48;Ton fark|Tons apart`],C],veri:[[`N`,`Aranan kişi|People called:5:k`,`Hazır cevap|Ready answers:0:i`],[`P`,`Asistan|Assistant`,`*“Maliyet neden saptı?”|“Why did the cost slip?”`,`Sor|Ask`],[`Y`,`Demir|Rebar:8:8 milyon ₺:k`,`Diğer kalemler|Other items:4:4 milyon ₺:g`],C],gunes:[[`A`,`!Cam montajı|Glass installation`,`Harcanan|Spent;7 milyon ₺`,`Takılan cam|Panes in place;0`],C,[`A`,`~Cam montajı|Glass installation`,`Bulgu|Finding;Harcama var, iş yok|Spending without work`,`Giden kişi|Sent to;İşin sorumlusu|Person responsible`],[`P`,`Cam montajı|Glass installation`,`*Kaydı düzelt|Correct the record`,`Nedenini yaz|Note the reason`,`Kapat|Close`]],atlama:[C,[`P`,`Yeni proje|New project`,`Adı|Name;Atlama Kulesi|Ski Jump`,`Oluştur|Create`],[`S`,`*Proje müdürü|Project manager;Eklendi|Added`,`*Saha şefi|Site chief;Eklendi|Added`,`*Formen|Foreman;Eklendi|Added`],[`K`,`Keşif dosyası|BOQ file`,`*Proje kalemleri|Project items`],[`M`,`Kalıp|Formwork`,`Demir|Rebar`,`Beton|Concrete`,`*Kule paketi|Tower package`],[`K`,`Temel|Foundation`,`Kule|Tower`,`*Rampa|Ramp`],[`D`,`*İlk bütçe|First budget;^Donduruldu|Frozen`]],teras:[[`S`,`*Yeni teklif|New offer;En iyi fiyat|Best price`,`!Geçen projede|Last project;18 gün gecikti|18 days late`,`!Bunu bilen|Who knew;Ayrıldı|Has left`],[`T`,`#;Anlaşılan|Agreed`,`Birim fiyat|Unit price;500 ₺`,`Miktar|Quantity;1.200 m²`,`Süre|Time;60 gün`],[`B`,`Anlaşılan süre|Agreed time:60:60 gün:g`,`Gerçekleşen süre|Actual time:78:78 gün:k`],C],otel:[[`Q`,`12 milyon ₺ artış hep dolardan.|The TRY 12 million is all exchange rate.`,`Gerçekten hepsi mi?|Is it really all of it?`],[`K`,`Fatura|Invoice`,`O günün kuru|That day’s rate`,`*Gerçek maliyet|Actual cost`],[`K`,`Aynı fatura|Same invoice`,`Sabit kur|Fixed rate`,`*Kursuz maliyet|Cost without FX`],C],liman:[[`K`,`!Vinç, 20 gün geç|Crane, 20 days late`,`Montaj|Erection`,`Saha|Yard`,`İlk gemi|First ship`],[`P`,`Vinç teslimi|Crane delivery`,`!Gecikme|Delay;20 gün`,`Programa işle|Update schedule`],C,[`B`,`Beklerseniz|If you wait:20:20 gün:k`,`Sırayı değiştirirseniz|If you reorder:6:6 gün:i`]],cark:[[`T`,`#Kim|Who;Baktığı tarih|Date in use`,`Planlama|Planning;*Yeni|New`,`Bütçe|Budget;!Eski|Old`,`Şantiye|Site;!Eski|Old`],[`K`,`Yeni program|New schedule`,`*Bir kez yükle|Load it once`],C,[`K`,`*Onayınız|Your approval`,`Bütçe|Budget`,`Üç haftalık plan|Three-week plan`]],halka:[[`Q`,`Biraz gerideyiz.|We are a little behind.`,`Kaç gün?|How many days?`],[`B`,`Bugün|Today:329:329. gün:g`,`Yapılan işin plandaki günü|Day the work matches:284:284. gün:k`],[`H`,`45 gün;Bugünkü gecikme|Delay today`,`→`,`!90 gün;Aynı hızla bitişte|At the finish`],C],aritma:[[`K`,`Ekim bitti|October ended`,`!20 gün bekleme|20-day wait`,`Rapor|Report`],C,[`S`,`~Onay bekleyen|Pending approvals;Görünür|Visible`,`~Dağıtılmamış gider|Unallocated costs;2 kayıt|2 records`],[`D`,`*Ekim ayı|October;^Kilitli|Locked`,`*Ay sonu raporu|Month-end report;Aynı gün hazır|Ready the same day`]],roket:[[`H`,`1 ₺;Harcanan|Spent`,`→`,`!91 kuruş;Yapılan iş|Work done`],[`K`,`Biten iş|Finished work`,`Bütçedeki fiyatı|Its budget price`,`*200 milyon ₺|TRY 200 million`],[`H`,`200;Yapılan iş|Work done`,`÷`,`220;Harcanan|Spent`,`=`,`!0,91;Verim|Efficiency`],C,[`S`,`!Verimi en düşük iş|Lowest efficiency;1. sırada|First`,`~Verimi düşük iş|Low efficiency;2. sırada|Second`,`*Hedefteki iş|On target;Listenin sonunda|Last`]],akvaryum:[[`A`,`!Bu ayın işçiliği|This month’s labor`,`Toplam|Total;5,4 milyon ₺`,`Hangi işe gitti|Which work;Bilinmiyor|Unknown`],[`P`,`Bugünkü ekip|Today’s crew`,`*Kalıp ekibi|Formwork crew`,`*Demir ekibi|Rebar crew`,`Gelmeyen: 1 kişi|Absent: 1 person`,`Onayla|Confirm`],C,[`H`,`21.600;Saat|Hours`,`×`,`250 ₺;Saat ücreti|Hourly rate`,`=`,`*5,4 milyon ₺;İşçilik|Labor`]],mendirek:[[`A`,`!“Kaya geç gelebilir”|“Rock may arrive late”`,`Tutarı|Amount;Yazılmamış|Not stated`,`Önlem|Prevention;2 milyon ₺`],[`P`,`Kaya geç gelirse|If the rock is late`,`Olasılık|Probability;%60`,`En az|Low;8 milyon ₺`,`Olası|Likely;15 milyon ₺`,`En çok|High;28 milyon ₺`,`Hesapla|Calculate`],[`H`,`%60;Olasılık|Probability`,`×`,`16 milyon ₺;Ortalama kayıp|Average loss`,`=`,`!9,6 milyon ₺;Beklenen|Expected`],C],tersane:[[`K`,`İş bitti|Work finished`,`!Sözleşmede yok|Not in contract`,`!Hakedişe giremez|Cannot be claimed`],[`P`,`Ek iş kaydı|Extra work record`,`Bedeli|Cost;12 milyon ₺`,`Süre etkisi|Time effect;Yazıldı|Noted`,`Onaya sun|Submit`],[`B`,`İstenen|Claimed:12:12 milyon ₺:g`,`Onaylanan|Approved:10:10 milyon ₺:i`],C],ayasofya:[[`A`,`!Kapanan onarım|Covered repair`,`Alan|Area;450 m²`,`Fotoğrafı|Photo;Yok|None`,`Görmek için|To see it;Kaplama sökülür|Strip the lead`],[`P`,`Bugünkü iş|Today’s work`,`Kurşun kaplama|Lead sheeting;40 m²`,`*Fotoğraf eklendi|Photo added`,`Gönder|Send`],[`A`,`*Onaylandı|Approved`,`Miktar|Quantity;40 m²`,`Fotoğraf|Photos;3`,`Onaylayan|Approved by;Saha şefi|Site chief`],C],avrasya:[[`B`,`Kalan gün|Days left:240:240 gün:g`,`Bu hızla gereken|Needed at this pace:297:297 gün:k`],[`P`,`Bugünkü ilerleme|Today’s progress`,`Örülen halka|Rings built;3`,`Toplam|Total;560`,`Gönder|Send`],[`H`,`1.040;Kalan halka|Rings left`,`÷`,`240;Kalan gün|Days left`,`=`,`~4,3;Gereken hız|Required pace`],C],pist:[[`Q`,`Asfalt yüzde kaç bitti?|How much of the asphalt is done?`,`%90, bitti sayılır.|90%, almost there.`],[`K`,`Sahada ölçüm|Site measurement`,`Şefin onayı|Chief’s approval`,`*%60|60%`],[`Y`,`Tribünler|Grandstands:320:320 milyon ₺:i`,`Asfalt|Asphalt:180:180 milyon ₺:m`,`Pit binası ve çevre|Pit building, grounds:140:140 milyon ₺:d`,`Yapılmayan|Not done:360:360 milyon ₺:g`],C],santral:[[`A`,`~Toplantıdaki tahmin|Forecast in the meeting`,`Bitiş|Final cost;4.250 milyon ₺`,`İyi ihtimal|Best case;Sorulmadı|Not asked`,`Kötü ihtimal|Worst case;!Sorulmadı|Not asked`],[`H`,`1.700;Harcanan|Spent`,`+`,`2.400;Kalan iş|Work left`,`=`,`*4.100;Milyon ₺|TRY million`],[`H`,`4.000;Bütçe|Budget`,`÷`,`0,94;Verim|Efficiency`,`=`,`~4.250;Milyon ₺|TRY million`],C],cip:[[`K`,`!7 iş gecikmiş|7 activities late`,`Üç hafta|Three weeks`,`Temiz oda ekibi|Clean room crew`],C,[`T`,`#İş|Activity;Plan|Plan;Yapılan|Done`,`Havalandırma|Ventilation;%80;!%55`,`Elektrik|Electrical;%70;!%50`,`Zemin|Flooring;%60;*%60`],[`T`,`#Taşeron|Subcontractor;Geciken|Late`,`Elektrik|Electrical;!3 iş`,`Havalandırma|Ventilation;!3 iş`,`Boru|Piping;~1 iş`]],adalar:[[`M`,`Beş proje|Five projects`,`Beş biçim|Five formats`,`Beş dosya|Five files`,`!Günler süren iş|Days of work`],[`K`,`Aynı ay|Same month`,`Aynı ölçü|Same measure`,`*Beş proje yan yana|Five side by side`],C,[`K`,`Bütün projeler|All projects`,`4. ada|Island 4`,`*Bütçeyi aşan kalem|Item over budget`]],fener:[[`N`,`“Tamam” yazan|Replied “OK”:3:i`,`Gördüğü belli değil|Not known:39:k`],[`K`,`Tek duyuru|One notice`,`*42 kişinin telefonu|42 phones`],[`P`,`Duyuru|Notice`,`*“Vincin altında çalışmayın”|“Keep clear of the crane”`,`Okudum|I have read it`],C],ruzgar:[[`S`,`!Aranan kişi|People called;4`,`!Yazma süresi|Writing time;4 saat`,`!Sabah eksik satır|Missing lines;Var|Yes`],[`S`,`*Yapılan iş|Work done;Günün akışında|In the day’s log`,`*Puantaj|Timesheet;Günün akışında|In the day’s log`,`*Teslimat|Delivery;Günün akışında|In the day’s log`],C,[`D`,`*Günlük rapor|Daily report;^Kilitli|Locked`,`Yarına kalan işler|Left for tomorrow;Listelendi|Listed`]]},T=e=>{let[t,n]=e.split(`|`);return n===void 0?h(t):d()?n:t},E={"!":`k`,"*":`i`,"~":`d`},D=e=>{let t=e[0]===`^`,n=E[e[0]]||``;return{m:T(n||t?e.slice(1):e),r:n,kil:t}},O={k:`!`,i:`✓`,d:`…`,"":``},k=`<svg class="kilit" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.6"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>`,A=e=>{let t=D(e);return`<b class="${t.r?`y${t.r}`:``}">${t.kil?k:``}${t.m}</b>`},j=e=>e.map(e=>{let[t,n,r,i]=e.split(`:`);return[t.split(`|`),+n,r&&(r.includes(`|`)?r.split(`|`):r),i]}),M=(()=>{let e=``;for(let t=0;t<81;t++){let n=t%9,r=t/9|0,i=(e,t)=>n>=e&&n<e+3&&r>=t&&r<t+3;(i(0,0)||i(6,0)||i(0,6)?n!==1&&n!==7||r!==1&&r!==7:(n*7+r*5+n*r)%3==0)&&(e+=`<rect x="${n}" y="${r}" width="1" height="1"/>`)}return`<svg class="qr" viewBox="-1 -1 11 11" aria-hidden="true">${e}</svg>`})(),N={G:(e,t)=>`<p class="vb">${b(t.b)}</p>${S[t.t](t)}`,B:e=>S.cubuk({s:j(e)}),Y:e=>S.pay({s:j(e)}),N:e=>S.nokta({s:e.map(e=>{let[t,n,r]=e.split(`:`);return[t.split(`|`),+n,r]})}),T:e=>`<table>${e.map(e=>{let t=e[0]===`#`,n=t?`th`:`td`;return`<tr>${(t?e.slice(1):e).split(`;`).map(e=>{let t=D(e);return`<${n}${t.r?` class="y${t.r}"`:``}>${t.m}</${n}>`}).join(``)}</tr>`}).join(``)}</table>`,K:e=>`<div class="vk">${e.map((e,t)=>{let n=D(e);return`${t?`<i style="--n:${t}"></i>`:``}<span class="d${n.r}" style="--n:${t}">${n.m}</span>`}).join(``)}</div>`,M:e=>{let t=D(e.at(-1));return`<div class="vm"><div>${e.slice(0,-1).map((e,t)=>`<span style="--n:${t}">${T(e)}</span>`).join(``)}</div><svg viewBox="0 0 60 120" preserveAspectRatio="none" aria-hidden="true">${[20,60,100].map(e=>`<path pathLength="1" d="M0 ${e}C34 ${e} 26 60 60 60"/>`).join(``)}</svg><span class="d${t.r}" style="--n:4">${t.m}</span></div>`},H:e=>`<div class="vh">${e.map((e,t)=>{if(e.length===1)return`<i style="--n:${t}">${e}</i>`;let[n,r]=e.split(`;`),i=D(n);return`<div style="--n:${t}"${i.r?` class="d${i.r}"`:``}><b>${i.m}</b><span>${T(r)}</span></div>`}).join(``)}</div>`,P:e=>`<div class="vp"><p>${T(e[0])}</p>${e.slice(1,-1).map((e,t)=>{if(e===`@`)return M;let[n,r]=e.split(`;`),i=D(n);return r===void 0?`<div class="sc${i.r?` on`:``}" style="--n:${t}"><i></i><span>${i.m}</span></div>`:`<div style="--n:${t}"><span>${i.m}</span><b class="${i.r?`y${i.r}`:``}">${T(r)}</b></div>`}).join(``)}<em>${T(e.at(-1))}</em></div>`,S:e=>`<div class="vs">${e.map((e,t)=>{let[n,r]=e.split(`;`),i=D(n);return`<div style="--n:${t}"><i class="d${i.r}">${O[i.r]}</i><span>${i.m}</span>${A(r)}</div>`}).join(``)}</div>`,A:e=>{let t=D(e[0]);return`<div class="va d${t.r}"><p><i>${O[t.r]}</i>${t.m}</p>${e.slice(1).map((e,t)=>{let[n,r]=e.split(`;`);return`<div style="--n:${t+1}"><span>${T(n)}</span>${A(r)}</div>`}).join(``)}</div>`},D:e=>`<div class="vd">${e.map((e,t)=>{let[n,r]=e.split(`;`),i=D(n);return`<div class="d${i.r}" style="--n:${t}"><span>${i.m}</span>${A(r)}</div>`}).join(``)}</div>`,Q:e=>S.sohbet({s:e.map(e=>e.split(`|`))})},P=e=>w[e].length,ee=(e,t)=>{let r=n[e.id],i=w[e.id],[a,...o]=i[t],s=t===i.length-1;return`<div class="vsira" role="group" aria-label="${b([`Vakanın adımları`,`Steps of the case`])}">${i.map((e,n)=>`<button data-v="${n}" class="${n?``:`vs0`}${n<t?` gec`:``}" aria-current="${n===t?`step`:`false`}" aria-label="${b(n?[`${n}. adım`,`Step ${n}`]:[`Vaka`,`Case`])}">${n||b([`Vaka`,`Case`])}</button>`).join(``)}</div>
  <div class="sahne${t?``:` s0`}">${N[a](o,r.g)}</div><p class="vy" aria-live="polite">${b(t?r.a[t-1]:r.o)}</p>
  <div class="vn">${t?`<button class="yeni" data-v="${t-1}">${b([`Geri`,`Back`])}</button>`:``}<button class="nasil" ${s?`data-b="2"`:`data-v="${t+1}"`}>${b(s?[`Sonucu gör`,`See the result`]:t?[`Sonraki adım`,`Next step`]:[`Janus ne yapıyor?`,`What does Janus do?`])}</button></div>`},F=e=>`<div class="vaka">${ee(e,0)}</div>`,te=()=>Object.keys(n).flatMap(e=>{let t=w[e];return t?[t.length!==n[e].a.length+1&&`${e} adım ${t.length-1}/${n[e].a.length}`,t.filter(e=>e===C).length!==1&&`${e} grafik`,t.some(e=>!N[e[0]])&&`${e} tür`].filter(Boolean):[`${e} yok`]}),ne={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},re={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ie=1e3,ae=1001,I=1002,L=1003,oe=1004,se=1005,ce=1006,le=1007,ue=1008,de=1009,fe=1010,pe=1011,me=1012,he=1013,ge=1014,_e=1015,ve=1016,ye=1017,be=1018,xe=1020,Se=35902,Ce=35899,we=1021,Te=1022,Ee=1023,et=1026,tt=1027,R=1028,nt=1029,rt=1030,it=1031,at=1033,ot=33776,st=33777,z=33778,ct=33779,B=35840,lt=35841,ut=35842,dt=35843,ft=36196,pt=37492,mt=37496,ht=37488,gt=37489,_t=37490,vt=37491,yt=37808,bt=37809,xt=37810,St=37811,Ct=37812,wt=37813,Tt=37814,Et=37815,en=37816,tn=37817,nn=37818,rn=37819,an=37820,on=37821,sn=36492,cn=36494,ln=36495,un=36283,dn=36284,fn=36285,pn=36286,mn=2300,hn=2301,gn=2302,_n=2303,vn=2400,yn=2401,bn=2402,xn=3200,Sn=3201,Cn=`srgb`,wn=`srgb-linear`,Tn=`linear`,En=`srgb`,er=7680,tr=35044,nr=35048,rr=`300 es`,ir=2e3;function ar(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function or(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function sr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function cr(){let e=sr(`canvas`);return e.style.display=`block`,e}var lr={};function ur(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=dr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=dr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fr(...e){let t=e.join(` `);t in lr||(lr[t]=!0,V(...e))}function pr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var mr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_r=1234567,vr=Math.PI/180,yr=180/Math.PI;function br(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gr[e&255]+gr[e>>8&255]+gr[e>>16&255]+gr[e>>24&255]+`-`+gr[t&255]+gr[t>>8&255]+`-`+gr[t>>16&15|64]+gr[t>>24&255]+`-`+gr[n&63|128]+gr[n>>8&255]+`-`+gr[n>>16&255]+gr[n>>24&255]+gr[r&255]+gr[r>>8&255]+gr[r>>16&255]+gr[r>>24&255]).toLowerCase()}function xr(e,t,n){return Math.max(t,Math.min(n,e))}function Sr(e,t){return(e%t+t)%t}function Cr(e,t,n){return(1-n)*e+n*t}function wr(e){return 2**Math.floor(Math.log2(e))}function Tr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Er(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ei(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ti={DEG2RAD:vr,RAD2DEG:yr,generateUUID:br,clamp:xr,euclideanModulo:Sr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Cr,damp:function(e,t,n,r){return Cr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Sr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(_r=e);let t=_r+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*vr},radToDeg:function(e){return e*yr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:wr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ei,denormalize:Er},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xr(this.x,e.x,t.x),this.y=xr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xr(this.x,e,t),this.y=xr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ii.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ii.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xr(this.x,e.x,t.x),this.y=xr(this.y,e.y,t.y),this.z=xr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xr(this.x,e,t),this.y=xr(this.y,e,t),this.z=xr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ri.copy(this).projectOnVector(e),this.sub(ri)}reflect(e){return this.sub(ri.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ri=new W,ii=new ni,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ai.makeScale(e,t)),this}rotate(e){return fr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ai.makeRotation(-e)),this}translate(e,t){return fr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ai.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ai=new G,oi=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),si=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ci=function(){let e={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=li(e.r),e.g=li(e.g),e.b=li(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ui(e.r),e.g=ui(e.g),e.b=ui(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wn]:{primaries:t,whitePoint:r,transfer:Tn,toXYZ:oi,fromXYZ:si,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:r,transfer:En,toXYZ:oi,fromXYZ:si,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),e}();function li(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ui(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var di,fi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{di===void 0&&(di=sr(`canvas`)),di.width=e.width,di.height=e.height;let t=di.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=li(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(li(t[e]/255)*255):t[e]=li(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pi=0,mi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pi++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hi(r[t].image)):e.push(hi(r[t]))}else e=hi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var gi=0,_i=new W,vi=class e extends hr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ae,i=ae,a=ce,o=ue,s=Ee,c=de,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=br(),this.name=``,this.source=new mi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_i).x}get height(){return this.source.getSize(_i).y}get depth(){return this.source.getSize(_i).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ie:e.x-=Math.floor(e.x);break;case ae:e.x=e.x<0?0:1;break;case I:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ie:e.y-=Math.floor(e.y);break;case ae:e.y=e.y<0?0:1;break;case I:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null,vi.DEFAULT_MAPPING=300,vi.DEFAULT_ANISOTROPY=1;var yi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xr(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xr(this.x,e.x,t.x),this.y=xr(this.y,e.y,t.y),this.z=xr(this.z,e.z,t.z),this.w=xr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xr(this.x,e,t),this.y=xr(this.y,e,t),this.z=xr(this.z,e,t),this.w=xr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bi=class extends hr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yi(0,0,e,t),this.scissorTest=!1,this.viewport=new yi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xi=class extends bi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Si=class extends vi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=ae,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ci=class extends vi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=ae,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ti.setFromMatrixColumn(e,0).length(),i=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ea,e,ta)}lookAt(e,t,n){let r=this.elements;return ia.subVectors(e,t),ia.lengthSq()===0&&(ia.z=1),ia.normalize(),na.crossVectors(n,ia),na.lengthSq()===0&&(Math.abs(n.z)===1?ia.x+=1e-4:ia.z+=1e-4,ia.normalize(),na.crossVectors(n,ia)),na.normalize(),ra.crossVectors(ia,na),r[0]=na.x,r[4]=ra.x,r[8]=ia.x,r[1]=na.y,r[5]=ra.y,r[9]=ia.y,r[2]=na.z,r[6]=ra.z,r[10]=ia.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ti.set(r[0],r[1],r[2]).length(),o=Ti.set(r[4],r[5],r[6]).length(),s=Ti.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ei.copy(this);let c=1/a,l=1/o,u=1/s;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=l,Ei.elements[5]*=l,Ei.elements[6]*=l,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ir,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ir,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ti=new W,Ei=new wi,ea=new W(0,0,0),ta=new W(1,1,1),na=new W,ra=new W,ia=new W,aa=new wi,oa=new ni,sa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return aa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(aa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oa.setFromEuler(this),this.setFromQuaternion(oa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sa.DEFAULT_ORDER=`XYZ`;var ca=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},la=0,ua=new W,da=new ni,fa=new wi,pa=new W,ma=new W,ha=new W,ga=new ni,_a=new W(1,0,0),va=new W(0,1,0),ya=new W(0,0,1),ba={type:`added`},xa={type:`removed`},Sa={type:`childadded`,child:null},Ca={type:`childremoved`,child:null},wa=!0,Ta=!0,Ea=class e extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=br(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new sa,r=new ni,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wi},normalMatrix:{value:new G}}),this.matrix=new wi,this.matrixWorld=new wi,this.matrixAutoUpdate=wa,this.matrixWorldAutoUpdate=Ta,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(_a,e)}rotateY(e){return this.rotateOnAxis(va,e)}rotateZ(e){return this.rotateOnAxis(ya,e)}translateOnAxis(e,t){return ua.copy(e).applyQuaternion(this.quaternion),this.position.add(ua.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_a,e)}translateY(e){return this.translateOnAxis(va,e)}translateZ(e){return this.translateOnAxis(ya,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(ma,pa,this.up):fa.lookAt(pa,ma,this.up),this.quaternion.setFromRotationMatrix(fa),r&&(fa.extractRotation(r.matrixWorld),da.setFromRotationMatrix(fa),this.quaternion.premultiply(da.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ba),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xa),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fa.multiply(e.parent.matrixWorld)),e.applyMatrix4(fa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ba),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,ha),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,ga,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ta}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ta=e}};Ea.DEFAULT_UP=new W(0,1,0);var eo=class extends Ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},to={type:`move`},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(to)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new eo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ro={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},io={h:0,s:0,l:0},ao={h:0,s:0,l:0};function oo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ci.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ci.workingColorSpace){return this.r=e,this.g=t,this.b=n,ci.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ci.workingColorSpace){if(e=Sr(e,1),t=xr(t,0,1),n=xr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oo(i,r,e+1/3),this.g=oo(i,r,e),this.b=oo(i,r,e-1/3)}return ci.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=ro[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return ci.workingToColorSpace(so.copy(this),e),Math.round(xr(so.r*255,0,255))*65536+Math.round(xr(so.g*255,0,255))*256+Math.round(xr(so.b*255,0,255))}getHexString(e=Cn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ci.workingColorSpace){ci.workingToColorSpace(so.copy(this),t);let n=so.r,r=so.g,i=so.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ci.workingColorSpace){return ci.workingToColorSpace(so.copy(this),t),e.r=so.r,e.g=so.g,e.b=so.b,e}getStyle(e=Cn){ci.workingToColorSpace(so.copy(this),e);let t=so.r,n=so.g,r=so.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(io),this.setHSL(io.h+e,io.s+t,io.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(io),e.getHSL(ao),io.s===0&&(io.h=ao.h),ao.s===0&&(ao.h=io.h);let n=Cr(io.h,ao.h,t),r=Cr(io.s,ao.s,t),i=Cr(io.l,ao.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},so=new K;K.NAMES=ro;var co=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lo=class extends Ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sa,this.environmentIntensity=1,this.environmentRotation=new sa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},uo=new W,fo=new W,po=new W,mo=new W,ho=new W,go=new W,_o=new W,vo=new W,yo=new W,bo=new W,xo=new yi,So=new yi,Co=new yi,wo=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),uo.subVectors(e,t),r.cross(uo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){uo.subVectors(r,t),fo.subVectors(n,t),po.subVectors(e,t);let a=uo.dot(uo),o=uo.dot(fo),s=uo.dot(po),c=fo.dot(fo),l=fo.dot(po),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mo)!==null&&mo.x>=0&&mo.y>=0&&mo.x+mo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mo.x),s.addScaledVector(a,mo.y),s.addScaledVector(o,mo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xo.setScalar(0),So.setScalar(0),Co.setScalar(0),xo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),Co.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xo,i.x),a.addScaledVector(So,i.y),a.addScaledVector(Co,i.z),a}static isFrontFacing(e,t,n,r){return uo.subVectors(n,t),fo.subVectors(e,t),uo.cross(fo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return uo.subVectors(this.c,this.b),fo.subVectors(this.a,this.b),uo.cross(fo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ho.subVectors(r,n),go.subVectors(i,n),vo.subVectors(e,n);let s=ho.dot(vo),c=go.dot(vo);if(s<=0&&c<=0)return t.copy(n);yo.subVectors(e,r);let l=ho.dot(yo),u=go.dot(yo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ho,a);bo.subVectors(e,i);let f=ho.dot(bo),p=go.dot(bo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(go,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _o.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_o,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ho,a).addScaledVector(go,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},To=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,es):es.fromBufferAttribute(r,t),es.applyMatrix4(e.matrixWorld),this.expandByPoint(es);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ts.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ts.copy(e.boundingBox)),ts.applyMatrix4(e.matrixWorld),this.union(ts)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,es),es.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cs),ls.subVectors(this.max,cs),ns.subVectors(e.a,cs),rs.subVectors(e.b,cs),is.subVectors(e.c,cs),!ps(fs,ns,rs,is,ls)))return!1;as.subVectors(rs,ns),os.subVectors(is,rs),ss.subVectors(ns,is);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-ss.z,ss.y,as.z,0,-as.x,os.z,0,-os.x,ss.z,0,-ss.x,-as.y,as.x,0,-os.y,os.x,0,-ss.y,ss.x,0];return ps(t,ns,rs,is,ls)?(us.crossVectors(as,os),t=[us.x,us.y,us.z],ps(t,ns,rs,is,ls)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Eo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Eo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Eo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Eo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Eo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Eo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Eo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Eo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Eo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Eo=[new W,new W,new W,new W,new W,new W,new W,new W],es=new W,ts=new To,ns=new W,rs=new W,is=new W,as=new W,os=new W,ss=new W,cs=new W,ls=new W,us=new W,ds=new W,fs=[1,0,0,0,1,0,0,0,1];function ps(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ds.fromArray(e,a);let o=i.x*Math.abs(ds.x)+i.y*Math.abs(ds.y)+i.z*Math.abs(ds.z),s=t.dot(ds),c=n.dot(ds),l=r.dot(ds);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ms=new W,hs=new U,gs=0,_s=class extends hr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tr,this.updateRanges=[],this.gpuType=_e,this.version=0,this._normalizationScale=e===void 0?void 0:Tr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix3(e),this.setXY(t,hs.x,hs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ms.fromBufferAttribute(this,t),ms.applyMatrix3(e),this.setXYZ(t,ms.x,ms.y,ms.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ms.fromBufferAttribute(this,t),ms.applyMatrix4(e),this.setXYZ(t,ms.x,ms.y,ms.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ms.fromBufferAttribute(this,t),ms.applyNormalMatrix(e),this.setXYZ(t,ms.x,ms.y,ms.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ms.fromBufferAttribute(this,t),ms.transformDirection(e),this.setXYZ(t,ms.x,ms.y,ms.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Er(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ei(e,this.array):Math.round(e*t)}},vs=class extends _s{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ys=class extends _s{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends _s{constructor(e,t,n){super(new Float32Array(e),t,n)}},bs=new To,xs=new W,Ss=new W,Cs=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Ss)),this.expandByPoint(xs.copy(e.center).sub(Ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ws=0,Ts=new wi,Es=new Ea,ec=new W,tc=new To,nc=new To,rc=new W,ic=new W,ac=new W,oc=class e extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ws++}),this.uuid=br(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ar(e)?ys:vs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ts.makeRotationFromQuaternion(e),this.applyMatrix4(Ts),this}rotateX(e){return Ts.makeRotationX(e),this.applyMatrix4(Ts),this}rotateY(e){return Ts.makeRotationY(e),this.applyMatrix4(Ts),this}rotateZ(e){return Ts.makeRotationZ(e),this.applyMatrix4(Ts),this}translate(e,t,n){return Ts.makeTranslation(e,t,n),this.applyMatrix4(Ts),this}scale(e,t,n){return Ts.makeScale(e,t,n),this.applyMatrix4(Ts),this}lookAt(e){return Es.lookAt(e),Es.updateMatrix(),this.applyMatrix4(Es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ec).negate(),this.translate(ec.x,ec.y,ec.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tc.setFromBufferAttribute(n),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,tc.min),ac.addVectors(this.boundingBox.max,tc.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(ac)):(this.boundingBox.expandByPoint(tc.min),this.boundingBox.expandByPoint(tc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(tc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nc.setFromBufferAttribute(n),this.morphTargetsRelative?(ic.addVectors(tc.min,nc.min),ac.addVectors(tc.max,nc.max),tc.expandByPoint(ic),tc.expandByPoint(ac)):(tc.expandByPoint(nc.min),tc.expandByPoint(nc.max))}tc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rc.fromBufferAttribute(a,t),o&&(ec.fromBufferAttribute(e,t),rc.add(ec)),r=Math.max(r,n.distanceToSquared(rc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _s(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _s(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rc.fromBufferAttribute(e,t),rc.normalize(),e.setXYZ(t,rc.x,rc.y,rc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _s(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tr,this.updateRanges=[],this.version=0,this.uuid=br()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=br()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var lc=new W,uc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix4(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyNormalMatrix(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.transformDirection(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ur(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _s(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ur(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Er(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ei(e,this.data.array):Math.round(e*t)}},dc=new W,fc=new W,pc=new G,mc=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dc.subVectors(n,t).cross(fc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(dc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pc.getNormalMatrix(e),r=this.coplanarPoint(dc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hc=0,gc=class extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hc++}),this.uuid=br(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_c=class extends gc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vc,yc=new W,bc=new W,xc=new W,Sc=new U,Cc=new U,wc=new wi,Tc=new W,Ec=new W,el=new W,tl=new U,nl=new U,rl=new U,il=class extends Ea{constructor(e=new _c){if(super(),this.isSprite=!0,this.type=`Sprite`,vc===void 0){vc=new oc;let e=new sc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);vc.setIndex([0,1,2,0,2,3]),vc.setAttribute(`position`,new uc(e,3,0,!1)),vc.setAttribute(`uv`,new uc(e,2,3,!1))}this.geometry=vc,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),bc.setFromMatrixScale(this.matrixWorld),wc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bc.multiplyScalar(-xc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;al(Tc.set(-.5,-.5,0),xc,a,bc,r,i),al(Ec.set(.5,-.5,0),xc,a,bc,r,i),al(el.set(.5,.5,0),xc,a,bc,r,i),tl.set(0,0),nl.set(1,0),rl.set(1,1);let o=e.ray.intersectTriangle(Tc,Ec,el,!1,yc);if(o===null&&(al(Ec.set(-.5,.5,0),xc,a,bc,r,i),nl.set(0,1),(o=e.ray.intersectTriangle(Tc,el,Ec,!1,yc))===null))return;let s=e.ray.origin.distanceTo(yc);s<e.near||s>e.far||t.push({distance:s,point:yc.clone(),uv:wo.getInterpolation(yc,Tc,Ec,el,tl,nl,rl,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function al(e,t,n,r,i,a){Sc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Cc.copy(Sc):(Cc.x=a*Sc.x-i*Sc.y,Cc.y=i*Sc.x+a*Sc.y),e.copy(t),e.x+=Cc.x,e.y+=Cc.y,e.applyMatrix4(wc)}var ol=new W,sl=new W,cl=new W,ll=new W,ul=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ol)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ol.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ol.copy(this.origin).addScaledVector(this.direction,t),ol.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sl.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(sl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=ll.dot(this.direction),s=-ll.dot(cl),c=ll.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sl).addScaledVector(cl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ol.subVectors(e.center,this.origin);let n=ol.dot(this.direction),r=ol.dot(ol)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ol)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,I=M-ee*N,L=ae*ie-I*re,oe=te*I-ne*ae,se=re*ne-ie*te;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=F*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dl=class extends gc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fl=new wi,pl=new ul,ml=new Cs,hl=new W,gl=new W,_l=new W,vl=new W,yl=new W,bl=new W,xl=new W,Sl=new U,Cl=new U,wl=new U,Tl=new yi,El=new yi,eu=new W,tu=new W,nu=class extends Ea{constructor(e=new oc,t=new dl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){El.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Tl.fromBufferAttribute(a[e],t),o?El.addScaledVector(Tl,r):El.addScaledVector(Tl.sub(n),r))}n.add(El)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(i),pl.copy(e.ray).recast(e.near),ml.containsPoint(pl.origin)===!1&&(pl.intersectSphere(ml,hl)===null||pl.origin.distanceToSquared(hl)>(e.far-e.near)**2)||(fl.copy(i).invert(),pl.copy(e.ray).applyMatrix4(fl),(n.boundingBox===null||pl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=iu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=iu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=iu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=iu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ru(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tu.copy(s),tu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tu);return c<n.near||c>n.far?null:{distance:c,point:tu.clone(),object:e}}function iu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gl),e.getVertexAttribute(`position`,c,_l),e.getVertexAttribute(`position`,l,vl);let u=ru(e,t,n,r,gl,_l,vl,eu);if(u){let t=new W;wo.getBarycoord(eu,gl,_l,vl,t),i&&(e.getVertexAttribute(`uv`,s,Sl),e.getVertexAttribute(`uv`,c,Cl),e.getVertexAttribute(`uv`,l,wl),u.uv=new U().addScaledVector(Sl,t.x).addScaledVector(Cl,t.y).addScaledVector(wl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Sl),e.getVertexAttribute(`uv1`,c,Cl),e.getVertexAttribute(`uv1`,l,wl),u.uv1=new U().addScaledVector(Sl,t.x).addScaledVector(Cl,t.y).addScaledVector(wl,t.z)),o&&(e.getVertexAttribute(`normal`,s,yl),e.getVertexAttribute(`normal`,c,bl),e.getVertexAttribute(`normal`,l,xl),u.normal=new W().addScaledVector(yl,t.x).addScaledVector(bl,t.y).addScaledVector(xl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};wo.getNormal(gl,_l,vl,n.normal),u.face=n,u.barycoord=t}return u}var au=class extends vi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=L,l=L,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=class extends _s{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},su=new wi,cu=new wi,lu=[],uu=new To,du=new wi,fu=new nu,pu=new Cs,mu=class extends nu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ou(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,du)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new To),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,su),uu.copy(e.boundingBox).applyMatrix4(su),this.boundingBox.union(uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,su),pu.copy(e.boundingSphere).applyMatrix4(su),this.boundingSphere.union(pu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fu.geometry=this.geometry,fu.material=this.material,fu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(n),e.ray.intersectsSphere(pu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,su),cu.multiplyMatrices(n,su),fu.matrixWorld=cu,fu.raycast(e,lu);for(let e=0,n=lu.length;e<n;e++){let n=lu[e];n.instanceId=i,n.object=this,t.push(n)}lu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ou(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new au(new Float32Array(r*this.count),r,this.count,R,_e));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hu=new Cs,gu=new U(.5,.5),_u=new W,vu=class{constructor(e=new mc,t=new mc,n=new mc,r=new mc,i=new mc,a=new mc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ir,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hu)}intersectsSprite(e){return hu.center.set(0,0,0),hu.radius=.7071067811865476+gu.distanceTo(e.center),hu.applyMatrix4(e.matrixWorld),this.intersectsSphere(hu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_u.x=r.normal.x>0?e.max.x:e.min.x,_u.y=r.normal.y>0?e.max.y:e.min.y,_u.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_u)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new wi,bu=class e{constructor(){this.coordinateSystem=ir,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vu),n[e].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xu=class extends gc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Su=new wi,Cu=new ul,wu=new Cs,Tu=new W,Eu=class extends Ea{constructor(e=new oc,t=new xu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wu.copy(n.boundingSphere),wu.applyMatrix4(r),wu.radius+=i,e.ray.intersectsSphere(wu)===!1)return;Su.copy(r).invert(),Cu.copy(e.ray).applyMatrix4(Su);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tu.fromBufferAttribute(l,n),ed(Tu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tu.fromBufferAttribute(l,a),ed(Tu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ed(e,t,n,r,i,a,o){let s=Cu.distanceSqToPoint(e);if(s<n){let n=new W;Cu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var td=class extends vi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nd=class extends vi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rd=class extends vi{constructor(e,t,n=ge,r,i,a,o=L,s=L,c,l=et,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},id=class extends rd{constructor(e,t=ge,n=301,r,i,a=L,o=L,s,c=et){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ad=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},od=class e extends oc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sd=class e extends oc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cd=class e extends oc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ld=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new wi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(xr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(xr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ud=class extends ld{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dd=class extends ud{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function fd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var pd=new W,md=new W,hd=new fd,gd=new fd,_d=new fd,vd=class extends ld{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(md.subVectors(r[0],r[1]).add(r[0]),c=md);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(pd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=pd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),hd.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),gd.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),_d.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(hd.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),gd.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),_d.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(hd.calc(s),gd.calc(s),_d.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function bd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function xd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Sd=class extends ld{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xd(e,r.x,i.x,a.x,o.x),xd(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cd=class extends ld{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xd(e,r.x,i.x,a.x,o.x),xd(e,r.y,i.y,a.y,o.y),xd(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wd=class extends ld{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Td=class extends ld{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ed=class extends ld{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(bd(e,r.x,i.x,a.x),bd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ef=class extends ld{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(bd(e,r.x,i.x,a.x),bd(e,r.y,i.y,a.y),bd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends ld{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(yd(o,s.x,c.x,l.x,u.x),yd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},nf=Object.freeze({__proto__:null,ArcCurve:dd,CatmullRomCurve3:vd,CubicBezierCurve:Sd,CubicBezierCurve3:Cd,EllipseCurve:ud,LineCurve:wd,LineCurve3:Td,QuadraticBezierCurve:Ed,QuadraticBezierCurve3:ef,SplineCurve:tf}),rf=class extends ld{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new nf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new nf[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},af=class extends rf{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wd(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ed(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Sd(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new tf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ud(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},of=class extends af{constructor(e){super(e),this.uuid=br(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new af().fromJSON(n))}return this}};function sf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=cf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=hf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return uf(a,o,n,s,c,l,0),o}function cf(e,t,n,r,i){let a;if(i===fp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=lp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=lp(i/r|0,e[i],e[i+1],a);return a&&tp(a,a.next)&&(up(a),a=a.next),a}function lf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(tp(n,n.next)||ep(n.prev,n,n.next)===0)){if(up(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function uf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&bf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ff(e,r,i,a):df(e))t.push(c.i,e.i,l.i),up(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=pf(lf(e),t),uf(e,t,n,r,i,a,2)):o===2&&mf(e,t,n,r,i,a):uf(lf(e),t,n,r,i,a,1);break}}}function df(e){let t=e.prev,n=e,r=e.next;if(ep(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Tf(i,s,a,c,o,l,m.x,m.y)&&ep(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ff(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ep(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Sf(p,m,t,n,r),v=Sf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Tf(s,u,c,d,l,f,y.x,y.y)&&ep(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Tf(s,u,c,d,l,f,b.x,b.y)&&ep(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Tf(s,u,c,d,l,f,y.x,y.y)&&ep(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Tf(s,u,c,d,l,f,b.x,b.y)&&ep(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!tp(r,i)&&np(r,n,n.next,i)&&op(r,i)&&op(i,r)&&(t.push(r.i,n.i,i.i),up(n),up(n.next),n=e=i),n=n.next}while(n!==e);return lf(n)}function mf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ef(o,e)){let s=cp(o,e);o=lf(o,o.next),s=lf(s,s.next),uf(o,t,n,r,i,a,0),uf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function hf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=cf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Cf(o))}i.sort(gf);for(let e=0;e<i.length;e++)n=_f(i[e],n);return n}function gf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _f(e,t){let n=vf(e,t);if(!n)return t;let r=cp(n,e);return lf(r,r.next),lf(n,n.next)}function vf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(tp(e,n))return n;do{if(tp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&wf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);op(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function yf(e,t){return ep(e.prev,e,t.prev)<0&&ep(t.next,e,e.next)<0}function bf(e,t,n,r){let i=e;do i.z===0&&(i.z=Sf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,xf(i)}function xf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Sf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Cf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function wf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Tf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&wf(e,t,n,r,i,a,o,s)}function Ef(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ap(e,t)&&(op(e,t)&&op(t,e)&&sp(e,t)&&(ep(e.prev,e,t.prev)||ep(e,t.prev,t))||tp(e,t)&&ep(e.prev,e,e.next)>0&&ep(t.prev,t,t.next)>0)}function ep(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function tp(e,t){return e.x===t.x&&e.y===t.y}function np(e,t,n,r){let i=ip(ep(e,t,n)),a=ip(ep(e,t,r)),o=ip(ep(n,r,e)),s=ip(ep(n,r,t));return!!(i!==a&&o!==s||i===0&&rp(e,n,t)||a===0&&rp(e,r,t)||o===0&&rp(n,e,r)||s===0&&rp(n,t,r))}function rp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ip(e){return e>0?1:e<0?-1:0}function ap(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&np(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function op(e,t){return ep(e.prev,e,e.next)<0?ep(e,t,e.next)>=0&&ep(e,e.prev,t)>=0:ep(e,t,e.prev)<0||ep(e,e.next,t)<0}function sp(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function cp(e,t){let n=dp(e.i,e.x,e.y),r=dp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function lp(e,t,n,r){let i=dp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function up(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function dp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var pp=class{static triangulate(e,t,n=2){return sf(e,t,n)}},mp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];hp(e),gp(n,e);let a=e.length;t.forEach(hp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,gp(n,t[e]);let o=pp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function hp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function gp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _p=class e extends oc{constructor(e=new of([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new q(r,3)),this.setAttribute(`uv`,new q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;mp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];mp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=mp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=mp.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new nf[i.type]().fromJSON(i)),new e(r,t.options)}},vp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function yp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var bp=class e extends cd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xp=class e extends oc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sp=class e extends oc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Cp=class e extends oc{constructor(e=new of([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;mp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];mp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=mp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return wp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function wp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Tp=class e extends oc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ep=class e extends oc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function em(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nm(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tm(e){let t={};for(let n=0;n<e.length;n++){let r=em(e[n]);for(let e in r)t[e]=r[e]}return t}function nm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function im(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ci.workingColorSpace}var am={clone:em,merge:tm},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cm=class extends gc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=em(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new wi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lm=class extends cm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},um=class extends gc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dm=class extends gc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=xn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fm=class extends gc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gm=class extends hm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vn,endingEnd:vn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yn:i=e,o=2*t-n;break;case bn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yn:a=e,s=2*n-t;break;case bn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_m=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ym=class extends hm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sm(n,t,g,y,r);i[p]=bm(x,o,_,b,m)}return i}};function bm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pm(t,this.TimeBufferType),this.values=pm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pm(e.times,Array),values:pm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mm(e.settings)&&(n.settings={inTangents:pm(e.settings.inTangents,Array),outTangents:pm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ym(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mn:t=this.InterpolantFactoryMethodDiscrete;break;case hn:t=this.InterpolantFactoryMethodLinear;break;case gn:t=this.InterpolantFactoryMethodSmooth;break;case _n:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return hn;case this.InterpolantFactoryMethodSmooth:return gn;case this.InterpolantFactoryMethodBezier:return _n}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mm(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mm(this.settings)&&(Tm(this.settings.inTangents,e),Tm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&or(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cm.prototype.ValueTypeName=``,Cm.prototype.TimeBufferType=Float32Array,Cm.prototype.ValueBufferType=Float32Array,Cm.prototype.DefaultInterpolation=hn;var Em=class extends Cm{constructor(e,t,n){super(e,t,n)}};Em.prototype.ValueTypeName=`bool`,Em.prototype.ValueBufferType=Array,Em.prototype.DefaultInterpolation=mn,Em.prototype.InterpolantFactoryMethodLinear=void 0,Em.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}};eh.prototype.ValueTypeName=`color`;var th=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}};th.prototype.ValueTypeName=`number`;var nh=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ni.slerpFlat(i,0,a,c-o,a,c,s);return i}},rh=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};rh.prototype.ValueTypeName=`quaternion`,rh.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Cm{constructor(e,t,n){super(e,t,n)}};ih.prototype.ValueTypeName=`string`,ih.prototype.ValueBufferType=Array,ih.prototype.DefaultInterpolation=mn,ih.prototype.InterpolantFactoryMethodLinear=void 0,ih.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}};ah.prototype.ValueTypeName=`vector`;var oh=class extends Ea{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sh=class extends oh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ea.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new wi,lh=new W,uh=new W,dh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=de,this.map=null,this.mapPass=null,this.matrix=new wi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vu,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new yi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fh=new W,ph=new ni,mh=new W,hh=class extends Ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new wi,this.projectionMatrix=new wi,this.projectionMatrixInverse=new wi,this.coordinateSystem=ir,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fh,ph,mh),mh.x===1&&mh.y===1&&mh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fh,ph,mh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fh,ph,mh),mh.x===1&&mh.y===1&&mh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fh,ph,mh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gh=new W,_h=new U,vh=new U,yh=class extends hh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gh.x,gh.y).multiplyScalar(-e/gh.z),gh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gh.x,gh.y).multiplyScalar(-e/gh.z)}getViewSize(e,t){return this.getViewBounds(e,_h,vh),t.subVectors(vh,_h)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bh=class extends hh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xh=class extends dh{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sh=class extends oh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ea.DEFAULT_UP),this.updateMatrix(),this.target=new Ea,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ch=class extends oc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},wh=class extends sc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Th=-90,Eh=1,eg=class extends Ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yh(Th,Eh,e,t);r.layers=this.layers,this.add(r);let i=new yh(Th,Eh,e,t);i.layers=this.layers,this.add(i);let a=new yh(Th,Eh,e,t);a.layers=this.layers,this.add(a);let o=new yh(Th,Eh,e,t);o.layers=this.layers,this.add(o);let s=new yh(Th,Eh,e,t);s.layers=this.layers,this.add(s);let c=new yh(Th,Eh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tg=class extends yh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ng=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=rg.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rg(){this._document.hidden===!1&&this.reset()}var ig=RegExp(`[\\[\\]\\.:\\/]`,`g`),ag=`[^\\[\\]\\.:\\/]`,og=`((?:WC+[\\/:])*)`.replace(`WC`,ag),sg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ag),cg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ag),lg=RegExp(`^`+og+`([^\\[\\]:\\/]+)?`+sg+cg+`$`),ug=[`material`,`materials`,`bones`,`map`],dg=[`__proto__`,`constructor`,`prototype`],fg=class{constructor(e,t,n){let r=n||pg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ig,``)}static parseTrackName(e){let t=lg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ug.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(dg.includes(r)||dg.includes(n.objectIndex)||dg.includes(i)||dg.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pg.Composite=fg,pg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pg.prototype.GetterByBindingType=[pg.prototype._getValue_direct,pg.prototype._getValue_array,pg.prototype._getValue_arrayElement,pg.prototype._getValue_toArray],pg.prototype.SetterByBindingTypeAndVersioning=[[pg.prototype._setValue_direct,pg.prototype._setValue_direct_setNeedsUpdate,pg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pg.prototype._setValue_array,pg.prototype._setValue_array_setNeedsUpdate,pg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pg.prototype._setValue_arrayElement,pg.prototype._setValue_arrayElement_setNeedsUpdate,pg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pg.prototype._setValue_fromArray,pg.prototype._setValue_fromArray_setNeedsUpdate,pg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mg=new wi,hg=class{constructor(e,t,n=0,r=1/0){this.ray=new ul(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return mg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mg),this}intersectObject(e,t=!0,n=[]){return _g(e,this,n,t),n.sort(gg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)_g(e[r],this,n,t);return n.sort(gg),n}};function gg(e,t){return e.distance-t.distance}function _g(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)_g(r[e],t,n,!0)}}var vg=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=xr(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(xr(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var yg=class extends hr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bg(e,t,n,r){let i=xg(r);switch(n){case we:return e*t;case R:case nt:return e*t/i.components*i.byteLength;case rt:case it:return e*t*2/i.components*i.byteLength;case Te:return e*t*3/i.components*i.byteLength;case Ee:case at:return e*t*4/i.components*i.byteLength;case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lt:case dt:return Math.max(e,16)*Math.max(t,8)/4;case B:case ut:return Math.max(e,8)*Math.max(t,8)/2;case ft:case pt:case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mt:case _t:case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case en:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case an:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case on:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sn:case cn:case ln:return Math.ceil(e/4)*Math.ceil(t/4)*16;case un:case dn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fn:case pn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xg(e){switch(e){case de:case fe:return{byteLength:1,components:1};case me:case pe:case ve:return{byteLength:2,components:1};case ye:case be:return{byteLength:2,components:4};case ge:case he:case _e:return{byteLength:4,components:1};case Se:case Ce:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var wg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Tg=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new td(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new od(5,5,5),i=new cm({name:`CubemapFromEquirect`,uniforms:em(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ce),new eg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Eg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eg(1,10,null),this._boxMesh=new nu(new od(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function e_(e,t,n){return new Tg(e,{minFilter:ue,generateMipmaps:t,type:ve,colorSpace:wn,depthBuffer:n})}function t_(e,t,n){return new cm({name:e,uniforms:t,vertexShader:wg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function n_(e){return t_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function r_(e){return t_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i_=256,a_=256,o_=512,s_=class{constructor(e){this._cubeMapGenerator=new Eg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(wr(6/i),16),i_),o=Math.min(2*a,a_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=e_(a,!1,!1),n.texture.minFilter=ce);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wr(n),a_),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=e_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c_(){return t_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},l_={basic:{uniforms:tm([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:wg.meshbasic_vert,fragmentShader:wg.meshbasic_frag},lambert:{uniforms:tm([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:wg.meshlambert_vert,fragmentShader:wg.meshlambert_frag},phong:{uniforms:tm([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wg.meshphong_vert,fragmentShader:wg.meshphong_frag},standard:{uniforms:tm([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wg.meshphysical_vert,fragmentShader:wg.meshphysical_frag},toon:{uniforms:tm([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:wg.meshtoon_vert,fragmentShader:wg.meshtoon_frag},matcap:{uniforms:tm([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:wg.meshmatcap_vert,fragmentShader:wg.meshmatcap_frag},points:{uniforms:tm([J.points,J.fog]),vertexShader:wg.points_vert,fragmentShader:wg.points_frag},dashed:{uniforms:tm([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wg.linedashed_vert,fragmentShader:wg.linedashed_frag},depth:{uniforms:tm([J.common,J.displacementmap]),vertexShader:wg.depth_vert,fragmentShader:wg.depth_frag},normal:{uniforms:tm([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:wg.meshnormal_vert,fragmentShader:wg.meshnormal_frag},sprite:{uniforms:tm([J.sprite,J.fog]),vertexShader:wg.sprite_vert,fragmentShader:wg.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wg.background_vert,fragmentShader:wg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:wg.backgroundCube_vert,fragmentShader:wg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wg.cube_vert,fragmentShader:wg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wg.equirect_vert,fragmentShader:wg.equirect_frag},distance:{uniforms:tm([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wg.distance_vert,fragmentShader:wg.distance_frag},shadow:{uniforms:tm([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:wg.shadow_vert,fragmentShader:wg.shadow_frag}};l_.physical={uniforms:tm([l_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:wg.meshphysical_vert,fragmentShader:wg.meshphysical_frag};var u_={r:0,b:0,g:0},d_=new wi,f_=new G;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new s_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(u_,im(e)),n.buffers.color.setClear(u_.r,u_.g,u_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nu(new od(1,1,1),new cm({name:`BackgroundCubeMaterial`,uniforms:em(l_.backgroundCube.uniforms),vertexShader:l_.backgroundCube.vertexShader,fragmentShader:l_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f_),l.material.toneMapped=ci.getTransfer(i.colorSpace)!==En,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nu(new xp(2,2),new cm({name:`BackgroundMaterial`,uniforms:em(l_.background.uniforms),vertexShader:l_.background.vertexShader,fragmentShader:l_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ci.getTransfer(i.colorSpace)!==En,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function h_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function __(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mc,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var v_=256,y_=3,b_=20,x_=256,S_=16,C_=3,w_=new W,T_=new K,E_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T_));let h=new eg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v_,wr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e_(e,!1,!1),n=Math.log2(e)-y_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function e1(){return t_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return t_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n1(){return t_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function r1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Tg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ys:vs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function c1(e,t,n){let r=new WeakMap,i=new yi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Si(h,p,m,u);g.type=_e,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d1(e,t,n,r,i,a){let o=new xi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new oc;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new lm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new nu(u,d),p=new bh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new xi(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}),c=new xi(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rd(t,n),a===!0&&(l.format=tt,l.type=xe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ci.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f1=new vi,p1=new rd(1,1),m1=new id(1),h1=new Si,g1=new Ci,_1=new td,v1=[],y1=[],b1=new Float32Array(16),x1=new Float32Array(9),S1=new Float32Array(4);function C1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=v1[i];if(a===void 0&&(a=new Float32Array(i),v1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function w1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function T1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function E1(e,t){let n=y1[t];n===void 0&&(n=new Int32Array(t),y1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2fv(this.addr,t),T1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(w1(n,t))return;e.uniform3fv(this.addr,t),T1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4fv(this.addr,t),T1(n,t)}}function i0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;S1.set(r),e.uniformMatrix2fv(this.addr,!1,S1),T1(n,r)}}function a0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;x1.set(r),e.uniformMatrix3fv(this.addr,!1,x1),T1(n,r)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;b1.set(r),e.uniformMatrix4fv(this.addr,!1,b1),T1(n,r)}}function s0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2iv(this.addr,t),T1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3iv(this.addr,t),T1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4iv(this.addr,t),T1(n,t)}}function d0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2uiv(this.addr,t),T1(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3uiv(this.addr,t),T1(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4uiv(this.addr,t),T1(n,t)}}function h0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1,n.setTexture2D(t||a,i)}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g1,i)}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1,n.setTextureCube(t||a,i)}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h1,i)}function b0(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return r0;case 35674:return i0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return s0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}function x0(e,t){e.uniform1fv(this.addr,t)}function S0(e,t){let n=C1(t,this.size,2);e.uniform2fv(this.addr,n)}function C0(e,t){let n=C1(t,this.size,3);e.uniform3fv(this.addr,n)}function w0(e,t){let n=C1(t,this.size,4);e.uniform4fv(this.addr,n)}function T0(e,t){let n=C1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E0(e,t){let n=C1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ev(e,t){let n=C1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tv(e,t){e.uniform1iv(this.addr,t)}function nv(e,t){e.uniform2iv(this.addr,t)}function rv(e,t){e.uniform3iv(this.addr,t)}function iv(e,t){e.uniform4iv(this.addr,t)}function av(e,t){e.uniform1uiv(this.addr,t)}function ov(e,t){e.uniform2uiv(this.addr,t)}function sv(e,t){e.uniform3uiv(this.addr,t)}function cv(e,t){e.uniform4uiv(this.addr,t)}function lv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function uv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g1,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h1,a[e])}function pv(e){switch(e){case 5126:return x0;case 35664:return S0;case 35665:return C0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return rv;case 35669:case 35673:return iv;case 5125:return av;case 36294:return ov;case 36295:return sv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var mv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b0(t.type)}},hv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},gv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_v=/(\w+)(\])?(\[|\.)?/g;function vv(e,t){e.seq.push(t),e.map[t.id]=t}function yv(e,t,n){let r=e.name,i=r.length;for(_v.lastIndex=0;;){let a=_v.exec(r),o=_v.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vv(n,l===void 0?new mv(s,e,t):new hv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gv(s),vv(n,e)),n=e}}}var bv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sv=37297,Cv=0;function wv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tv=new G;function Ev(e){ci._getMatrix(Tv,ci.workingColorSpace,e);let t=`mat3( ${Tv.elements.map(e=>e.toFixed(4))} )`;switch(ci.getTransfer(e)){case Tn:return[t,`LinearTransferOETF`];case En:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wv(e.getShaderSource(t),r)}return i}var ty={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ny=new W;function ry(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ay(e){return e!==``}function oy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ly(e){return e.replace(cy,uy)}function uy(e,t){let n=wg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ly(n)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fy(e){return e.replace(dy,py)}function py(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function my(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var hy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gy={302:`ENVMAP_MODE_REFRACTION`},_y={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_y[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ay).join(`
`),p=ry(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ay).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ay).join(`
`)).length>0&&(g+=`
`)):(h=[my(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ay).join(`
`),g=[my(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ty[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wg.colorspace_pars_fragment,function(e,t){let n=Ev(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ci.getLuminanceCoefficients(ny),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ny.x.toFixed(4)}, ${ny.y.toFixed(4)}, ${ny.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ay).join(`
`)),o=ly(o),o=oy(o,n),o=sy(o,n),s=ly(s),s=oy(s,n),s=sy(s,n),o=fy(o),s=fy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xv(i,i.VERTEX_SHADER,v),x=xv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ey(i,b,`vertex`),n=ey(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bv(i,m),w=iy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yy=0,by=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xy(e),t.set(e,n)),n}},xy=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function Sy(e,t,n,r,i,a){let o=new ca,s=new by,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,R=ge&&!!i.transmissionMap,nt=ge&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ci.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:R,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:R&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&ci.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ci.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l_[t];n=am.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Cy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ey(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wy),r.length>1&&r.sort(t||Ty),i.length>1&&i.sort(t||Ty)}}}function e2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ey,e.set(t,[i])):n>=r.length?(i=new Ey,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function n2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var r2=0;function i2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a2(e){let t=new t2,n=n2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new wi,o=new wi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o2(e){let t=new a2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o2(e),t.set(n,[a])):r>=i.length?(a=new o2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],d2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],f2=new wi,p2=new W,m2=new W;function h2(e,t,n){let r=new vu,i=new U,a=new U,o=new yi,s=new dm,c=new fm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new cm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:c2,fragmentShader:l2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new oc;m.setAttribute(`position`,new _s(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new nu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xi(i.x,i.y,{format:rt,type:ve,minFilter:ce,magFilter:ce,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rd(i.x,i.y,_e),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=et,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L}else l.isPointLight?(d.map=new Tg(i.x),d.map.depthTexture=new id(i.x,ge)):(d.map=new xi(i.x,i.y),d.map.depthTexture=new rd(i.x,i.y,ge)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=et,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ce,d.map.depthTexture.magFilter=ce):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p2.setFromMatrixPosition(l.matrixWorld),e.position.copy(p2),m2.copy(e.position),m2.add(u2[t]),e.up.copy(d2[t]),e.lookAt(m2),e.updateMatrixWorld(),n.makeTranslation(-p2.x,-p2.y,-p2.z),f2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(f2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xi(i.x,i.y,{format:rt,type:ve}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g2(e,t){let n=new function(){let t=!1,n=new yi,r=null,i=new yi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new yi().fromArray(ee),ne=new yi().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):sr(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tn:ci.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[ie]:e.REPEAT,[ae]:e.CLAMP_TO_EDGE,[I]:e.MIRRORED_REPEAT},re={[L]:e.NEAREST,[oe]:e.NEAREST_MIPMAP_NEAREST,[se]:e.NEAREST_MIPMAP_LINEAR,[ce]:e.LINEAR,[le]:e.LINEAR_MIPMAP_NEAREST,[ue]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=L,s=s!==1003&&s!==1006&&a.mipmaps.length>0?oe:L),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ci.getPrimaries(ci.workingColorSpace),r=o.colorSpace===``?null:ci.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Te(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===tt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&he(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=bg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=bg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ci.getPrimaries(ci.workingColorSpace),r=o.colorSpace===``?null:ci.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===tt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ci.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function v2(e,t){return{convert:function(n,r=``){let i,a=ci.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,x2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cm({vertexShader:y2,fragmentShader:b2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nu(new xp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S2=class extends hr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new yh;T.viewport=new yi;let E=new yh;E.viewport=new yi;let D=[T,E],O=new tg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new no,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new no,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new no,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tt:et,a=_.stencil?xe:ge);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xi(d.textureWidth,d.textureHeight,{format:Ee,type:de,depthTexture:new rd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xi(f.framebufferWidth,f.framebufferHeight,{format:Ee,type:de,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,te=new Sg;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new yh,o.layers.enable(n),o.viewport=new yi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ad,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},C2=new wi,w2=new G;w2.set(-1,0,0,0,1,0,0,0,1);function T2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,im(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t4=null;function n4(){return t4===null&&(t4=new au(e4,16,16,rt,ve),t4.name=`DFG_LUT`,t4.minFilter=ce,t4.magFilter=ce,t4.wrapS=ae,t4.wrapT=ae,t4.generateMipmaps=!1,t4.needsUpdate=!0),t4}var r4=class{constructor(e={}){let{canvas:t=cr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=de}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([at,it,nt]),g=new Set([de,ge,me,xe,ye,be]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Cn;let j=0,M=0,N=null,P=-1,ee=null,F=new yi,te=new yi,ne=null,re=new K(0),ie=0,ae=t.width,I=t.height,L=1,oe=null,se=null,ce=new yi(0,0,ae,I),le=new yi(0,0,ae,I),fe=!1,pe=new vu,he=new bu,_e=!1,Se=!1,Ce=new wi,we=new W,Te=new yi,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return N===null?L:1}let R=n;function rt(e,n){return t.getContext(e,n)}let ot,st,z,ct,B,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nn,!1),t.addEventListener(`webglcontextrestored`,rn,!1),t.addEventListener(`webglcontextcreationerror`,an,!1),R===null){let t=`webgl2`;if((R=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}en()}catch(e){throw t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),H(`WebGLRenderer: `+e.message),e}function en(){ot=new i1(R),ot.init(),wt=new v2(R,ot),st=new g_(R,ot,e,wt),z=new g2(R,ot),st.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),ct=new s1(R),B=new Cy,lt=new _2(R,ot,z,B,st,wt,ct),ut=new r1(T),dt=new Cg(R),Tt=new m_(R,dt),ft=new a1(R,dt,ct,Tt),pt=new l1(R,ft,dt,Tt,ct),xt=new c1(R,st,lt),vt=new __(B),mt=new Sy(T,ut,ot,st,Tt,vt),ht=new T2(T,B),gt=new e2,_t=new s2(ot),bt=new p_(T,ut,z,pt,p,s),yt=new h2(T,pt,st),Et=new E2(R,ct,st,z),St=new h_(R,ot,ct),Ct=new o1(R,ot,ct),ct.programs=mt.programs,T.capabilities=st,T.extensions=ot,T.properties=B,T.renderLists=gt,T.shadowMap=yt,T.state=z,T.info=ct}m!==1009&&(w=new d1(m,t.width,t.height,o,r,i));let tn=new S2(T,R);this.xr=tn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){tn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(F.copy(ce).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(te.copy(le).multiplyScalar(tt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){z.setScissorTest(fe=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),w!==null&&w.dispose(),bt.dispose(),gt.dispose(),_t.dispose(),lt.dispose(),B.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),Tt.dispose(),Et.dispose(),mt.dispose(),tn.dispose(),tn.removeEventListener(`sessionstart`,ln),tn.removeEventListener(`sessionend`,un),dn.stop()};function nn(e){e.preventDefault(),ur(`WebGLRenderer: Context Lost.`),E=!0}function rn(){ur(`WebGLRenderer: Context Restored.`),E=!1;let e=ct.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;en(),ct.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function an(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Sn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=St;if(c!==null&&(h=dt.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*tt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vn(e,t,r),e.side=0,e.needsUpdate=!0,vn(e,t,r),e.side=2):vn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Se=this.localClippingEnabled,(_e=vt.init(this.clippingPlanes,Se))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new Sg;dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,tn.setAnimationLoop(e),e===null?dn.stop():dn.start()},tn.addEventListener(`sessionstart`,ln),tn.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tn.enabled===!0&&tn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tn.enabled===!0&&tn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tn.cameraAutoUpdate===!0&&tn.updateCamera(t),t=tn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=lt.getTextureUnits(),C.push(x),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):pe.setFromProjectionMatrix(Ce,ir,t.reversedDepth),Se=this.localClippingEnabled,_e=vt.init(this.clippingPlanes,Se),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tn.enabled===!0&&tn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,T.sortObjects)}fn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(et=tn.enabled===!1||tn.isPresenting===!1||tn.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),_e===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);et&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),et&&bt.render(e),pn(b,e,t)}N!==null&&M===0&&(lt.updateMultisampleRenderTarget(N),lt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Tt.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],lt.setTextureUnits(x.state.textureUnits),_e===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Te.z,s,t)}}else a.visible&&b.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(F.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new xi(1,1,{generateMipmaps:!0,type:e?ve:de,minFilter:ue,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ci.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),et&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&vt.setGlobalState(T.clippingPlanes,r),hn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function vn(e,t,n){t.isScene!==!0&&(t=Ee);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=vn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e,t,n,r,i){t.isScene!==!0&&(t=Ee),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ci.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(_e===!0&&(Se===!0||e!==ee)){let t=e===ee&&r.id===P;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?yn(r,t,i,s,h):vn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,we.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,lt),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,lt),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,lt),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,lt)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,lt),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,lt),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,lt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&xt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=n4()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&wn(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}bv.upload(R,bn(v),j,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bv.upload(R,bn(v),j,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Et.update(n,w),Et.bind(n,w)}}return w}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,z.viewport(F),z.scissor(te),z.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(ce).multiplyScalar(L).round(),te.copy(le).multiplyScalar(L).round(),ne=fe;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(F),z.scissor(te),z.setScissorTest(ne),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Tn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await pr(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ci._getDrawingBufferColorSpace(e),t.unpackColorSpace=ci._getUnpackColorSpace()}},i4={type:`change`},a4={type:`start`},o4={type:`end`},s4=new ul,c4=new mc,l4=Math.cos(70*ti.DEG2RAD),u4=new W,d4=2*Math.PI,f4={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},p4=1e-6,m4=class extends yg{constructor(e,t=null){super(e,t),this.state=f4.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:ne.ROTATE,MIDDLE:ne.DOLLY,RIGHT:ne.PAN},this.touches={ONE:re.ROTATE,TWO:re.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new ni,this._lastTargetPosition=new W,this._quat=new ni().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vg,this._sphericalDelta=new vg,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g4.bind(this),this._onPointerDown=h4.bind(this),this._onPointerUp=_4.bind(this),this._onContextMenu=w4.bind(this),this._onMouseWheel=b4.bind(this),this._onKeyDown=x4.bind(this),this._onTouchStart=S4.bind(this),this._onTouchMove=C4.bind(this),this._onMouseDown=v4.bind(this),this._onMouseMove=y4.bind(this),this._interceptControlDown=T4.bind(this),this._interceptControlUp=E4.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=f4.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(i4),this.update(),this.state=f4.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;u4.copy(t).sub(this.target),u4.applyQuaternion(this._quat),this._spherical.setFromVector3(u4),this.autoRotate&&this.state===f4.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=d4:n>Math.PI&&(n-=d4),r<-Math.PI?r+=d4:r>Math.PI&&(r-=d4),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(u4.setFromSpherical(this._spherical),u4.applyQuaternion(this._quatInverse),t.copy(this.target).add(u4),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=u4.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=u4.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(s4.origin.copy(this.object.position),s4.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(s4.direction))<l4?this.object.lookAt(this.target):(c4.setFromNormalAndCoplanarPoint(this.object.up,this.target),s4.intersectPlane(c4,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>p4||8*(1-this._lastQuaternion.dot(this.object.quaternion))>p4||this._lastTargetPosition.distanceToSquared(this.target)>p4?(this.dispatchEvent(i4),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?d4/60/60*this.autoRotateSpeed:d4/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){u4.setFromMatrixColumn(t,0),u4.multiplyScalar(-e),this._panOffset.add(u4)}_panUp(e,t){this.screenSpacePanning===!0?u4.setFromMatrixColumn(t,1):(u4.setFromMatrixColumn(t,0),u4.crossVectors(this.object.up,u4)),u4.multiplyScalar(e),this._panOffset.add(u4)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;u4.copy(r).sub(this.target);let i=u4.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(d4*this._rotateDelta.x/t.clientHeight),this._rotateUp(d4*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(d4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-d4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(d4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-d4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(d4*this._rotateDelta.x/t.clientHeight),this._rotateUp(d4*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function h4(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function g4(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function _4(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(o4),this.state=f4.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function v4(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=f4.DOLLY;break;case ne.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=f4.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=f4.ROTATE}break;case ne.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=f4.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=f4.PAN}break;default:this.state=f4.NONE}this.state!==f4.NONE&&this.dispatchEvent(a4)}function y4(e){switch(this.state){case f4.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case f4.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case f4.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function b4(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===f4.NONE&&(e.preventDefault(),this.dispatchEvent(a4),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(o4))}function x4(e){this.enabled!==!1&&this._handleKeyDown(e)}function S4(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case re.ROTATE:if(this.enableRotate===!1){this.state=f4.NONE;break}this._handleTouchStartRotate(e),this.state=f4.TOUCH_ROTATE;break;case re.PAN:if(this.enablePan===!1){this.state=f4.NONE;break}this._handleTouchStartPan(e),this.state=f4.TOUCH_PAN;break;default:this.state=f4.NONE}break;case 2:switch(this.touches.TWO){case re.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=f4.TOUCH_DOLLY_PAN;break;case re.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=f4.TOUCH_DOLLY_ROTATE;break;default:this.state=f4.NONE}break;default:this.state=f4.NONE}this.state!==f4.NONE&&this.dispatchEvent(a4)}function C4(e){switch(this._trackPointer(e),this.state){case f4.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case f4.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case f4.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case f4.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=f4.NONE}}function w4(e){this.enabled!==!1&&e.preventDefault()}function T4(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function E4(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var e3={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},t3=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},n3=new bh(-1,1,1,-1,0,1),r3=new class extends oc{constructor(){super(),this.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new q([0,2,0,0,2,0],2))}},i3=class{constructor(e){this._mesh=new nu(r3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,n3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},a3=class extends t3{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cm?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=am.clone(e.uniforms),this.material=new cm({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new i3(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},o3=class extends t3{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},s3=class extends t3{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},c3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ve}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new a3(e3),this.copyPass.material.blending=0,this.timer=new ng}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}o3!==void 0&&(r instanceof o3?n=!0:r instanceof s3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},l3=class extends t3{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},u3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},d3=class e extends t3{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(i,a,{type:ve,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new xi(i,a,{type:ve,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new xi(i,a,{type:ve,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=u3;this.highPassUniforms=am.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cm({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=am.clone(e3.uniforms),this.blendMaterial=new cm({uniforms:this.copyUniforms,vertexShader:e3.vertexShader,fragmentShader:e3.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new dl,this._fsQuad=new i3(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new cm({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new cm({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};d3.BlurDirectionX=new U(1,0),d3.BlurDirectionY=new U(0,1);var f3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},p3=class extends t3{constructor(){super(),this.isOutputPass=!0,this.uniforms=am.clone(f3.uniforms),this.material=new lm({name:f3.name,uniforms:this.uniforms,vertexShader:f3.vertexShader,fragmentShader:f3.fragmentShader}),this._fsQuad=new i3(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ci.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},m3=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,h3=`varying vec2 v; uniform highp sampler2D tD; uniform mat4 uTers; uniform vec2 uPx; vec3 yer(vec2 u){ float d=texture2D(tD,u).r; vec4 p=uTers*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }`,g3=class extends t3{constructor(e){super(),this.kam=e,this.ao=new xi(4,4,{depthBuffer:!1});let t={tD:{value:null},uTers:{value:new wi},uPx:{value:new U},uOl:{value:1}};this.q1=new i3(new cm({depthTest:!1,uniforms:t,vertexShader:m3,fragmentShader:`${h3} uniform float uOl;
      void main(){ vec3 p=yer(v); float z=-p.z; if(z>1500.){ gl_FragColor=vec4(1.); return; } vec3 a=yer(v+vec2(uPx.x,0.))-p, b=p-yer(v-vec2(uPx.x,0.)), c=yer(v+vec2(0.,uPx.y))-p, d=p-yer(v-vec2(0.,uPx.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
        float R=clamp(z*.022,2.2,14.), rr=R*uOl/z, w=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), o=0.; rr=min(rr,.12);
        for(int i=0;i<11;i++){ float k=(float(i)+.6)/11.; vec2 h=vec2(cos(w),sin(w))*rr*k; h.x*=uPx.x/uPx.y; w+=2.4; vec3 q=yer(v+h)-p; float l=dot(q,q); o+=max(dot(q,n)-.012*z*.06-.03,0.)/(sqrt(l)+.01)*smoothstep(R*R*2.2,0.,l); }
        gl_FragColor=vec4(clamp(1.-o/11.*2.1,0.,1.)); }`})),this.q2=new i3(new cm({depthTest:!1,uniforms:{...t,tR:{value:null},tA:{value:this.ao.texture},uYar:{value:new U},uSn:{value:new U}},vertexShader:m3,fragmentShader:`${h3} uniform sampler2D tR,tA; uniform vec2 uYar,uSn;
      float L(vec2 u){ float d=texture2D(tD,u).r*2.-1.; return 2.*uSn.x*uSn.y/(uSn.y+uSn.x-d*(uSn.y-uSn.x)); }
      void main(){ float z=L(v), s=0., t=0.; for(int y=-1;y<=2;y++) for(int x=-1;x<=2;x++){ vec2 u=v+(vec2(x,y)-.5)*uYar; float k=exp(-abs(L(u)-z)/(z*.012+.2)); s+=texture2D(tA,u).r*k; t+=k; } float a=t>.01?s/t:1.; a=mix(1.,a,smoothstep(1300.,500.,z)); vec4 c=texture2D(tR,v); float isik=smoothstep(.7,1.6,max(c.r,max(c.g,c.b))); gl_FragColor=vec4(c.rgb*mix(mix(vec3(.02,.05,.08),vec3(1.),a),vec3(1.),isik),1.); }`})),this.u=this.q2.material.uniforms}setSize(e,t){this.ao.setSize(Math.ceil(e/2),Math.ceil(t/2)),this.u.uPx.value.set(1/e,1/t),this.u.uYar.value.set(2/e,2/t)}render(e,t,n){let r=this.kam,i=this.u;i.tD.value=n.depthTexture,i.uTers.value.copy(r.projectionMatrixInverse),i.uOl.value=.5/Math.tan(r.fov*Math.PI/360),i.uSn.value.set(r.near,r.far),i.tR.value=n.texture,e.setRenderTarget(this.ao),this.q1.render(e),e.setRenderTarget(this.renderToScreen?null:t),this.q2.render(e)}},_3=[[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],v3=new Float32Array(72),y3=[];_3.forEach((e,t)=>{for(let e=0;e<4;e++)v3.set([t,e,0],(t*4+e)*3);y3.push(t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3)});var b3={value:new yi(0,0,0,0)},x3={value:new U(0,1)},S3={uGece:{value:0},uGunduz:{value:0},uSaat:{value:0},uKal:{value:1},uSehir:{value:9}},C3=`
attribute vec4 k0,k1,k2,k3,k4,k5,k6,k7,renk; uniform float uT,uMax,uGoz; varying vec4 vRenk; varying float vHayal,vO,vTohum; varying vec3 vYer,vNor;
const ivec4 YUZ[6] = ivec4[6](${_3.map(e=>`ivec4(${e.join(`,`)})`).join(`,`)});
vec3 pN; vec3 parca(bool golge){
  vec3 K[8] = vec3[8](k0.xyz,k1.xyz,k2.xyz,k3.xyz,k4.xyz,k5.xyz,k6.xyz,k7.xyz); ivec4 q = YUZ[int(position.x+.5)]; int c = int(position.y+.5);
  vec3 taban = vec3(k0.w,k1.w,k2.w), a=K[q.x], b=K[q.y], d=K[q.z], e=K[q.w], n=cross(d-a,e-b); float l=length(n); vec3 m=(K[0]+K[2]+K[4]+K[6])*.25;
  pN = l>1e-9 ? n/l : vec3(0.,1.,0.); if(dot(pN,(a+d)*.5-m)<0.) pN=-pN;
  float o=k3.w, s=k4.w>.9999?9.:k4.w, w=max(k5.w*.2,.0002), g=o<0.?1.:clamp((uT-o)/w,0.,1.); g*=clamp((s-uT)/w,0.,1.); g=g*g*(3.-2.*g);
  vO=s<1.5?-2.:o; vHayal=0.; vTohum=fract(sin(dot(taban,vec3(127.1,311.7,74.7)))*43758.5); vRenk=vec4(pow(renk.rgb,vec3(2.2)),floor(renk.a*255.+.5));
  if(!golge && uGoz>.01 && g<=0. && uT<o && s>1.5 && vRenk.a<3.5 && !(o>.6 && taban.y*uMax<.7)){ g=1.; vHayal=1.; }
  vec3 p = c==0?a:c==1?b:c==2?d:e; float en=.25+.75*g; p = taban+(p-taban)*vec3(en,g,en); vYer=p*uMax; vNor=pN; return g<=0. ? vec3(0.,-9.,0.) : p*uMax; }
`;function w3(e){let t=new um({side:2,roughness:.7,metalness:0});t.onBeforeCompile=t=>{Object.assign(t.uniforms,e,S3),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+C3).replace(`#include <beginnormal_vertex>`,`vec3 yer=parca(false); vec3 objectNormal=pN;`).replace(`#include <begin_vertex>`,`vec3 transformed=yer;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vRenk; varying float vHayal,vO,vTohum; varying vec3 vYer,vNor; float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);} float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);} float leke=.5; uniform float uKal,uGoz,uGece,uT,uOde,uRisk,uSec; uniform vec3 uTam,uBek; uniform vec4 uBoya;
      float ele(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715)))); }`).replace(`#include <color_fragment>`,`int tur=int(vRenk.a+.5); vec3 rk=vRenk.rgb; bool su=tur==0&&rk.r<.006&&rk.g>.012; if(su) rk=vec3(.012,.105,.135); float isi=0.;
        if(vHayal>.5 && ele(gl_FragCoord.xy)>.20*uGoz) discard; if(tur==4 && ele(gl_FragCoord.xy+3.)>.5) discard;
        if(uKal>.5 && tur<2) leke=n3(vYer*vec3(.55,.16,.55))*.6+n3(vYer*2.3)*.4; diffuseColor.rgb=rk*(.90+.2*vTohum)*(tur==0?.70+.58*leke:1.);`).replace(`#include <normal_fragment_begin>`,`vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = su?.12:tur==2?.05+.05*vTohum:tur==1?.30+.2*leke:.60+.32*leke;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = tur==2?.80:tur==1?.75:0.;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(3.));`).replace(`#include <emissivemap_fragment>`,`
        if(tur==3) totalEmissiveRadiance += rk*mix(.55,3.2,uGece);
        if(tur==2 && vTohum<.32) totalEmissiveRadiance += mix(vec3(1.,.50,.18),vec3(1.,.72,.42),fract(vTohum*37.))*uGece*(.18+.8*fract(vTohum*91.))*(uKal>.5?.45+.9*n3(vYer*.9):.9); if(tur==2) diffuseColor.rgb=mix(vec3(.20,.36,.44),vec3(.30,.46,.52),vTohum)*mix(1.,.55,uGece);
        if(vHayal>.5){ diffuseColor.rgb=vec3(0.); totalEmissiveRadiance = (uRisk>0. && vO>uRisk ? vec3(1.,.16,.10) : vec3(.10,.48,1.))*1.1; }
        else if(uGoz>.01 && tur!=3 && vO>-1.5){ vec3 st = vO<0. ? vec3(.10,.16,.20) : vO<=uOde ? uTam : uBek; float q=uGoz*(vO<0.?.2:1.);
          if(uSec>.5){ bool demir = rk.r>rk.g*1.8 && rk.r<.4 && rk.b<.12; st = demir ? uBek : vec3(.12,.20,.26); }
          diffuseColor.rgb = mix(diffuseColor.rgb, st*.42, .86*q); totalEmissiveRadiance = mix(totalEmissiveRadiance, st*.16, .85*q); }
        if(uBoya.a>.01 && vHayal<.5){ float q=uBoya.a*(tur==3?.5:1.); diffuseColor.rgb=mix(diffuseColor.rgb,uBoya.rgb*(.25+.6*dot(diffuseColor.rgb,vec3(.34))),.80*q); totalEmissiveRadiance=mix(totalEmissiveRadiance,uBoya.rgb*(.16+.30*uGece),.72*q); }`)};let n=new dm({depthPacking:Sn,side:2});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+C3).replace(`#include <begin_vertex>`,`vec3 transformed=parca(true);`)},[t,n]}function T3(e,t,n,r){let i=e.n,a=new Int16Array(t,0,i*32),o=new Uint8Array(t,i*64,i*4),[s,c]=w3(n),[l]=w3({...n,uGoz:{value:0}}),u=new eo,d=[];for(let t of e.grup){let n=new Ch;n.setIndex(y3),n.setAttribute(`position`,new _s(v3,3)),n.setAttribute(`normal`,new _s(v3,3));let r=new wh(a.subarray(t.bas*32,(t.bas+t.say)*32),32);for(let e=0;e<8;e++)n.setAttribute(`k`+e,new uc(r,4,e*4,!0));n.setAttribute(`renk`,new ou(o.subarray(t.bas*4,(t.bas+t.say)*4),4,!0)),n.instanceCount=t.say,n.boundingSphere=new Cs(new W(0,e.hi*.4,0),e.max*1.25);let i=new nu(n,t.iz?l:s);i.customDepthMaterial=c,i.castShadow=i.receiveShadow=!0,i.say=t.say,u.add(i),t.iz&&(i.matrixAutoUpdate=!1,i.iz=t.iz,d.push(i))}let f=new wi;return u.gez=e=>{for(let t of d){let n=Math.min(95.999,Math.max(0,e*96)),r=Math.floor(n),i=t.iz[r],a=t.iz[r+1];if(t.visible=!!(i||a),!t.visible)continue;let o=n-r,s=i&&a?i.map((e,t)=>e+(a[t]-e)*o):i||a;f.set(s[0],s[2],-s[1],s[9],s[6],s[8],-s[7],s[11],-s[3],-s[5],s[4],-s[10],0,0,0,1),t.matrix.copy(f),t.matrixWorldNeedsUpdate=!0}},u.ayrinti=e=>{for(let t of u.children)t.geometry.instanceCount=t.iz?t.say:Math.max(1,Math.round(t.say*e*(r?.6:1)))},u}var E3=`modulepreload`,e6=function(e){return`/sehir/`+e},t6={},n6={},r6=function(e){return e.pathname.endsWith(`.css`)},i6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=e6(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=r6(i);return i6(t6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?n6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:E3,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete n6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(n6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},o6=async e=>{if(typeof DecompressionStream==`function`)return new Response(new Blob(e).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer();let{gunzipSync:t}=await a6(async()=>{let{gunzipSync:e}=await import(`./fflate.module-DSb7AcPZ.js`);return{gunzipSync:e}},[]);return t(new Uint8Array(await new Blob(e).arrayBuffer())).slice().buffer};async function s6(e,t){let n=[];if(e.body?.getReader&&t){let r=e.body.getReader(),i=+e.headers.get(`content-length`)||21e5,a=0;for(;;){let{done:e,value:o}=await r.read();if(e)break;n.push(o),a+=o.length,t(a/i)}}else n=[await e.arrayBuffer()];let r=await o6(n),i=new DataView(r).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,i))),o=4+i,s=new Uint8Array(r);for(let e of Object.values(a)){let t=e.n,n=new ArrayBuffer(t*68),r=new Int16Array(n,0,t*32),i=new Uint8Array(n,t*64),a=o+t*32,c=o+t*64;for(let e=0;e<32;e++){let n=0;for(let i=0,c=o+e*t,l=a+e*t,u=e;i<t;i++,u+=32)n=n+(s[c+i]|s[l+i]<<8)&65535,r[u]=n}for(let e=0;e<t*32;e+=32)for(let t=e;t<e+3;t++){let e=r[t];r[t+4]+=e,r[t+12]+=e,r[t+16]+=e,r[t+8]+=r[t+4]+r[t+12]-e,r[t+20]+=r[t+4]+r[t+16]-e,r[t+28]+=r[t+12]+r[t+16]-e,r[t+24]+=r[t+4]+r[t+12]+r[t+16]-2*e}for(let e=0;e<4;e++)for(let n=0;n<t;n++)i[n*4+e]=s[c+e*t+n];e.B=n,o+=t*68}return a}function c6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new oc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?_e:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _s(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var u6=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},Y=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},d6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},f6=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(d6(n,r)*(1-o)+d6(n+1,r)*o)*(1-s)+(d6(n,r+1)*(1-o)+d6(n+1,r+1)*o)*s},p6=-6.8,m6={x:-1760,z:-1900,s:3600},h6=[[-260,182],[-150,110],[-78,26],[-20,-50],[39,-117],[98,-235],[150,-322],[201,-414],[230,-540],[262,-676],[345,-900],[429,-1170],[560,-2e3],[560,-5200],[-6e3,-5200],[-6e3,1e3],[-2e3,840],[-1170,728],[-728,650],[-468,559],[-345,480],[-300,420],[-330,345],[-405,300],[-559,195],[-767,52],[-962,-156],[-1131,-429],[-1215,-640],[-1165,-655],[-1062,-470],[-897,-260],[-707,-65],[-507,78],[-351,165]],g6=[[208,234],[185,150],[200,70],[250,-20],[299,-78],[343,-205],[397,-340],[452,-520],[546,-676],[630,-900],[728,-1170],[880,-2e3],[880,-5200],[6e3,-5200],[6e3,2600],[1700,1560],[1170,1290],[840,1095],[690,965],[590,860],[610,760],[620,690],[540,655],[445,610],[404,559],[363,508],[321,456],[280,405],[235,330]],_6=[[-640,420,30,190],[-440,430,14,100],[-480,-40,36,190],[-260,-30,24,120],[-60,-600,34,260],[520,-70,56,170],[800,260,34,280],[-1e3,-760,60,330],[950,-620,74,330],[560,-980,60,260],[40,-1150,66,330],[-1300,250,34,330],[1250,700,40,340],[-500,-1250,70,330]],v6,y6=()=>v6??=b6();function b6(){let e=e=>new vd(e.map(([e,t])=>new W(e,0,t)),!0,`centripetal`).getPoints(e.length*9).slice(0,-1).map(e=>[e.x,e.z]),t=[e(h6),e(g6)],n=new Float32Array(202500),r=m6.s/449,i=[];for(let e of t)for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length];if(Math.max(Math.abs(n[0]),Math.abs(r[0]))>4200&&Math.max(Math.abs(n[1]),Math.abs(r[1]))>4200)continue;let a=r[0]-n[0],o=r[1]-n[1];i.push([n[0],n[1],a,o,1/(a*a+o*o+1e-9)])}let a=e=>t.map(t=>{let n=[];for(let r=0,i=t.length-1;r<t.length;i=r++)t[r][1]>e!=t[i][1]>e&&n.push((t[i][0]-t[r][0])*(e-t[r][1])/(t[i][1]-t[r][1])+t[r][0]);return n}),o=(e,t)=>t.some(t=>{let n=!1;for(let r of t)e<r&&(n=!n);return n}),s=(e,t,n)=>{let r=t-e[0],i=n-e[1],a=(r*e[2]+i*e[3])*e[4];a=a<0?0:a>1?1:a;let o=r-e[2]*a,s=i-e[3]*a;return o*o+s*s},c=Array.from({length:450},(e,t)=>a(m6.z+t*r));for(let e=0;e<450;e+=15)for(let t=0;t<450;t+=15){let a=m6.x+(t+7)*r,l=m6.z+(e+7)*r,u=i.map(e=>Math.sqrt(s(e,a,l))),d=Math.min(...u)+15*r*1.4143,f=i.filter((e,t)=>u[t]<=d);for(let i=e;i<Math.min(450,e+15);i++)for(let e=t;e<Math.min(450,t+15);e++){let t=m6.x+e*r,a=m6.z+i*r,l=1e12;for(let e of f){let n=s(e,t,a);n<l&&(l=n)}n[i*450+e]=Math.sqrt(l)*(o(t,c[i])?1:-1)}}return{kiyi:t,uzak:(e,t)=>{let i=Math.min(448.999,Math.max(0,(e-m6.x)/r)),a=Math.min(448.999,Math.max(0,(t-m6.z)/r)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*450+o;return(n[u]*(1-c)+n[u+1]*c)*(1-l)+(n[u+450]*(1-c)+n[u+450+1]*c)*l},SD:n,N:450}}var x6=(e,t,n)=>{let r=t-e.x,i=n-e.z,a=Math.cos(e.don||0),o=Math.sin(e.don||0);return[r*a-i*o,r*o+i*a]};function S6(e,t){let{kiyi:n,uzak:r,SD:i,N:a}=y6(),o=(e,t)=>{let n=e.D.zemin,r=(t/(Math.PI*2)%1+1)%1*n.dilim,i=Math.floor(r),a=r-i,o=(n.halka-1)*n.dilim;return n.y[o+i%n.dilim]*(1-a)+n.y[o+(i+1)%n.dilim]*a},s=(e,t)=>{let n=r(e,t),i=0;for(let[n,r,a,o]of _6)i+=a*Math.exp(-((e-n)**2+(t-r)**2)/(o*o));return i+=14*f6(e/190,t/190)+5*f6(e/60+9,t/60),-4.4+(i*.95+2)*Y(4,230,n)+3*Y(0,40,n)};for(let t of e)t.y=t.id===`liman`?0:t.serit||t.D.su?.tunel?p6:t.deniz?-4.8:t.id===`baraj`?-2.5:t.kes?36:t.tepe?6:Math.max(1,s(t.x,t.z));for(let t of e)t.pay=Math.min(95,...e.filter(e=>e!==t&&!e.serit&&!e.D.su?.tunel).map(e=>Math.max(18,Math.hypot(e.x-t.x,e.z-t.z)-e.cap-t.cap-8)));let c=e.find(e=>e.id===`baraj`),l=(e,t)=>{if(!c)return 1e9;let[n,r]=x6(c,e,t);return r>60?Math.abs(n+6):1e9},u=new Map,d=(e,t)=>Math.floor(e/64)*512+Math.floor(t/64);for(let t of e)if(!t.serit&&!t.D.su?.tunel){let e=Math.ceil((t.cap+270)/64);for(let n=-e;n<=e;n++)for(let r=-e;r<=e;r++){let e=d(t.x+n*64,t.z+r*64);u.has(e)?u.get(e).push(t):u.set(e,[t])}}let f=(e,t)=>u.get(d(e,t))||[],p=(e,t,n)=>{let r=e.D.zemin,i=Math.hypot(t,n),a=Math.min(r.halka-1,Math.round(i/r.r*(r.halka-1))),o=Math.round((Math.atan2(-n,t)/(Math.PI*2)%1+1)%1*r.dilim)%r.dilim;return r.y[a*r.dilim+o]},m=e.find(e=>e.serit),h=m&&Math.cos(m.don),g=m&&-Math.sin(m.don),_=(e,t)=>[(e-m.x)*h+(t-m.z)*g,-(e-m.x)*g+(t-m.z)*h],v=e=>{let t=Math.abs(e)/240-.433;return p6+240*((e,t,n)=>e+(t-e)*n)(Math.min(.13,.0125+.26*Y(.045,.5,t)),.154,Y(.78,.83,Math.abs(e)/240))},y=(e,t,n=0)=>{let i=s(e,t);if(m){let[n,r]=_(e,t),a=Math.abs(n),o=Y(110,34,Math.abs(r))*Y(400,238,a);a>96&&o>0&&(i+=(v(n)-i)*o)}for(let a of f(e,t)){let s=e-a.x,u=t-a.z,d=Math.hypot(s,u),f=a.D.zemin?.r??a.cap;if(!(d>f+260)){if(a.deniz){let[r,o]=x6(a,e,t);if(d<f&&p(a,r,o)>-2.2){if(n)return a.y-16;i=a.y}else i=a.y-.3+(i-a.y+.3)*Y(f-25,f+a.pay,d)}else if(a.kes){let[n,o]=x6(a,e,t),s=Math.abs(n),c=r(e,t),l=a.y-.45+(i-a.y+.45)*Y(f+5,f+a.pay,d);o>-14&&(l=Math.min(l,1.5+Math.max(0,c-12)*(o>8?.5:3)));let u=o>-12&&o<130?Y(64,92,s):1;if(u<1){let e=Math.min(1.5,-4+Math.max(0,c)*.4);l=e+(l-e)*u}i=l}else{if(a.D.zemin&&n&&d<f-n)return a.y-16;if(a.tepe){let n=a.y+o(a,Math.atan2(-u,s)-(a.don||0))-.45;if(i=n+(i-n)*Y(f,f+(a===c?Math.max(150,a.pay*1.6):a.pay*1.6),d),a===c&&d>f-4){let n=l(e,t);n<60&&(i=Math.min(i,-10+60*Y(14,60,n)))}}else i=a.y-.45+(i-a.y+.45)*Y(f+5,f+a.pay,d)}}}return i},b=(e,t)=>f(e,t).some(n=>{if(!n.deniz)return!1;let[r,i]=x6(n,e,t);return Math.hypot(r,i)<n.cap&&p(n,r,i)>-2.2}),x=(e,t)=>{let n=200;for(let i of m?[m,...f(e,t)]:f(e,t))if(i.serit){let[r,i]=_(e,t);n=Math.min(n,Math.max(Math.abs(r)-224,Math.abs(i)-17))}else{let a=Math.hypot(e-i.x,t-i.z)-i.cap;if(n=Math.min(n,i===c?Math.max(a-95,a<0?-1:0):a),i===c&&a<150&&l(e,t)<46&&(n=-1),i.kes){let[a,o]=x6(i,e,t);o>-25&&o<130&&Math.abs(a)<128&&(n=Math.min(n,r(e,t)<22?10:2))}}return n},S=u6(9),C=1400,w=(e,t)=>Math.hypot((e-60)*.92,t- -90)<C||Math.hypot(e-960,t-1080)<330||Math.hypot(e-1380,t-1010)<400,T=(e,t)=>r(e,t)+90*f6(e/330+3,t/330)+26*f6(e/110,t/110+5),E=(e,t,n)=>{let r=T(e+14,t)-T(e-14,t),i=T(e,t+14)-T(e,t-14),a=Math.hypot(r,i)||1;return n?[r/a,i/a]:[-i/a,r/a]},D=[];for(let e of n){let t=[],n=()=>{t.length>10&&D.push({L:t,w:5.2,k:0,sahil:1}),t=[]};for(let[i,a]of e){let e=i,o=a,s=()=>{let t=r(e+9,o)-r(e-9,o),n=r(e,o+9)-r(e,o-9),i=Math.hypot(t,n)||1;return[t/i,n/i]};for(let t=0;t<6;t++){let[t,n]=s(),i=16-r(e,o);e+=t*i*.7,o+=n*i*.7}if(!w(e,o)||x(e,o)<8||Math.abs(r(e,o)-16)>5){n();continue}let c=t.at(-1);if(!c){t.push([e,o]);continue}let l=Math.hypot(e-c[0],o-c[1]),u=Math.round(l/7);if(l>130)n(),t.push([e,o]);else for(let n=1;n<=u;n++)t.push([c[0]+(e-c[0])*n/u,c[1]+(o-c[1])*n/u])}n()}for(let e of[0,1]){let t=e?84:46,n=new Map,i=(e,t)=>Math.floor(e/24)*4096+Math.floor(t/24),a=(e,t,r,a)=>{let o=Math.ceil(r/24);for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let o=n.get(i(e+s*24,t+c*24));if(o){for(let n of o)if(n[2]!==a&&(n[0]-e)**2+(n[1]-t)**2<r*r)return!0}}return!1},o=(e,t)=>{for(let r of e){let e=i(r[0],r[1]);n.has(e)?n.get(e).push([r[0],r[1],t]):n.set(e,[[r[0],r[1],t]])}},s=(e,t)=>r(e,t)>15&&w(e,t)&&x(e,t)>13;e||D.forEach((e,t)=>o(e.L,t));for(let n=0;n<15e3;n++){let n=60+(S()*2-1)*C*1.12,r=-90+(S()*2-1)*C;if(!s(n,r)||a(n,r,t,-1))continue;let i=D.length,c=[[n,r]];for(let o of[1,-1]){let l=n,u=r,[d,f]=E(l,u,e).map(e=>e*o),p=[];for(let n=0;n<95;n++){let[n,r]=E(l,u,e);n*d+r*f<0&&(n=-n,r=-r),n=d*.45+n*.55,r=f*.45+r*.55;let o=Math.hypot(n,r);if(n/=o,r/=o,l+=n*7,u+=r*7,d=n,f=r,!s(l,u)||a(l,u,t*.5,i))break;p.push([l,u])}o>0?c.push(...p):c.unshift(...p.reverse())}c.length<13||(o(c,i),D.push({L:c,w:(e?2.9:3.3)+(c.length>60&&S()<.5?2.2:0),k:e}))}}for(let t of e)if(!t.tepe&&!t.serit&&!t.deniz){let e=[],n=t.cap+7;for(let i=0;i<=80;i++){let a=i/80*Math.PI*2,o=t.x+Math.cos(a)*n,s=t.z+Math.sin(a)*n;r(o,s)>5?e.push([o,s]):e.length>3?D.push({L:e.splice(0),w:4,cember:1}):e.length=0}e.length>3&&D.push({L:e,w:4,cember:1})}if(m)for(let e of[[[96,-453],[84,-451],[75,-440],[70,-424],[63,-405],[52,-385],[40,-362]],[[502,-301],[516,-296],[530,-288],[545,-276],[560,-262],[578,-246],[598,-232],[620,-220]]])D.push({L:e,w:5.5});let O=2.5,k=Math.ceil(m6.s/O),A=new Uint8Array(k*k),j=(e,t)=>{let n=Math.floor((e-m6.x)/O),r=Math.floor((t-m6.z)/O);return n<0||r<0||n>=k||r>=k?-1:r*k+n},M=(e,t,n,r)=>{let i=Math.ceil(n/O);for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++)if(Math.hypot(a,o)*O<=n){let n=j(e+a*O,t+o*O);n>=0&&(A[n]=r)}};for(let e of D)for(let t=0;t<e.L.length-1;t++)for(let n=0;n<1;n+=.34)M(e.L[t][0]*(1-n)+e.L[t+1][0]*n,e.L[t][1]*(1-n)+e.L[t+1][1]*n,e.w+.6,1);let N=[[-332,372,27],[292,392,27],[-640,470,48],[-330,66,20],[318,130,30]];for(let[e,t,n]of N)M(e,t,n,2);let P=(e,t)=>c&&Math.hypot(e-c.x,t-c.z)<c.cap+100||Math.hypot(e+345,t-440)<62||f6(e/130+40,t/130+7)>.735||r(e,t)<130&&r(e,t)>40&&f6(e/90+11,t/90)>.72,ee=[],F=[];for(let e of D)for(let t of[-1,1]){let n=3+S()*5,i=0,a=0,o=e.L,s=o.slice(1).map((e,t)=>Math.hypot(e[0]-o[t][0],e[1]-o[t][1]));for(;i<s.length;){let c=Math.hypot(o[i][0]-60,o[i][1]- -90),l=c>900?1.75:c>700?1.3:1,u=(8.5+S()*7.5)*l,d=(10+S()*4)*(l>1.5?1.35:1),f=n+u/2,p=i,m=a;for(;p<s.length&&m+s[p]<f;)m+=s[p],p++;if(p>=s.length)break;let h=(f-m)/s[p],g=o[p],_=o[p+1],v=(_[0]-g[0])/s[p],b=(_[1]-g[1])/s[p],C=(e.w+1.8+d/2)*t,w=g[0]+(_[0]-g[0])*h-b*C,T=g[1]+(_[1]-g[1])*h+v*C;for(n+=u+(S()<.12?5:.7);i<p&&a+s[i]<n;)a+=s[i],i++;if(r(w,T)<13||x(w,T)<17)continue;if(P(w,T)){S()<.75&&F.push([w,T,.65+S()*.5]);continue}let E=!1,D=[];for(let e=-2;e<=2&&!E;e++)for(let t=-2;t<=2;t++){let n=e/4*u*.9,r=t/4*d*.9,i=j(w+v*n-b*r,T+b*n+v*r);if(i<0||A[i]){E=!0;break}D.push(i)}if(E){if(S()<.25){let e=j(w,T);e>=0&&!A[e]&&F.push([w,T,.45+S()*.35])}continue}for(let e of D)A[e]=3;let O=Math.exp(-(((w+60)/330)**2+((T+640)/260)**2)),k=w<-290&&T>150,M=k?2+Math.floor(S()*3.2):3+Math.floor(S()*4.2),te=!k&&N.every(([e,t])=>Math.hypot(w-e,T-t)>150)&&x(w,T)>50&&r(w,T)>90&&S()<.03+O*.3,ne=te?34+S()*(30+55*O):M*3.2+1,re=Math.min(y(w,T),y(w+v*u*.5,T+b*u*.5),y(w-v*u*.5,T-b*u*.5),y(w-b*d*.5,T+v*d*.5),y(w+b*d*.5,T-v*d*.5));if(te){let e=Math.max(u,d);ee.push({x:w,z:T,y:re,w:Math.min(e,19),d:Math.min(e,19),h:ne,a:Math.atan2(-b,v),e:t,kule:1})}else ee.push({x:w,z:T,y:re,w:u,d,h:ne+1.2,a:Math.atan2(-b,v),e:t,kule:0,cati:S()<(k?.93:.66)})}}for(let e=0;e<(t?1500:4200);e++){let e=60+(S()*2-1)*C,t=-90+(S()*2-1)*C;if(r(e,t)<8||!P(e,t)||x(e,t)<4&&!(c&&Math.hypot(e-c.x,t-c.z)>c.cap+5&&l(e,t)>40&&Math.hypot(e-c.x,t-c.z)<c.cap+100))continue;let n=j(e,t);n>=0&&!A[n]&&F.push([e,t,.7+S()*.6])}for(let e of D)if(e.sahil)for(let t=1;t<e.L.length-1;t+=2){let[n,i]=e.L[t],[a,o]=e.L[t+1],s=Math.hypot(a-n,o-i)||1;for(let e of[-1,1]){let t=n-(o-i)/s*7.6*e,c=i+(a-n)/s*7.6*e;r(t,c)>6&&r(t,c)<12&&x(t,c)>3&&F.push([t,c,.5+S()*.25])}}let te=[];for(let e=0,n=t?5e3:17e3;e<n;e++){let e=m6.x+40+S()*(m6.s-80),t=m6.z+40+S()*(m6.s-80);r(e,t)<14||w(e,t)||f6(e/95+21,t/95)+.35*f6(e/30,t/30)<.62||x(e,t)<6||te.push([e,t,1+S()*.9])}if(c)for(let e=0;e<(t?700:2200);e++){let e=S()*6.2832,t=c.cap+6+S()**1.3*190,n=c.x+Math.cos(e)*t,i=c.z+Math.sin(e)*t;r(n,i)>12&&l(n,i)>48&&!w(n,i)|t<c.cap+95&&f6(n/34+5,i/34)>.3&&te.push([n,i,1.1+S()*.9])}return{orman:te,icerde:w,denizde:b,kiyi:n,uzak:r,yuk:y,SOK:D,B:ee,agac:F,park:P,SD:i,N:a,bos:x,ANIT:N}}var C6=0,w6=1,T6=2,E6=3,eb=5,tb=new W,nb=(e,t,n,r,i=0)=>{e=e.index?e.toNonIndexed():e;let a=e.attributes.position,o=e.attributes.normal,s=e.attributes.uv,c=a.count,l=new Float32Array(c*3),u=new Float32Array(c),d=new Float32Array(c*3);for(let e=0;e<c;e++){let c=a.getX(e),f=a.getY(e),p=a.getZ(e),m=Math.abs(o.getY(e))>.95;l.set(t,e*3),u[e]=typeof n==`function`?n(f):n,d.set(r===eb?[c,f,r]:m&&r!==E6?[c/1.25,p/.8,r]:i?[s.getX(e)*i,f/(r===E6?2.2:.62),r]:[(Math.abs(o.getX(e))>.7?p:c)/1.25,f/.62,r],e*3)}let f=new oc;return f.setAttribute(`position`,a),f.setAttribute(`normal`,o),f.setAttribute(`color`,new _s(l,3)),f.setAttribute(`isik`,new _s(u,1)),f.setAttribute(`kap`,new _s(d,3)),f},rb=(e,t,n,r,i,a,o,s,c=C6)=>nb(new od(r,i,a).translate(e,t+i/2,n),o,s,c),ib=(e,t,n,r,i,a,o=w6,s=48,c=0,l=0)=>nb(new sd(n,t,r,s,Math.max(1,Math.round(r/4))).translate(c,e+r/2,l),i,a,o,o===E6?s/2:Math.max(6,Math.round((t+n)*3.1416/1.25))),ab=(e,t,n,r,i)=>{let a=Math.cos(t),o=Math.sin(t);return e.map(e=>({g:e,c:a,s:o,x:n,y:r,z:i}))},ob=e=>{let t=0;for(let n of e)t+=(n.g||n).attributes.position.count;let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),s=0;for(let t of e){let e=(t.g||t).attributes,c=e.position.array,l=e.normal.array,u=e.position.count,d=s*3;if(i.set(e.color.array,d),a.set(e.kap.array,d),o.set(e.isik.array,s),t.g)for(let e=0;e<u*3;e+=3)n[d+e]=c[e]*t.c+c[e+2]*t.s+t.x,n[d+e+1]=c[e+1]+t.y,n[d+e+2]=c[e+2]*t.c-c[e]*t.s+t.z,r[d+e]=l[e]*t.c+l[e+2]*t.s,r[d+e+1]=l[e+1],r[d+e+2]=l[e+2]*t.c-l[e]*t.s;else n.set(c,d),r.set(l,d);s+=u}let c=new oc;for(let[e,t,s]of[[`position`,n,3],[`normal`,r,3],[`color`,i,3],[`kap`,a,3],[`isik`,o,1]])c.setAttribute(e,new _s(t,s));return c},sb=(e,t,n)=>{let r=t/2,i=n-r;return e.moveTo(-r,0),e.lineTo(r,0),e.lineTo(r,i),e.absarc(0,i,r,0,Math.PI,!1),e.lineTo(-r,0),e},cb=(e,t,n,r,i=.22,a=.3)=>{let o=sb(new of,e+i*2,t+i);return o.holes.push(sb(new af,e,t)),[nb(new _p(o,{depth:a,bevelEnabled:!1,curveSegments:7}).translate(0,0,-.08),n,.5,C6),nb(new Cp(sb(new of,e,t),7).translate(0,0,.03),[.028,.04,.05],r,eb),rb(0,-.22,a*.5,e+i*2.6,.24,a+.24,n,.5)]},lb=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)).flat(),ub=(e,t,n,r)=>ab(e,Math.PI/2-t,Math.cos(t)*n,r,Math.sin(t)*n),db=[.035,.038,.042],fb=[.75,.52,.16],pb=[.15,.185,.205];function mb(){let e=new um({vertexColors:!0,roughness:.82});return e.customProgramCacheKey=()=>`kule-tasi`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,S3),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float isik; attribute vec3 kap; varying float vI; varying vec2 vKp; flat varying float vTi;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vI=isik; vKp=kap.xy; vTi=kap.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vI; varying vec2 vKp; flat varying float vTi; uniform float uGece; float cm_=0.; float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 d=diffuseColor.rgb; vec2 q=vKp, w=fwidth(q); float fd=1.-smoothstep(.25,.75,max(w.x,w.y));
        if(vTi>4.5){ float a=max(w.x,w.y), cz=max(1.-smoothstep(.04,.04+a,abs(q.x)),1.-smoothstep(.04,.04+a,abs(fract(q.y/.85)-.5)*.85)); cm_=1.-cz*(1.-smoothstep(.12,.4,a)); d=mix(vec3(.10,.075,.055),d,cm_); }
        else if(vTi>2.5){ float f=abs(fract(q.x)-.5), j=abs(fract(q.y+.5*mod(floor(q.x),2.))-.5); d*=.78+.44*n2(q*vec2(1.3,.8)); d*=1.+fd*(.55*smoothstep(.36,.43,f)-.95*smoothstep(.44,.47,f)); d*=1.-.35*fd*smoothstep(.46,.48,j); }
        else if(vTi>1.5){ d*=.84+.26*n2(q*vec2(.5,.35))+.10*n2(q*vec2(2.4,1.3)); d*=1.-.24*smoothstep(.55,.95,n2(vec2(q.x*2.1,q.y*.10))); }
        else if(vTi>.5){ float sr=floor(q.y); vec2 p=vec2(q.x+.5*mod(sr,2.)+.35*h2(vec2(sr,3.)),q.y), id=floor(p), f=abs(fract(p)-.5); float t=h2(id), dz=max(smoothstep(.465-w.x,.485,f.x),smoothstep(.43-w.y,.47,f.y));
          d*=mix(1.,.70+.58*t,fd); d=mix(d,d*vec3(1.10,.97,.82),fd*step(.72,h2(id+3.7))); d*=1.-.50*fd*dz; d*=1.+.22*fd*smoothstep(.68,.88,fract(p.y))*(1.-dz)-.14*fd*(1.-smoothstep(.10,.30,fract(p.y))); // taşın üst kenarı ışık, altı gölge
          d*=.76+.34*n2(q*vec2(.23,.17))+.16*n2(q*vec2(.9,.6)); d*=1.-.26*smoothstep(.55,.95,n2(vec2(q.x*.8,q.y*.07))); }
        diffuseColor.rgb=d; }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(roughness,.14,cm_);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=(cm_>0.?vec3(1.,.60,.27)*cm_*.55:diffuseColor.rgb*vec3(1.,.74,.45))*vI*uGece;`)},e}var hb=(e,t,n=0)=>{(e=e.index?e.toNonIndexed():e).deleteAttribute(`uv`);let r=e.attributes.position.count,i=new Float32Array(r*3),a=new Float32Array(r).fill(n);for(let e=0;e<r;e++)i.set(t,e*3);return e.setAttribute(`color`,new _s(i,3)),e.setAttribute(`isik`,new _s(a,1)),e},gb=(e,t,n,r,i,a,o,s)=>hb(new od(r,i,a).translate(e,t+i/2,n),o,s),_b=(e,t,n,r,i,a,o,s,c=16)=>hb(new sd(i,r,a,c).translate(e,t+a/2,n),o,s),vb=(e,t,n,r,i,a,o=.86)=>hb(new Tp(r,24,10,0,6.2832,0,1.5708).scale(1,o,1).translate(e,t,n),i,a),yb=[.5,.46,.39],bb=[.17,.21,.23],xb=[.75,.52,.16],Sb=()=>{let e=new um({vertexColors:!0,roughness:.75});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,S3),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float isik; varying float vI;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vI=isik;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vI; uniform float uGece;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb*vI*uGece*(vI>3.?vec3(1.):vec3(1.,.72,.42));`)},e};function Cb(e,t,n){return[_b(e,0,t,1.7,1.5,n*.2,yb,.8,10),_b(e,n*.2,t,1.15,.95,n*.62,yb,.9,10),_b(e,n*.52,t,1,1.9,.9,yb,1.4,12),_b(e,n*.7,t,1,1.8,.9,yb,1.4,12),_b(e,n*.82,t,1.15,.05,n*.18,bb,.3,10),_b(e,n,t,.1,.05,1.6,xb,3,5)]}function wb(e,t){let n=[gb(0,-6,0,44,8,60,[.36,.35,.32],.15),gb(0,2,-8,32,11,32,yb,.7),gb(0,13,-8,25,4,25,yb,.8),_b(0,17,-8,10.4,10.2,3.2,yb,1.3,24),vb(0,20.2,-8,10.2,bb,.55),_b(0,28.6,-8,.3,.1,3,xb,3,6)];for(let[e,t]of[[0,-1],[0,1],[1,0],[-1,0]])n.push(vb(e*11,13.4,-8+t*11,7.6,bb,.5));for(let e of[-1,1])for(let t of[-1,1])n.push(vb(e*13,13,-8+t*13,3.3,bb,.5),_b(e*11.6,13,-8+t*11.6,1.6,1.4,6,yb,.8,8),vb(e*11.6,19,-8+t*11.6,1.7,bb,.5));for(let e of[-1,1]){n.push(gb(e*15,2,18,3.6,6,22,yb,.6));for(let t=0;t<5;t++)n.push(vb(e*15,8,9.5+t*4.4,1.9,bb,.4))}n.push(gb(0,2,28,33,6,3.6,yb,.6));for(let e=0;e<8;e++)n.push(vb(-15+e*4.3,8,28,1.9,bb,.4));for(let e=0;e<9;e++)for(let t of[-24.1,8.1])n.push(gb(-13+e*3.25,5,t,1.2,4.6,.3,[1,.62,.28],1.6));let r=[[-17,9],[17,9],[-17,-25],[17,-25],[-17,29],[17,29]].slice(0,t);for(let[e,i]of r)n.push(...Cb(e,i,t>3?48:40));return c6(n).scale(e,e,e)}var Tb=e=>{let t;return()=>t??=e()},Eb={tas:Tb(function(){let e=[.335,.3,.245],t=[.4,.365,.305],n=[.3,.265,.215],r=e=>.22+1.15*Math.exp(-Math.max(0,e-1)/9),i=e=>.5+.7*Math.exp(-Math.max(0,e-36)/5),a=[];a.push(ib(-6,10.2,9.35,8.6,n,r),ib(2.6,9.5,9.5,.4,t,r),ib(3,9,8.6,30.6,e,r));for(let e of[11.6,22.4])a.push(ib(e,9.12,9.12,.34,t,r(e)));a.push(ib(33.6,8.6,9.5,1.3,t,.35),ib(34.9,9.5,9.5,.7,t,.7),ib(35.6,8.8,8.8,7.4,e,i),ib(43,8.8,9.2,.6,t,.7));let o=cb(.9,2,t,1.5),s=cb(1.75,4.9,t,1.9,.3,.42),c=cb(1.35,3.1,t,1.9,.22,.32);for(let[e,t,n]of[[7,.2,8.95],[15.4,.6,8.86],[18.9,.2,8.82],[27.2,.6,8.72]])a.push(...lb(8,r=>ub(o,r+t,n,e)));a.push(...lb(14,e=>[...ub(s,e,8.84,36.5),...ub([rb(0,0,.1,.62,6.9,.5,t,.7,w6)],e+Math.PI/14,8.72,35.8)])),a.push(...lb(42,e=>ub([rb(0,0,.55,.42,.95,1.2,t,.7)],e,8.7,43.25)),ib(44.2,10.15,10.15,.42,t,.8),...lb(56,e=>ub([rb(0,0,0,.09,1.15,.09,db,.1)],e,9.95,44.6)),nb(new Ep(9.95,.075,5,56).rotateX(Math.PI/2).translate(0,45.75,0),db,.1,C6),nb(new Ep(9.95,.045,4,56).rotateX(Math.PI/2).translate(0,45.2,0),db,.1,C6)),a.push(ib(44.6,7.4,7.3,4.6,e,e=>1-(e-44.6)*.09),...lb(14,e=>ub(c,e+Math.PI/14,7.42,45)),ib(49.2,7.5,8.3,.7,t,.7),...lb(42,e=>ub([rb(0,0,.3,.3,.42,.7,t,.7)],e,7.5,48.85))),a.push(ib(49.9,8.75,8.55,.3,pb,.3,C6),ib(50.2,8.55,.42,13.9,pb,e=>.55-(e-50)*.025,E6,48),...lb(8,e=>ub([rb(0,0,0,.95,1.25,1.5,pb,.35),nb(new sd(.02,.82,.7,4,1).rotateY(Math.PI/4).scale(1,1,1.15).translate(0,1.6,0),pb,.3,C6),nb(new xp(.6,.85).translate(0,.66,.77),[.028,.04,.05],1.8,eb)],e+.2,6.35,53))),a.push(ib(64,.5,.42,.5,fb,1.4,C6,12),nb(new Tp(.52,12,8).translate(0,64.9,0),fb,2.2,C6),ib(65.3,.13,.05,3.2,fb,2.6,C6,6));{let e=[...cb(2,4,t,1.4,.55,.7),rb(0,5,.25,4.3,.5,1.2,t,1.1),rb(-1.85,-.2,.25,.6,5.2,.9,t,1.1),rb(1.85,-.2,.25,.6,5.2,.9,t,1.1)];for(let n=0;n<6;n++)e.push(rb(0,-.3-n*.34-1.6,.9+n*.45,4.2+n*.3,1.9,.5+n*.02,t,.8));a.push(...ub(e,.95,9.35,1.8))}return ob(a)}),ada:Tb(function(){let e=[.56,.515,.43],t=[.315,.295,.255],n=[.44,.415,.355],r=[.13,.075,.045],i=e=>{let t=Math.sin(e*78.233)*43758.5;return t-Math.floor(t)},a=[],o=e=>.32+.85*Math.exp(-Math.max(0,e-3)/6),s=2.6;for(let e=0;e<22;e++){let t=e/22*6.283+i(e)*.2,n=new bp(1.5+i(e+40)*2.2,0);if(n.scale(1.25,.62,1).rotateY(i(e+9)*6).translate(Math.cos(t)*(16.4+i(e+20)*1.8),-.1+i(e+60)*.5,Math.sin(t)*(16.4+i(e+20)*1.8)),Math.abs(t)<.3||t>6.05)continue;let r=.75+i(e+80)*.5;a.push(nb(n,[.115*r,.11*r,.098*r],.1,C6))}a.push(ib(-4,16.8,15.7,6.3,t,.45,w6,24),ib(2.3,16.1,16.1,.34,n,.6,w6,24),...lb(24,(e,r)=>r===0||r===23?[]:ub([rb(0,0,0,3.6,.9,.5,t,.6,w6),rb(0,.9,0,3.8,.16,.7,n,.6)],e+Math.PI/24,15.3,s))),a.push(rb(18.6,-3,0,7.6,5,4.2,t,.4,w6),rb(18.8,1.9,0,8.2,.26,4.6,n,.6));for(let[e,t]of[[16,1.9],[16,-1.9],[22.2,1.9],[22.2,-1.9]])a.push(ib(2.1,.09,.06,3.4,db,0,C6,6,e,t),rb(e,5.4,t,.36,.5,.36,[1,.7,.36],2.6));for(let e of[18,20.2])for(let t of[-2,2])a.push(ib(2.1,.24,.2,.7,db,0,C6,8,e,t));let c=-4.2,l=12.4;a.push(rb(c,s,0,14,6.4,l,t,o,w6),rb(c,8.1,0,14.4,.3,12.8,n,.6),rb(c,s,0,14.5,.7,12.9,n,1,w6));for(let e=0;e<9;e++)for(let t of[-1,1])a.push(rb(-10.75+e*13.1/8,9,t*(l/2-.28),.9,.95,.56,n,.5));for(let e=1;e<7;e++)a.push(rb(-10.92,9,-5.75+e*11.5/7,.56,.95,.9,n,.5));{let e=cb(1.15,2.5,n,1.8),t=cb(1.9,3.6,n,1.6,.4,.4);for(let t of[0,1])for(let n of[-9.4,-6.6,-3.8])a.push(...ab(e,t*Math.PI,n,4.5,(t?-1:1)*(l/2-.02)));for(let t of[-3.9,0,3.9])a.push(...ab(e,-Math.PI/2,-11.18,4.5,t));a.push(...ab(t,0,-.6,2.8000000000000003,l/2-.02))}let u=7.6;{let n=new od(u,16.2,u,1,5,1).translate(4,10.7,0);a.push(nb(n,e,o,T6),rb(4,s,0,8.299999999999999,1.5,8.299999999999999,t,1.1,w6))}for(let e of[7.4,12.6])a.push(rb(4,s+e,0,8.02,.32,8.02,n,o(e)));for(let e=0;e<19;e++)for(let t of[-1,1])for(let r of[-1,1]){let i=(e+(t*r>0))%2?1.35:.8,c=2.15-i;a.push(rb(4+t*(u/2-i/2+.1),4.1+e*.775,r*(u/2-c/2+.1),i,.7,c,n,o(s+e*.775)))}{let e=cb(1.05,2.3,n,1.9),t=[rb(-1,.05,.06,.62,1.95,.09,r,.3),rb(1,.05,.06,.62,1.95,.09,r,.3)];for(let n=0;n<4;n++)for(let[r,i]of[[3.4,e],[8.7,[...e,...t]],[13.2,e]])for(let e of r===8.7?[0]:[-1.55,1.55]){let t=n*Math.PI/2;tb.set(e,0,3.8099999999999996).applyAxisAngle(new W(0,1,0),t),a.push(...ab(i,t,4+tb.x,s+r-(r===13.2?.2:0),tb.z))}}for(let e=0;e<4;e++)for(let t=-3;t<=3;t++)a.push(...ab([rb(t*1.2,0,.45,.28,.85,1.1,r,.6)],e*Math.PI/2,4+Math.sin(e*Math.PI/2)*u/2,17.95,Math.cos(e*Math.PI/2)*u/2));a.push(rb(4,18.8,0,9.899999999999999,.34,9.899999999999999,n,.9));let d=4.8;for(let e=0;e<4;e++){let t=[rb(0,1,0,d*2,.1,.12,r,.5),rb(0,.2,0,d*2,.07,.08,r,.5)];for(let e=0;e<18;e++)t.push(rb(-4.8+e*d*2/18,0,0,e%6?.07:.16,e%6?1:1.2,e%6?.07:.16,r,.5));a.push(...ab(t,e*Math.PI/2,4+Math.sin(e*Math.PI/2)*d,19.14,Math.cos(e*Math.PI/2)*d))}a.push(ib(19.14,3.15,3.05,4.3,e,.95,T6,8,4),...lb(8,e=>{let t=e+Math.PI/8,r=3.17*Math.cos(Math.PI/8);return[...ab(cb(1.15,2.7,n,2.2,.16,.2),Math.PI/2-t,4+Math.cos(t)*r,19.75,Math.sin(t)*r)]}),ib(23.4,3.1,3.7,.45,n,.9,C6,24,4),ib(23.85,3.75,3.6,.2,pb,.4,C6,24,4));{let e=new Tp(3.4,24,10,0,6.2832,0,1.5708).scale(1,1.02,1).translate(4,24,0);a.push(nb(e,pb,.5,E6,16))}return a.push(ib(27.3,.62,.5,1.1,n,1.2,C6,10,4),nb(new Tp(.62,12,6,0,6.2832,0,1.5708).translate(4,28.4,0),pb,.5,C6),ib(28.9,.1,.05,7.5,fb,1.6,C6,6,4)),ob(a)}),ulu:Tb(()=>wb(1.18,6)),sahil:Tb(()=>wb(.62,2))};function e8(e,t){let n=new eo,r=Sb(),i=(t,i,a,o=0,s=0)=>{let c=new nu(t,r);return c.position.set(i,e(i,a)+s,a),c.rotation.y=o,c.castShadow=c.receiveShadow=!0,n.add(c),c};i(Eb.ulu(),-640,470,.75),i(Eb.sahil(),318,130,-.9);{let e=[.44,.44,.42],t=c6([gb(0,-6,0,22,13,9,e,.35),gb(0,7,0,24,1.2,10.5,[.6,.59,.55],.8),gb(-5,-1,4.7,7.6,6.4,.4,[.02,.03,.03],0),gb(5,-1,4.7,7.6,6.4,.4,[.02,.03,.03],0),gb(-5,5.6,4.9,7.8,.5,.4,[.1,1,.5],4),gb(5,5.6,4.9,7.8,.5,.4,[.1,1,.5],4),gb(-11,-3,11,1.2,5.4,14,e,.3),gb(11,-3,11,1.2,5.4,14,e,.3),gb(0,-3,11,1,4.6,14,e,.3),gb(0,-1.6,11,21,.7,14,[.05,.055,.06],0),_b(8,8,-1,2.6,2.2,17,[.55,.54,.5],.7,16),_b(8,25,-1,2.9,2.9,1,[.1,.6,.35],3,16)]);i(t,-332,372,-1.45,2.2),i(t,292,392,1.45,2.2)}{let e=mb(),t=i(Eb.tas(),-330,66),n=i(Eb.ada(),128,205);t.material=n.material=e,n.position.y=p6}let a=[.78,.78,.74],o=c6([hb(new sd(1,.82,3.2,20).scale(15,1,4).translate(0,1.2,0),[.1,.11,.12],0),hb(new sd(1,1,.5,20).scale(15.2,1,4.15).translate(0,3,0),a,.2),gb(-.5,3.2,0,21,2.6,6.6,a,.25),gb(-.5,4,0,20,1.1,6.7,[1,.72,.38],.75),gb(-1,5.8,0,17,2.3,5.6,a,.25),gb(-1,6.4,0,16,1,5.7,[1,.72,.38],.75),gb(6.5,8.1,0,3.4,2,4,a,.3),_b(-1,8.1,0,1.4,1.2,4.4,[.72,.47,.06],.2,14),_b(-1,11.6,0,1.3,1.25,.9,[.05,.05,.05],0,14)]),s=new xp(60,15).rotateX(-Math.PI/2).translate(-32,.25,0),c=new cm({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; void main(){ float y=abs(v.y-.5)*2., k=1.-v.x, a=smoothstep(.22,0.,abs(y-k*.9-.08))*.5+smoothstep(.35,0.,y)*.35; gl_FragColor=vec4(vec3(.55,.72,.78),a*(1.-k)*(1.-k)*.55); }`});{let e=c6([hb(new sd(1,.6,1.3,10).scale(5,1,1.5).translate(0,.4,0),[.62,.62,.6],.15),_b(.6,1,0,.12,.08,13,[.5,.5,.48],0,5),hb(new oc().setFromPoints([[.4,2.2,0],[.4,13.4,0],[-4.6,2.4,.9],[.4,13.4,0],[.4,2.2,0],[-4.6,2.4,.9],[.9,2,0],[.9,12.2,0],[4.8,1.6,-.6],[.9,12.2,0],[.9,2,0],[4.8,1.6,-.6]].map(e=>new W(...e))).setAttribute(`uv`,new q(24,2)),[.8,.79,.74],.35)].map(e=>(e.computeVertexNormals(),e))),i=[[-20,540],[60,720],[330,700],[420,720],[-240,600],[-380,700],[-60,800],[120,980],[340,1e3],[-420,860],[480,1080],[-300,1080],[150,60],[60,180],[-640,860],[20,1150]].filter(([e,n])=>t(e,n)<-18),a=new mu(e,r,i.length),o=new wi,s=new ni,c=new sa,l=new W,u=new W(1,1,1);a.frustumCulled=!1,a.castShadow=!0,n.add(a);let d=0;n.yel=e=>{d+=e,i.forEach(([e,t],n)=>{let r=d*.03+n*2.1;a.setMatrixAt(n,o.compose(l.set(e+Math.cos(r)*16,p6+Math.sin(d*.9+n)*.15,t+Math.sin(r)*16),s.setFromEuler(c.set(Math.sin(d*.7+n)*.05,-r-1.57,0)),u))}),a.instanceMatrix.needsUpdate=!0}}let l=[[[-310,318],[-130,330],[60,300],[182,150]],[[20,-60],[110,40],[80,260],[150,480],[270,430]],[[-240,215],[-60,170],[60,60],[180,10]],[[-200,760],[60,430],[70,130],[170,-140],[299,-377],[370,-620],[460,-860]],[[-420,235],[-560,135],[-740,-10],[-900,-190]],[[430,740],[330,720],[130,640],[30,420],[-120,330],[-270,290]],[[180,-130],[120,0],[150,-200],[262,-300]]].map(e=>new vd(e.map(([e,t])=>new W(e,p6,t)))).map((e,t)=>{let i=new eo,a=new nu(o,r);return a.castShadow=!0,i.add(a,new nu(s,c)),n.add(i),{g:i,c:e,t:t*.37%1,y:t%2?1:-1,L:e.getLength()}}),u=new W;return n.gemi=l,n.gez=e=>{n.yel(e);for(let t of l){t.t+=t.y*e*9/t.L,t.t>1&&(t.t=1,t.y=-1),t.t<0&&(t.t=0,t.y=1),t.c.getPointAt(t.t,t.g.position);{let e=b3.value,n=t.g.position;t.g.visible=!(e.w-e.z>1&&n.x>e.x-14&&n.x<e.y+14&&n.z>e.z-14&&n.z<e.w+14)}t.c.getTangentAt(t.t,u).multiplyScalar(t.y);let n=Math.atan2(-u.z,u.x)-t.g.rotation.y;n=Math.atan2(Math.sin(n),Math.cos(n)),t.g.rotation.y+=n*Math.min(1,e*1.2+ +!t.ilk),t.ilk=1}},n.gez(0),n}var t8=`attribute vec3 ev; uniform float uSehir; float dogus(){ float g=clamp((uSehir-length(ev.xy-vec2(60.,250.))*.001)*2.4+.35*fract(sin(dot(ev.xy,vec2(12.9,78.2)))*43758.5),0.,1.); return g*g*(3.-2.*g); }`,n8=(e,t,n)=>{let r=e.onBeforeCompile;return e.onBeforeCompile=n=>{r?.call(e,n),n.uniforms.uSehir=S3.uSehir,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
${t8}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t?`transformed*=smoothstep(.88,1.,dogus());`:`float sy_=length(instanceMatrix[1].xyz); transformed.y=((ev.z+transformed.y*sy_)*dogus()-ev.z)/sy_;`}`)},e.customProgramCacheKey=()=>`dog${t}${n}`,e},r8=(e,t,n,r,i,a)=>{let o=new mu(e,t,n.length),s=new Float32Array(n.length*3),c=new K;return n.forEach(([e,t,n],r)=>{e.toArray(o.instanceMatrix.array,r*16),o.setColorAt(r,c.setRGB(...t)),s.set(n,r*3)}),e.setAttribute(`ev`,new ou(s,3)),n8(t,r,i),a&&(o.castShadow=!0,o.customDepthMaterial=n8(new dm({depthPacking:Sn}),r,`${i}g`)),o.receiveShadow=!0,o.frustumCulled=!1,o.tam=n.length,o},i8=`float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float ktu(vec2 p,vec2 b,float a){ vec2 d=abs(p)-b; return (1.-smoothstep(-a,a,d.x))*(1.-smoothstep(-a,a,d.y)); }`;function a8(){let e=new um({roughness:.75});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,S3),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 bil; varying vec3 vK; flat varying vec3 vBo,vNo; flat varying vec4 vBl;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBo=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vK=transformed*vBo; vNo=normal; vBl=bil;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vK; flat varying vec3 vBo,vNo; flat varying vec4 vBl; uniform float uGece,uKal; ${i8} float pen=0., vit=0.; vec2 pid=vec2(0.);`).replace(`#include <color_fragment>`,`#include <color_fragment>
      float my=fwidth(vK.y), uzk=my/3.2, T=vBl.w, kl=vBl.x; vec3 duv=diffuseColor.rgb;
      if(abs(vNo.y)<.5){
        bool yn=abs(vNo.x)>.5, kul=kl>.5&&kl<1.5; float u=yn?vK.z:vK.x, W=yn?vBo.z:vBo.x, on=yn?0.:step(0.,vNo.z*vBl.z), a=max(fwidth(u),my)*.6+.004, y0=kl>1.5?0.:5., yy=vK.y-y0, tp=fract(T*13.7), dt=uKal>.5?1.-smoothstep(.09,.28,uzk):0.;
        float ar=kul?(tp<.5?1.7:3.4):tp<.3?2.3:tp<.65?2.8:3.3, n=max(1.,floor(W/ar+.35)), cw=W/n; vec2 c=vec2((u/W+.5)*n,yy/3.2), f=fract(c), p=vec2((f.x-.5)*cw,(f.y-.5)*3.2-.05); pid=floor(c)+floor(T*vec2(91.,57.))+vNo.xz*17.;
        vec2 b=kul?vec2(cw*.5-.18,1.22):tp<.3?vec2(.45,.88):tp<.65?vec2(.62,.78):vec2(.98,.76);
        float dkn=vBl.y*on, tam=step(0.,yy)*step((floor(c.y)+1.)*3.2,vBo.y-y0+.02)*(dkn>.5?step(3.2,yy):1.);
        pen=mix(ktu(p,b,a)*tam,tam*(4.*b.x*b.y)/(cw*3.2)*.72,smoothstep(.35,.9,uzk)); duv*=.82+.26*smoothstep(4.,vBo.y,vK.y);
        vec3 cam=vec3(.020,.036,.048);
        if(dt>0.){
          duv*=1.-dt*(.07*h2(floor(vec2(u,vK.y)*5.)+T*9.)+.13*smoothstep(.6,1.,h2(vec2(floor(u*2.6),T*7.+vNo.x)))*fract(yy/3.2)); // sıva dokusu ve yağmur izi
          cam+=vec3(.030,.048,.060)*smoothstep(-b.y,b.y,p.y); cam*=.5+.5*smoothstep(0.,.30,b.y-p.y);
          if(kul){ float bnt=1.-smoothstep(.16,.16+a,abs(f.y-.5)*3.2-1.28); duv=mix(duv*1.5,duv,bnt); cam=mix(cam,vec3(.09,.12,.14),dt*(1.-smoothstep(.03,.03+a,abs(p.x)))); }
          else { vec3 soz=tp>.45?vec3(.50,.48,.43):duv*1.22; duv=mix(duv,soz,dt*.92*ktu(p,b+.13,a)*tam); duv=mix(duv,vec3(.55,.53,.48),dt*ktu(p+vec2(0.,b.y+.20),vec2(b.x+.22,.07),a)*tam); duv*=1.-.38*dt*ktu(p+vec2(0.,b.y+.35),vec2(b.x+.20,.08),a)*tam; // söve, denizlik ve gölgesi
            if(fract(T*29.)<.24) duv=mix(duv,fract(T*57.)<.5?vec3(.055,.13,.085):vec3(.16,.085,.045),dt*ktu(vec2(abs(p.x)-b.x-.31,p.y),vec2(.19,b.y),a)*tam*(.8+.2*step(.5,fract(p.y*6.)))); // panjur
            float prd=step(h2(pid+5.),.42); cam=mix(cam,vec3(.30,.27,.21)*(.55+.5*h2(pid+8.)),dt*.75*prd*smoothstep(0.,a,p.y-(h2(pid+6.)*1.5-1.)*b.y));
            float cit=max(1.-smoothstep(.035,.035+a,abs(p.x)),1.-smoothstep(.035,.035+a,abs(p.y-b.y*.36))); cam=mix(cam,vec3(.46,.44,.40),dt*cit); pen*=1.-dt*cit*.8;
            duv*=1.+dt*.20*(1.-smoothstep(.07,.07+a,abs(fract(yy/3.2+.5)-.5)*3.2))*step(2.,yy); // kat silmesi
          } }
        else if(!kul&&uzk<.28){ float d0=1.-smoothstep(.09,.28,uzk); duv=mix(duv,tp>.45?vec3(.50,.48,.43):duv*1.22,d0*.9*ktu(p,b+.13,a)*tam); float ci=max(1.-smoothstep(.04,.04+a,abs(p.x)),1.-smoothstep(.04,.04+a,abs(p.y-b.y*.36)))*d0; cam=mix(cam,vec3(.46,.44,.40),ci); pen*=1.-ci*.8; } // zayıf ekran kartı: yalnız söve ve doğrama
        if(!kul){ duv=mix(duv,duv*1.2+.03,smoothstep(-a,a,vK.y-vBo.y+.42)); duv*=1.-.34*ktu(vec2(0.,vK.y-vBo.y+.60),vec2(99.,.13),a); } // saçak silmesi
        float buy=1.; if(kl<.5&&vK.y<8.1){ float v=vK.y-4.; duv*=.80; duv=mix(vec3(.17,.16,.145)*(.8+.4*h2(floor(vec2(u/.9+.5*floor(v/.45),v/.45)))),duv,smoothstep(.85-a,.85+a,v));
          if(dkn>.5){ float w2=W*.5-.35, bl=fract(T*7.3)*5.; vec3 rk=bl<1.?vec3(.26,.055,.045):bl<2.?vec3(.045,.12,.10):bl<3.?vec3(.05,.085,.17):bl<4.?vec3(.30,.20,.07):vec3(.30,.29,.27); // dükkân: vitrin, tente, tabela
            float ck=ktu(vec2(u,v-1.75),vec2(w2,1.25),a), dk_=smoothstep(.72,.72+a,abs(fract(u/1.7)-.5)*1.7); duv=mix(duv,vec3(.10,.095,.09),ck); vit=ck*(1.-dk_*max(dt,.3)); float raf=step(.55,h2(vec2(floor(u/1.7+.5),T*31.))); cam=mix(cam,mix(vec3(.030,.036,.038),vec3(.085,.075,.058),smoothstep(3.,.6,v))*(1.-.45*dt*raf*(1.-smoothstep(.05,.05+a,abs(fract(v/.62)-.5)*.62))),.85); pen=vit; duv=mix(duv,rk*(.75+.5*step(.5,fract(u*1.1))*step(.5,fract(T*17.))),ktu(vec2(u,v-3.25),vec2(w2+.2,.36),a)); duv*=1.-.45*ktu(vec2(u,v-2.78),vec2(w2,.14),a); }
          else if(on>.5){ float kx=(floor(n*.5)+.5)*cw-W*.5, kp=ktu(vec2(u-kx,v-1.35),vec2(.62,1.25),a); pen*=1.-step(abs(u-kx),cw*.5); duv=mix(duv,vec3(.40,.38,.34),ktu(vec2(u-kx,v-1.40),vec2(.82,1.42),a)); duv=mix(duv,fract(T*41.)<.5?vec3(.13,.065,.035):vec3(.045,.085,.075),kp); } }
        diffuseColor.rgb=mix(duv,cam,pen);
      } else { float ca=min(min(vK.x+vBo.x*.5,vBo.x*.5-vK.x),min(vK.z+vBo.z*.5,vBo.z*.5-vK.z)); diffuseColor.rgb=ca<.42?vec3(.21,.20,.185):vec3(.105,.10,.095)*(.72+.55*h2(floor(vK.xz/2.4)+T*50.))*(.72+.28*smoothstep(.4,1.6,ca)); }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(.85,.12,pen);`).replace(`#include <emissivemap_fragment>`,`float yan=step(h2(pid),.10+.24*uGece); totalEmissiveRadiance+=vit>0.?vec3(1.,.66,.36)*vit*uGece*step(.22,fract(T*83.))*.75:mix(vec3(1.,.55,.24),vec3(.70,.85,1.),step(.86,h2(pid+3.)))*pen*yan*mix(.18,1.35,uGece)*(.35+h2(pid+9.));`)},e}function o8(){let e=[],t=[],n=[],r=(r,i,a,o,s,c=1)=>{for(let l of[r,i,a,r,a,o])e.push(...l),t.push(c,c,c),n.push(s)},i=-.16,a=1.04;r([-.5,0,0],[-.5,0,1],[.5,0,1],[.5,0,0],0),r([-.5,i,0],[.5,i,0],[.5,i,1],[-.5,i,1],0,.6),r([-.5,i,1],[.5,i,1],[.5,0,1],[-.5,0,1],0),r([-.5,i,0],[-.5,i,1],[-.5,0,1],[-.5,0,0],0),r([.5,i,1],[.5,i,0],[.5,0,0],[.5,0,1],0),r([-.5,0,1],[.5,0,1],[.5,a,1],[-.5,a,1],1),r([-.5,0,0],[-.5,0,1],[-.5,a,1],[-.5,a,0],1),r([.5,0,1],[.5,0,0],[.5,a,0],[.5,a,1],1);let o=new oc;return o.setAttribute(`position`,new q(e,3)),o.setAttribute(`color`,new q(t,3)),o.setAttribute(`kor`,new q(n,1)),o.computeVertexNormals(),o}var s8=[[.52,.48,.39],[.56,.49,.35],[.5,.33,.24],[.44,.44,.42],[.6,.58,.53],[.52,.37,.2],[.38,.42,.43],[.55,.42,.32],[.5,.31,.25],[.44,.47,.39],[.6,.53,.39],[.58,.55,.5],[.47,.26,.2],[.56,.52,.45]];function c8(e,t){let{B:n}=e,r=new eo,i=u6(33);new wi;let a=new ni,o=new W(0,1,0),s=new W,c=new W,l=[],u=[],d=[],f=[],p=[],m=(e,t,n,r,i,l,u,d=0)=>{let f=Math.cos(e.a),p=Math.sin(e.a);return new wi().compose(s.set(e.x+t*f+r*p,e.y+n,e.z-t*p+r*f),a.setFromAxisAngle(o,e.a+d),c.set(i,l,u))},h=(e,t,n,...r)=>{l.push([e,t,n]),u.push(...r)};for(let e of n){let n=e.kule?[.1,.15,.19]:s8[Math.floor(i()*s8.length)],r=.7+i()*.34,a=n.map(e=>e*r),o=i(),s=-(e.e||1),c=Math.hypot(e.x-60,e.z+90),l=Math.round((e.h-2.2)/3.2),u=t=>[e.x,e.z,t],g=e.h,_=e.w,v=e.d,y=0;if(h(m(e,0,-4,0,e.w,e.h+4,e.d),a,u(0),e.kule,+(!e.kule&&i()<(c<700?.42:.2)),s,o),e.kule){i()<.55&&h(m(e,0,-4,0,e.w*1.32,11.4+i()*4,e.d*1.28),[.3*r,.3*r,.29*r],u(0),2,0,s,i());let t=.45+i()*.3;p.push([m(e,0,e.h-.02,0,e.w*t,2.6+i()*3,e.d*t),[.13,.15,.17],u(e.h)]),i()<.4&&p.push([m(e,0,e.h,0,.35,11+i()*9,.35),[.42,.42,.42],u(e.h)])}else{if(l>=3&&i()<.36){let t=e.w*(.42+i()*.2),n=3.2*(l-1-(i()<.4&&l>3));h(m(e,(i()-.5)*(e.w-t)*.6,4.2,s*(e.d/2+.05),t,n+.35,2.1),a.map(e=>e*1.08),u(8.2),2,0,s,o)}else if(l>=3&&c<(t?520:1050)&&i()<.62){let t=e.w>13&&i()<.6,n=Math.min(e.w*(t?.34:.55),5.4),r=t?e.w*.25:(i()-.5)*e.w*.3,o=i()<.6,c=o?[.055,.06,.065]:i()<.5?[.52,.5,.46]:a,d=1.1+i()*.5;for(let i=1;i<l;i++)for(let a of t?[-1,1]:[1])f.push([m(e,r*a,1+3.2*i+.1,s*e.d/2,n,1,d,s<0?Math.PI:0),o?c:c.map(e=>e*.9),u(0)])}if(!e.cati&&i()<.45){_=e.w*.8,v=e.d*.66,y=-s*e.d*.12;let t=e.h-.9;h(m(e,0,t,y,_,3.35,v),a.map(e=>e*.94),u(t+4),2,0,s,o),g=t+3.35}if(e.cati){let t=2.1+i()*1.7,n=e.d>e.w*.95&&i()<.7,r=.55+i()*.6,o=i(),s=o<.62?[.36,.125,.062]:o<.85?[.27,.1,.06]:[.38,.19,.11];d.push([m(e,0,e.h-.05,0,n?e.d:e.w,t,n?e.w:e.d,n?Math.PI/2:0),s.map(e=>e*r),u(e.h)]),i()<.7&&p.push([m(e,(i()-.5)*e.w*.4,e.h+.4,(i()-.5)*e.d*.36,.7+i()*.5,t*.8+.7,.6),i()<.5?[.26,.13,.09]:a.map(e=>e*.85),u(e.h)])}else if(i()<.9)for(let t=0;t<3;t++){if(t===2&&i()<.5)continue;let n=t===1?1.4+i()*1.4:t?.9:2.4+i()*1.8;p.push([m(e,(i()-.5)*_*.6,g-.02,y+(i()-.5)*v*.55,n,t===1?1.1:t?1.9:2.2,t===1?1.2:t?.9:2.3),t===1?[.42,.43,.42]:t?[.24,.27,.3]:a.map(e=>e*.8),u(g)])}}}let g=new od(1,1,1).translate(0,.5,0);g.setAttribute(`bil`,new ou(new Float32Array(u),4)),r.add(r8(g,a8(),l,0,`cephe`,!t));let _=new oc;{let e=[-.55,0,-.55],t=[.55,0,-.55],n=[.55,0,.55],r=[-.55,0,.55],i=[-.22,1,0],a=[.22,1,0],o=e=>[e[0],-.09,e[2]],s=(e,t)=>[o(e),o(t),t,o(e),t,e];_.setAttribute(`position`,new q([r,n,a,r,a,i,t,e,i,t,i,a,n,t,a,e,r,i,...s(r,n),...s(n,t),...s(t,e),...s(e,r),o(e),o(t),o(n),o(e),o(n),o(r)].flat(),3)),_.computeVertexNormals()}r.add(r8(_,function(){let e=new um({roughness:.85});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,S3),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vK; flat varying vec3 vNo; flat varying float vTo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vK=transformed*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vNo=normal; vTo=fract(sin(dot(ev.xy,vec2(12.9,78.2)))*43758.5);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vK; flat varying vec3 vNo; flat varying float vTo; uniform float uKal; ${i8}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      if(vNo.y>.05){ bool yn=abs(vNo.x)>abs(vNo.z); float e=yn?vK.z:vK.x, y=length(vec2(vK.y,yn?vK.x:vK.z)), f=max(fwidth(e),fwidth(y)), k=uKal>.5?1.-smoothstep(.10,.30,f):0.; vec2 q=vec2(e/.42,y/.52);
        diffuseColor.rgb*=mix(1.,(.70+.42*sqrt(abs(sin(q.x*3.1416))))*(.80+.26*fract(q.y))*(.82+.34*h2(floor(q)+vTo*37.)),k); diffuseColor.rgb*=.84+.30*h2(floor(vK.xz/2.6)+vTo*19.); }
      else diffuseColor.rgb=vec3(.23,.20,.165);`)},e}(),d,1,`kiremit`,!t));let v=r8(new od(1,1,1).translate(0,.5,0),new um({roughness:.8}),p,1,`dam`,!t),y=r8(o8(),function(){let e=new um({vertexColors:!0,roughness:.6,side:2});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kor; varying vec3 vK; varying float vKr;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vK=transformed*vec3(length(instanceMatrix[0].xyz),1.,length(instanceMatrix[2].xyz)); vKr=kor;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vK; varying float vKr;`).replace(`#include <color_fragment>`,`#include <color_fragment>
if(vKr>.5&&vColor.r<.20&&vK.y<.98){ float e=(vK.x+vK.z)/.17, f=fwidth(e); if(f<.55&&abs(fract(e)-.5)<.34) discard; if(f>=.55) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.155,.145),.5); }`)},e}(),f,1,`balkon`,!1);return r.add(v,y),r.hafif=e=>{v.visible=y.visible=!e},r.sayi={govde:l.length,cati:d.length,dam:p.length,balkon:f.length},r}var l8=(e,t,n=0)=>{(e=e.index?e.toNonIndexed():e).deleteAttribute(`uv`),e.computeVertexNormals();let r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set(t,e*3);return e.setAttribute(`color`,new _s(i,3)),e.setAttribute(`isik`,new _s(new Float32Array(r).fill(n),1)),e},u8=(e,t,n,r,i,a,o,s=0)=>{let c=new od(n,r,i),l=c.attributes.position;for(let e=0;e<l.count;e++)l.getY(e)>0&&(l.setX(e,l.getX(e)*a+s),l.setZ(e,l.getZ(e)*o));return c.translate(e,t+r/2,0)},d8=()=>c6([l8(new od(4,.42,1.62).translate(0,.26,0),[.012,.012,.014]),l8(u8(0,.36,4.35,.55,1.78,.97,.94),[1,1,1]),l8(u8(-.25,.9,2.5,.5,1.62,.7,.86,-.08),[.05,.065,.08]),l8(new od(1.62,.05,1.36).translate(-.33,1.41,0),[1,1,1]),l8(new od(.06,.16,1.45).translate(2.17,.7,0),[.85,.82,.72],2.2),l8(new od(.06,.14,1.45).translate(-2.17,.74,0),[.45,.02,.015],1.6)]),f8=[[.62,.62,.6],[.55,.56,.57],[.3,.31,.33],[.06,.065,.07],[.035,.04,.05],[.34,.035,.03],[.05,.1,.2],[.42,.38,.3],[.62,.62,.6],[.66,.4,.03]];function p8(e){let t=new um({vertexColors:!0,roughness:.42,metalness:.15});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,S3),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float isik; varying float vI;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vI=isik;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vI; uniform float uGece;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*vI*${e};`)},t}function m8(e,t){let{SOK:n,yuk:r,uzak:i,bos:a,park:o,B:s}=e,c=new eo,l=u6(71),u=()=>new wi,d=new W,f=new W,p=new W,m=(e,t)=>Math.hypot(e-60,t+90);for(let e of n)e.yy??=e.L.map(([e,t])=>r(e,t)+1.2);let h=(e,t,n,r,i,a=1)=>{let o=e.L[t],s=e.L[t+1],c=s[0]-o[0],l=s[1]-o[1],m=Math.hypot(c,l)||1,h=e.yy[t+1]-e.yy[t];return d.set(c*a,h*a,l*a).normalize(),p.set(-l/m,0,c/m).multiplyScalar(a),f.crossVectors(p,d),u().makeBasis(d,f,p).setPosition(o[0]+c*n-l/m*r,e.yy[t]-1.2+h*n+i,o[1]+l*n+c/m*r)},g=t?620:1150,_=[],v=[],y=[],b=e=>[e.elements[12],e.elements[14],0],x=new Map,S=(e,t)=>{let n=Math.floor(e/5.6),r=Math.floor(t/5.6);for(let i=-1;i<2;i++)for(let a=-1;a<2;a++)for(let o of x.get((n+i)*9999+r+a)||[])if(Math.hypot(o[0]-e,o[1]-t)<5.4)return!0;let i=n*9999+r;return x.set(i,[...x.get(i)||[],[e,t]]),!1};for(let e of n){if(e.cember)continue;let t=e.L.length-1;for(let n of[-1,1])for(let r=1;r<t-1;r++){if(l()>(e.k?.3:.42))continue;let[t,a]=e.L[r];if(m(t,a)>g||i(t,a)<14||o(t,a)&&l()<.6)continue;let s=h(e,r,.2+l()*.5,n*(e.w+.15),.06,n>0?1:-1);S(s.elements[12],s.elements[14])||_.push([s,f8[Math.floor(l()*f8.length)],b(s)])}let n=e.w>5?3:4;for(let r=2,i=0;r<t;r+=n,i++){let[t,n]=e.L[r];if(m(t,n)>g)continue;let a=i%2?1:-1,o=h(e,r,0,a*(e.w+1),0,1),s=new W().setFromMatrixPosition(o),c=Math.atan2(- -(e.L[r+1][1]-n)*a,(e.L[r+1][0]-t)*a);v.push([new wi().makeRotationY(c).setPosition(s.x,s.y-.2,s.z),[.1,.11,.115],[s.x,s.z,0]])}if(e.w>3.2)for(let n=1;n<t;n++){let[t,r]=e.L[n];if(m(t,r)>g)continue;let i=h(e,n,.5,0,.16);y.push([i,[.4,.39,.36],b(i)])}}let C=r8(d8(),p8(`0.`),(e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(l()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e})(_).slice(0,t?700:4200),1,`park`,!1),w=r8(c6([l8(new sd(.06,.1,6.4,5,1,!0).translate(0,3.2,0),[1,1,1]),l8(new od(.07,.07,1.7).translate(0,6.4,-.75),[1,1,1]),l8(new od(.26,.09,.72).translate(0,6.36,-1.6),[1,1,1]),l8(new od(.2,.05,.6).translate(0,6.3,-1.6),[10,7.2,4.2],1)]),p8(`uGece*.16`),v,1,`lamba`,!1),T=new um({roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),E=r8(new xp(2.6,.16).rotateX(-Math.PI/2),T,y,1,`cizgi`,!1),D=[],O=[];for(let e of s){if(e.kule||l()>.42||m(e.x,e.z)>g)continue;let t=Math.cos(e.a),n=Math.sin(e.a),o=e.e||1,s=5+l()*5,c=(o,s,c,l,f,p,m)=>{let h=e.x+o*t+s*n,g=e.z-o*n+s*t;if(a(h,g)<6||i(h,g)<10)return;let _=Math.min(r(h+(c*t+l*n)/2,g+(l*t-c*n)/2),r(h-(c*t+l*n)/2,g-(l*t-c*n)/2));Math.abs(_-r(h,g))>1.1||f.push([u().makeRotationY(e.a).scale(d.set(c,p+.9,l)).setPosition(h,_-.8,g),m,[e.x,e.z,0]])},f=o*(e.d/2+s),p=l()<.5,h=p?O:D,_=p?1.3:1.5,v=.8+l()*.4,y=p?[.045*v,.105*v,.035*v]:l()<.5?[.42*v,.39*v,.33*v]:[.3*v,.27*v,.23*v],b=p?.8:.24;c(0,f,e.w,b,h,_,y),l()<.8&&c(e.w/2,o*(e.d/2+s/2),b,s,h,_,y),l()<.8&&c(-e.w/2,o*(e.d/2+s/2),b,s,h,_,y)}let k=r8(new od(1,1,1).translate(0,.5,0),new um({roughness:.92}),[...D,...O],1,`duvar`,!1);return c.add(C,w,E,k),c.giden=e=>{let t=new mu(d8(),p8(`uGece`),e),n=new K;for(let r=0;r<e;r++)t.setColorAt(r,n.setRGB(...f8[Math.floor(l()*f8.length)]));return t.instanceMatrix.array.fill(0),t.instanceMatrix.setUsage(nr),t.frustumCulled=!1,t.receiveShadow=!0,c.add(t),c.gd=t,t},c.hafif=e=>{w.visible=E.visible=!e,C.count=Math.ceil(C.tam*(e?.6:1))},c.sayi={park:_.length,lamba:v.length,cizgi:y.length,duvar:D.length,cit:O.length},c}var h8=`attribute vec4 yer,ton; uniform vec4 uKesit; varying vec2 vS; varying vec3 vT; varying vec4 vM; varying float vSis; uniform float uGece;
void main(){ vec2 d=cameraPosition.xz-yer.xz; float D=max(length(d),1.), Hc=max(cameraPosition.y-(${p6.toFixed(1)}),2.), a=atan(Hc,D); vec2 k=d/D, n=vec2(-k.y,k.x);
  float boy=min(yer.y/tan(max(a-.30,.05)),min(D*.80,240.))*(ton.a>1.?.70+.45*fract(ton.a*3.7):1.), tk=fract(ton.a*7.31), bas=ton.a>1.?min(yer.y/tan(min(a+.62,1.45)),boy*.5)*(.55+.75*tk):0., s=mix(bas,boy,position.y), w=yer.w*.5+s*.022+D*.0007; vec2 p=yer.xz+k*s+n*position.x*w*2.4;
  vS=position.xy*vec2(2.4,1.); vM=vec4(s,position.x*w*2.4,ton.a*37.,ton.a>1.?1000.:boy); vT=ton.rgb*1.75*uGece*mix(.34,1.,pow(1.-sin(a),2.))*min(1.,yer.w*.5/w*1.35+.22);
  vec4 m=viewMatrix*vec4(p.x,${(p6+.12).toFixed(2)},p.y,1.); vSis=-m.z; if(p.x>uKesit.x&&p.x<uKesit.y&&p.y>uKesit.z&&p.y<uKesit.w) vT*=0.; gl_Position=projectionMatrix*m; gl_Position.z-=.00006*gl_Position.w; }`,g8=`varying vec2 vS; varying vec3 vT; varying vec4 vM; varying float vSis; uniform float uSaat,uYak,uUz; float dh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float dalga(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dh(i),dh(i+vec2(1,0)),f.x),mix(dh(i+vec2(0,1)),dh(i+vec2(1,1)),f.x),f.y);}
void main(){ float ay=fwidth(vM.x), q=1.-smoothstep(.5,2.6,ay), t=uSaat, x=vS.x+(dalga(vec2(vM.x*.16-t*.55,vM.z))-.5)*.95*q, en=exp(-x*x*3.4), y=clamp(vS.y,0.,1.), boy=smoothstep(0.,vM.w>999.?.55:.03,y)*pow(1.-y,1.6);
  float a=dalga(vec2(vM.y*.16+vM.z,vM.x*.42-t*.9)), b=dalga(vec2(vM.y*.34-vM.z,vM.x*1.25+t*1.5)), kir=mix(.44,smoothstep(.40,.76,a*.62+b*.42)*1.25,q);
  gl_FragColor=vec4(vT*en*boy*kir*(1.-smoothstep(uYak,uUz,vSis)),1.); }`;function _8(e,t,n,r,i){let{B:a,SOK:o,uzak:s,yuk:c}=e,l=u6(57),u=[],d=new eo,f=[1,.6,.27],p=[1,.74,.46],m=[.86,.92,1],h=(e,t,n,r,i,a,o=0)=>u.push([e,n,t,r,i[0]*a,i[1]*a,i[2]*a,l()+o]);for(let e of a){let t=s(e.x,e.z);if(t>66||Math.hypot(e.x-60,e.z+90)>1500)continue;let n=l(),r=e.y-p6+e.h*(.35+.5*l());n<.86&&h(e.x+(l()-.5)*e.w*.6,e.z+(l()-.5)*e.d*.6,r,1.6+l()*2.4,n<.62?p:n<.76?f:m,(.55+.75*l())*(t>40?.55:1))}for(let e of o)if(e.sahil)for(let t=2;t<e.L.length;t+=3){let[n,r]=e.L[t];s(n,r)<30&&Math.hypot(n-60,r+90)<1500&&h(n,r,c(n,r)-p6+6.4,1.5,f,.85)}for(let e of t){if(e.serit||e.D.su?.tunel)continue;let t=Math.round(e.cap/7),n=Math.min(e.boy,90);for(let r=0;r<t;r++){let i=r/t*6.2832+l()*.2,a=e.cap*(.55+.35*l()),o=e.x+Math.cos(i)*a,c=e.z+Math.sin(i)*a;s(o,c)<45&&s(o,c)>-40&&h(o,c,e.y-p6+n*(.2+.5*l()),2+l()*2.6,l()<.7?p:m,.6+.6*l())}e.id===`fener`&&h(e.x,e.z,e.y-p6+e.boy*.9,5,p,2.4)}h(128,205,30,8,p,1.5),h(-330,66,62,10,p,1.1);for(let e=u.length-1;e>0;e--){let t=Math.floor(l()*(e+1));[u[e],u[t]]=[u[t],u[e]]}let g=u.splice(0).slice(0,r?620:1600),_=[];if(n){let e=Math.cos(n.don),t=-Math.sin(n.don);for(let r=-112;r<=112.1;r+=8)for(let i of[-8.4,8.4]){let a=r+(l()-.5)*7,o=n.x+a*e-i*t,s=n.z+a*t+i*e,c=n.x+r*e-i*t,u=n.z+r*t+i*e,d=42.8+4.8*(1-(r/120)**2);(r/8+ +(i>0))%2==0&&h(o,s,d+5,1.8+l()*2.6,l()<.5?p:[.3,.86,.66],.35+.45*l(),1),_.push([c,p6+d+5,u])}}let v=u.splice(0),y=new xp(1,1).translate(0,.5,0),b={uGece:S3.uGece,uSaat:S3.uSaat,uKesit:b3,uYak:{value:900},uUz:{value:4e3}},x=new cm({uniforms:b,vertexShader:h8,fragmentShader:g8,transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1}),S=e=>{let t=new Ch;t.index=y.index,t.setAttribute(`position`,y.attributes.position);let n=new Float32Array(e.length*4),r=new Float32Array(e.length*4);e.forEach((e,t)=>{n.set(e.slice(0,4),t*4),r.set(e.slice(4),t*4)}),t.setAttribute(`yer`,new ou(n,4)),t.setAttribute(`ton`,new ou(r,4)),t.instanceCount=e.length;let i=new nu(t,x);return i.frustumCulled=!1,i.renderOrder=2,d.add(i),i},C=S(g),w=S(v),T=S(i.flatMap(()=>[-7,0,6].map(()=>[0,6.5,0,4.2,...p.map(e=>e*.8),l()]))).geometry.attributes.yer;T.setUsage(nr);let E=new oc().setFromPoints(_.map(e=>new W(...e))),D=new xu({size:5,color:0xffd9a0,transparent:!0,blending:2,depthWrite:!1}),O=new Eu(E,D);O.frustumCulled=!1,d.add(O);{let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,`#fff`),n.addColorStop(.3,`rgba(255,255,255,.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),D.map=new nd(e)}return d.sayi=[g.length,v.length],d.hafif=e=>{C.geometry.instanceCount=Math.ceil(g.length*(e?.6:1))},d.gez=(e,t)=>{let r=e>.02;if(d.visible=r,!r)return;b.uYak.value=t.near,b.uUz.value=t.far;let a=n&&n.u.uT.value>.93&&S3.uSehir.value>1.6;w.visible=O.visible=a,C.visible=S3.uSehir.value>1.6,D.opacity=e*.95,i.forEach((e,t)=>{let n=e.g.position,r=Math.cos(e.g.rotation.y),i=-Math.sin(e.g.rotation.y);[-7,0,6].forEach((a,o)=>{let s=(t*3+o)*4;T.array[s]=n.x+a*r,T.array[s+2]=n.z+a*i,T.array[s+1]=e.g.visible?6.5:0})}),T.needsUpdate=!0},d}function v8(e,t=[]){let n=[y6,...t,...Object.values(Eb),()=>b8(e),()=>b8(1)],r=()=>{n.shift()?.(),n.length&&setTimeout(r)};setTimeout(r)}var y8={},b8=e=>y8[+!!e]??=x8(e);function x8(e){let t=(e,t)=>{let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r.set(t,e*3);return e.setAttribute(`color`,new _s(r,3)),e.deleteAttribute(`uv`),e},n=(n,r,i,a,o)=>{let s=new bp(1,e?1:2),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),a=c.getY(e),s=c.getZ(e),l=.86+.13*Math.sin(t*6.1+a*4.3)+.12*Math.sin(s*7.7-a*5.1+t*2.3),u=(a+1)/2,d=o?Math.max(.12,Math.sin(Math.min(1,.16+u*.92)*3.05))*.9:1;c.setXYZ(e,t*l*i*(o?d/Math.max(.35,Math.sqrt(1-a*a*.8)):1),n+(o?u*r:a*l*r),s*l*i*(o?d/Math.max(.35,Math.sqrt(1-a*a*.8)):1))}return s.computeVertexNormals(),t(s,a)},r=(n,r,i,a,o)=>{let s=new bp(a,+!e),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=.82+.36*Math.abs(Math.sin(c.getX(e)*5.1+c.getY(e)*7.3+c.getZ(e)*3.7));c.setXYZ(e,c.getX(e)*t+n,c.getY(e)*t*.9+r,c.getZ(e)*t+i)}return s.computeVertexNormals(),t(s,o)},i=t(new sd(.16,.26,4,5).toNonIndexed().translate(0,1.8,0),[.07,.05,.035]);return[c6([i,r(0,5.6,0,2.3,[.05,.13,.035]),r(1.3,4.4,.6,1.6,[.035,.1,.03]),r(-1.2,4.8,-.6,1.7,[.07,.16,.04])]),r(0,.7,0,.85,[.05,.12,.035]),r(0,0,0,1,[.3,.29,.27]),c6([i.clone(),n(.7,11.5,1.25,[.022,.06,.026],1)]),c6([t(new sd(.14,.24,7.4,5).toNonIndexed().translate(0,3.6,0),[.1,.065,.045]),n(8.1,1.25,3.5,[.04,.095,.034]),n(9,.95,2.2,[.05,.115,.04])])]}function S8(e,t,n){let r=u6(4),i=b8(n),a=new eo,o=new wi,s=new ni,c=new W(0,1,0);for(let n of[0,1,2,3,4]){let l=e.filter(e=>e[4]===n);if(!l.length)continue;let u=new um({vertexColors:!0,roughness:.92,flatShading:!0});u.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float ne; uniform float uT;`).replace(`#include <begin_vertex>`,`vec3 transformed=position*(ne<0.?1.:smoothstep(ne,ne+.03,uT)); vAg=(instanceMatrix*vec4(position,1.)).xyz; vBoyu=position.y;`).replace(`attribute float ne;`,`attribute float ne; varying vec3 vAg; varying float vBoyu;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAg; varying float vBoyu; float ya(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float yk=ya(floor(vAg*3.2)), yi=ya(floor(vAg*8.)); diffuseColor.rgb*=(.45+.75*yk*.6+.75*yi*.5)*(.6+.09*vBoyu);`)};let d=new mu(i[n].clone(),u,l.length),f=new Float32Array(l.length);l.forEach((e,t)=>{let n=e[3]*(.9+r()*.25);d.setMatrixAt(t,o.compose(new W(e[0],e[1],e[2]),s.setFromAxisAngle(c,r()*6.28),new W(n,n,n))),f[t]=e[5]}),d.geometry.setAttribute(`ne`,new ou(f,1)),d.receiveShadow=!0,a.add(d)}return a}function C8(e,t){let{halka:n,dilim:r,r:i,y:a}=e,o=[],s=[];for(let t=0;t<n;t++)for(let s=0;s<r;s++){let c=s/r*Math.PI*2,l=e.duz?i*t:e.esit?i*t/(n-1):i*t*3/130,u=-Math.sin(c)*l;o.push(Math.cos(c)*l,a[t*r+s],e.kes?Math.min(u,e.kes):u)}for(let t=0;t<n-1;t++)for(let n=0;n<r;n++){let i=t*r+n,a=t*r+(n+1)%r,c=(o[i*3]+o[(a+r)*3])/2,l=(o[i*3+2]+o[(a+r)*3+2])/2;e.delik?.some(([e,t,n])=>c>e&&c<t&&l>n)||s.push(i,i+r,a+r,i,a+r,a)}let c=new oc;c.setAttribute(`position`,new q(o,3)),c.setIndex(s),c.computeVertexNormals();let l=new um({roughness:.95});l.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uYar:{value:i*(e.esit?1:.99)}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vY,vDn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vY=position; vDn=normal;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vY,vDn; uniform float uT,uYar; float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <color_fragment>`,`float a=nn(vY.xz*.12)*.6+nn(vY.xz*.5)*.3+nn(vY.xz*2.)*.1; vec3 cam=mix(vec3(.10,.07,.045),vec3(.24,.18,.12),a), cim=mix(vec3(.02,.06,.018),vec3(.055,.12,.03),a); diffuseColor.rgb=mix(cam,cim,max(smoothstep(a*.6,a*.6+.25,(uT-.55)*2.6),smoothstep(5.,18.,vY.y+a*8.-4.))); float kn=length(vY.xz)/uYar+(nn(vY.xz*.09)-.5)*.16, tek=nn(vec2(atan(vY.z,vY.x)*9.,length(vY.xz)*.5)); diffuseColor.rgb*=.82+.3*tek; diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.030,.056,.028),vec3(.070,.088,.050),a),smoothstep(.84,.99,kn)*.9); float dk=1.-normalize(vDn).y, kt=nn(vec2(vY.x*.05+vY.z*.05,vY.y*.42)); vec3 ky=mix(vec3(.052,.050,.047),vec3(.235,.205,.165),kt*.6+a*.4)*(.55+.75*nn(vec2((vY.x-vY.z)*.35,vY.y*.9))); diffuseColor.rgb=mix(diffuseColor.rgb,ky,smoothstep(.16,.34,dk+(a-.5)*.16));`)};let u=new nu(c,l);return u.receiveShadow=!0,u}var w8=null,T8=e=>{let t=new oc;t.setIndex(e.index);for(let n in e.attributes)t.setAttribute(n,e.attributes[n]);return t.boundingSphere=new Cs(new W(0,100,0),130),t};function E8(e){let t=new eo,n=new um({color:0xe88a10,roughness:.45}),r=new um({color:1382428,roughness:.6}),i=new um({color:9409168,roughness:.8}),a=(e,t,n)=>{let r=new W(...e),i=new W(...t),a=i.clone().sub(r),o=new od(n,a.length(),n);o.applyQuaternion(new ni().setFromUnitVectors(new W(0,1,0),a.normalize()));let s=r.add(i).multiplyScalar(.5);return o.translate(s.x,s.y,s.z)},o=2.4;if(!w8){let e=[],t=1.05;for(let n=0;n<90;n++){let r=n*o,i=[[-1.05,-1.05],[t,-1.05],[t,t],[-1.05,t]];i.forEach(([t,s],c)=>{let[l,u]=i[(c+1)%4];e.push(a([t,r,s],[t,r+o,s],.26),a(n%2?[t,r,s]:[l,r,u],n%2?[l,r+o,u]:[t,r+o,s],.13))})}let n=c6(e),r=n.index.count/90,i=[],s=(e,t,n,r,o)=>{let s=Math.round(Math.abs(t-e)/2.2);for(let c=0;c<s;c++){let l=e+(t-e)*c/s,u=e+(t-e)*(c+1)/s;i.push(a([l,n,o],[u,n,o],.18),a([l,n,-o],[u,n,-o],.18),a([l,n+r,0],[u,n+r,0],.2),a([l,n,o],[u,n+r,0],.1),a([l,n,-o],[u,n+r,0],.1))}};s(1,40,1.4,1.4,.7),s(-1,-17,1.4,1.2,.7),i.push(a([0,0,0],[0,9,0],.9),a([0,9,0],[17,2.8,0],.09),a([0,9,0],[33,2.8,0],.09),a([0,9,0],[-15,2.6,0],.09)),w8={direk:n,adim:r,kol:c6(i)}}let{direk:s,adim:c,kol:l}=w8,u=Array.from({length:e[0]},()=>{let e=new eo,a=new nu(T8(s),n),o=new eo,c=new nu(l,n),u=new nu(new od(2,2.2,1.7).translate(.4,1.2,1.9),i),d=new nu(new od(2.8,2.8,2.2).translate(-15,.8,0),i),f=new nu(new od(.16,1,.16).translate(0,-.5,0),r),p=new nu(new od(1.4,.7,9),r),m=new nu(new od(6,1,6).translate(0,.5,0),i);return o.add(c,u,d,f,p),e.add(a,o,m),e.traverse(e=>{e.castShadow=e.isMesh}),t.add(e),{g:e,d:a,u:o,k:c,ip:f,yk:p,ince:[u,d,f,p,m]}});return t.L=u,t.uzak=e=>{if(t.uz!==e){t.uz=e;for(let t of u)for(let n of t.ince)n.visible=!e}},t.gez=t=>{let n=Math.min(95.999,Math.max(0,t*96)),r=Math.floor(n),i=n-r,a=e[1][r],s=e[1][r+1];u.forEach((e,t)=>{let n=a[t],r=s[t];if(e.g.visible=!!n,!n)return;let[l,u,d,f,p,m,h,g,_]=r?n.map((e,t)=>e+(r[t]-e)*i):n,v=f-d;e.g.visible=v>3,e.H=v,e.g.position.set(l,d,-u),e.d.geometry.setDrawRange(0,Math.max(1,Math.floor(v/o))*c),e.u.position.y=v,e.u.rotation.y=m,e.k.scale.set(p/40*Math.max(_,.02),1,1);let y=p*h,b=Math.max(-v+1,g-f);e.ip.position.set(y,1.2,0),e.ip.scale.y=1.2-b,e.yk.position.set(y,b,0)})},t}function ex(e,t,n){let r=t.grup.filter(e=>e.iz?.[0]&&e.say>50),i=Array.from({length:97},(e,t)=>r.map(({iz:e})=>{let r=e[t],i=r?Math.hypot(r[0],r[3]):0;return i<.05?null:[r[9],r[10],0,r[11],n,Math.atan2(r[3],r[0]),.62,r[11]*.55,i]})),a=E8([r.length,i]),o=e.gez,s=e.children.filter(e=>e.iz);e.add(a),e.vt=a,a.uzak(!0),e.gez=e=>{o(e);for(let e of s)e.visible=!1;a.gez(e)}}var tx=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},nx=`float dh2(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float gr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dh2(i),dh2(i+vec2(1,0)),f.x),mix(dh2(i+vec2(0,1)),dh2(i+vec2(1,1)),f.x),f.y);} float ky(vec2 p){return gr(p)*.5+gr(p*2.1+3.)*.28+gr(p*4.4+7.)*.15+gr(p*9.+1.)*.07;}`,rx=({n:[e,t],v:n})=>{let r=new oc,i=[],a=[];for(let n=0;n<e;n++)for(let r=0;r<t;r++)if(i.push(n/(e-1),r/(t-1)),n<e-1&&r<t-1){let e=n*t+r;a.push(e,e+t,e+t+1,e,e+t+1,e+1)}return r.setAttribute(`position`,new q(n,3)),r.setAttribute(`uv`,new q(i,2)),r.setIndex(a),r.computeVertexNormals(),r},ix=(e,t)=>{let n=new um({roughness:e?.8:.16,transparent:e,depthWrite:!e,side:2});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,S3,t),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vU; varying vec3 vY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vU=uv; vY=position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vU; varying vec3 vY; uniform float uSaat,uAc,uGece; ${nx}`).replace(`#include <color_fragment>`,e?`float d=gr(vec2(vU.x*13.+vY.x*.05,vU.y*5.-uSaat*2.6))+gr(vec2(vU.x*44.+vY.x*.1,vU.y*17.-uSaat*4.4)); diffuseColor=vec4(vec3(.66,.78,.80),smoothstep(.62,1.15,d)*min(1.,vU.x*7.)*min(1.,(1.-vU.x)*7.)*min(1.,8.*vU.y+.35)*uAc);`:`float d=ky(vec2(vU.x*7.,vU.y*34.-uSaat*.8)), kp=smoothstep(.62,.80,d+.24*smoothstep(.30,.0,vU.y)*uAc); diffuseColor.rgb=mix(mix(vec3(.008,.075,.085),vec3(.02,.17,.17),d),vec3(.62,.72,.72),kp*.8);`).replace(`#include <emissivemap_fragment>`,e?`totalEmissiveRadiance+=vec3(.20,.30,.31)*mix(.5,1.,uGece);`:``)},n};function ax(e,t){let n=e.D,r=n.su,i=new eo,a=[];if(r?.gol){let e=[],o=[],s=r.eksen,c=n.r-3;s.forEach(([t,n],r)=>{let i=Math.min(n,27)-1,a=-Math.sqrt(Math.max(1,c*c-t*t));for(let n=0;n<=6;n++)if(e.push(t,0,i+(a-i)*n/6),r<s.length-1&&n<6){let e=r*7+n;o.push(e,e+6+1,e+6+2,e,e+6+2,e+1)}});let l=new oc;l.setAttribute(`position`,new q(e,3)),l.setAttribute(`normal`,new q(e.map((e,t)=>+(t%3==1)),3)),l.setIndex(o);let u=t.clone();u.onBeforeCompile=t.onBeforeCompile,u.side=2;let d=new nu(l,u);d.receiveShadow=!0;let f={uAc:{value:0}},p=new nu(rx(r.nehir),ix(!1,f)),m=ix(!0,f),h=r.savak.map(e=>new nu(rx(e),m));p.receiveShadow=!0;let g=document.createElement(`canvas`);g.width=g.height=64;let _=g.getContext(`2d`),v=_.createRadialGradient(32,32,0,32,32,32);v.addColorStop(0,`rgba(210,235,238,.55)`),v.addColorStop(1,`rgba(210,235,238,0)`),_.fillStyle=v,_.fillRect(0,0,64,64);let y=new _c({map:new nd(g),transparent:!0,depthWrite:!1,opacity:0}),b=r.savak.map(e=>e.v.slice(-3)),x=Array.from({length:12},(e,t)=>{let n=new il(y),r=b[t%b.length];return n.position.set(r[0]+Math.sin(t*5)*9,6+t%4*4,r[2]+Math.cos(t*3)*9),n.scale.setScalar(26+t%3*8),n});i.add(d,p,...h,...x),a.push(e=>{d.position.y=r.dip+(r.gol-r.dip)*tx(.66,.975,e);let t=tx(.925,.975,e);f.uAc.value=t,p.position.y=-1.2*(1-t);for(let e of h)e.visible=t>0;y.opacity=.42*t;for(let e of x)e.visible=t>.1})}if(r?.halka){let e=new nu(new Sp(r.halka[0],r.halka[1],90,1).rotateX(-Math.PI/2),t);e.position.y=r.y,e.receiveShadow=!0,i.add(e)}if(n.zemin?.kes){let t=new xp((n.r+14)*2,41,1,1).translate(0,-20.6,n.zemin.kes),r=new um({roughness:.94,side:2});r.onBeforeCompile=t=>{Object.assign(t.uniforms,e.u,S3),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vY=position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vY; uniform float uT,uKal; ${nx} float sert(vec2 p){ float h=p.x+.32*(p.y+18.)+5.*(ky(p*.11+4.)-.5); return min(min(smoothstep(-17.4,-16.,h),smoothstep(-8.7,-10.1,h)),smoothstep(-4.2,-5.6,p.y)); }`).replace(`#include <color_fragment>`,`vec2 q=vY.xy; float rr=length(vec2(0.,q.y+18.)); bool ist=(q.x>-54.&&q.x<-33.5||q.x>37.&&q.x<54.)&&q.y>-25.9&&q.y<-2.7; bool kuyu=(q.x>-50.5&&q.x<-38.5||q.x>40.5&&q.x<51.)&&q.y>-3.; float bas=uT>.8?37.2:mix(-32.4,37.2,clamp((uT-.07)/.73,0.,1.))-.2;
          if(ist||kuyu||(abs(q.y+18.)<6.7&&q.x>-33.8&&q.x<bas)) discard;
          float dal=1.8*sin(q.x*.07+1.)+3.2*(gr(vec2(q.x*.05,4.))-.5), d=q.y+dal*step(q.y,-1.), a=ky(q*vec2(.5,1.4)), b=ky(q*3.1); vec3 c=vec3(.050,.034,.021); c=mix(c,vec3(.150,.080,.040),smoothstep(-1.4,-2.4,d)); c=mix(c,vec3(.250,.170,.095),smoothstep(-8.,-8.8,d)); c=mix(c,vec3(.150,.135,.115),smoothstep(-24.,-24.9,d)); c=mix(c,vec3(.062,.076,.090),smoothstep(-31.8,-32.7,d));
          c*=.62+.42*gr(vec2(q.x*.12,d*1.5))+.30*gr(vec2(q.x*.5,d*4.)); float se=sert(q); vec2 iv=floor(q*.55+a*1.6); vec3 tas=mix(vec3(.10,.135,.165),vec3(.24,.285,.315),dh2(iv)*.55+a*.45); tas*=.55+.45*smoothstep(.02,.14,min(fract(q.x*.55+a*1.6),fract(q.y*.55+a*1.6))); c=mix(c,tas,smoothstep(.42,.58,se)); float cak=step(.90,dh2(floor(q*1.5)))*smoothstep(.45,.2,length(fract(q*1.5)-.5)); c=mix(c,vec3(.33,.30,.26),cak*.7*(1.-se)*step(d,-8.)*step(-25.,d)); diffuseColor.rgb=c*(.60+.8*b)*1.25;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
if(uKal>.5){ float hh_=(a*1.2+b*.5)*.55; vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition), r1=cross(dy,normal), r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gg=sign(dt)*(dFdx(hh_)*r1+dFdy(hh_)*r2); normal=normalize(abs(dt)*normal-gg); }`)};let a=new nu(t,r);a.receiveShadow=!0,i.add(a)}if(r?.tunel){let t=r.U,n=new um({roughness:.92,side:2}),o={value:0};n.onBeforeCompile=n=>{Object.assign(n.uniforms,e.u,S3,{uA:o}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vY=position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vY; uniform float uT,uKal,uSaat,uGece,uA; ${nx} float suy,plc;`).replace(`#include <color_fragment>`,`if(vY.z>uA) discard; float ark=step(vY.z,.01), u=vY.x/${t.toFixed(1)}, eks=${r.dip.toFixed(1)}+${r.ek.toFixed(1)}*u*u, bas=uT>.8?${t+1}.:mix(-${t}.,${t}.,clamp((uT-.08)/.70,0.,1.))+.6; vec2 q=vec2(vY.x+vY.z*.9,vY.y);
          if(ark>.5&&length(vec2(0.,vY.y-eks))<7.05&&vY.x<bas&&uT>.06) discard;
          float tb=-26.+11.*u*u+2.4*(gr(vec2(q.x*.045,2.))-.5)+.8*(gr(vec2(q.x*.25,5.))-.5), d=q.y-tb, a=ky(q*vec2(.5,1.4)), b=ky(q*3.1); suy=smoothstep(-.12,.12,d);
          vec3 c=mix(vec3(.23,.185,.115),vec3(.150,.105,.062),smoothstep(-1.2,-3.2,d)); c=mix(c,vec3(.115,.100,.085),smoothstep(-8.,-9.,d+3.*(gr(vec2(q.x*.03,9.))-.5))); c=mix(c,vec3(.060,.074,.088),smoothstep(-20.,-21.2,d+5.*(gr(vec2(q.x*.024,3.))-.5)));
          c*=.62+.42*gr(vec2(q.x*.12,d*1.5))+.30*gr(vec2(q.x*.5,d*4.)); float cak=step(.90,dh2(floor(q*1.5)))*smoothstep(.45,.2,length(fract(q*1.5)-.5)); c=mix(c,vec3(.30,.27,.23),cak*.6*step(d,-3.)*step(-20.,d)); c*=(.60+.8*b)*1.3;
          float der=clamp(-vY.y/26.,0.,1.), isn=smoothstep(.45,.85,gr(vec2((q.x+vY.y*.35)*.085+uSaat*.05,1.)))*(1.-der)*.55; vec3 sc=mix(vec3(.020,.200,.215),vec3(.003,.050,.075),pow(der,.65))*(1.+isn); c*=mix(1.,.42,step(vY.y,-56.8)); diffuseColor.rgb=mix(c,sc*.35,suy); plc=ark*step(bas,vY.x)*(1.-smoothstep(.12,.30,abs(abs(vY.y-eks)-7.)))*step(.42,fract(vY.x/7.));`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vec3(.16,.62,.36)*plc; totalEmissiveRadiance+=suy*mix(vec3(.018,.215,.230),vec3(.002,.040,.062),pow(clamp(-vY.y/26.,0.,1.),.65))*(1.+smoothstep(.45,.85,gr(vec2((vY.x+vY.z*.9+vY.y*.35)*.085+uSaat*.05,1.)))*(1.-clamp(-vY.y/26.,0.,1.))*.6)*mix(.62,.20,uGece); totalEmissiveRadiance+=suy*vec3(.30,.42,.42)*smoothstep(-.5,-.05,vY.y)*mix(.7,.25,uGece);`)};let s=(e,t,n)=>{let r=new xp(e,t);return n(r),r},c=new nu(s(t*2,57,e=>e.translate(0,-28.5,0)),n),l=[-1,1].map(e=>new nu(s(112,57,n=>n.rotateY(-e*Math.PI/2).translate(e*t,-28.5,56)),n)),u=new nu(s(t*2,112,e=>e.rotateX(-Math.PI/2).translate(0,-57,56)),n),d=new eo;d.add(c,...l,u),d.visible=!1,i.add(d);let f=new W,p=0;i.ac=(n,r)=>{p+=Math.sign(n-p)*Math.min(Math.abs(n-p),r);let i=tx(0,1,p);return x3.value.y=1-tx(0,.5,p),o.value=112*i+.02,d.visible=p>0,e.acik=p>0,f.set(e.x,0,e.z),b3.value.set(e.x-t,e.x+t,e.z,e.z+112*i),p!==n},a.push(e=>{x3.value.x=e})}if(r?.yaris){let e=r.yaris,t=r.hiz,n=e.length,o=(e,t,n,r,i,a)=>new od(e,t,n).translate(r,i,a),s=(e,t)=>new sd(.42,.42,.5,10).rotateX(Math.PI/2).translate(e,.42,t),c=c6([o(2.4,.5,1.5,-.5,.45,0),o(2.6,.32,.6,1.9,.42,0),o(1.5,.75,.55,-1,.95,0)]),l=c6([s(2,1),s(2,-1),s(-1.9,1),s(-1.9,-1),o(.6,.12,2.3,3.1,.25,0),o(.5,.5,1.9,-2.6,1.05,0),o(.7,.35,.5,.2,.8,0)]),u=new mu(c,new um({roughness:.28,metalness:.2}),9),d=new mu(l,new um({color:724240,roughness:.6}),9),f=[[.45,.03,.025],[.03,.1,.3],[.55,.56,.56],[.02,.22,.18],[.55,.2,.02],[.06,.065,.08],[.1,.28,.48],[.5,.38,.05],[.28,.05,.16]],p=new wi,m=new K,h=new W,g=new W,_=new W,v=new W,y=new W(0,1,0),b=f.map((e,t)=>(n-4-t*5.5+n)%n),x=S3.uSaat.value;f.forEach((e,t)=>u.setColorAt(t,m.setRGB(...e)));for(let e of[u,d])e.frustumCulled=!1,e.castShadow=!0,i.add(e);a.push(r=>{if(u.visible=d.visible=r>.95,r<=.95)return;let i=S3.uSaat.value,a=Math.min(.1,Math.max(0,i-x));x=i;for(let r=0;r<9;r++){b[r]=(b[r]+a*(3+13*t[Math.floor(b[r])%n])*(1-r*.006))%n;let i=b[r],o=Math.floor(i)%n,s=i-Math.floor(i),c=e[o],l=e[(o+1)%n],f=e[(o+2)%n],m=(r%3-1)*1.1;g.set(l[0]-c[0]+(f[0]-l[0]-l[0]+c[0])*s,l[1]-c[1],l[2]-c[2]+(f[2]-l[2]-l[2]+c[2])*s).normalize(),v.crossVectors(g,y).normalize(),_.crossVectors(v,g),h.set(c[0]+(l[0]-c[0])*s,c[1]+(l[1]-c[1])*s,c[2]+(l[2]-c[2])*s).addScaledVector(v,m),p.makeBasis(g,_,v).setPosition(h),u.setMatrixAt(r,p),d.setMatrixAt(r,p)}u.instanceMatrix.needsUpdate=d.instanceMatrix.needsUpdate=!0})}if(r?.buhar){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,.55)`),n.addColorStop(.5,`rgba(255,255,255,.22)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let o=new nd(e),s=r.buhar.flatMap((e,t)=>Array.from({length:13},(n,r)=>{let a=new il(new _c({map:o,transparent:!0,depthWrite:!1,opacity:0,rotation:r*2.1}));return i.add(a),{s:a,b:e,f:r/13+t*.04,i:r}}));a.push(e=>{let t=tx(.95,.99,e),n=.85-.45*S3.uGece.value;for(let{s:e,b:r,f:i,i:a}of s){if(e.visible=t>0,!t)continue;let o=(i+S3.uSaat.value*.022)%1;e.position.set(r[0]+42*o*o+Math.sin(a*3.1+o*4)*4*(.4+o),r[1]-8+62*o,r[2]-14*o*o+Math.cos(a*2.3)*4*(.4+o)),e.scale.setScalar(26+40*o),e.material.color.setScalar(n),e.material.opacity=t*.62*tx(0,.1,o)*(1-tx(.45,1,o))}})}return i.children.length?(i.gez=e=>{for(let t of a)t(e)},i):null}var ox=e=>t=>`${(t*100).toLocaleString(`tr-TR`,{minimumFractionDigits:e,maximumFractionDigits:e})} puan`,sx={santral:4e3,avrasya:4,ikiz:1850,kopru:1,liman:620,stadyum:10,kule:.02,baraj:100,metro:.12,gokdelen:1200,finans:500,hastane:6,fabrika:3,atlama:6,roket:1,aritma:3,mendirek:3,adalar:2},cx={liman:e=>`${Math.round(e)} gün`,atlama:e=>`${Math.round(e)} adım`,ruzgar:e=>`${Math.round(e)} saat`,metro:ox(1),kule:ox(1),kopru:ox(0),kavsak:ox(0)},lx={ruzgar:cx.ruzgar},ux=[`Verimlilik`,`Efficiency`],dx=[`Takvim verimi`,`Schedule efficiency`],fx=[`Hedefin karşılığı`,`Share of target`],px={ikiz:[ux],gokdelen:[ux],baraj:[ux],roket:[ux],metro:[fx],finans:[fx],kopru:[fx],havalimani:[dx,12.5/14],halka:[dx,283.5/328.5]},mx=e=>e[+!!d()],hx=(e,t)=>h((lx[e.id]||e.sy.yaz)(t)),gx=e=>{let t=sx[e.id]??0,n=e.karar.t,r=e.sy.v,i=r(1,0),a=r(1,1);return{h:t,k:n,a:i,b:a,c:r(n,null),cok:a>i,enb:Math.max(t,r(0,null),r(n,null),i,a)}},_x=e=>e.replace(/ /g,`\xA0`),vx=(e,t)=>{let n=cx[e.id]||e.sy.yaz,r=h(n(Math.abs(t)));return r===h(n(0))?r:`${t>0?`+`:`−`}${r}`},yx=(e,t)=>e.cok?t>=e.h-1e-9:t<=e.h+1e-9,bx=[`liman`,`stadyum`,`viyaduk`,`kule`];function xx(e,t,n,r){if(bx.includes(e.id))return``;let i=gx(e),a=e.sy.v(t,n),o=i.enb*1.04,s=e=>`${Math.min(100,Math.max(0,e)/o*100)}%`,c=a-i.h;return`<div class="serit ${r}"><i><u style="width:${s(a)}"></u><s style="left:${s(i.h)}"></s></i><div><span>${mx([`Olması gereken`,`Target`])} <b>${hx(e,i.h)}</b></span><span>${mx([`Sapma`,`Variance`])} <b class="sp">${vx(e,c)}</b></span></div></div>`}var Sx=300,Cx=120,wx=48,Tx=e=>2+e*292,Ex=e=>{let t=gx(e),n=[0,1].map(n=>Array.from({length:49},(r,i)=>e.sy.v(i/wx,i/wx<=t.k?null:n))),r=n.flat().concat(t.h,t.c),i=Math.min(...r),a=Math.max(...r);return{q:t,D:n,Yy:e=>10+(1-(e-i)/(a-i||1))*100}},e5=(e,t)=>{let{k:n,a:r,b:i}=gx(e),a=Math.min(1,t/(e.gun*(1-n)));return{m:n+(1-n)*a,f:a,son:i+(r-i)*a,b:i}};function t5(e,t,n){let{Yy:r}=Ex(t),{m:i,f:a,son:o,b:s}=e5(t,n),c=t.sy.v(i,i<=t.karar.t?null:0),l=Math.min(.28,1-i),u=Array.from({length:25},(e,t)=>{let n=t/24,r=n*n*(3-2*n);return[i+l*n,l?c+(o-c)*r:o]}).concat([[1,o]]),d=e.querySelector(`.sapma`),f=e=>d.querySelector(e),p=n>0;d.classList.toggle(`gecti`,p),d.style.setProperty(`--f`,`${Math.round(a*100)}%`),f(`.lg`).setAttribute(`d`,u.map(([e,t],n)=>`${n?`L`:`M`}${Tx(e).toFixed(1)} ${r(t).toFixed(1)}`).join(``)),f(`.uy`).setAttribute(`cx`,Tx(i)),f(`.uy`).setAttribute(`cy`,r(c)),f(`circle.lg2`).setAttribute(`cy`,r(o)),f(`.gecr`).value=n,d.querySelectorAll(`[data-g]`).forEach(e=>e.setAttribute(`aria-pressed`,+e.dataset.g===n));let m=vx(t,0),h=vx(t,Math.abs(o-s)).replace(`+`,``),g=Math.round(t.karar.t*t.gun);return f(`.gecr`).setAttribute(`aria-valuetext`,mx([`${n} gün geç, sonuç ${hx(t,o)}`,`${n} days late, result ${hx(t,o)}`])),f(`.bedel`).innerHTML=p?`<div><span>${mx([`${n} gün geç kalmanın bedeli`,`Cost of acting ${n} ${n===1?`day`:`days`} late`])}</span><b>${h===m?mx([`Henüz yok`,`None yet`]):h}</b></div><p>${mx([`${g+n}. günde müdahale edilirse sonuç: ${_x(hx(t,o))}`,`Result if you act on day ${g+n}: ${_x(hx(t,o))}`])}</p>`:`<p>${mx([`Noktayı sağa çekin, geç kalmanın bedelini görün.`,`Drag the dot to the right to see what a late response costs.`])}</p>`,i}var n5=(e,t)=>{let n=e.karar.t,r=Math.min(1,Math.max(n,(t*Sx-2)/292));return Math.round((r-n)*e.gun)};function r5(e){let{q:t,D:n,Yy:r}=Ex(e),{h:i,k:a,a:o,b:s,c}=t,l=e=>e.map((e,t)=>`${t?`L`:`M`}${Tx(t/wx).toFixed(1)} ${r(e).toFixed(1)}`).join(``),u=Math.round(a*wx),d=e=>e.slice(u).map((e,t)=>`${t?`L`:`M`}${Tx((t+u)/wx).toFixed(1)} ${r(e).toFixed(1)}`).join(``),f=n[0].slice(u).map((e,t)=>`${t?`L`:`M`}${Tx((t+u)/wx).toFixed(1)} ${r(e).toFixed(1)}`).join(``)+n[1].slice(u).map((e,t)=>`L${Tx((t+u)/wx).toFixed(1)} ${r(e).toFixed(1)}`).reverse().join(``)+`Z`,p=Math.round(a*e.gun),m=e.gun-p,g=c-i,_=yx(t,c),v=Math.max(i,c)*1.02||1,y=e=>Math.max(0,e)/v*100,b=px[e.id],x=b?b[1]??(t.cok?c/i:i/c):0,S=(e,t,n)=>`<div class="pg"><span>${e}</span><b>${t}</b><i>${n}</i></div>`;return`<div class="duel"><div class="ds"><span>${h(`Janus’suz`)}</span><b>${hx(e,o)}</b></div><div class="dj"><span>${h(`Janus’la`)}</span><b>${hx(e,s)}</b></div><p><span>${h(e.sy.ad)}</span><b>${mx([`Aradaki fark`,`Difference`])} ${vx(e,Math.abs(o-s)).replace(`+`,``)}</b></p></div>
  <figure class="sapma"><figcaption>${mx(_?[`İyi gidiş de kanıtıyla görünür`,`Good progress shows too, with proof`]:[`Sapma erken görülür`,`The variance shows early`])}</figcaption><div class="cz"><svg viewBox="0 0 ${Sx} ${Cx}" role="img" aria-label="${h(e.sy.ad)}: ${h(`Janus’suz`)} ${hx(e,o)}, ${h(`Janus’la`)} ${hx(e,s)}"><path class="alan" d="${f}"/><path class="kr z" d="M2 ${r(i)}H294"/><path class="kr" d="M${Tx(a)} 0V${Cx}"/><path class="lo" d="${l(n[0].slice(0,u+1))}"/><path class="lk" pathLength="1" d="${d(n[0])}"/><path class="li" pathLength="1" d="${d(n[1])}"/><circle class="lk" cx="${Tx(1)}" cy="${r(n[0][wx])}" r="4"/><circle class="li" cx="${Tx(1)}" cy="${r(n[1][wx])}" r="4"/><path class="lg" d=""/><circle class="lg2" cx="${Tx(1)}" cy="${r(s)}" r="4"/><circle class="uy" cx="${Tx(a)}" cy="${r(c)}" r="6.5"/></svg><u class="imlec"></u></div>
  <div class="gec"><input class="gecr" type="range" min="0" max="${m}" value="0" step="1" style="margin-left:calc(${Tx(a)/Sx*100}% - 11px);width:calc(${(Tx(1)-Tx(a))/Sx*100}% + 22px)" aria-label="${mx([`Müdahale kaç gün gecikirse`,`How many days late you act`])}"><div class="kisa">${[0,30,60,90].filter(e=>e<m).map(e=>`<button data-g="${e}" aria-pressed="${!e}">${mx(e?[`+${e} gün`,`+${e} days`]:[`Hemen`,`At once`])}</button>`).join(``)}</div><div class="bedel" aria-live="polite"><p>${mx([`Noktayı sağa çekin, geç kalmanın bedelini görün.`,`Drag the dot to the right to see what a late response costs.`])}</p></div></div>
  <div class="uyari"><b>${mx(_?[`${p}. gün kontrolü`,`Check on day ${p}`]:[`${p}. gün uyarı`,`Alert on day ${p}`])}</b><span>${mx(_?[`İş hedefin önünde, harcamayı kısmak gerekmez.`,`Work is ahead of target, so there is no need to cut spending.`]:[`Bitişe ${m} gün var, düzeltmek için zaman kalır.`,`${m} days to the finish, so there is time to correct.`])}</span></div>
  <div class="acl"><span><u class="rk"></u>${h(`Janus’suz`)}</span><span><u class="ri"></u>${h(`Janus’la`)}</span><span class="lga"><u></u>${mx([`Geç müdahale`,`Late response`])}</span><span><s></s>${mx([`Olması gereken`,`Target`])} ${hx(e,i)}</span></div></figure>
  <figure class="plan"><figcaption>${mx(_?[`Kontrol günü: plan ve gerçekleşen`,`On the check day: plan and actual`]:[`Uyarı günü: plan ve gerçekleşen`,`On the alert day: plan and actual`])}</figcaption>${S(mx([`Olması gereken`,`Target`]),hx(e,i),`<u class="rm" style="width:${y(i)}%"></u>`)}${S(mx([`Gerçekleşen`,`Actual`]),hx(e,c),`<u class="rg" style="width:${y(Math.min(i,c))}%"></u><u class="${_?`ri`:`rk`}${c<i?` eksik`:``}" style="width:${y(Math.abs(g))}%"></u>`)}
  <div class="sonuc ${_?`si`:`sk`}"><div><span>${mx([`Sapma`,`Variance`])}</span><b>${vx(e,g)}</b></div>${b?`<div class="halka"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle class="v" cx="20" cy="20" r="16" pathLength="100" stroke-dasharray="${Math.min(100,x*100).toFixed(1)} 100"/></svg><div><span>${mx(b[0])}</span><b>${h(`%${Math.round(x*100)}`)}</b></div></div>`:``}</div></figure>`}var i5=e=>{let t=gx(e);return vx(e,t.c-t.h)},a5=e=>mx([e?`${e} şantiye hedefinden sapıyor`:`Bütün şantiyeler hedefinde`,e?`${e} ${e===1?`site is`:`sites are`} off target`:`Every site is on target`]),o5=[{id:`butce`,ad:`Bütçe aşımı`,L:[`gokdelen`,`metro`,`kubbe`,`finans`]},{id:`gecikme`,ad:`Gecikme`,L:[`havalimani`,`liman`,`kopru`,`kampus`]},{id:`hakedis`,ad:`Hakediş`,L:[`stadyum`,`istasyon`,`hastane`,`tersane`]},{id:`taseron`,ad:`Taşeron ve alım`,L:[`kavsak`,`lojistik`,`teras`,`fuar`]},{id:`rapor`,ad:`Raporlama`,L:[`gozlemevi`,`ruzgar`,`veri`,`adalar`]}],s5=[[`gokdelen`,`fabrika`,`metro`,`kubbe`,`finans`,`mendirek`,`ikiz`,`radar`,`roket`,`otel`,`kavsak`,`gunes`,`fuar`,`tersane`,`santral`],[`havalimani`,`hastane`,`halka`,`liman`,`kampus`,`stadyum`,`cark`,`kopru`,`aritma`,`avrasya`,`pist`,`cip`],[`istasyon`,`gozlemevi`,`kule`,`kongre`,`adalar`,`kutuphane`,`akvaryum`,`lojistik`,`piramit`,`sarmal`,`opera`,`fener`,`gazdepo`,`ruzgar`,`ayasofya`]],c5=()=>{let e=new Date;return Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5)},l5=`sehir-sabah`,u5=0;try{u5=+localStorage.getItem(l5)||0}catch{}var d5=(e=c5())=>({id:`sabah`,ad:`Sabah turu`,L:s5.map(t=>t[e%t.length])}),f5=()=>{u5=c5();try{localStorage.setItem(l5,u5)}catch{}},p5=e=>{let t=u5===c5();return`<h1>${h(t?`Bugünün turu tamam`:`Bugün 3 proje kararınızı bekliyor`)}<i>.</i></h1>${t?`<p>${h(`Yarın üç yeni proje kararınızı bekliyor.`)}</p>`:``}<div class="sabah">${d5().L.map(t=>{let n=e.findIndex(e=>e.id===t),r=e[n];return`<button data-i="${n}"><b>${p(r)}</b><strong>${i5(r)}</strong><span>${h(r.sy.ad)}</span></button>`}).join(``)}</div><button class="nasil bas" data-e="sabah">${h(t?`Turu yeniden gez`:`Sabah turuna başla`)}</button>`},m5=()=>`https://januscontrol.com/${d()?`en/`:``}#demo`,h5=e=>(Math.floor((new Date().getTime()/864e5+3)/7)*17+6)%e.length;function g5(e,t){let n=e.gecik;e.gecik=e.karar.sec[t].gun||0;let r=.94,i=e.olc(r,e.ilerle(r),t,e.karar.t,e,r*e.gun+e.gecik);return e.gecik=n,i.buyuk}var _5=`sehir-kararlar`,v5={};try{v5=JSON.parse(localStorage.getItem(_5))||{}}catch{}var y5=(e,t)=>{if(!(e in v5)){v5[e]=t;try{localStorage.setItem(_5,JSON.stringify(v5))}catch{}}},b5=e=>{let t=e.filter(e=>e.id in v5);return{L:t,n:t.length,iyi:t.filter(e=>v5[e.id]===1).length}},x5=e=>v5[e.id],S5=()=>{v5={};try{localStorage.removeItem(_5)}catch{}},C5=0;function w5(e){let t=document.querySelector(`#bildir`);t.textContent=h(e),t.classList.add(`var`),clearTimeout(C5),C5=setTimeout(()=>t.classList.remove(`var`),2600)}async function T5(e,t,n){let r={title:e,text:e,url:t};if(n&&navigator.canShare?.({files:[n]})&&(r.files=[n]),navigator.share&&matchMedia(`(pointer:coarse)`).matches)try{await navigator.share(r);return}catch(e){if(e.name===`AbortError`)return}try{await navigator.clipboard.writeText(t),w5(`Bağlantı kopyalandı`)}catch{prompt(h(`Bağlantıyı kopyalayın`),t)}}async function E5(e){let t=b5(e),n=1200,r=1200,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);await document.fonts?.ready;let o=(e,t,n,r,i=`#f1f7fa`,o=550,s=`left`)=>(a.font=`${o} ${r}px "Geist Variable",system-ui,sans-serif`,a.fillStyle=i,a.textAlign=s,a.fillText(e,t,n),a.measureText(e).width),s=a.createLinearGradient(0,0,0,r);s.addColorStop(0,`#061a29`),s.addColorStop(1,`#01070f`),a.fillStyle=s,a.fillRect(0,0,n,r);let c=a.createRadialGradient(n*.8,r*.1,0,n*.8,r*.1,800);c.addColorStop(0,`rgba(61,240,143,.16)`),c.addColorStop(1,`rgba(61,240,143,0)`),a.fillStyle=c,a.fillRect(0,0,n,r),o(`NABU`,90,145,50,`#f1f7fa`,700),o(`INTELLIGENCE`,92,180,19,`#b4c5d1`,600),o(h(`Şantiyede verdiğim kararlar`),90,345,46,`#b4c5d1`,450);let l=o(`${t.iyi}`,84,560,230,`#3df08f`,600);o(`/ ${t.n}`,84+l+30,560,110,`#f1f7fa`,500),o(h(`sorunu ilk seferde çözdüm`),90,640,46,`#f1f7fa`,500),e.forEach((e,t)=>{let n=x5(e);a.fillStyle=n===1?`#3df08f`:n===0?`#e8553f`:`rgba(255,255,255,.10)`,a.beginPath(),a.roundRect(90+t%15*68,730+Math.floor(t/15)*68,54,54,10),a.fill()});let u=90;for(let[e,t]of[[`#3df08f`,`Çözüldü`],[`#e8553f`,`Kaçtı`],[`rgba(255,255,255,.18)`,`Gezilmedi`]])a.fillStyle=e,a.beginPath(),a.roundRect(u,958,26,26,6),a.fill(),u+=40+o(h(t),u+38,981,28,`#b4c5d1`,450)+44;return o(`nabu-intelligence.com/${d()?`en/city`:`sehir`}`,90,1110,40,`#f1f7fa`,550),new Promise(e=>i.toBlob(t=>e(new File([t],d()?`city-result.png`:`sehir-karnesi.png`,{type:`image/png`})),`image/png`))}var e7=(e,t)=>{let n=g5(e,t),r=g5(e,1-t);return`<li class="${t?`dogru`:`yanlis`}"><b>${p(e)}</b><span>${h(e.karar.sec[t].ad)}</span><div><em>${h(n[0])}</em><strong>${h(n[1])}</strong><small>${h(t?`Diğer karar:`:`Janus’la:`)} ${h(r[1])}</small></div></li>`},t7=(e,t)=>{let n=t.filter(e=>e.secim!==null),r=n.filter(e=>e.secim===1).length,i=e.id===`sabah`;return`<h2 tabindex="-1">${h([`Karar vermediniz`,`Bir karar verdiniz`,`İki karar verdiniz`,`Üç karar verdiniz`,`Dört karar verdiniz`][n.length])}<i>.</i></h2><p>${h(r===n.length?`Hepsinde sorunu büyümeden yakaladınız.`:r?`Bir kısmında sorun büyümeden yakalandı. Kaçanların bedeli aşağıda.`:`Bu yolun bedeli aşağıda. Janus’la aynı projeler böyle bitmezdi.`)}</p>${i?`<p>${h(`Janus’ta gün böyle başlar: sapma sabah önünüze gelir, kararı siz verirsiniz.`)}</p>`:``}<ul class="kararlar">${n.map(e=>e7(e,e.secim)).join(``)}</ul><div class="son"><a class="ana" href="${m5()}" target="_blank" rel="noopener">${h(`Bunu kendi projenizde görün`)}</a><button data-e="baska">${h(i?`Şehre dön`:`Başka bir dert seç`)}</button><button data-e="hesap">${h(`Kendi rakamınızı deneyin`)}</button><button data-e="turpay">${h(`Turu paylaş`)}</button></div><small>${h(`Örnek proje verisi`)}</small>`},n7=e=>{let t=b5(e);return`<h2 tabindex="-1">${h(`Şehir karneniz`)}<i>.</i></h2><div class="puan"><b>${t.iyi}</b><span>/ ${t.n}</span><p>${h(`sorunu ilk kararda çözdünüz`)}</p></div><div class="kareler" aria-hidden="true">${e.map(t=>`<button data-i="${e.indexOf(t)}" title="${p(t)}" tabindex="-1" class="k${x5(t)??``}"></button>`).join(``)}</div><p class="acikla"><span><i class="k1"></i>${h(`Çözüldü`)}</span><span><i class="k0"></i>${h(`Kaçtı`)}</span><span><i></i>${h(`Gezilmedi`)}</span></p><div class="son"><button class="ana" data-e="karnepay">${h(`Karneyi paylaş`)}</button><button data-e="karneindir">${h(`Resmi indir`)}</button><button data-e="sil">${h(`Baştan başla`)}</button></div><small>${h(`Kararlarınız yalnız bu tarayıcıda saklanır.`)}</small>`},r7=()=>`<div class="hesap"><p>${h(`Üç rakam girin, projenizin bu gidişle kaça biteceğini görün. Kule de girdiğiniz işe göre yükselir.`)}</p>${[[`hb`,`Onaylı bütçe (milyon)`,1200,1,1e6],[`hy`,`Yapılan iş (%)`,60,1,100],[`hh`,`Bugüne kadar harcanan (milyon)`,782.6,0,1e6]].map(([e,t,n,r,i])=>`<label for="${e}"><span>${h(t)}</span><input id="${e}" type="number" inputmode="decimal" step="any" min="${r}" max="${i}" value="${n}"></label>`).join(``)}<div class="hs" aria-live="polite"></div><a class="git" href="${m5()}" target="_blank" rel="noopener">${h(`Bunu kendi projenizde görün`)}</a><small>${h(`Rakamlarınız bu sayfadan çıkmaz.`)}</small></div>`;function i7(e){let t=t=>parseFloat(e.querySelector(t).value),n=t(`#hb`),r=t(`#hy`)/100,i=t(`#hh`),a=e.querySelector(`.hs`),o=e=>Math.round(e).toLocaleString(d()?`en-US`:`tr-TR`);if(!(n>0)||!(r>0)||r>1||!(i>0))return a.innerHTML=`<p>${h(`Bütçe ve harcanan sıfırdan büyük, yapılan iş 1 ile 100 arasında olmalı.`)}</p>`,null;let s=n*r/i,c=n/s,l=c-n,u=l/n,f=u>.03?`kotu`:u>.005?`orta`:`iyi`,p=d()?`million`:`milyon`;return a.innerHTML=`<div class="buyuk ${f}"><span>${h(`Bu gidişle bitiş`)}</span><b>${o(c)} ${p}</b></div><dl><div><dt>${h(`Bütçeden fark`)}</dt><dd>${l>=.5?`+`:``}${o(l)} ${p}</dd></div><div><dt>${h(`Harcanan her 100 karşılığı yapılan iş`)}</dt><dd>${o(s*100)}</dd></div><div><dt>${h(`Bitirmek için gereken`)}</dt><dd>${o(Math.max(0,c-i))} ${p}</dd></div></dl>`,r}var a7=[],o7=(e,t=0)=>(a7[t]??=new Intl.NumberFormat(`tr-TR`,{minimumFractionDigits:t,maximumFractionDigits:t})).format(e),s7=e=>Math.abs(e)<.05?`0 ₺`:Math.abs(e)>=1e3?`${o7(e/1e3,2)} milyar ₺`:`${o7(e,+(Math.abs(e)<10))} milyon ₺`,c7=(e,t=0)=>`%${o7(e*100,t)}`,l7=(e,t,n)=>{let r=e=>.09*Y(.18,.62,e),i=r(Math.min(e,n));return t===1&&e>n?i+(.03-i)*Y(n,n+.2,e):r(e)},u7=(e,t,n)=>{let r=e=>.02+.04*Y(.1,.45,e);return t===1&&e>n?r(n)+(.025-r(n))*Y(n,n+.25,e):r(e)},d7=[Array.from({length:12},(e,t)=>t<8?.335+.0215*t:.52+.045*(t-8)),Array.from({length:12},(e,t)=>.335+.03*t)],f7=(e,t)=>d7[e].filter(e=>e+.006<=t).length,p7=(e,t,n)=>{let r=e=>.81-.14*Y(.3,.47,e);return e<=n||t===null?r(e):t===1?r(n)+(.86-r(n))*Y(n,n+.16,e):r(n)-.05*Y(n,n+.2,e)},m7=[{id:`ikiz`,semt:`levent`,ad:`İkiz Kuleler`,konu:`Bütçe`,x:0,z:-505,gun:780,az:.35,soru:`Bu gökdelen kaça bitecek?`,giris:`Maliyet her katta biraz daha kayıyor. Çoğu projede bu, iş bitince anlaşılır.`,karar:{t:.36,metin:`Harcanan para, yapılan işin değerini geçmeye başladı.`,sec:[{ad:`Ay sonu raporunu bekle`,son:`Kayma sürdü. Rapor geldiğinde fark artık kapanmıyordu.`},{ad:`Bugün önlem al`,son:`Fark küçükken görüldü ve bütçeye yakın bitirildi.`}]},olc:(e,t,n,r)=>{let i=1850,a=l7(e,n,r);return{buyuk:[`Bitiş tahmini`,s7(i*(1+(t>.01?a:0))),a>.045?`kotu`:a>.02?`orta`:`iyi`],cift:[[`Yapılan işin bütçesi`,i*t,i],[`Harcanan`,i*t*(1+a),i]],yaz:s7,satir:[[`Onaylı bütçe`,s7(i)],[`Bütçeden fark`,`${a>5e-4?`+`:``}${s7(i*a)}`]]}},janus:`Janus yapılan işi harcanan parayla her gün karşılaştırır ve bitiş maliyetini tahmin eder.`,goz:[`Tamamlanan`,``,`Kalan iş`]},{id:`kopru`,semt:`besiktas`,ad:`Boğaz Köprüsü`,konu:`Haftalık plan`,x:299,z:-377,don:-.359,serit:1,gun:900,az:-.2,soru:`Bu haftanın sözü tutuldu mu?`,giris:`İki yaka, iki ekip. Köprü ancak ikisi aynı anda ortaya varırsa birleşir.`,karar:{t:.48,metin:`Anadolu yakası geride kalıyor. Eksik 14 işin 9’unda parça geç gelmiş.`,sec:[{ad:`Daha hızlı çalışsınlar`,gun:35,son:`Parça yine geç geldi, birleşme 35 gün kaydı.`},{ad:`Sebebe bir sorumlu ata`,gun:5,son:`Parçalar gününde geldi, haftalık plan %86 tuttu.`}]},olc:(e,t,n,r,i)=>{let a=p7(e,n,r);return{buyuk:[`Haftalık planın tutma oranı`,c7(a),a<.72?`kotu`:a<.82?`orta`:`iyi`],cift:[[`Avrupa yakası`,f7(0,e),12],[`Anadolu yakası`,f7(1,e),12]],yaz:e=>`${e} / 12 parça`,satir:[[`Planlanan birleşme`,`${Math.round(i.gun*.7)}. gün`],[`Beklenen birleşme`,`${Math.round(i.gun*.7)+i.gecik}. gün`]]}},janus:`Janus her haftanın sözünü ve tutulmayan işin sebebini kaydeder, tekrar eden sebebi öne çıkarır.`,goz:[`Tamamlanan`,``,`Kalan iş`,`Geciken iş`]},{id:`liman`,semt:`kadikoy`,ad:`Konteyner Limanı`,konu:`İş programı`,x:375,z:498,don:-.891,gun:620,az:-.62,soru:`Bir teslimat gecikirse ne olur?`,giris:`Rıhtım, ray, vinç, ilk gemi: her iş bir öncekini bekler.`,karar:{t:.42,metin:`Vinç sevkiyatı 20 gün gecikecek.`,sec:[{ad:`Sevkiyatı bekle`,gun:20,son:`Arkadaki bütün işler 20 gün kaydı.`},{ad:`İşlerin sırasını değiştir`,gun:6,son:`Saha işleri öne alındı, kayıp 6 güne indi.`}]},olc:(e,t,n,r,i)=>{let a=i.gecik;return{buyuk:[`Açılış`,`${i.gun+a}. gün`,a>10?`kotu`:a?`orta`:`iyi`],gantt:[[`Rıhtım`,0,.34],[`Saha betonu`,.12,.46],[`Vinç montajı`,.42,.68],[`Konteyner sahası`,.6,.86],[`İlk gemi`,.86,1]].map(([e,t,n])=>[e,t,n,t>=r-.001?a/i.gun:0]),satir:[[`Planlanan açılış`,`${i.gun}. gün`],[`Gecikmenin bedeli`,s7(a*.9)]]}},janus:`Janus gecikmenin hangi işleri iteceğini ve kaça mal olacağını aynı ekranda gösterir.`,goz:[`Tamamlanan`,``,`Kalan iş`,`Geciken iş`]},{id:`stadyum`,semt:`besiktas`,ad:`Stadyum`,konu:`Hakediş`,x:-160,z:-215,gun:730,az:.55,soru:`Yaptığınız işin parası nerede?`,giris:`İş sahada bitiyor ama hakediş haftalar sonra hazırlanıyor.`,karar:{t:.4,metin:`Bir bölüm daha tamamlandı. Hakediş ne zaman hazırlansın?`,sec:[{ad:`Ay sonunda, elle`,son:`Yapılan iş ortalama 45 gün faturasız bekliyor.`},{ad:`İş bittikçe`,son:`Bekleme 10 güne indi, para daha erken geliyor.`}]},gecikme:(e,t,n)=>t===1?45-35*Y(n,n+.08,e):45,olc:(e,t,n,r,i)=>{let a=2400,o=e>=1?1:i.ilerle(e-i.gecikme(e,n,r)/i.gun);return{buyuk:[`Faturasız bekleyen`,s7(a*Math.max(0,t-o)),t-o>.05?`kotu`:t-o>.02?`orta`:`iyi`],cift:[[`Yapılan iş`,a*t,a],[`Hakedişi hazır`,a*o,a]],yaz:s7,satir:[[`Sözleşme tutarı`,s7(a)],[`Ortalama bekleme`,`${o7(i.gecikme(e,n,r))} gün`]]}},janus:`Janus onaylanan metrajı sözleşme fiyatıyla eşler ve hakediş taslağını çıkarır. Onay sizde kalır.`,goz:[`Hakedişi hazır`,`Yapıldı, faturası bekliyor`,`Kalan iş`]},{id:`viyaduk`,semt:`besiktas`,ad:`Vadi Viyadüğü`,konu:`Günlük beton`,x:-455,z:-570,gun:540,az:.3,soru:`Beton planın neresinde?`,giris:`Tabliye her ayaktan iki yana dilim dilim dökülür. Kaçan bir gün, sonraki dilimi bekletir.`,karar:{t:.33,metin:`Bugünkü döküm yetişmedi.`,sec:[{ad:`Haftaya telafi ederiz`,gun:24,son:`Telafi edilemedi, açık 24 güne büyüdü.`},{ad:`Ekibi bugün kaydır`,gun:4,son:`Diğer ayakta devam edildi, kayıp 4 günde kaldı.`}]},olc:(e,t,n,r,i,a)=>{let o=18400,s=i.ilerle(Math.min(1,a/i.gun));return{buyuk:[`Planın gerisinde`,`${o7(Math.max(0,o*(s-t)))} m³`,s-t>.03?`kotu`:s-t>.004?`orta`:`iyi`],cift:[[`Planlanan beton`,o*s,o],[`Dökülen beton`,o*t,o]],yaz:e=>`${o7(e)} m³`,satir:[[`Toplam beton`,`${o7(o)} m³`],[`Bitiş`,`${i.gun+i.gecik}. gün`]]}},janus:`Janus dökülen betonu her gün planla karşılaştırır, sapma aynı gün görünür.`,goz:[`Dökülen`,``,`Kalan iş`,`Geciken iş`]},{id:`kule`,semt:`uskudar`,ad:`Yayın Kulesi`,konu:`Demir`,x:500,z:-70,gun:460,az:.5,soru:`Gelen demir nereye gitti?`,giris:`Kamyonla gelen tonaj ile yapıya giren tonaj nadiren aynıdır.`,karar:{t:.38,metin:`Sahaya gelen demir, yapıya girenden belirgin fazla.`,sec:[{ad:`Şantiye sonunda bakarız`,son:`Fark her katta büyüdü, nedeni bulunamadı.`},{ad:`Farkı bugün sor`,son:`Fazla kesim bulundu, fire olağan düzeye indi.`}]},olc:(e,t,n,r)=>{let i=2100,a=u7(e,n,r);return{buyuk:[`Açıklanamayan demir`,`${o7(i*t*a)} ton`,a>.045?`kotu`:a>.03?`orta`:`iyi`],cift:[[`Yapıya giren`,i*t,i*1.06],[`Sahaya gelen`,i*t*(1+a),i*1.06]],yaz:e=>`${o7(e)} ton`,satir:[[`Projedeki demir`,`${o7(i)} ton`],[`Fark oranı`,c7(a,1)]]}},janus:`Janus irsaliyeyi, projedeki tonajı ve yapılan imalatı yan yana koyar.`,goz:[`Tamamlanan`,``,`Kalan iş`]}],h7=(e,t,n,r,i)=>(a,o)=>a<=i?t+e*Y(i-.12,i,a):t+e+((o===1?r:n)-e)*Y(i,i+.28,a);Object.entries({ikiz:[`Bitiş tahmini`,s7,(e,t)=>1850*(1+l7(e,t,.36))],kopru:[`Haftalık planın tutma oranı`,c7,(e,t)=>p7(e,t,.48)],liman:[`Açılış`,e=>`${Math.round(e)}. gün`,h7(20,620,20,6,.42)],stadyum:[`Ortalama bekleme`,e=>`${o7(Math.round(e))} gün`,(e,t)=>t===1?45-35*Y(.4,.48,e):45],viyaduk:[`Planın gerisinde`,e=>`${Math.round(e)} gün`,h7(1,0,24,4,.33)],kule:[`Açıklanamayan demir`,e=>c7(e,1),(e,t)=>u7(e,t,.38)]}).forEach(([e,[t,n,r]])=>{m7.find(t=>t.id===e).sy={ad:t,yaz:e=>n(e),v:r}});var g7=[{id:`kuzey`,ad:`Kuzey Boğaz`,konu:`Kazanılan, harcanan, kalan`,az:-.62,r:640,x:540},{id:`levent`,ad:`Levent`,konu:`Bütçe ve planlama`,az:.1},{id:`besiktas`,ad:`Beşiktaş`,konu:`Saha ve hakediş`,az:.25},{id:`eyup`,ad:`Eyüp`,konu:`Satın alma ve taşeron`,az:-.2},{id:`fatih`,ad:`Tarihi Yarımada`,konu:`Kayıt ve kararlar`,az:.15},{id:`uskudar`,ad:`Üsküdar`,konu:`Takip ve erken uyarı`,az:-.25},{id:`kadikoy`,ad:`Kadıköy`,konu:`Süre ve kaynaklar`,az:-.35},{id:`tuzla`,ad:`Tuzla`,konu:`Ölçmek ve öngörmek`,az:.1},{id:`adalar`,ad:`Adalar`,konu:`Portföy ve raporlar`,az:.1}],_7=e=>e<.05?`0 ₺`:`${o7(e,+(e<20&&Math.abs(e-Math.round(e))>.05))} milyon ₺`,v7=e=>t=>`${o7(Math.round(t))} ${e}`,y7=e=>`${o7(Math.round(e/10)*10)} ₺`,X=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_={})=>{let[v,y,b,x,S,C]=m,w=(e,t,n)=>e<=n?y+(b-y)*Y(.08,n,e):b+((t===1?S:x)-b)*Y(n,n+.28,e),T=e=>({ad:e[0],son:e[1],...e[2]?{gun:e[2]}:{}}),E=f[2]||p[2];return{id:e,semt:t,ad:n,konu:r,x:i,z:a,gun:o,az:s,soru:c,giris:l,karar:{t:u,metin:d,sec:[T(f),T(p)]},janus:g,goz:[`Tamamlanan`,``,`Kalan iş`,E?`Geciken iş`:``],..._,sy:{ad:v,yaz:C,v:(e,t)=>w(e,t,u)},olc:(e,t,n,r,i)=>{let a=w(e,n,r),o=(a-S)/(x-S);return{buyuk:[v,C(a),o>.55?`kotu`:o>.2?`orta`:`iyi`],satir:h(a,n,t,i),..._.cift?{cift:_.cift(t,a),yaz:_.cyaz}:{}}}}},b7=[X(`baraj`,`kuzey`,`Kemer Baraj`,`Yapılan iş ve harcama`,1e3,-1130,600,.12,`Para harcandı. Karşılığında ne yapıldı?`,`Harcamaya tek başına bakınca iyi giden proje bile kötü görünür.`,.55,`Bütçenin %57’si harcandı. Yönetim harcamayı kısmak istiyor.`,[`Harcamayı kıs`,`Planın önündeki iş gereksiz yavaşladı, 30 gün kaybedildi.`,30],[`Yapılan işle karşılaştır`,`İşin %59’u bitmiş: planın önünde, bütçenin içinde.`],[`1 ₺ ile yapılan iş`,100,104,96,104,e=>`${o7(e)} kuruş`],()=>[[`Onaylı bütçe`,`3,2 milyar ₺`]],`Janus planlanan, kazanılan ve harcanan tutarı aynı grafikte gösterir. İyi giden proje de kanıtıyla görünür.`,{don:-1.918,yuks:125,hy:50,el:.33,kat:1,cift:(e,t)=>[[`Yapılan işin bütçesi`,3200*e,3300],[`Harcanan`,3200*e*100/t,3300]],cyaz:s7}),X(`metro`,`kuzey`,`Metro Hattı`,`Kalem kalem kâr`,690,-905,360,.14,`Kâr hangi metrede eridi?`,`Toplama bakınca proje hâlâ kârda görünür. Eriyen kısım altta kalır.`,.4,`Makine sert kayada yavaşladı. Kâr %12’den %8,4’e indi.`,[`Toplam kârda, devam`,`Erime sürdü, nedeni iş bitince anlaşıldı.`],[`Kalemi aç, nedeni bul`,`Sert kaya bedeli belgesiyle istendi, kâr toparlandı.`],[`Kalan kâr oranı`,.12,.084,.05,.11,e=>c7(e,1)],(e,t,n)=>[[`Planlanan kâr oranı`,`%12`],[`Örülen halka`,`${Math.min(1200,Math.round(1200*n/.84))} / 1200 halka`]],`Janus her tünel halkasını sözleşme kalemine bağlar. Hangi kalemin kazandırdığı, hangisinin erittiği görünür.`,{don:-1.93,yuks:58,hy:-3,el:.17,kat:.82}),X(`gokdelen`,`kuzey`,`Teraslı Kuleler`,`Bitiş tahmini`,330,-1330,600,.1,`Bu gidişle kaça bitecek?`,`On ikinci katta görülebilecek sonuç, çoğu projede son katta öğrenilir.`,.52,`12 kat bitti: işin %60’ı yapıldı, bütçenin %65’i harcandı.`,[`Kalan katlarda toparlanır`,`Toparlanmadı, bütçe 104 milyon ₺ aşıldı.`],[`Bugünden önlem al`,`Kalan işler yeniden pazarlık edildi, aşım 36 milyon ₺’ye indi.`],[`Bitiş tahmini`,1200,1304,1304,1236,_7],e=>[[`Onaylı bütçe`,`1.200 milyon ₺`],[`Bütçeden fark`,`+${_7(e-1200)}`]],`Janus kalan işi bugünkü verimle hesaplar. Bütçe aşımı son katta değil, on ikinci katta görünür.`,{don:.93}),X(`havalimani`,`kuzey`,`Havalimanı`,`Kazanılan takvim`,-380,-1330,720,.25,`Kaç ay geride olduğunuzu biliyor musunuz?`,`Terminal, apron ve kule aynı anda ilerler. Gecikme parayla anlatılınca kimse kaç ay olduğunu anlamaz.`,.583,`14. aydasınız ama yapılan iş, planda 12,5. ayın işi.`,[`Sonda toparlarız`,`Açık büyüdü, bitiş 24. aydan 27. aya kaydı.`,86],[`Kritik işi öne al`,`Çatı öne alındı, kayıp iki haftaya indi.`,15],[`Planın gerisinde`,0,45,86,15,v7(`gün`)],(e,t,n,r)=>[[`Planlanan bitiş`,`${r.gun}. gün`],[`Beklenen bitiş`,`${r.gun+(t===null?Math.round(e):r.gecik)}. gün`]],`Janus gecikmeyi para değil zaman olarak söyler: kaç ay geridesiniz, bu gidişle ne zaman biter.`,{don:.35,yuks:80,el:.32,kat:.95}),X(`finans`,`levent`,`Finans Merkezi`,`Birim maliyet`,90,-790,900,.3,`1 m³ betondan size ne kalıyor?`,`Birim fiyatı herkes bilir. Birim maliyet çoğu zaman teklif dosyasında kalmış bir tahmindir.`,.4,`Betonun gerçek maliyeti teklifteki rakamı geçti.`,[`Teklif fiyatıyla devam et`,`Maliyet artmaya devam etti, kâr üçte bire indi.`],[`Pozu aç, nedeni bul`,`Pompa ve fire düzeltildi, kâr toparlandı.`],[`m³ başına kâr`,500,340,180,450,y7],e=>[[`Satış fiyatı`,`5.000 ₺`],[`Gerçek maliyet`,y7(5e3-e)]],`Janus her pozu malzeme, işçilik ve makineye ayırır, gerçekleşen maliyetle yan yana koyar.`),X(`kup`,`levent`,`Küp Konutlar`,`Keşiften plana`,-160,-760,610,-.28,`Keşiften iş planı nasıl çıkar?`,`Yüzlerce kalem, boş bir sayfa. Plan her projede baştan, elle gruplanır.`,.3,`Kalemlerin yarısından çoğu hâlâ hiçbir işe bağlı değil.`,[`Tek tek elle grupla`,`Saha işe başladı, plan hâlâ eksik.`],[`Hazır öneriyi incele`,`Öneri düzeltilip onaylandı, her kalemin bir işi var.`],[`Plana bağlanmamış kalem`,993,640,410,0,v7(`kalem`)],()=>[[`Keşifteki kalem`,`993`],[`Önerilen aktivite`,`141`]],`Yapay zekâ keşiften bir plan yapısı önerir, miktarları sistem hesaplar. Kabul, düzeltme ve ret sizindir.`),X(`kutuphane`,`levent`,`Kütüphane`,`Keşiften bütçeye`,260,-1080,520,.3,`Keşif değişti. Bütçe biliyor mu?`,`Keşif, iş paketi, maliyet ve bütçe ayrı dosyalardaysa zincir ilk değişiklikte kopar.`,.36,`Keşif değişti, bütçe eski miktarla duruyor.`,[`Ay sonunda toplu düzelt`,`Değişiklikler birikti, bütçe gerçeği göstermiyor.`],[`Zinciri bugün yenile`,`Yeni miktarlar bütçeye işlendi, onaylı sürüm kilitlendi.`],[`Bütçeye yansımayan değişiklik`,0,9,24,0,_7],()=>[[`Onaylı bütçe`,`186 milyon ₺`]],`Janus’ta keşif, iş paketi, maliyet ve bütçe tek zincirdir. Baştaki değişiklik sona kadar görünür.`),X(`kubbe`,`levent`,`Botanik Bahçe`,`Bütçe farkı`,-20,-1020,560,-.26,`Bütçe neden 40 milyon arttı?`,`Eski bütçenin üzerine yazılırsa bu soruya kimse cevap veremez.`,.42,`Bütçe artıyor. Yeni rakam nasıl kaydedilsin?`,[`Eskisinin üzerine yaz`,`40 milyon ₺ arttı, nedenini gösteren kayıt kalmadı.`],[`Dondur, farkı ayır`,`Artışın her kuruşunun nedeni belli: çoğu fiyat.`],[`Nedeni bilinmeyen artış`,0,18,40,0,_7],(e,t)=>t===1?[[`Birim fiyat`,`22 milyon ₺`],[`Yeni kapsam`,`10 milyon ₺`],[`Miktar ve süre`,`8 milyon ₺`]]:[[`Toplam artış`,`40 milyon ₺`]],`Janus her bütçe sürümünü dondurur ve iki sürüm arasındaki farkı nedenlerine ayırır.`),X(`sarmal`,`levent`,`Bahçe Kulesi`,`Vinç gideri`,-230,-1010,700,-.3,`Vincin parasını hangi iş ödeyecek?`,`Kule vinç ayda 900.000 ₺. Çoğu projede “genel gider” olur ve kimse sahiplenmez.`,.34,`Vinç gideri birikiyor. Nereye yazılsın?`,[`Genel gidere yaz`,`Gider sahipsiz kaldı, işlerin gerçek maliyeti görünmüyor.`],[`Saatini işine yaz`,`Kim kullandıysa gider onun işine gitti.`],[`Sahipsiz vinç gideri`,0,2.7,9,0,_7],()=>[[`Aylık vinç gideri`,`900.000 ₺`],[`Saat ücreti`,`5.000 ₺`]],`Vincin karekodu okutulur, saat girilir. Janus gideri kullanan işlere dağıtır.`),X(`kampus`,`levent`,`Üniversite Kampüsü`,`Aksama nedeni`,110,-1290,640,-.29,`Haftalık plan neden tutmuyor?`,`Pazartesi söz verilir, cuma unutulur. Nedeni yazılmayan aksama tekrar eder.`,.38,`22 aksamanın 11’i aynı nedenden: malzeme geç geliyor.`,[`Ekibi sıkıştır`,`Ekip hızlandı ama malzeme yine geç geldi.`,28],[`Tedariki düzelt`,`Engel kalktı, haftada tek iş aksıyor.`,5],[`Haftada aksayan iş`,1,4,5,1,v7(`iş`)],()=>[[`İncelenen süre`,`8 hafta`]],`Janus her aksamanın nedenini kaydeder ve en çok tekrar edeni öne çıkarır.`),X(`istasyon`,`besiktas`,`Tren Garı`,`Hakediş kontrolü`,-440,-300,580,-.18,`Kurduğunuz her kemer hakedişte mi?`,`Yapılıp hakedişe girmeyen işi o sırada siz finanse edersiniz.`,.42,`Kurulan üç kemer hakedişte yok.`,[`Sonraki aya kalsın`,`Eksik büyüdü: yedi kemerin parası bekliyor.`],[`Eksikleri bugün ekle`,`Kurulan her kemer hakedişte.`],[`Hakedişe girmeyen`,0,3,7,0,v7(`kemer`)],()=>[[`Toplam`,`50 kemer`]],`Janus yapılan iş ile hakedişe giren işi kalem kalem karşılaştırır, eksik olanı listeler.`,{cift:(e,t)=>{let n=Math.round(50*e);return[[`Kurulan kemer`,n,50],[`Hakedişteki kemer`,Math.max(0,n-Math.round(t)),50]]},cyaz:e=>`${e}`}),X(`hastane`,`besiktas`,`Şehir Hastanesi`,`Betondan paraya`,-420,-850,760,.29,`Döktüğünüz beton ne zaman paraya döner?`,`Saha defterinden hakedişe giden yol haftalar sürebilir.`,.32,`Bugün 120 m³ döküldü. Miktar ofise nasıl gitsin?`,[`Ay sonunda defterden`,`Miktarlar geç geldi, hakediş her ay gecikti.`],[`Aynı gün telefondan`,`Şef onayladı, iş döküldüğü ayın hakedişine girdi.`],[`Dökümden hakedişe`,30,38,52,6,v7(`gün`)],()=>[[`Bugünkü döküm`,`120 m³`],[`Karşılığı`,`600.000 ₺`]],`Miktar bir kez girilir. Janus ilerlemeyi, geliri ve hakedişi ondan hesaplar.`),X(`kavsak`,`eyup`,`Yonca Kavşak`,`Taşeron fiyatı`,-722,-558,540,-.3,`Taşeron anlaştığınız fiyatta mı?`,`Her hakediş tek başına makul görünür. Toplamına bakan olmazsa fark büyür.`,.4,`Son hakedişte birim fiyat yine biraz yüksek.`,[`Makul görünüyor, öde`,`Fark birikti: anlaşılan fiyatın %24 üzerinde.`],[`Sınır koy, aşanı incele`,`Aşan kalemler geri döndü, fark %5’te kaldı.`],[`Anlaşılan fiyatın üzerinde`,0,.14,.24,.05,e=>c7(e)],e=>[[`Anlaşılan birim fiyat`,`500 ₺`],[`Gerçekleşen`,`${o7(Math.round(500*(1+e)))} ₺`]],`Janus sözleşme fiyatını bütün hakedişlerle karşılaştırır. Koyduğunuz sınırı aşan kalem işaretlenir.`),X(`lojistik`,`eyup`,`Lojistik Merkezi`,`Taşeron hakedişi`,-966,-601,420,.29,`Bu hakediş ödensin mi?`,`İmzadan önce sözleşmeye, miktara, fiyata ve onaylı ilerlemeye bakmak gerekir.`,.45,`Taşeron 3,1 milyon ₺ istedi. Onaylı işin karşılığı 2,7 milyon ₺.`,[`İmzala, sonra bakarız`,`Fazla ödeme her ay tekrar etti.`],[`Beş kontrolü yap`,`2,7 milyon ₺ ödendi, fazlası gerekçesiyle geri döndü.`],[`Fazla ödenen`,0,.4,1.9,0,_7],()=>[[`İstenen`,`3,1 milyon ₺`],[`Onaylı iş`,`2,7 milyon ₺`]],`Janus hakedişi sözleşme, onaylı miktar ve birim fiyatla yan yana getirir. Onay sizde kalır.`),X(`fabrika`,`eyup`,`Çimento Fabrikası`,`Fiyat farkı`,-880,-850,680,.28,`Zammı kim ödeyecek?`,`Bütçe eski fiyatlarla duruyorsa zammın etkisi ancak fatura gelince görülür.`,.38,`Çimentoya zam geldi.`,[`Faturayı bekle`,`Fiyat farkı geç istendi, zammın çoğu sizde kaldı.`],[`Farkı her ay hesapla`,`Sözleşme formülü işledi, çoğu işverenden alınacak.`],[`Sizde kalan zam`,0,4,11,3,_7],()=>[[`Toplam zam etkisi`,`14 milyon ₺`]],`Janus her malzemeyi endeksine bağlar, zammı işverenden alınacak ve sizde kalan diye ayırır.`),X(`gazdepo`,`eyup`,`Gaz Tankları`,`Fatura dağıtımı`,-640,-800,470,-.29,`Bu fatura hangi işin?`,`Muhasebe sahaya sorar, saha muhasebeye. Fatura ortada kalır.`,.36,`Yeni bir maliyet kodu geldi, hiçbir işle eşleşmiyor.`,[`Genel gidere at`,`Aynı kod her ay geldi, sahipsiz gider büyüdü.`],[`Kodu bir kez tanıt`,`Sonraki faturalar kendiliğinden yerini buldu.`],[`İşi belli olmayan gider`,0,6,18,0,_7],()=>[[`Kaynak`,`ERP kayıtları`]],`Janus ERP kayıtlarını tanımlı kurallarla işlere dağıtır, çözülemeyeni listede gösterir.`),X(`fuar`,`eyup`,`Fuar Merkezi`,`Alım fiyatı`,-560,-1080,390,-.29,`Demiri gerçekte kaça aldık?`,`Üç fatura, üç ayrı fiyat. Düz ortalama yanıltır, çok alınan daha çok sayılmalı.`,.35,`Ağırlıklı alım fiyatı bütçeyi ton başına 900 ₺ geçti.`,[`Aynı fiyattan al`,`Fark kalan alımlarda da sürdü.`],[`Bu rakamla pazarlık et`,`Kalan 2.000 ton daha uygun fiyata bağlandı.`],[`Ton başına fark`,0,900,1400,250,y7],e=>[[`Bütçedeki fiyat`,`27.500 ₺`],[`Ortalama alım`,y7(27500+e)]],`Janus gerçek alım fiyatını miktarla ağırlıklandırır, farkı kalan miktarla çarpıp gösterir.`),X(`opera`,`fatih`,`Konser Salonu`,`Keşif revizyonu`,-250,462,820,.2,`Hangi keşif dosyası güncel?`,`Üç kişi üç dosyaya bakınca aynı kalemin üç farklı miktarı olur.`,.34,`Sahada üç ayrı keşif dosyası dolaşıyor.`,[`En yeni tarihliyi kullan`,`Bazı kalemler eski miktarla yapıldı.`],[`Onaylı olanı kilitle`,`Herkes aynı miktara bakıyor.`],[`Miktarı tutmayan`,0,38,96,0,v7(`kalem`)],()=>[[`Keşifteki kalem`,`993`]],`Janus’ta her değişiklik yeni bir revizyondur. Onaylanan kilitlenir, bütün raporlar onu kullanır.`,{deniz:1,don:.35}),X(`ayasofya`,`fatih`,`Ayasofya Camii`,`Saha fotoğrafı`,-480,365,900,.3,`Kapanan işin altında ne olduğunu kim gördü?`,`Kurşun levha serilince altındaki onarım bir daha görünmez.`,.62,`Kubbede 1.240 m² yenilendi. 450\xA0m²’sinin fotoğrafı yok.`,[`Defter yeter, devam`,`Denetim kanıt istedi, kaplama yer yer yeniden söküldü.`,26],[`Kapatmadan önce fotoğrafla`,`Her onarım kaydının fotoğrafı var.`],[`Fotoğrafı olmayan iş`,0,450,1210,120,v7(`m²`)],(e,t,n,r)=>{let i=r.ilerle(.62),a=n<i?1240*n/i:1240+760*(n-i)/(1-i);return[[`Yenilenen kaplama`,`${o7(Math.round(a))} m²`],[`Fotoğraflı kayıt`,`${o7(Math.max(0,Math.round(a-e)))} m²`]]},`Janus’ta saha ekibi ilerlemeyi telefondan girer, fotoğrafını ekler. Şef onaylarken ikisini birlikte görür.`,{don:-.5,el:.4,kat:1.22,hy:30}),X(`kongre`,`fatih`,`Kongre Merkezi`,`Toplantı kararı`,-740,230,600,.32,`Geçen toplantıda ne karar aldık?`,`Beş kişiye sorun, beş farklı cevap alın.`,.4,`Beş kararın kimde olduğu belli değil.`,[`Herkes notuna baksın`,`Kararlar unutuldu, aynı konular yeniden açıldı.`],[`Tutanağa sahibiyle yaz`,`Her kararın bir sahibi ve tarihi var.`],[`Sahibi olmayan karar`,0,5,14,0,v7(`karar`)],()=>[[`Toplantı sıklığı`,`Haftada bir`]],`Janus’ta yayımlanan tutanak kilitlenir. Yapay zekâ aksiyonları önerir, onay sizde kalır.`),X(`muze`,`fatih`,`Müze`,`Yetki`,-1e3,220,640,.29,`Rakamlarınızı kim görüyor?`,`E-postayla giden dosyanın kaç kopyası olduğunu kimse bilmez.`,.36,`Dokuz kişi görmemesi gereken rakamları görüyor.`,[`Dosyayı göndermeye devam et`,`Kopyalar çoğaldı, ayrılanlarda bile var.`],[`Rolüne göre yetki ver`,`Herkes yalnız kendi işini görüyor.`],[`Gereksiz erişim`,0,9,21,0,v7(`kişi`)],()=>[[`Ekip`,`42 kişi`]],`Janus’ta kimin neyi göreceğini siz belirlersiniz. Önemli işlemler kullanıcısı ve zamanıyla kaydedilir.`),X(`amfi`,`fatih`,`Açık Hava Amfisi`,`Sözleşme sürümü`,-860,480,380,.26,`İmzalı sözleşme hangisi?`,`“Son”, “son2”, “enson”. Dosya adı kanıt değildir.`,.38,`Ekipte üç ayrı sözleşme dosyası var.`,[`Adı “son” olanı aç`,`Eski sürüme göre iş yapıldı.`],[`Tek yerde, sürümle tut`,`Geçerli olan hep üstte, eskiler yerinde.`],[`Dolaşan eski sürüm`,0,3,7,0,v7(`dosya`)],()=>[[`Geçerli sürüm`,`Sürüm 3`]],`Janus sözleşme belgelerini sürümleriyle tek yerde tutar, geçerli olan hep üsttedir.`),X(`piramit`,`fatih`,`Cam Piramit`,`İş takibi`,-1130,440,500,-.29,`Aynı konu neden hâlâ açık?`,`“Ben hallederim” bir takip yöntemi değildir.`,.42,`Dört konu üçüncü toplantıda da açık.`,[`Gelecek toplantıda bakarız`,`Açık konular birikti.`],[`Kişi ve tarih ver`,`Hatırlatma gitti, işler tarihinden önce kapandı.`],[`Açık kalan konu`,0,4,11,0,v7(`konu`)],()=>[[`Hatırlatma`,`3 gün önce`]],`Janus her işe bir kişi ve bir tarih bağlar, yaklaşan ve geciken işi kendisi hatırlatır.`),X(`radar`,`uskudar`,`Radar İstasyonu`,`Ek iş`,760,130,440,.32,`Ek işi kim ödeyecek?`,`İşveren “yapın” der, iş biter. Yazılı kayıt yoksa parasını istemek zorlaşır.`,.36,`İşveren sahada sözlü bir ek iş istedi.`,[`Söz yeter, işe başla`,`İş bitti, bedeli hâlâ tartışılıyor.`],[`Söylendiği gün kaydet`,`Bedeli ve süresiyle onaylandı.`],[`Kaydı olmayan ek iş`,0,6,15,0,_7],()=>[[`Ek işlerin toplamı`,`15 milyon ₺`]],`Janus ek işi bedeli, süresi ve belgesiyle deftere alır, onaya kadar izler.`),X(`gozlemevi`,`uskudar`,`Gözlemevi`,`Rakamın kaynağı`,720,-150,480,-.29,`Bu rakam nereden çıktı?`,`Toplantıda herkes birbirine bakar, cevap sonraki toplantıya kalır.`,.4,`Raporun 11 milyon ₺’sinin belgesi bulunamadı.`,[`Sonraki toplantıya bırak`,`Belgesiz tutar büyüdü, rapora güven azaldı.`],[`Faturasına kadar in`,`Her tutarın arkasında bir belge var.`],[`Belgesi bulunamayan`,0,11,19,0,_7],()=>[[`Rapordaki toplam`,`48,2 milyon ₺`]],`Janus’ta bir rakama tıklayınca iş kalemine, oradan faturasına kadar inersiniz.`),X(`veri`,`uskudar`,`Veri Merkezi`,`Asistan`,960,-60,460,-.28,`Bir cevap için kaç kişi arıyorsunuz?`,`Maliyetin neden saptığını bilen kişi sahada, dosyası bilgisayarında.`,.38,`Yönetim soruyor: maliyet neden saptı?`,[`Telefonla araştır`,`Yedi kişi arandı, cevap ertesi güne kaldı.`],[`Asistana sor`,`Rakamı sistem hesapladı, asistan açıkladı.`],[`Cevap için aranan`,1,5,7,0,v7(`kişi`)],()=>[[`Hesabı yapan`,`Sistem`],[`Açıklayan`,`Asistan`]],`Janus’ta yapay zekâ rakam üretmez. Birim fiyat ve tutarlar varsayılan olarak ona gönderilmez.`),X(`gunes`,`uskudar`,`Güneş Kulesi`,`Erken uyarı`,1090,-300,620,.3,`Para harcandı. İş nerede?`,`Binlerce satırın birinde harcama var, ilerleme yok. Gözle bulmak zor.`,.36,`Bir işte harcama var, ilerleme sıfır.`,[`Ay sonunda bakarız`,`Fark edilene kadar üç işe daha yayıldı.`],[`Bugün sorumlusuna gönder`,`Yanlış yazılan gider aynı hafta düzeltildi.`],[`İlerlemesi olmayan harcama`,0,7,23,1,_7],()=>[[`Taranan satır`,`Binlerce`]],`Janus’un kuralları harcaması olup ilerlemesi olmayan işi bulur ve sorumlusuna gösterir.`),X(`atlama`,`uskudar`,`Kayak Kulesi`,`Yeni proje`,700,-430,410,-.29,`Yeni projeye nereden başlanır?`,`İlk ay çoğu zaman boş tablolara gider. Sırası belli olunca kısalır.`,.3,`Ekip sahada, karşılaştırılacak ilk bütçe yok.`,[`Önce iş, sonra düzen`,`Bütçe olmadığı için sapma ölçülemiyor.`],[`Altı adımı sırayla bitir`,`İlk bütçe donduruldu, her şey ölçülebiliyor.`],[`Tamamlanan kurulum`,0,2,3,6,e=>`${Math.round(e)} / 6 adım`],()=>[[`Son adım`,`İlk bütçeyi dondur`]],`Janus proje kartından ilk bütçeye kadar altı adımda ilerletir.`),X(`teras`,`uskudar`,`Teras Evler`,`Taşeron karnesi`,428,195,520,.29,`Bu taşeronla yine çalışır mısınız?`,`Cevap genelde birinin hafızasındadır. O kişi ayrılınca bilgi de gider.`,.34,`Aynı taşeron yeniden teklif verdi.`,[`Fiyatı iyi, anlaş`,`Takvimi yine tutturamadı.`,26],[`Karnesine bak, süre şartı koy`,`Zayıf yanı bilindiği için gecikme az oldu.`,6],[`Taşerondan gelen gecikme`,0,3,26,6,v7(`gün`)],()=>[[`Karne puanı`,`3,4 / 5`],[`Zayıf yanı`,`Takvim`]],`Janus anlaşılan ile gerçekleşen fiyat, miktar ve süreyi taşeronun karnesine yazar.`),X(`otel`,`uskudar`,`Boğaz Oteli`,`Kur farkı`,760,-720,720,.24,`Artışın hepsi kurdan mı?`,`Dolar yükselince her artış kura yazılır, gerçek neden arada kaybolur.`,.4,`Maliyet arttı, herkes doları gösteriyor.`,[`Kurdandır, geç`,`12 milyon ₺ artışın nedeni hiç ayrılmadı.`],[`Günün kuruyla ayır`,`9 milyon ₺ kurdan, 3 milyon ₺ gerçek artıştan.`],[`Nedeni ayrılmamış artış`,0,5,12,0,_7],(e,t)=>t===1?[[`Kurdan gelen`,`9 milyon ₺`],[`Gerçek artış`,`3 milyon ₺`]]:[[`Toplam artış`,`12 milyon ₺`]],`Janus her belgeyi kendi gününün kuruyla çevirir, kur etkisini gerçek artıştan ayırır.`),X(`cark`,`kadikoy`,`Dönme Dolap`,`Yeni program`,640,420,360,-.29,`Yeni programı herkes biliyor mu?`,`Planlamacı yeni tarihi bilir. Bütçe ve şantiye eskisinde kalır.`,.38,`Yeni iş programı geldi, 34 iş eski tarihte.`,[`Herkes dosyasını düzeltsin`,`Kimi düzeltti, kimi unuttu.`,18],[`Farkı gör, bir kez onayla`,`Bütçe ve üç haftalık plan aynı anda yenilendi.`],[`Eski tarihte kalan`,0,34,120,0,v7(`iş`)],()=>[[`Güncelleme`,`Tek dosya`]],`Janus yeni programın farkını önce size gösterir, onaylayınca bütçeyi ve saha planını yeniler.`),X(`avrasya`,`kadikoy`,`Avrasya Tüneli`,`Gereken hız`,-23,372,520,.12,`Bu hızla tünel zamanında açılır mı?`,`Makine her gün ilerliyorsa herkes işin yolunda olduğunu sanır.`,.31,`160 günde 560 halka örüldü. Planda 640 vardı.`,[`Makine çalışıyor, devam`,`Hız değişmedi, tünel 57 gün geç açıldı.`,57],[`Gereken hıza bak`,`Bakım saatleri düzenlendi, hız arttı, gecikme 8 güne indi.`,8],[`Bir günde örülen halka`,4,3.5,3.5,4.2,e=>`${o7(e,1)} halka`],(e,t,n,r)=>{let i=r.ilerle(.31),a=n<i?560*n/i:560+1040*(n-i)/(.985-i);return[[`Planlanan hız`,`4 halka`],[`Örülen halka`,`${Math.min(1600,Math.round(a))} / 1600 halka`]]},`Janus kalan işi kalan güne böler: gereken günlük hızı, son 28 günün saha hızıyla yan yana gösterir.`,{deniz:1,yuks:60,hy:-20,el:.4,kat:.78}),X(`halka`,`kadikoy`,`Halka Terminal`,`Bitiş tarihi`,980,420,730,-.3,`Bu proje ne zaman bitecek?`,`“Biraz gerideyiz” bir tarih değildir.`,.45,`Yapılan iş, plana göre bir buçuk ay geride.`,[`Arayı kapatırız`,`Hız değişmedi, bitiş 90 gün kaydı.`,90],[`Bugünden önlem al`,`Kritik işlere ekip eklendi, kayıp 20 güne indi.`,20],[`Beklenen gecikme`,0,45,90,20,v7(`gün`)],(e,t,n,r)=>[[`Planlanan bitiş`,`${r.gun}. gün`],[`Beklenen bitiş`,`${r.gun+Math.round(e)}. gün`]],`Janus gecikmeyi bugünkü hızdan hesaplar ve gün olarak söyler.`),X(`aritma`,`kadikoy`,`Arıtma Tesisi`,`Ay kapanışı`,880,720,500,-.29,`Ay neden ayın yirmisinde kapanıyor?`,`Zor olduğu için değil, sırası belli olmadığı için uzar.`,.36,`Kapanışta neyin eksik olduğunu kimse bilmiyor.`,[`Eksikleri tek tek sor`,`Kapanış ayın yirmisine sarktı.`],[`Kapanış listesini izle`,`Eksikler sıfırlandı, ay üçüncü gün kilitlendi.`],[`Kapanış için geçen süre`,8,14,20,3,v7(`gün`)],()=>[[`Kapanış adımı`,`6`]],`Janus kapanış listesinde onay bekleyeni ve dağıtılmamış gideri gösterir, sonra ayı kilitler.`),X(`roket`,`kadikoy`,`Fırlatma Rampası`,`Verim`,1170,760,660,-.29,`Harcanan 1 ₺ ne kadar iş yaptı?`,`Harcama ile yapılan iş yan yana gelmeden proje iyi mi gidiyor bilinmez.`,.4,`Harcanan her 1 ₺, 91 kuruşluk iş yapıyor.`,[`Sonda toparlanır`,`Verim düştü, bitiş tahmini büyüdü.`],[`Kaybettiren işi bul`,`Kayıp bulundu, verim toparlandı.`],[`1 ₺ ile yapılan iş`,1,.91,.84,.97,e=>`${Math.round(e*100)} kuruş`],e=>[[`Bütçe`,`500 milyon ₺`],[`Bitiş tahmini`,`${o7(Math.round(500/e))} milyon ₺`]],`Janus harcanan parayı yapılan işin bütçedeki karşılığıyla ölçer, bitiş tahminini bundan çıkarır.`),X(`akvaryum`,`kadikoy`,`Akvaryum`,`Puantaj`,545,850,450,.29,`İşçilik hangi işe gitti?`,`Puantaj kâğıtları ay sonunda yığılınca cevap tahmine kalır.`,.38,`Bu ayın 4.200 saatinin hangi işte geçtiği belli değil.`,[`Ay sonunda tahmin et`,`Saatlerin yarısı göz kararı dağıtıldı.`],[`Her gün işine yaz`,`Yarısı kalıba gitmiş, artık biliniyor.`],[`İşi belli olmayan`,0,4200,10800,0,v7(`saat`)],()=>[[`Aylık işçilik`,`5,4 milyon ₺`]],`Formen yalnız gelmeyeni işaretler. Janus saatleri işlere ve ücretlere bağlar.`,{deniz:1,don:-.5}),X(`mendirek`,`kadikoy`,`Yat Limanı`,`Risk`,700,1040,560,-.24,`Kaya geç gelirse ne kaybederiz?`,`Riski herkes bilir, tutarını kimse bilmez.`,.36,`Kaya sevkiyatının gecikme olasılığı %60.`,[`Listede dursun`,`Kaya geç geldi, hesaplanan kayıp gerçek oldu.`,24],[`2 milyon ₺ ile önlem al`,`İkinci ocakla anlaşıldı, risk küçüldü.`,3],[`Beklenen kayıp`,4,9.6,15,3,_7],()=>[[`Olasılık`,`%60`],[`Önlemin bedeli`,`2 milyon ₺`]],`Janus riski olasılık ve tutarla yazar, önlemin bedeliyle karşılaştırmanızı sağlar.`,{deniz:1,don:-.6}),X(`tersane`,`kadikoy`,`Tersane`,`Ek iş onayı`,905,1190,700,-.26,`Ek işin parası ne zaman gelecek?`,`Ek işin parası, sözleşmeye girdiği gün gelmeye başlar.`,.42,`12 milyon ₺’lik ek iş bitti, sözleşmenin haberi yok.`,[`Hesap kapanırken konuş`,`Para proje sonuna kaldı.`],[`Bugün onaya sun`,`10 milyon ₺ onaylandı, sıradaki hakedişe girdi.`],[`Onay bekleyen`,0,12,12,0,_7],(e,t)=>[[`İstenen`,`12 milyon ₺`],[`Onaylanan`,t===1?`10 milyon ₺`:`Henüz yok`]],`Janus ek işi kayıttan sözleşmeye kadar izler, hangi adımda beklediğini gösterir.`,{deniz:1,don:-.9}),X(`pist`,`tuzla`,`Yarış Pisti`,`Ölçülen ilerleme`,1480,1190,640,.12,`Herkes “%90 bitti” diyor. Yarışa yetişir mi?`,`On taşeron on ayrı yüzde söyler. Yarış tarihi ise ertelenmez.`,.33,`Biletler satışa çıkacak. Taşeronlar “%90 bitti” diyor.`,[`Söylenene güven, sat`,`Asfalt yetişmedi, yarış başka piste verildi.`,45],[`Önce sahada ölç`,`Gerçek %64 çıktı. Ekip asfalta kaydı, gecikme 6 güne indi.`,6],[`Planın gerisinde`,0,21,26,3,v7(`puan`)],()=>[[`Söylenen ilerleme`,`%90`],[`Ölçülen ilerleme`,`%64`]],`Janus ilerlemeyi onaylanan miktardan ölçer ve işleri bütçedeki payıyla toplar.`,{el:.36,kat:.68,yuks:40,hy:4}),X(`santral`,`tuzla`,`Enerji Santrali`,`İyi ve kötü ihtimal`,1190,1070,900,.45,`Santral en kötü ihtimalle kaça biter?`,`Tek rakam söylenince herkes onu kesin sanır.`,.32,`İşin %40’ı yapıldı, bütçenin %42,5’i harcandı.`,[`Tek tahminle devam et`,`Kötü ihtimal konuşulmadı ve gerçek oldu.`,35],[`Üç ihtimali masaya koy`,`Önlem erken alındı, maliyet iyi ihtimale yaklaştı.`,5],[`Bitiş tahmini`,4e3,4250,4410,4110,_7],()=>[[`İyi ihtimal`,`4.100 milyon ₺`],[`Kötü ihtimal`,`4.410 milyon ₺`]],`Janus bitiş maliyetini üç ihtimalle gösterir: iyimser, bu gidişle ve kötümser.`,{el:.36,kat:.92,yuks:66}),X(`cip`,`tuzla`,`Çip Fabrikası`,`Önümüzdeki üç hafta`,1400,830,760,.42,`Önümüzdeki üç haftaya hazır mısınız?`,`Program duvarda asılı durur. Gelecek haftanın eksiği o hafta görülür.`,.5,`Temiz oda üç hafta sonra başlıyor. 7 iş şimdiden gecikmiş.`,[`Ay sonunu bekle`,`Temiz oda ekibi geldi, saha hazır değildi.`,30],[`Geciken 7 işi bugün ele al`,`Temiz oda zamanında başladı, gecikme 4 günde kaldı.`,4],[`Geciken iş`,0,7,15,1,v7(`iş`)],()=>[[`Üç haftada planlanan`,`26 iş`]],`Janus önümüzdeki haftaların işlerini tek listede toplar, gecikenleri en üste alır.`,{el:.4,kat:.92}),X(`adalar`,`adalar`,`Beş Ada`,`Portföy`,215,850,800,.26,`Beş projeden hangisi alarm veriyor?`,`Beş ayrı rapor, beş ayrı biçim. Karşılaştırmak başlı başına bir iş.`,.38,`Projelerden biri sessizce bütçeyi aşıyor.`,[`Raporları bekle`,`Sorun ancak bir sonraki ay görüldü.`],[`Tek tabloda yan yana koy`,`Alarm veren proje iki günde bulundu.`],[`Sorunun görülme süresi`,20,28,34,2,v7(`gün`)],()=>[[`Proje`,`5`]],`Janus bütün projeleri aynı ölçüyle tek tabloda gösterir, oradan projenin kalemine inersiniz.`,{deniz:1}),X(`fener`,`adalar`,`Deniz Feneri`,`Duyuru`,-10,640,300,.29,`Fırtına uyarısını herkes duydu mu?`,`Mesaj gruba atılır. Kim okudu, belli değildir.`,.4,`Yarın 14.00’te fırtına var, vinçler duracak.`,[`Gruba mesaj at`,`17 kişinin okuyup okumadığı bilinmiyor.`],[`Kişilere gönder, okuyanı gör`,`39 kişi onayladı, üç kişi telefonla arandı.`],[`Haberi olmayan`,0,42,17,0,v7(`kişi`)],()=>[[`Sahadaki ekip`,`42 kişi`]],`Janus duyuruyu kişilere gönderir, okuyanı ve okumayanı gösterir.`,{deniz:1}),X(`ruzgar`,`adalar`,`Rüzgâr Santrali`,`Günlük rapor`,-130,960,420,.29,`Bugün şantiyede ne oldu?`,`Cevap için dört kişi aranır, sonra biri oturup rapor yazar.`,.38,`Günlük rapor her akşam ekibin saatlerini alıyor.`,[`Elle yazmaya devam et`,`Rapor uzadı, bazı günler hiç yazılmadı.`],[`Gün kendi raporunu yazsın`,`Kayıtlar gün içinde akışa düştü, rapor hazır.`],[`Rapora harcanan süre`,3,4,6,0,e=>e<.5?`Süre harcanmıyor`:`${Math.round(e)} saat`],()=>[[`Bugünkü kayıt`,`46 işlem`],[`Yapılan iş`,`1,4 milyon ₺`]],`Janus gün içindeki kayıtlardan günlük raporu kendisi hazırlar, gün kapanınca kilitler.`,{deniz:1})],Z=g7.flatMap(e=>[...m7,...b7].filter(t=>t.semt===e.id)),x7=e=>e[+!!d()],S7=13.4,C7=17.4,w7=22,T7=25.4,E7=28.6,e9=35.6,t9=.3,n9=new Set([`ikiz`,`gokdelen`,`kubbe`,`sarmal`,`lojistik`,`fabrika`,`gazdepo`,`otel`,`gunes`,`radar`,`mendirek`,`santral`]),r9=(e,t)=>e.karar.sec[t].gun||0,i9=(e,t)=>n9.has(e.id)?Math.max(0,e.sy.v(1,t)-gx(e).h):e.id===`liman`?r9(e,t)*.9:0,a9=e=>`${o7(e,+(e<9.95&&Math.abs(e-Math.round(e))>.05))} milyon ₺`,o9=e=>{let t=e.map(e=>({y:e,p:[0,1].map(t=>i9(e,t)),g:[0,1].map(t=>r9(e,t))})).filter(e=>e.p[0]>0||e.g[0]>0),n=(e,n)=>t.reduce((t,r)=>t+r[e][n],0);return{D:t,para:[n(`p`,0),n(`p`,1)],gun:[n(`g`,0),n(`g`,1)]}},s9=[[0,30,15,610,130,44,-60],[3.6,58,26,430,175,50,-190],[7,100,84,210,190,46,-300],[10.2,420,400,760,90,16,-90]],c9=[[S7,0,1],[w7,.07,.93],[T7,-.24,.8],[E7,-.27,.77],[e9,0,1]],l9=new K(1,.16,.08),u9=new K(1,.44,.05),d9=new K(.1,.86,.45);function f9({Y:e,S:t,kam:n,K:r,son:i,sakin:a,kucuk:o,bitince:s}){let c=document.querySelector(`#gosteri`),l=e=>c.querySelector(e),{D:u,para:f,gun:p}=o9(e),[m,g]=i,_=n.aspect<1,v=g.clone().add(new W(_?0:330,0,_?0:20)),y=m.clone().sub(g).multiplyScalar(_?1:1.17).add(v),b=_?330:0,x=e.reduce((e,t)=>e+t.ilerle(t9),0)/e.length,S=new Map(e.map(e=>[e,Math.min(1,Math.hypot(e.x-90,e.z-250)/1500)])),C=new U(70,60);for(let e of u)e.d=Math.hypot(e.y.x-C.x,e.y.z-C.y),e.a=e.p[0]+e.g[0]*1.5;u.sort((e,t)=>t.a-e.a);let w=[...s9.map(e=>e[0]),S7],T=e=>{let t=new gm(new Float32Array(w),new Float32Array(e.flat()),3,new Float32Array(3));return t.settings={endingStart:yn,endingEnd:yn},t},E=T([...s9.map(e=>e.slice(1,4)),y.toArray()]),D=T([...s9.map(e=>e.slice(4)),v.toArray()]),O=new eo,k={a:{value:0}},A=new nu(new sd(1,1,1,160,1,!0).translate(0,.5,0),new cm({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:k,vertexShader:`varying float h; void main(){ h=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float h; uniform float a; void main(){ float k=1.-h; gl_FragColor=vec4(vec3(1.,.80,.62)*(k*k*k*.55+smoothstep(.93,1.,k)*.5),a); }`}));A.position.set(C.x,-2,C.y),A.frustumCulled=!1,A.visible=!1,O.add(A);{let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,.9)`),n.addColorStop(.45,`rgba(255,255,255,.42)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new nd(e),i=new xp(1,1).rotateX(-Math.PI/2);for(let e of u){let t=Math.min(e.y.cap,110)*3.1;e.hale=new nu(i,new dl({map:r,transparent:!0,depthWrite:!1,blending:2,fog:!1,opacity:0})),e.hale.position.set(e.y.x,Math.max(e.y.y,0)+5,e.y.z),e.hale.scale.setScalar(t),e.y.D.su?.tunel?e.hale.scale.set(620,1,110):e.y.serit&&(e.hale.scale.set(420,1,80),e.hale.rotation.y=e.y.don||0,e.hale.position.y=44),e.hale.visible=!1,e.hale.frustumCulled=e!==u[0],O.add(e.hale)}}t.add(O),l(`.isaret`).innerHTML=u.map(e=>`<b></b>`).join(``),u.forEach((e,t)=>{e.e=l(`.isaret`).children[t]});let j={T:0,sure:0,dur:!1,zaman:0,cek:0,plan:e=>j.pl(e),pl:()=>0},M=new W,N=new W,P=new K,ee=-1,F=``,te=0,ne=0,re=[[.5,`g1`],[3.6,``],[13.3,`g2`],[15.4,`g3`],[17.9,`g4`],[20.6,`g5`],[22.02,``],[T7,`g6`],[E7,`g7`],[35,`g8`]],ie={g1:()=>[x7([`Bu şehirde 50 proje başlıyor.`,`50 projects are about to start in this city.`])],g2:()=>[x7([`Hepsi bitti.`,`All of them are finished.`])],g3:()=>[x7([`Peki kaçı para kaybetti?`,`But how many lost money?`])],g4:()=>[x7([`${u.length} proje para ya da zaman kaybetti.`,`${u.length} projects lost money or time.`]),``,1],g5:()=>[x7([`${u.length} proje para ya da zaman kaybetti.`,`${u.length} projects lost money or time.`]),``,1,`<button class="ana" data-gs="geri">${x7([`Zamanı geri al`,`Turn back time`])}</button>`],g6:()=>[x7([`Janus sorunu bu günden gösterir.`,`Janus shows the problem from this day.`]),x7([`Şehir daha %${Math.round(x*100)} tamamlanmıştı. Düzeltmek için zaman vardı.`,`Only ${Math.round(x*100)}% of the city was built. There was time to put it right.`])],g7:()=>[x7([`Aynı şehir, zamanında alınan kararlarla.`,`The same city, with decisions made in time.`]),``,2],g8:()=>[x7([`Sizin projenizde bugün neyi gösterirdi?`,`What would it show in your project today?`]),``,2,`<a class="ana" href="https://januscontrol.com/${d()?`en/`:``}" target="_blank" rel="noopener">${x7([`Janus’u keşfet`,`Discover Janus`])}</a><button class="yan" data-gs="bitir">${x7([`Şehri gez`,`Explore the city`])}</button>`]};j.metin=()=>{ee=-1,l(`.gec`).textContent=x7([`Geç`,`Skip`]),c.setAttribute(`aria-label`,x7([`Açılış gösterisi`,`Opening show`])),u.forEach(e=>{e.e.textContent=e.p[0]>=1?h(`+${a9(e.p[0])}`):h(`+${e.g[0]} gün`)})};let ae=()=>{let e=-1;if(re.forEach(([t],n)=>{j.T>=t&&(e=n)}),e===ee)return;let t=e>0&&ee===e-1&&re[e][1]===`g5`,n=e<0?``:re[e][1],[r,i,a,o]=n?ie[n]():[];ee=e,ne=0,c.dataset.ev=n,l(`.soz`).innerHTML=n?`<h1>${r}</h1>${i?`<p>${i}</p>`:``}`:``,l(`.soz`).classList.toggle(`sabit`,t),l(`.dug`).innerHTML=o||``,l(`.sayac`).hidden=l(`small`).hidden=!a,l(`small`).textContent=h(`Örnek proje verisi`);let[s,u]=l(`.sayac`).children;a&&(s.firstChild.textContent=x7(a===1?[`Kaybedilen para`,`Money lost`]:[`Kurtarılan para`,`Money saved`]),u.firstChild.textContent=x7(a===1?[`Toplam gecikme`,`Total delay`]:[`Kazanılan süre`,`Time saved`]))},I=(e,t)=>{e=Math.round(e),t=Math.round(t);let n=`${e}|${t}|${d()}`;if(n===F)return;F=n;let[r,i]=l(`.sayac`).children;r.lastChild.textContent=h(a9(e)),i.lastChild.textContent=h(`${o7(t)} gün`)};return j.geri=()=>{j.T>=20.6&&j.T<=w7&&(j.T=22.03)},j.kare=e=>{if(j.sure+=e,!j.dur){let t=j.T;j.T=Math.min(e9,j.T+e),t<=w7&&j.T>w7&&(j.T=w7),j.T>21&&!j.gordu&&(j.gordu=1,j.kaydet?.())}let t=j.T,i=Math.min(1,Math.max(0,(t-2.6)/10.600000000000001)),o=j.zaman;if(t<=w7)j.pl=e=>Math.min(1,Math.max(0,i*1.34-S.get(e)*.34)),j.zaman=Y(0,1,i)*.35+i*.65;else{let e=Math.min(1,(t-w7)/3.1999999999999984),n=e<.5?4*e**3:1-(-2*e+2)**3/2;j.zaman=t<E7?1-.7*n:t9+.7*Math.min(1,(t-E7)/6),j.pl=()=>j.zaman}S3.uSehir.value=t<8?Math.max(0,t-.9)*.44:9,j.degisti=t<9||Math.abs(j.zaman-o)>1e-5;let s=Math.max(0,t-C7)/3*1750,d=t<=w7?1:1-Y(w7,24.4,t),f=j.sure<.15;A.visible=f||t>C7&&t<20.799999999999997,A.scale.set(Math.max(1,s),150,Math.max(1,s)),k.a.value=.9*Y(C7,17.7,t)*(1-Y(19.9,20.799999999999997,t));let p=0,m=0;for(let e of u){let n=Y(0,90,s-e.d)*+(t>C7)*d,r=t>25.099999999999998?Y(25.099999999999998,26,t)*(.72+.28*Math.sin(j.sure*3.4+e.d)):0,i=t>E7?Y(e.y.karar.t,e.y.karar.t+.12,j.zaman):0,a=t<=25.099999999999998?n:t<=E7?r:Math.max(r*(1-i),i*(1-.55*Y(34.2,e9,t)));P.copy(t<=25.099999999999998?l9:u9),t>E7&&P.lerp(d9,i),e.y.u.uBoya.value.set(P.r,P.g,P.b,a*.9),e.hale.visible=f||a>.01,e.hale.material.opacity=a*.42,e.hale.material.color.copy(P),e.gor=t<=25.099999999999998?n:t>25.599999999999998?1-Y(34,34.800000000000004,t):0,e.ok!==i>.4&&e.e.classList.toggle(`ok`,e.ok=i>.4),t<=T7?(p+=e.p[0]*n,m+=e.g[0]*n):(p+=(e.p[0]-e.p[1])*i,m+=(e.g[0]-e.g[1])*i)}if(ae(),I(p,m),l(`.cizgi u`).style.width=`${j.zaman*100}%`,l(`.cizgi`).classList.toggle(`uyar`,t>25),c.classList.toggle(`igne`,t>25.2),t<S7&&!a)n.position.fromArray(E.evaluate(t)),r.target.fromArray(D.evaluate(t));else{let e=c9.length-2;for(;e>0&&t<c9[e][0];)e--;let[i,o,s]=c9[e],[c,l,u]=c9[e+1],d=a?0:Y(i,c,t),f=a?0:o+(l-o)*d+.012*Math.sin(j.sure*.35)*Y(S7,17.4,t),p=a?1:s+(u-s)*d;if(M.copy(y).sub(v).multiplyScalar(p).applyAxisAngle(N.set(0,1,0),f),n.position.copy(v).add(M),r.target.copy(v),b&&!a){let e=b*Y(18,w7,t)*(1-.75*Y(w7,T7,t))*(1-Y(E7,e9,t));n.position.x+=e,r.target.x+=e}}_&&!a&&(n.fov=38+24*(1-Y(7.5,S7,t)),n.updateProjectionMatrix()),n.lookAt(r.target)},j.isaretle=()=>{let e=innerWidth,t=innerHeight,r=[],i=te=ne++%12?te:l(`.alt`).getBoundingClientRect().top-8,a=j.T>25.2,o=a?99:e<700?9:20,s=a?26:128,c=a?24:32,d=a?14:62,f=0;for(let a of u){let l=a.gor>.5&&f<o;if(l){M.set(a.y.x,a.y.y+Math.min(a.y.boy,120)+16,a.y.z).project(n);let o=(M.x+1)/2*e,u=(1-M.y)/2*t;(l=M.z<1&&o>d&&o<e-d&&u>84&&u<(e>900&&Math.abs(o-e/2)>400?t-60:i)&&!r.some(([e,t])=>Math.abs(e-o)<s&&Math.abs(t-u)<c))&&(r.push([o,u]),f++,a.e.style.transform=`translate(${o}px,${u}px) translate(-50%,-100%)`)}a.var!==l&&a.e.classList.toggle(`var`,a.var=l)}},j.kapat=()=>{n.fov=38,n.updateProjectionMatrix(),t.remove(O);for(let e of u)e.y.u.uBoya.value.w=0,e.hale.material.dispose();u[0].hale.geometry.dispose(),u[0].hale.material.map.dispose(),A.geometry.dispose(),A.material.dispose(),S3.uSehir.value=9,c.hidden=!0,document.body.classList.remove(`gosteride`)},c.onclick=e=>{let t=e.target.closest(`[data-gs]`)?.dataset.gs;t===`geri`?j.geri():t===`bitir`&&s()},c.hidden=!1,document.body.classList.add(`gosteride`),j.metin(),j.kare(0),j}var p9={yon:3,gr:3,gs:1,du:3,da:3,ds:1,on:1,yan:1,poz:1,par:1,sis:3,alt:3,tepe:3,kor:3,pus:3,bk:3,bi:3,bo:1},m9=e=>e,h9=.56,g9=.55,_9=.96,v9=m9({yon:[.8,.3,.34],gr:[1,.62,.42],gs:3.4,du:[.34,.5,.7],da:[.035,.04,.045],ds:1.35,on:.5,yan:1.35,poz:1.12,par:.2,sis:[.12,.135,.16],alt:[.14,.15,.18],tepe:[.012,.04,.09],kor:[.8,.33,.14],pus:[.05,.04,.04],bk:[.1,.11,.15],bi:[.85,.48,.34],bo:.62}),y9=m9({yon:[.66,.6,.46],gr:[1,.81,.6],gs:4.3,du:[.32,.54,.82],da:[.035,.045,.04],ds:1.05,on:.45,yan:1,poz:1,par:.1,sis:[.17,.25,.32],alt:[.215,.325,.42],tepe:[.022,.095,.22],kor:[.3,.2,.12],pus:[.03,.05,.06],bk:[.26,.32,.38],bi:[.78,.74,.68],bo:.58}),b9=m9({yon:[.08,.76,.56],gr:[1,.9,.76],gs:4,du:[.3,.55,.88],da:[.04,.05,.04],ds:.95,on:.42,yan:.88,poz:.93,par:.07,sis:[.19,.31,.41],alt:[.25,.4,.525],tepe:[.026,.125,.31],kor:[.06,.05,.03],pus:[.03,.05,.06],bk:[.34,.41,.48],bi:[.86,.86,.84],bo:.55}),x9=m9({yon:[-.44,.68,.52],gr:[1,.85,.64],gs:4.5,du:[.3,.55,.84],da:[.025,.038,.034],ds:1.12,on:.5,yan:1.12,poz:1.02,par:.11,sis:[.125,.205,.265],alt:[.17,.27,.35],tepe:[.02,.08,.18],kor:[.34,.17,.07],pus:[.01,.045,.055],bk:[.18,.24,.29],bi:[.72,.56,.42],bo:.6}),S9=m9({yon:[-.62,.62,.42],gr:[1,.72,.46],gs:5,du:[.2747,.552,.8069],da:[.0103,.0232,.0252],ds:1.35,on:.6,yan:1.5,poz:1.16,par:.16,sis:[.052,.098,.128],alt:[.03,.08,.12],tepe:[.003,.014,.034],kor:[.42,.15,.05],pus:[0,.035,.045],bk:[.05,.085,.115],bi:[.5,.27,.17],bo:.62}),C9=m9({yon:[.4,.78,.48],gr:[.62,.78,1],gs:1,du:[.2747,.552,.8069],da:[.0103,.0232,.0252],ds:1,on:.42,yan:1.35,poz:1.34,par:.42,sis:[.01,.028,.048],alt:[.012,.032,.048],tepe:[.0012,.0056,.0136],kor:[.02,.0072,.0024],pus:[0,.014,.018],bk:[.008,.0136,.0184],bi:[.08,.043,.027],bo:.62}),w9=e=>new Float64Array(Object.keys(p9).flatMap(t=>e[t])),T9=[[0,v9],[.15,y9],[.34,b9],[.46,x9],[h9,S9]].map(([e,t])=>[e,w9(t)]),E9=w9(C9),eS={};{let e=0;for(let t in p9)eS[t]=e,e+=p9[t]}var tS=new Float64Array(E9.length),nS=(e,t=0)=>tS[eS[e]+t],rS=[-.8,.2,.3],iS=e=>Math.max(Y(g9,_9,e),.34*(1-Y(0,.09,e))),aS=e=>Y(.02,.17,e)*(1-Y(.44,h9,e));function oS(e){if(e<=h9){let t=0;for(;t<T9.length-2&&e>T9[t+1][0];)t++;let[n,r]=T9[t],[i,a]=T9[t+1],o=Math.min(1,Math.max(0,(e-n)/(i-n)));for(let e=0;e<tS.length;e++)tS[e]=r[e]+(a[e]-r[e])*o;return}let t=Y(g9,_9,e),n=T9.at(-1)[1];for(let e=0;e<tS.length;e++)tS[e]=n[e]+(E9[e]-n[e])*t;let r=.79,i=Y(h9,r,e),a=eS.yon,o=eS.gr,s=eS.gs,c=Y(.58,.72,e)*(1-Y(.76,.9,e));if(e<r){for(let e=0;e<3;e++)tS[a+e]=S9.yon[e]+(rS[e]-S9.yon[e])*i;tS[o]=1,tS[o+1]=.72-.3*i,tS[o+2]=.46-.28*i,tS[s]=5*(1-Y(.62,r,e))+.12}else{for(let e=0;e<3;e++)tS[a+e]=C9.yon[e],tS[o+e]=C9.gr[e];tS[s]=.12+(C9.gs-.12)*Y(r,.93,e)}tS[eS.kor]+=.55*c,tS[eS.kor+1]+=.12*c,tS[eS.kor+2]+=.015*c,tS[eS.bi]+=.34*c,tS[eS.bi+1]+=.05*c,tS[eS.pus]+=.035*c,tS[eS.pus+1]+=.008*c}var sS=`varying vec3 d; uniform float uYil,uGece,uBo; uniform vec3 uGun,uSis,uAlt,uTepe,uKor,uPus,uBk,uBi; float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n2(p)*.5+n2(p*2.03+4.)*.26+n2(p*4.1+9.)*.14+n2(p*8.3+2.)*.10;}
  void main(){ vec3 n=normalize(d); float y=max(n.y,0.), g=max(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(uGun.x,0.,uGun.z))),0.); vec3 c=mix(uAlt,uTepe,pow(y,.42)); c+=uKor*exp(-y*11.)*pow(g,5.); c+=uPus*exp(-y*7.); c=mix(uSis,c,smoothstep(0.,.10,n.y));
  { vec2 bp=n.xz/(n.y+.12)*1.15; float b1=fb(bp), b2=fb(bp+vec2(.10,.05)); float bl=smoothstep(.50,.80,b1)*smoothstep(.02,.20,n.y); c=mix(c,mix(uBk,uBi,clamp((b1-b2)*3.2+.30+.45*pow(g,3.),0.,1.)),bl*uBo); }
  vec3 q=floor(n*230.), qf=fract(n*230.)-.5; float s=step(.9965,h(q))*smoothstep(.36,.06,length(qf)); c+=s*1.6*vec3(.6,.8,1.)*smoothstep(.06,.35,n.y)*uYil*h(q+1.); gl_FragColor=vec4(c,1.); }`,Q=e=>document.querySelector(e),cS=new URLSearchParams(location.search),lS=Math.min(innerWidth,innerHeight)<700,uS=matchMedia(`(prefers-reduced-motion: reduce)`).matches,dS=ti.clamp,fS=ti.lerp,pS=`/sehir/`;if(!document.createElement(`canvas`).getContext(`webgl2`))throw Q(`#yukle i`).hidden=!0,Q(`#yukle b`).textContent=h(`Bu tarayıcı üç boyutlu şehri açamıyor. Başka bir tarayıcı deneyin.`),Error(`WebGL2 yok`);await new Promise(e=>{requestAnimationFrame(()=>setTimeout(e)),setTimeout(e,250)});var mS=new r4({canvas:Q(`#sahne`),antialias:!1,powerPreference:`high-performance`});mS.setPixelRatio(Math.min(devicePixelRatio,lS?1.5:1.75)),mS.shadowMap.enabled=!0,mS.shadowMap.type=1,mS.shadowMap.autoUpdate=!1,mS.toneMapping=4;var hS=new lo,gS=new yh(38,1,4,8e3),_S=new m4(gS,mS.domElement);_S.enableDamping=!0,_S.dampingFactor=.07,_S.minDistance=45,_S.maxDistance=innerWidth<innerHeight?4200:2900,_S.maxPolarAngle=1.47,_S.screenSpacePanning=!1;var vS=new K(662571);hS.fog=new co(vS,500,1900),hS.fog.color=vS;var yS=function(e,t,n,r){let i={uSis:{value:n},uGece:S3.uGece,uYil:{value:0},uBo:{value:.6},uGun:{value:new W}};for(let e of[`uAlt`,`uTepe`,`uKor`,`uPus`,`uBk`,`uBi`])i[e]={value:new W};let a=new nu(new Tp(7200,48,24),new cm({side:1,depthWrite:!1,fog:!1,uniforms:i,vertexShader:`varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:sS}));t.add(a);let o=(e,t)=>e.set(nS(t),nS(t,1),nS(t,2)),s=(e,t)=>e.setRGB(nS(t),nS(t,1),nS(t,2)),c=e=>{s(n,`sis`),o(i.uAlt.value,`alt`),o(i.uTepe.value,`tepe`),o(i.uKor.value,`kor`),o(i.uPus.value,`pus`),o(i.uBk.value,`bk`),o(i.uBi.value,`bi`),i.uBo.value=nS(`bo`),i.uYil.value=e<.3?.5*(1-Y(0,.08,e)):.12*Y(.5,.58,e)+.63*Y(.58,.9,e),e<.3?i.uGun.value.set(.74,.3,-.42):i.uGun.value.set(-.62,.3,-.55)},l=new Sh(0xffc489,3),u=new sh(9422056,1714732,.9),d=new Sh(8369894,.55);d.position.set(200,260,500),l.castShadow=!0,l.shadow.mapSize.setScalar(r?1024:2048),l.shadow.bias=-6e-4,l.shadow.normalBias=.5,t.add(l,l.target,u,d);let f=new E_(e),p=new lo,m=new nu(new Tp(420,16,12),new dl({fog:!1})),h=r?128:256;p.add(new nu(a.geometry,a.material),m);let g=[[0,[2600,700,-1500],[4.6,2.3,1.3]],[.34,[300,2500,1500],[9,8.4,7.4]],[h9,[-2600,1e3,-1800],[6,3.2,1.6]],[.96,[1300,2400,1200],[.55,.75,1.05]]],_=[],v=e=>{if(_[e])return _[e];let[t,n,r]=g[e],a=S3.uGece.value;if(oS(t),c(t),t>.9)for(let e of[`uAlt`,`uTepe`,`uPus`,`uBk`,`uBi`])i[e].value.multiplyScalar(2.1);i.uYil.value=0,m.position.set(...n),m.material.color.setRGB(...r);let o=f.fromScene(p,0,1,9e3,{size:h});return S3.uGece.value=a,_[e]=o},y=v(2);_[2]=null;let b=y;t.environment=b.texture;let x=new i3(new lm({glslVersion:rr,depthTest:!1,depthWrite:!1,blending:0,uniforms:{a:{value:null},b:{value:null},k:{value:0},l:{value:0},m:{value:new G}},vertexShader:`in vec3 position; out vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`precision highp float; precision highp samplerCube; in vec2 v; out vec4 o; uniform samplerCube a,b; uniform float k,l; uniform mat3 m; void main(){ vec3 d=m*vec3(v,1.); o=vec4(mix(textureLod(a,d,l).rgb,textureLod(b,d,l).rgb,k),1.); }`})),S=[[0,0,1,0,-1,0,-1,0,0],[0,0,-1,0,-1,0,1,0,0],[1,0,0,0,0,1,0,1,0],[1,0,0,0,0,-1,0,-1,0],[1,0,0,0,-1,0,0,0,1],[-1,0,0,0,-1,0,0,0,-1]],C=-9,w=t=>{if(Math.abs(t-C)<.0035&&t!==0)return;C=t;let n=0;for(;n<g.length-2&&t>g[n+1][0];)n++;let r=x.material.uniforms,i=v(n),a=v(n+1),o=n===2?Y(g9,_9,t):Math.min(1,Math.max(0,(t-g[n][0])/(g[n+1][0]-g[n][0])));r.a.value=i.texture,r.b.value=a.texture,r.k.value=o;let s=e.getRenderTarget(),c=b.viewport,l=b.width;for(let t=0;t<b.texture.mipmaps.length;t++){r.l.value=t,c.set(0,0,l>>t,l>>t);for(let n=0;n<6;n++)r.m.value.set(...S[n]),e.setRenderTarget(b,n,t),x.render(e)}c.set(0,0,l,l),e.setRenderTarget(s)},T={gok:a,gunes:l,dolgu:u,on:d,yon:new W,t:-1,pisir:g.map((e,t)=>()=>v(t))};return T.uygula=(n,r,i=!0)=>{T.t=n,S3.uGunduz.value=aS(n),i&&w(n),oS(n),c(n),s(l.color,`gr`),l.intensity=nS(`gs`),o(T.yon,`yon`).normalize(),s(u.color,`du`),s(u.groundColor,`da`),u.intensity=nS(`ds`),d.intensity=nS(`on`),t.environmentIntensity=nS(`yan`),e.toneMappingExposure=nS(`poz`),r.strength=nS(`par`)},T}(mS,hS,vS,lS),{gok:bS,gunes:xS}=yS,SS=new c3(mS,new xi(4,4,{type:ve,samples:lS?2:4,depthTexture:new rd(4,4,ge)}));SS.addPass(new l3(hS,gS));var CS=new g3(gS);SS.addPass(CS);var wS=new d3(new U(256,256),.32,.5,.85);{let e=wS.setSize.bind(wS);wS.setSize=(t,n)=>e(t/2.5,n/2.5)}SS.addPass(wS);{let e=new p3;e.material.fragmentShader=e.material.fragmentShader.replace(/\}\s*$/,`vec3 rd=gl_FragColor.rgb; float is=dot(rd,vec3(.3,.59,.11)); rd=mix(vec3(is),rd,1.14); rd=mix(rd,rd*rd*(3.-2.*rd),.30); rd*=mix(vec3(.985,1.,1.02),vec3(1.03,1.,.96),smoothstep(.15,.85,is)); vec2 kv=vUv-.5; rd*=1.-dot(kv,kv)*.38; gl_FragColor.rgb=rd; }`),SS.addPass(e)}var TS=1,ES=[{dpr:1.5,golge:1024,dip:!1},{dpr:1.5,golge:2048,dip:!0},{dpr:2,golge:4096,dip:!0}];function eC(e){TS=e;let t=ES[e];CS.enabled=t.dip,gC.hafif(e===0),S3.uKal.value=+!!e;for(let t of[SS.renderTarget1,SS.renderTarget2])t.samples!==(e?4:2)&&(t.samples=e?4:2,t.dispose());xS.shadow.mapSize.x!==t.golge&&(xS.shadow.mapSize.setScalar(t.golge),xS.shadow.map?.dispose(),xS.shadow.map=null),mS.setPixelRatio(Math.min(devicePixelRatio,t.dpr)),sC=!0,fE()}var tC=null,$=-1,nC=-1,rC=.6,iC=!1,aC=0,oC=0,sC=!0,cC=null;for(let e of Z)e.secim=null,e.gecik=0,e.ilerle=t=>{let n=e.D.egri,r=dS(t,0,1)*100,i=Math.min(99,Math.floor(r));return n[i]+(n[i+1]-n[i])*(r-i)},e.u={uT:{value:0},uMax:{value:1},uGoz:{value:0},uOde:{value:9},uRisk:{value:0},uSec:{value:+(e.id===`kule`)},uBoya:{value:new yi(0,0,0,0)},uTam:{value:new K(2084986)},uBek:{value:new K(0xffa21f)}};var lC=e=>rC*(e.gun+e.gecik),uC=e=>{if(tC)return tC.plan(e);let t=lC(e)/e.gun,n=e.gecik/e.gun;return t<=e.karar.t?t:Math.max(e.karar.t,t-n)},dC=[[Q(`#yukle b`),`Şehir kuruluyor`],[Q(`#goz`),`Janus gözü`]],fC=[[`#sahne`,`aria-label`],[`.brand`,`aria-label`],[`#geri`,`aria-label`],[`#ileri`,`aria-label`],[`#duraklar`,`aria-label`],[`#t`,`aria-label`]].map(([e,t])=>[Q(e),t,Q(e).getAttribute(t)]);Q(`#yukle b`).textContent=h(`Şehir kuruluyor`),document.documentElement.lang=d()?`en`:`tr`;var pC=Q(`#yukle u`),mC=e=>{pC.style.width=`${Math.min(1,e)*100}%`},hC=async(e,t,n=3)=>{try{let n=await fetch(e);if(!n.ok)throw Error(`${e} ${n.status}`);return t?await t(n):await n.json()}catch(r){if(!n)throw r;return await new Promise(e=>setTimeout(e,900*(4-n))),hC(e,t,n-1)}};try{v8(lS,yS.pisir);let e=await hC(`${pS}yapilar/sehir.paket`,e=>s6(e,e=>mC(e*.8)));for(let t of Z){let n=e[t.id];t.D=n,t.B=n.B,n.B=null,t.cap=t.id===`liman`?126:t.serit?150:n.r,t.tepe=t.id===`viyaduk`||t.id===`baraj`,t.kes=n.zemin?.kes}}catch(e){throw Q(`#yukle b`).textContent=h(`Şehir yüklenemedi. Sayfayı yenileyin.`),e}for(let e of yS.pisir)e();var gC=function(e,t){let n=new eo,r=S6(e,t),{yuk:i,uzak:a,SOK:o,B:s}=r,c=u6(33);n.H=r;let l=2048,u=document.createElement(`canvas`);u.width=u.height=l;let d=u.getContext(`2d`),f=l/m6.s,p=e=>(e-m6.x)*f,m=e=>(e-m6.z)*f;d.fillStyle=`#000`,d.fillRect(0,0,l,l);{let e=new ImageData(400,400),t=document.createElement(`canvas`);t.width=t.height=400;for(let t=0;t<400;t++)for(let n=0;n<400;n++){let i=(t*400+n)*4;{let a=m6.x+(n+.5)/400*m6.s,o=m6.z+(t+.5)/400*m6.s;e.data[i+2]=!r.icerde(a,o)||r.park(a,o)?255:0}e.data[i+3]=255}t.getContext(`2d`).putImageData(e,0,0),d.imageSmoothingEnabled=!0,d.drawImage(t,0,0,l,l)}d.globalCompositeOperation=`lighter`,d.lineJoin=d.lineCap=`round`,d.globalCompositeOperation=`lighten`,d.fillStyle=`rgb(0,0,84)`;for(let e of s)d.save(),d.translate(p(e.x),m(e.z)),d.rotate(-e.a),d.fillRect((-e.w/2-2.6)*f,(-e.d/2-2.6)*f,(e.w+5.2)*f,(e.d+5.2)*f),d.restore();d.beginPath(),d.arc(p(-330),m(66),17*f,0,6.2832),d.fill(),d.globalCompositeOperation=`lighter`;let h=t?2048:4096,g=new Uint8Array(h*h);{let e=h/m6.s;for(let n of o){let r=n.L,i=n.w+2.9,a=i*e+1,o=r[0][0],s=r[0][1],c=(t,n)=>{let r=(o-m6.x)*e-.5,c=(s-m6.z)*e-.5,l=(t-o)*e,u=(n-s)*e,d=1/(l*l+u*u||1),f=Math.max(0,Math.ceil(Math.min(r,r+l)-a)),p=Math.min(h-1,Math.floor(Math.max(r,r+l)+a)),m=Math.max(0,Math.ceil(Math.min(c,c+u)-a)),_=Math.min(h-1,Math.floor(Math.max(c,c+u)+a));for(let t=m;t<=_;t++)for(let n=f,a=t*h+f;n<=p;n++,a++){let o=n-r,s=t-c,f=(o*l+s*u)*d;f=f<0?0:f>1?1:f;let p=o-l*f,m=s-u*f,h=(i-Math.sqrt(p*p+m*m)/e)*55.434782608695656;h>g[a]&&(g[a]=h>255?255:h)}o=t,s=n};for(let e=1;e<r.length-1;e++){let[n,i]=r[e],a=(n+r[e+1][0])/2,l=(i+r[e+1][1])/2;t?c(n,i):(c(o*.25+n*.5+a*.25,s*.25+i*.5+l*.25),c(a,l))}c(...r.at(-1))}}let _=new au(g,h,h,R);_.magFilter=ce,_.minFilter=ue,_.generateMipmaps=!0,_.anisotropy=8,_.needsUpdate=!0;{let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,`rgba(0,255,0,.85)`),n.addColorStop(.35,`rgba(0,255,0,.28)`),n.addColorStop(1,`rgba(0,255,0,0)`),t.fillStyle=n,t.fillRect(0,0,32,32);for(let t of o)for(let n=2;n<t.L.length;n+=t.w>5?3:4){let[r,i]=t.L[n],a=11*f;d.drawImage(e,p(r)-a,m(i)-a,a*2,a*2)}}let v=new nd(u);v.flipY=!1,v.anisotropy=8;let y=new Uint8Array(r.N*r.N);r.SD.forEach((e,t)=>{y[t]=Math.max(0,Math.min(255,128+e*2.5))});let b=new au(y,r.N,r.N,R);b.minFilter=b.magFilter=ce,b.needsUpdate=!0;let x=t?300:440,S=3520,C=new xp(S,S,x,x).rotateX(-Math.PI/2),w=C.attributes.position,T=e=>Math.sign(e)*(Math.abs(e)<=1540?Math.abs(e):1540+(Math.abs(e)-1540)**1.55),E=S/x*1.6;for(let e=0;e<w.count;e++){let t=40+T(w.getX(e)),n=-40+T(w.getZ(e));w.setXYZ(e,t,Math.max(i(t,n,E),-16),n)}C.computeVertexNormals();let D=new um({roughness:.9});D.onBeforeCompile=e=>{Object.assign(e.uniforms,S3,{tH:{value:v},tY:{value:_},tK:{value:b}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vY=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vY; uniform float uGece; uniform sampler2D tH,tK,tY; vec3 har; float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <color_fragment>`,`vec2 u=(vY.xz-vec2(${m6.x.toFixed(1)},${m6.z.toFixed(1)}))/${m6.s.toFixed(1)}; if(texture2D(tK,u).r<.503) discard; bool ic=all(lessThan(abs(u-.5),vec2(.498))); har=ic?vec3(texture2D(tY,u).r,texture2D(tH,u).gb):vec3(0.,0.,1.);
        float a=nn(vY.xz*.09)*.6+nn(vY.xz*.7)*.4; vec3 yer=mix(vec3(.034,.052,.030),vec3(.082,.080,.064),a); yer=mix(yer,vec3(.018,.050,.020)*(.65+.8*a),smoothstep(.45,.8,har.b)); float px=fwidth(vY.x)+fwidth(vY.z), yk=1.-smoothstep(.10,.45,px), avl=smoothstep(.16,.27,har.b)*(1.-smoothstep(.40,.50,har.b)); if(avl>.01){ vec2 ta=vY.xz/vec2(1.5,1.1); ta.x+=.5*mod(floor(ta.y),2.); vec2 tf=abs(fract(ta)-.5); vec3 tas=mix(vec3(.105,.100,.090),vec3(.150,.140,.122),hh(floor(ta))*yk+.5*(1.-yk))*(.75+.4*a); tas*=1.-.35*yk*smoothstep(.44,.49,max(tf.x,tf.y)); yer=mix(yer,tas,avl*.85); } else yer*=mix(1.,.72+.6*nn(vY.xz*3.1),yk); float orman=nn(vY.xz*.055); if(har.b>.5) yer*=.62+.75*orman*nn(vY.xz*.21+7.); { float g1=nn(vY.xz*.0045+3.), g2=nn(vY.xz*.017+9.); vec3 kir=mix(vec3(.022,.060,.022),vec3(.105,.115,.045),smoothstep(.45,.75,g1)); kir=mix(kir,vec3(.014,.042,.018),smoothstep(.5,.62,g2)); float ds=smoothstep(1330.,1460.,length((vY.xz-vec2(60.,-90.))*vec2(.92,1.))); yer=mix(yer,kir*(.6+.8*a),ds); } float ke=max(.012,px*.12), kal=smoothstep(.26-ke,.26+ke,har.r), yol=smoothstep(.63-ke,.63+ke,har.r); vec2 kt=vY.xz/.9, kf=abs(fract(kt)-.5); vec3 kd=vec3(.150,.146,.136)*(1.-.10*(1.-yk))*(1.-yk*(.28*smoothstep(.43,.48,max(kf.x,kf.y))-.16*(hh(floor(kt))-.5))); vec3 as=vec3(.034,.037,.042)*mix(1.,.80+.42*nn(vY.xz*1.7),yk); diffuseColor.rgb=mix(mix(yer,kd,kal),as,yol); diffuseColor.rgb+=vec3(.085,.083,.076)*yk*smoothstep(.575-ke,.575+ke,har.r)*(1.-yol); // bordür
`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += vec3(1.,.52,.20)*har.g*har.g*mix(.05,1.05,uGece);`)};let O=new nu(C,D);O.receiveShadow=!0,O.frustumCulled=!1,n.add(O);{let e=[],t=[];for(let n of r.kiyi)n.forEach((a,o)=>{let s=n[(o+1)%n.length];if(Math.abs(a[0])>1900||a[1]<-2300||a[1]>1900||r.denizde((a[0]+s[0])/2,(a[1]+s[1])/2))return;let c=e.length/3;for(let[t,n]of[a,s]){let r=i(t,n)+.35;e.push(t,r,n,t,-9,n)}t.push(c,c+1,c+3,c,c+3,c+2)});let a=new oc;a.setAttribute(`position`,new q(e,3)),a.setIndex(t),a.computeVertexNormals();let o=new nu(a,new um({color:5988450,roughness:.9,side:2}));o.receiveShadow=!0,n.add(o)}let k=new um({color:402223,roughness:.34,metalness:.2,envMapIntensity:.55});k.onBeforeCompile=e=>{Object.assign(e.uniforms,S3,{tK:{value:b},uKesit:b3,uTun:x3}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vY=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vY; uniform float uSaat,uKal,uGece; uniform vec4 uKesit; uniform vec2 uTun; uniform sampler2D tK; float dh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float dalga(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dh(i),dh(i+vec2(1,0)),f.x),mix(dh(i+vec2(0,1)),dh(i+vec2(1,1)),f.x),f.y);}`).replace(`#include <normal_fragment_begin>`,`if(vY.x>uKesit.x&&vY.x<uKesit.y&&vY.z>uKesit.z&&vY.z<uKesit.w) discard; vec2 q=vY.xz; float t=uSaat, uz=1./(1.+length(cameraPosition-vY)*.0035); vec2 e=vec2(0.); float g=1., k=.045; mat2 dn=mat2(.8,.6,-.6,.8);
      for(int i=0;i<4;i++){ if(i>1&&uKal<.5) break; vec2 p=q*k+vec2(t*.22,-t*.16)*float(i+1)*.6; float c=dalga(p); e+=vec2(dalga(p+vec2(.12,0.))-c,dalga(p+vec2(0.,.12))-c)*g; q=dn*q; k*=2.35; g*=i>1?uz:.9; } e*=.34*(.45+.55*uz);
      vec3 normal=normalize((viewMatrix*vec4(-e.x,1.,-e.y,0.)).xyz); vec3 nonPerturbedNormal=normal;`).replace(`#include <opaque_fragment>`,`outgoingLight=mix(outgoingLight,dot(outgoingLight,vec3(.3,.5,.2))*vec3(.42,.95,1.2),.72);
      { vec2 ku=(vY.xz-vec2(${m6.x.toFixed(1)},${m6.z.toFixed(1)}))/${m6.s.toFixed(1)}; float kl=all(lessThan(abs(ku-.5),vec2(.495)))&&vY.y<0.?max(0.,.503-texture2D(tK,ku).r)*102.:60., gun=1.-uGece, bu=dalga(vY.xz*.012+uSaat*.012), kp=kl<26.?dalga(vY.xz*.35+uSaat*.25)*.6+(uKal>.5?dalga(vY.xz*.9-uSaat*.3):.5)*.4:0.;
      outgoingLight+=mix(vec3(.006,.030,.040),vec3(.022,.150,.145),exp(-kl*.085))*(.35+.75*gun)*(.72+.56*bu); outgoingLight+=vec3(.42,.50,.50)*smoothstep(.62,.80,kp+.34*exp(-kl*.28)-.10)*exp(-kl*.16)*(.25+.55*gun);
      if(uGece>.02&&kl<45.) outgoingLight+=vec3(1.,.52,.20)*uGece*exp(-kl*.10)*smoothstep(.42,.9,dalga(vec2(vY.x*.11,vY.z*.05))*.6+dalga(vY.xz*.5+uSaat*.5)*.5)*.26; }
      if(uTun.y>.01&&vY.x>-345.&&vY.x<305.&&abs(vY.z-382.)<70.){ // Avrasya Tüneli su altından görünür: biten kısım boru, kalan kısım kesikli çizgi
        float gun=1.-uGece, d=vY.z-372.-20.*smoothstep(123.,292.,vY.x)+e.y*5., x=vY.x+e.x*5., W=14., ay=fwidth(d)+.4, n=clamp(d/W,-1.,1.), ic=1.-smoothstep(W-ay,W+ay,abs(d)), bas=uTun.x>.8?999.:mix(-332.,292.,clamp((uTun.x-.08)/.70,0.,1.)), bit=1.-smoothstep(bas-1.,bas+1.,x);
        outgoingLight+=vec3(.012,.085,.085)*exp(-max(0.,abs(d)-W)*.055)*(.45+.55*gun)*uTun.y; // çevresinde açılan su
        float yuv=sqrt(max(0.,1.-n*n)), isk=clamp(.30+.62*yuv-.30*n,0.,1.), ek=1.-.34*(1.-smoothstep(.5,1.4,abs(fract(x/13.)-.5)*13.));
        vec3 bo=vec3(.30,.44,.45)*isk*ek*(.46+.54*gun); float hz=uTun.x>.93?1.:0.; // bitince iki şeritte araç ışıkları
        vec2 sr=vec2(x-uSaat*17.,x+uSaat*14.+19.)/27., id=floor(sr), fr=abs(fract(sr)-.5)*27.; vec2 vr=step(.42,vec2(dh(vec2(id.x,3.)),dh(vec2(id.y,8.)))), sp=vr*(exp(-(fr*fr/5.+vec2((d-4.6)*(d-4.6),(d+4.6)*(d+4.6))/2.2))+.30*exp(-(fr*fr/22.+vec2((d-4.6)*(d-4.6),(d+4.6)*(d+4.6))/9.)));
        bo+=hz*(vec3(.95,.80,.55)*sp.x+vec3(.75,.16,.09)*sp.y)*(.50+.35*uGece); bo+=vec3(.85,.55,.22)*(1.-hz)*step(uTun.x,.8)*step(.08,uTun.x)*exp(-pow((x-bas+5.)/6.,2.))*.7; // kazı ucu
        outgoingLight=mix(outgoingLight,bo,ic*bit*.66*uTun.y);
        float kc=(1.-smoothstep(.8,.8+ay,abs(abs(d)-W)))*step(.40,fract(x/16.)); outgoingLight+=vec3(.16,.30,.29)*(kc+ic*.10)*(1.-bit)*(.55+.45*gun)*uTun.y; }
#include <opaque_fragment>`)},n.deniz=k;let A=new nu(new xp(9e3,9e3).rotateX(-Math.PI/2),k);A.position.y=p6,A.receiveShadow=!0,n.add(A);let j=c8(r,t),M=m8(r,t);n.add(j,M),n.ev=j,n.se=M;let N=S8(r.orman.map(([e,t,n])=>[e,i(e,t)-.4,t,n,0,-1]),{uT:{value:1}},1);n.add(N);for(let e of N.children)e.tam=e.count;n.hafif=e=>{j.hafif(e),M.hafif(e),fe.hafif(e);for(let t of N.children)t.count=Math.ceil(t.tam*(e?.4:1));for(let t of ee.children)t.count=Math.ceil(t.tam*(e?.5:1))};let P=(e,t)=>{let n=Math.abs(Math.sin(e*12.7+t*7.3)*4375.5)%1,r=e<-290&&t>150;return n<(r?.34:.13)?3:n>(r?.8:.86)?4:0};for(let e=r.agac.length-1;e>0;e--){let t=Math.floor(c()*(e+1));[r.agac[e],r.agac[t]]=[r.agac[t],r.agac[e]]}let ee=S8(r.agac.map(([e,t,n])=>[e,i(e,t)-.3,t,n,P(e,t),-1]),{uT:{value:1}},t);n.add(ee);for(let e of ee.children)e.tam=e.count;n.sayi=[s.length,o.length,r.agac.length];let F=e.find(e=>e.serit),te=o.filter(e=>e.L.length>18);if(F)for(let e of[-4,4]){let t=[],n=[];for(let r=0;r<=62;r++){let i=-217+r*7,a=Math.abs(i),o=Math.cos(F.don),s=-Math.sin(F.don);t.push([F.x+i*o-e*s,F.z+i*s+e*o]),n.push(p6+2+(a<120?40.8+4.8*(1-(i/120)**2):40.8-2.4*Math.min(1,(a-120)/83)))}te.push({L:t,yy:n,kopru:1})}let ne=t?260:900,re=new Float32Array(ne*3),ie=new Float32Array(ne*3),ae=[];for(let e=0;e<ne;e++){let n=e<(t?24:60)&&F?te[te.length-1-e%2]:te[Math.floor(c()*(te.length-2))],r=c()<.5?1:-1;ae.push({s:n,y:r,t:c(),v:9+c()*9}),ie.set(r>0?[1,.78,.5]:[1,.1,.05],e*3)}let I=new oc;I.setAttribute(`position`,new _s(re,3)),I.setAttribute(`color`,new _s(ie,3));let L=new xu({size:2.6,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}),oe=new Eu(I,L);oe.frustumCulled=!1,n.add(oe);for(let e of te)e.yy??=e.L.map(([e,t])=>i(e,t)+1.2);let se=M.giden(ne),le=se.instanceMatrix.array,de=e8(i,a);n.add(de);for(let t of e)t.boy??=t.yuks||Math.min(t.D.hi,165);let fe=_8(r,e,F,t,de.gemi);return n.add(fe),n.si=fe,n.gez=(e,t,n)=>{let r=F&&F.u.uT.value>.9;ae.forEach((t,n)=>{let i=t.s.L.length-1;t.t+=t.v*e*t.y/(i*7),t.t>1&&--t.t,t.t<0&&(t.t+=1);let a=t.t*i,o=Math.min(i-1,Math.floor(a)),s=a-o,c=t.s.L[o],l=t.s.L[o+1],u=l[0]-c[0],d=l[1]-c[1],f=Math.hypot(u,d)||1,p=Math.min(1.6,(t.s.w||5)*.38)*t.y;re[n*3]=c[0]+u*s-d/f*p,re[n*3+1]=t.s.yy[o]*(1-s)+t.s.yy[o+1]*s,re[n*3+2]=c[1]+d*s+u/f*p,t.s.kopru&&!r&&(re[n*3+1]=-60);let m=n*16,h=u/f*t.y,g=d/f*t.y,_=(t.s.yy[o+1]-t.s.yy[o])/f*t.y;le[m]=h,le[m+1]=_,le[m+2]=g,le[m+4]=-h*_,le[m+5]=1,le[m+6]=-g*_,le[m+8]=-g,le[m+10]=h,le[m+12]=re[n*3],le[m+13]=re[n*3+1]-1.12,le[m+14]=re[n*3+2],le[m+15]=1}),se.instanceMatrix.needsUpdate=!0,se.visible=S3.uSehir.value>1.6,I.attributes.position.needsUpdate=!0,L.opacity=.16+.7*t,de.gez(e),fe.gez(t,n)},n}(Z,lS);hS.add(gC);for(let e of Z){let t=new eo;t.position.set(e.x,e.y,e.z),t.rotation.y=e.don||0,e.u.uMax.value=e.D.max,e.p=T3(e.D,e.B,e.u,!1),t.add(e.p),(e.id===`finans`||e.id===`stadyum`)&&ex(e.p,e.D,e.id===`finans`?48:62),e.D.zemin&&t.add(C8(e.D.zemin,e.u)),e.D.bitki.length&&(e.ag=S8(e.D.bitki,e.u,1),t.add(e.ag)),e.D.vinc[0]&&(e.v=E8(e.D.vinc),t.add(e.v)),e.su=ax(e,gC.deniz),e.su&&t.add(e.su),hS.add(t),e.g=t,e.boy=e.yuks||Math.min(e.D.hi,165)}g7.forEach((e,t)=>{e.L=Z.filter(t=>t.semt===e.id);for(let n of e.L)n.sm=t;let n=e.L.filter(e=>!e.D.su?.tunel),r=Math.min(...n.map(e=>e.x-e.cap)),i=Math.max(...n.map(e=>e.x+e.cap)),a=Math.min(...n.map(e=>e.z-e.cap)),o=Math.max(...n.map(e=>e.z+e.cap));e.x=e.x||(r+i)/2,e.z=(a+o)/2,e.r=e.r||Math.max(230,Math.hypot(i-r,o-a)/2)});var _C=[],vC=e=>{for(let t of[e.yk,e.yag])t&&(e.g.remove(t),t.traverse(e=>{e.geometry?.dispose();for(let t of[e.material,e.customDepthMaterial].flat())t?.dispose?.();e.dispose?.()}));e.yk=e.yag=null};async function yC(e){let t=_C.indexOf(e);if(t>=0&&_C.splice(t,1),_C.push(e),!(e.yk||e.iniyor)){e.iniyor=1;try{let t=(await hC(`${pS}yapilar/${e.id}.paket`,e=>s6(e)))[e.id],n=t.B;for(t.B=null,t.hi=e.D.hi,e.yk=T3(t,n,e.u,lS),e.yk.gez(e.u.uT.value),e.g.add(e.yk),t.bitki.length&&(e.yag=S8(t.bitki,e.u,lS),e.g.add(e.yag));_C.length>(lS?2:4);){let e=_C.shift();e!==Z[$]&&vC(e)}sC=!0}catch{}e.iniyor=0}}mC(1);var bC={liman:1,kopru:1},xC=()=>innerWidth>900,SC=(e,t)=>{let n=gS.aspect<1?1/Math.max(gS.aspect,.46):1;if(e<0){let e=n>1?1.7:1;if(t<0)return[new W(150,1080*e,230+1840*e),new W(70,0,95)];let r=g7[t],i=r.r*2.15*(n>1?1.55:1)+160,a=new W(r.x,20,r.z),o=.56;return[a.clone().add(new W(Math.sin(r.az)*Math.cos(o),Math.sin(o),Math.cos(r.az)*Math.cos(o)).multiplyScalar(i)),a]}let r=Z[e],i=Math.max(r.cap*.92,r.boy*.8)*2.45*(r.kat||1)*(n>1?1.62:1),a=new W(r.x,r.y+(r.hy??Math.max(6,r.boy*.4)),r.z),o=r.el??(r.boy>100?.24:.4);return[a.clone().add(new W(Math.sin(r.az+(r.id in bC?0:r.don||0))*Math.cos(o),Math.sin(o),Math.cos(r.az+(r.id in bC?0:r.don||0))*Math.cos(o)).multiplyScalar(i)),a]};function CC(e,t,n=e<0?-1:Z[e].sm){yT&&CT(!1),ww&&Z[e]?.id!==ww.T.L[ww.n]&&(ww=null),oT(),TC=nE=-1,$=e,nC=n,lE=null,Sw=0;let[r,i]=SC(e,n);if(t||uS)gS.position.copy(r),_S.target.copy(i),cC=null,_S.update();else{let e=gS.position.distanceTo(r);cC={e0:gS.position.clone(),a0:_S.target.clone(),e:r,a:i,t:0,s:dS(e/520,1.3,2.8),yay:Math.min(160,e*.14)}}let a=Z[e];a&&yC(a),a&&a.secim===null&&uC(a)>=a.karar.t&&(rC=Math.min(rC,a.karar.t*.45)),Q(`#tumu`).hidden=n<0,uw(),document.body.classList.toggle(`yapida`,e>=0),e<0&&document.body.classList.remove(`soruda`,`kararda`),sC=!0,lw(),tE(),lT(),t&&cE(null)}var wC=(e,t)=>CC(-1,t,e);_S.addEventListener(`start`,()=>{cC=null});var TC=-1,EC=new hg,ew=new To,tw=new U,nw=new W,rw=(e,t)=>{EC.setFromCamera(tw.set(e/innerWidth*2-1,1-t/innerHeight*2),gS);let n=1e9,r=-1;return Z.forEach((e,t)=>{let i=e.cap*.62;if(ew.min.set(e.x-i,e.y-2,e.z-i),ew.max.set(e.x+i,e.y+Math.max(14,e.boy),e.z+i),ew.containsPoint(gS.position)||!EC.ray.intersectBox(ew,nw))return;let a=nw.distanceTo(gS.position);a<n&&(n=a,r=t)}),r};{let e=mS.domElement,t=null;e.addEventListener(`pointerdown`,e=>{t=e.isPrimary?[e.clientX,e.clientY,performance.now()]:null}),e.addEventListener(`pointerup`,e=>{if(!t||yT||Math.hypot(e.clientX-t[0],e.clientY-t[1])>7||performance.now()-t[2]>450)return;let n=rw(e.clientX,e.clientY);n>=0&&n!==$&&CC(n)}),e.addEventListener(`pointermove`,t=>{if(t.pointerType!==`mouse`||t.buttons||yT)return;let n=rw(t.clientX,t.clientY);TC=n===$?-1:n,e.style.cursor=TC>=0?`pointer`:``}),e.addEventListener(`pointerleave`,()=>{TC=-1})}var iw={oynat:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>`,dur:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>`};Q(`#etiketler`).innerHTML=Z.map((e,t)=>`<button data-i="${t}"><b></b><span></span></button>`).join(``)+g7.map((e,t)=>`<button data-s="${t}"><b></b><span></span></button>`).join(``),function(e,t){let n=(e,t)=>l.set(e,t);for(let e of t)e.en={ad:i[e.id][0],konu:i[e.id][1]};for(let t of e){let e=r[t.id];t.en={ad:e[0],konu:e[1]},n(t.soru,e[2]),n(t.giris,e[3]),n(t.karar.metin,e[4]),t.karar.sec.forEach((t,r)=>{n(t.ad,e[5+r*2]),n(t.son,e[6+r*2])}),n(t.janus,e[9])}}(Z,g7);var aw=[...Q(`#etiketler`).children],ow=aw.slice(0,Z.length),sw=aw.slice(Z.length),cw=ow.map(e=>e.lastChild);function lw(){let e=Q(`#duraklar`);e.innerHTML=nC<0?Z.map((e,t)=>`<button data-i="${t}">${p(e)}</button>`).join(``):g7[nC].L.map(e=>{let t=Z.indexOf(e);return`<button data-i="${t}" aria-pressed="${t===$}">${m(e)}</button>`}).join(``);let t=e.querySelector(`[aria-pressed=true]`);e.scrollLeft=t?t.offsetLeft-e.offsetLeft-e.clientWidth/2+t.clientWidth/2:0}document.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-i]`),n=e.target.closest(`[data-s]`),r=e.target.closest(`[data-c]`);t&&CC(+t.dataset.i),n&&wC(+n.dataset.s),r&&xw(r.dataset.c===``?null:+r.dataset.c)});var uw=()=>{Q(`#tumu`).textContent=yT?h(`Karşılaştırmayı kapat`):$>=0?`‹ ${p(g7[nC])}`:h(`Tüm şehir`)};function dw(){vw(),document.documentElement.lang=d()?`en`:`tr`,document.title=h(`Janus Şehri`)+` | NABU Intelligence`;for(let[e,t]of dC)e.textContent=h(t);for(let[e,t,n]of fC)e.setAttribute(t,h(n));ow.forEach((e,t)=>{e.firstChild.textContent=p(Z[t])}),sw.forEach((e,t)=>{e.firstChild.textContent=p(g7[t]),e.lastChild.textContent=h(`${g7[t].L.length} yapı`)}),Q(`.brand`).href=`/${d()?`en/`:``}`,Q(`.brand`).removeAttribute(`target`),document.querySelectorAll(`.lang button`).forEach(e=>e.setAttribute(`aria-pressed`,e.lang===document.documentElement.lang))}Q(`.lang`).onclick=e=>{let t=e.target.closest(`button`);t&&t.lang!==document.documentElement.lang&&(f(t.lang),lT(),oT(),dw(),uw(),lw(),tE(),pw(iC),tC?.metin())};var fw=e=>{if(ww){let t=ww.n+e;t<0?tT():t>=ww.T.L.length?nT():Ew(t)}else if($>=0){let t=$+e;t<0||t>=Z.length?CC(-1):CC(t)}else CC(nC<0?e>0?0:Z.length-1:Z.indexOf(g7[nC].L[0])-+(e<0))};Q(`#tumu`).onclick=()=>yT?CT(!1):$>=0?wC(nC):CC(-1),Q(`#ileri`).onclick=()=>fw(1),Q(`#geri`).onclick=()=>fw(-1),Q(`#goz`).onclick=()=>{oC=+!oC,Q(`#goz`).setAttribute(`aria-pressed`,!!oC),tE()};var pw=e=>{e&&rC>=.999&&bw(0),e!==iC&&(lE=null),iC=e,Q(`#oynat`).innerHTML=e?iw.dur:iw.oynat,Q(`#oynat`).setAttribute(`aria-label`,h(e?`Durdur`:`Oynat`)),dE()},mw={oto:[`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2"/><path class="d" d="M12 3.8a8.2 8.2 0 0 1 0 16.4z"/></svg>`,[`Işık otomatik: zaman çubuğunu izler`,`Automatic light: follows the time bar`]],gunduz:[`<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="d" cx="12" cy="12" r="4.4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>`,[`Gündüz`,`Day`]],gece:[`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="d" d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4z"/></svg>`,[`Gece`,`Night`]]},hw=`oto`,gw=[],_w=-9e9,vw=()=>{let e=Q(`#isik`),[t,n]=mw[hw],r=hw===`oto`?b(n):`${b([`Işık`,`Light`])}: ${b(n)}`;e.innerHTML=t,e.dataset.mod=hw,e.title=r,e.setAttribute(`aria-label`,`${r}. ${b([`Gece ve gündüz arasında geç`,`Switch between night and day`])}`)},yw=e=>{hw=e,_w=performance.now(),vw()};Q(`#isik`).onclick=()=>{hw===`oto`&&(gw=S3.uGece.value>.45?[`gunduz`,`gece`,`oto`]:[`gece`,`gunduz`,`oto`]),yw(gw.shift()||`oto`),w5(mw[hw][1][0])},Q(`#oynat`).onclick=()=>pw(!iC),Q(`#t`).oninput=e=>{uE=!0,lE=null,pw(!1),bw(e.target.value/1e3)},Q(`#t`).onchange=()=>{uE=!1,dE()},addEventListener(`keydown`,e=>{tC?e.key===`Escape`?_T():e.key!==` `&&e.key!==`Enter`||e.target.matches(`button,a`)||(e.preventDefault(),tC.geri()):e.key===`Escape`&&!Q(`#kapak`).hidden?oT():Q(`#kapak`).hidden&&!e.target.matches(`input,a`)&&(e.key===`ArrowRight`?Q(`#ileri`).click():e.key===`ArrowLeft`?Q(`#geri`).click():e.key===`Escape`?Q(`#tumu`).click():e.key===` `&&!e.target.matches(`button`)&&(e.preventDefault(),pw(!iC)))});function bw(e){rC=dS(e,0,1),sC=!0,aE()}function xw(e){Sw=0;let t=Z[$],n=lC(t);t.secim=e,e!==null&&y5(t.id,e),t.gecik=e===null?0:t.karar.sec[e].gun||0,rC=dS((e===null?t.karar.t*t.gun:n)/(t.gun+t.gecik),0,1),sC=!0,tE(),e!==null&&pw(!0)}var Sw=0,Cw=e=>{Sw=e,tE(),e===3&&dT()};document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-v]`);t&&$>=0&&function(e,t,n){let r=e.querySelector(`.vaka`),i=document.activeElement?.closest?.(`.vn`);r.innerHTML=ee(t,n),(i?r.querySelector(`.vn .nasil`):r.querySelector(`.vsira [data-v="${n}"]`))?.focus({preventScroll:!0})}(Q(`#panel`),Z[$],+t.dataset.v)}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-b]`);t&&(lE=null,iC&&pw(!1),Cw(+t.dataset.b),e.detail||Q(`#panel .bol [aria-pressed=true]`)?.focus())});var ww=null,Tw=!1,Ew=e=>{ww.n=e;let t=Z.find(t=>t.id===ww.T.L[e]);pw(!1),t.secim=null,t.gecik=0,CC(Z.indexOf(t)),rC=Math.max(.03,t.karar.t-(ww.T.id===`sabah`?.07:.26)),sC=!0,aE(),Tw=!0},eT=e=>{ww={T:e,n:0},Ew(0)},tT=()=>{ww=null,Tw=!1,wC(nC)},nT=()=>{let e=ww.T;pw(!1),Tw=!1,e.id===`sabah`&&f5(),aT(t7(e,e.L.map(e=>Z.find(t=>t.id===e)))),rT=e},rT=null,iT=null,aT=e=>{iT=document.activeElement;let t=Q(`#kapak`);t.firstElementChild.innerHTML=`<button class="kapa" data-e="kapa" aria-label="${h(`Kapat`)}">×</button>${e}`,t.hidden=!1,t.firstElementChild.scrollTop=0,t.querySelector(`h2`)?.focus({preventScroll:!0})},oT=()=>{let e=Q(`#kapak`);e.hidden||(e.hidden=!0,iT?.isConnected&&iT.focus({preventScroll:!0}))},sT=()=>d()?`/en/city/`:`/sehir/`,cT=e=>`${location.origin}${sT()}${e}`,lT=()=>{uT&&history.replaceState(null,``,cT($>=0?`?yapi=${Z[$].id}`:nC>=0?`?semt=${g7[nC].id}`:``))},uT=!1,dT=()=>{let e=i7(Q(`#panel`));if(e===null)return;let t=Z[$],n=0,r=1;for(let i=0;i<24;i++){let i=(n+r)/2;t.ilerle(i)<e?n=i:r=i}t.gecik=0,rC=r,sC=!0,aE()};document.addEventListener(`input`,e=>{e.target.closest(`.hesap`)&&dT()});var fT=`lp`,pT=e=>{e[0]===`l`?fT=e:(rE=e===`jl`,nE=-1);let t=Q(`#panel`).scrollTop;tE(),Q(`#panel`).scrollTop=t,Q(`#panel [data-e=${e}]`)?.focus({preventScroll:!0})},mT=e=>{let t=Z[$];if(!t||Sw!==2)return;iC&&pw(!1);let n=t.gecik/t.gun,r=t5(Q(`#panel`),t,e);bw((r+(r>t.karar.t?n:0))/(1+n))};document.addEventListener(`input`,e=>{e.target.matches(`.gecr`)&&mT(+e.target.value)}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-g]`);t&&mT(+t.dataset.g)});{let e=Q(`#panel`),t=null,n=e=>{let n=t.getBoundingClientRect();mT(n5(Z[$],(e.clientX-n.left)/n.width))};e.addEventListener(`pointerdown`,e=>{let r=e.target.closest(`.cz`);if(r&&e.isPrimary){t=r;try{r.setPointerCapture(e.pointerId)}catch{}n(e)}}),e.addEventListener(`pointermove`,e=>{t?.isConnected&&n(e)});for(let n of[`pointerup`,`pointercancel`])e.addEventListener(n,()=>{t=null})}var hT=`sehir-gosteri`,gT=()=>{tC||(pw(!1),ww=null,CC(-1,!0),_S.enabled=!1,tC=f9({Y:Z,S:hS,kam:gS,K:_S,son:SC(-1,-1),sakin:uS,kucuk:lS,bitince:()=>_T()}),tC.kaydet=()=>{try{localStorage.setItem(hT,1)}catch{}},sC=!0,sE(),cE(null))},_T=()=>{if(!tC)return;let e=tC;tC=null,e.kaydet(),e.kapat(),_S.enabled=!0,rC=.6,CC(-1),Q(`#goz`).blur()},vT={gosteri:()=>gT(),sabah:()=>eT(d5()),js:()=>pT(`js`),jl:()=>pT(`jl`),lp:()=>pT(`lp`),ls:()=>pT(`ls`),cik:()=>tT(),ileri:()=>fw(1),kapa:()=>{let e=ww;oT(),e&&tT()},baska:()=>{ww=null,CC(-1)},hesap:()=>{ww=null,pw(!1),CC(Z.findIndex(e=>e.id===`gokdelen`)),Cw(3)},karne:()=>aT(n7(Z)),sil:()=>{S5(),oT();for(let e of Z)e.secim=null,e.gecik=0;tE()},kiyas:()=>CT(!0),kiyascik:()=>CT(!1),yapipay:()=>T5(`${h(Z[$].soru)} ${p(Z[$])}`,cT(`?yapi=${Z[$].id}`)),turpay:()=>T5(h(rT.id===`sabah`?`Bugün 3 proje kararınızı bekliyor`:`Sizin derdiniz hangisi?`),cT(`?tur=${rT.id}`)),karnepay:async()=>T5(h(`Şantiyede verdiğim kararlar`),cT(``),await E5(Z)),karneindir:async()=>{let e=await E5(Z),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=e.name,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),w5(`Resim indirildi`)}};document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-t]`),n=e.target.closest(`[data-e]`);t?eT(o5[+t.dataset.t]):n?vT[n.dataset.e]?.():e.target.id===`kapak`&&vT.kapa()});var yT=null,bT=()=>innerWidth/innerHeight>.85,xT=()=>yT?bT()?[innerWidth/2,innerHeight]:[innerWidth,innerHeight/2]:[innerWidth,innerHeight],ST=(e,t,n)=>{let r=t/e.gun,i=n/e.gun;return Math.min(1,r<=e.karar.t?r:Math.max(e.karar.t,r-i))};function CT(e){let t=Z[$];if(!!yT===e||e&&!t)return;pw(!1),e?(yT={d:t.karar.sec.map(e=>e.gun||0),z:rC},yT.T=t.gun+Math.max(...yT.d),rC=Math.max(.02,(t.karar.t-.1)*t.gun/yT.T)):(rC=yT.z,yT=null,mS.setScissorTest(!1),mS.setViewport(0,0,innerWidth,innerHeight)),document.body.classList.toggle(`kiyasta`,e),Q(`#kiyas`).hidden=!e,uw(),sC=!0,fE();let[n,r]=SC($,nC);cC=null,gS.position.copy(n),_S.target.copy(r),_S.update(),aE(),e?pw(!0):tE()}function wT(){let e=Z[$],t=rC*yT.T,n=Q(`#kiyas`).children;Q(`#t`).value=rC*1e3,Q(`#t`).style.setProperty(`--v`,`${rC*100}%`),Q(`#gun`).textContent=h(`${Math.round(t)}. gün`),Q(`#karar`).hidden=!1,Q(`#karar`).style.left=`${e.karar.t*e.gun/yT.T*100}%`;let r=e.gecik;for(let r of[0,1]){let i=ST(e,t,yT.d[r]),a=i<e.karar.t;e.gecik=a?0:yT.d[r];let o=e.olc(i,e.ilerle(i),a?null:r,e.karar.t,e,t).buyuk;n[r].innerHTML=`<h2>${h(r?`Janus’la`:`Janus’suz`)}</h2><p>${h(a?`Karar anı yaklaşıyor`:e.karar.sec[r].ad)}</p><div class="${o[2]}"><span>${h(o[0])}</span><b>${h(o[1])}</b></div><em>${h(`%${Math.round(e.ilerle(i)*100)}`)} ${h(`tamamlandı`)}</em>`}e.gecik=r}function TT(e){let t=Z[$],[n,r]=xT(),i=rC*yT.T,a=t.u;for(let o of[0,1]){let s=ST(t,i,yT.d[o]);a.uT.value=s,a.uGoz.value=0,a.uRisk.value=0,(t.yk||t.p).gez(s),t.su?.gez(s),t.v?.gez(s),(ET||iC)&&(mS.shadowMap.needsUpdate=!0);let c=bT()?o*n:0,l=bT()?0:(1-o)*r;mS.setScissorTest(!0),mS.setViewport(c,l,n,r),mS.setScissor(c,l,n,r),SS.render(e/2)}ET=uE||sC}var ET=!0,eE={iyi:`iyi`,orta:`orta`,kotu:`kotu`};function tE(){let e=Z[$],t=Q(`#panel`),r=(e,t)=>`<button ${t}><span>${t.includes(`data-i`)?`<s class="dr"></s>`:``}${e}</span><i class="cb"><u></u></i><em></em></button>`;if(!e&&nC<0)t.innerHTML=`${p5(Z)}<h2>${h(`Sizin derdiniz hangisi`)}<i>?</i></h2><p>${h(`Birini seçin. Dört şantiyede kararı siz verin, iki dakikada sonucu görün.`)}</p><div class="dert">${o5.map((e,t)=>`<button data-t="${t}">${h(e.ad)}</button>`).join(``)}</div><button class="hafta" data-i="${h5(Z)}"><span>${h(`Haftanın sorunu`)}</span><b>${h(Z[h5(Z)].soru)}</b></button><div class="ikili"><button data-e="hesap">${h(`Kendi rakamınızı deneyin`)}</button>${b5(Z).n?`<button data-e="karne">${h(`Karneniz`)} <b>${b5(Z).iyi} / ${b5(Z).n}</b></button>`:``}<button data-e="gosteri">${h(`Açılış gösterisi`)}</button></div><h3>${Z.length} ${h(`şantiyeyi kendiniz gezin`)}</h3><div class="bol iki" role="group" aria-label="${h(`Janus’suz ve Janus’la`)}">${[[`Janus’suz`,`js`,0],[`Janus’la`,`jl`,1]].map(([e,t,n])=>`<button data-e="${t}" class="j${n}" aria-pressed="${+rE===n}">${h(e)}</button>`).join(``)}</div><p class="sapan"></p><div class="bol iki" role="group" aria-label="${h(`Yapılar`)}">${[[`Projeler`,`lp`],[`Semtler`,`ls`]].map(([e,t])=>`<button data-e="${t}" aria-pressed="${fT===t}">${h(e)}</button>`).join(``)}</div><div class="liste">${fT===`lp`?Z.map((e,t)=>r(p(e),`data-i="${t}"`)).join(``):g7.map((e,t)=>r(p(e),`data-s="${t}"`)).join(``)}</div><small>${h(`Örnek proje verisi`)}</small>`;else if(!e)t.innerHTML=`<h1>${p(g7[nC])}</h1><p>${m(g7[nC])}</p><div class="liste">${g7[nC].L.map(e=>r(p(e),`data-i="${Z.indexOf(e)}"`)).join(``)}</div><small>${h(`Örnek proje verisi`)}</small>`;else{let r=e.secim,i=n[e.id];t.innerHTML=`${ww?`<div class="turb"><span>${h(ww.T.ad)} · ${ww.n+1} / ${ww.T.L.length}</span><i>${ww.T.L.map((e,t)=>`<u class="${t<ww.n?`gec`:t===ww.n?`simdi`:``}"></u>`).join(``)}</i><button data-e="cik">${h(`Turdan çık`)}</button></div>`:``}<h1>${h(e.soru)}</h1><div class="bol" role="group" aria-label="${h(`Kartın bölümü`)}">${[h(`Sorun`),b([`Çözüm`,`Solution`]),b([`Sonuç`,`Result`]),...e.id===`gokdelen`&&!ww?[h(`Sizin rakamınız`)]:[]].map((e,t)=>`<button data-b="${t}" aria-pressed="${Sw===t}">${[`<i class="im" aria-hidden="true">!</i>`,`<i class="im" aria-hidden="true">✓</i>`,``,``][t]}${e}</button>`).join(``)}</div><p class="giris">${h(e.giris)}</p><p class="ornek"><b>${h(`Örnek:`)}</b> ${b(i.o)}</p><div class="olcu"></div><div class="karar${r===null?``:r?` iyiydi`:` kotuydu`}" hidden><b>${h(e.karar.metin)}</b>${r===null?`<div class="sec">${e.karar.sec.map((e,t)=>`<button data-c="${t}">${h(e.ad)}</button>`).join(``)}</div>`:`<p>${h(e.karar.sec[r].son)}</p><div class="devam">${ww?`<button class="nasil" data-e="ileri">${h(ww.n<ww.T.L.length-1?`Sıradaki şantiye`:`Sonucu gör`)}</button><button class="yeni" data-b="1">${h(`Janus bunu nasıl çözer?`)}</button>`:`<button class="nasil" data-b="1">${h(`Janus bunu nasıl çözer?`)}</button><button class="yeni" data-c="">${h(`Diğer kararı dene`)}</button>`}</div>`}</div><div class="coz">${Sw===2?`${r5(e)}<p class="ozet">${h(e.janus)}</p>`:Sw===1?F(e):``}${Sw===2?`<a class="git" href="https://januscontrol.com/${d()?`en/`:``}" target="_blank" rel="noopener">${h(`Janus’u inceleyin`)}</a>`:``}</div>${e.id===`gokdelen`?r7():``}<div class="arac"><button data-e="kiyas">${h(`Janus’suz ve Janus’la`)}</button><button data-e="yapipay">${h(`Paylaş`)}</button></div><small>${h(`Örnek proje verisi`)}</small><div class="acik" ${oC?``:`hidden`}>${[[`#1fd07a`,e.goz[0]],[`#ffa21f`,e.goz[1]],[`#3a8dff`,e.goz[2]],[`#ff4a34`,e.gecik?e.goz[3]:``]].filter(e=>e[1]).map(([e,t])=>`<span><i style="background:${e}"></i>${h(t)}</span>`).join(``)}</div>`}t.insertAdjacentHTML(`afterbegin`,`<button class="tut"></button>`),document.body.classList.toggle(`cozumde`,!!e&&(Sw===1||Sw===2)),document.body.classList.toggle(`hesapta`,!!e&&Sw===3),document.body.classList.toggle(`turda`,!!ww),t.scrollTop=0,dE(),aE()}var nE=-1,rE=!1;function iE(){$>=0||Math.abs(rC-nE)<.004||(nE=rC,Z.forEach((e,t)=>{let n=uC(e),r=e.secim??+!!rE,i=e.gecik,a=lC(e);e.gecik=n>=e.karar.t&&e.karar.sec[r].gun||0,e.dr=e.olc(n,e.ilerle(n),r,e.karar.t,e,a).buyuk[2],e.gecik=i,ow[t].dataset.d=e.dr}))}function aE(){if(yT)return wT();Q(`#t`).value=rC*1e3,Q(`#t`).style.setProperty(`--v`,`${rC*100}%`);let e=Z[$],t=Q(`#karar`);if(iE(),Z.forEach((e,t)=>{let n=e.ilerle(uC(e));cw[t].textContent=h(`%${Math.round(n*100)}`)}),!e){t.hidden=!0,Q(`#gun`).textContent=h(`%${Math.round(rC*100)}`),Q(`#gun`).title=h(`Geçen süre`),Q(`#panel`).querySelectorAll(`.liste button`).forEach(e=>{let t=e.dataset.i?[Z[+e.dataset.i]]:g7[+e.dataset.s].L,n=t.reduce((e,t)=>e+t.ilerle(uC(t)),0)/t.length;e.children[1].firstChild.style.width=`${n*100}%`,e.children[2].textContent=h(`%${Math.round(n*100)}`),e.dataset.i&&(e.querySelector(`.dr`).dataset.d=t[0].dr)});let e=Q(`#panel .sapan`);e&&(e.textContent=a5(Z.filter(e=>e.dr!==`iyi`).length));return}let n=uC(e),r=lC(e),i=e.olc(n,e.ilerle(n),e.secim,e.karar.t,e,r),a=e.gun+e.gecik;Q(`#gun`).textContent=h(`${Math.round(r)}. gün`),t.hidden=!1,t.style.left=`${e.karar.t*e.gun/a*100}%`;let o=`<div class="buyuk ${eE[i.buyuk[2]]}"><span>${h(i.buyuk[0])}</span><b>${h(i.buyuk[1])}</b></div>${xx(e,n,e.secim,eE[i.buyuk[2]])}`;if(Q(`#panel`).style.setProperty(`--im`,n),i.cift&&(o+=i.cift.map(([e,t,n],r)=>`<div class="cift c${r}"><span>${h(e)}</span><em>${h(i.yaz(t))}</em><i><u style="width:${dS(t/n,0,1)*100}%"></u></i></div>`).join(``)),i.gantt){let t=a/e.gun,n=e=>e/t*100;o+=`<div class="gantt">${i.gantt.map(([e,t,r,i])=>`<div><span>${h(e)}</span><i>${i?`<s style="left:${n(t)}%;width:${n(r-t)}%"></s>`:``}<u class="${i?`kay`:``}" style="left:${n(t+i)}%;width:${n(r-t)}%"></u></i></div>`).join(``)}<div class="imza"><i><u style="left:${rC*100}%"></u></i></div></div>`}o+=`<dl>${i.satir.map(([e,t])=>`<div><dt>${h(e)}</dt><dd>${h(t)}</dd></div>`).join(``)}</dl>`,Q(`#panel .olcu`).innerHTML=o;let s=Q(`#panel .karar`),c=n>=e.karar.t-5e-4;s.hidden===c&&(s.hidden=!c,sE()),document.body.classList.toggle(`soruda`,c&&e.secim===null),document.body.classList.toggle(`kararda`,c)}var oE={x:0,y:0,z:1,X:0,Y:0,Z:1};function sE(){if(tC){oE.X=0,oE.Y=innerHeight*(xC()?.1:.13),oE.Z=1;return}innerWidth;let e=innerHeight,t=Q(`#panel`).getBoundingClientRect();if(xC()){oE.X=-t.right*.42,oE.Y=10,oE.Z=1;return}let n=Math.max(60,t.top-10-64),r=Z[$];if(oE.X=0,oE.Y=e/2-(64+n/2),oE.Z=1,!r)return;let[i,a]=SC($,nC),o=Math.tan(ti.degToRad(gS.fov/2))*i.distanceTo(a),s=Math.max(r.boy*.64,r.cap*.42);oE.Z=dS(n/e*o/s,.3,1)}function cE(e){if(yT){(gS.view?.enabled||gS.zoom!==1)&&(gS.zoom=1,gS.clearViewOffset(),gS.updateProjectionMatrix());return}let t=e===null||uS?1:1-Math.exp(-e*5);e!==null&&Math.abs(oE.X-oE.x)+Math.abs(oE.Y-oE.y)<.3&&Math.abs(oE.Z-oE.z)<.001||(oE.x=fS(oE.x,oE.X,t),oE.y=fS(oE.y,oE.Y,t),oE.z=fS(oE.z,oE.Z,t),gS.zoom=oE.z,gS.setViewOffset(innerWidth,innerHeight,oE.x,oE.y,innerWidth,innerHeight))}var lE=null,uE=!1;function dE(){let e=!xC()&&(lE===null?iC||uE:!lE);document.body.classList.toggle(`dar`,e);let t=Q(`#panel .tut`);t&&(t.setAttribute(`aria-expanded`,!e),t.setAttribute(`aria-label`,h(e?`Kartı aç`:`Kartı küçült`))),sE()}{let e=Q(`#panel`),t=e=>{lE=e,dE()},n=null;e.addEventListener(`click`,e=>{document.body.classList.contains(`dar`)?t(!0):e.target.closest(`.tut`)&&t(!1)}),e.addEventListener(`touchstart`,t=>{n=e.scrollTop<=0?t.touches[0].clientY:null},{passive:!0}),e.addEventListener(`touchend`,e=>{if(n===null||xC())return;let r=e.changedTouches[0].clientY-n,i=document.body.classList.contains(`dar`);r>45&&!i?t(!1):r<-30&&i&&t(!0)},{passive:!0})}function fE(){let e=innerWidth,t=innerHeight,[n,r]=xT();gS.aspect=n/r,mS.setSize(e,t,!1),SS.setPixelRatio(mS.getPixelRatio()),SS.setSize(n,r),dE(),cE(null)}addEventListener(`resize`,fE);var pE=new W,mE=new W,hE=new W(0,1,0),gE=e=>Math.atan2(Math.sin(e),Math.cos(e)),_E=.6,vE=-1,yE=-1,bE=0,xE=0,SE=performance.now(),CE=``,wE=0,TE=0,EE=1;new W,hS.updateMatrixWorld(!0);var eD=function(e){let t=e.flatMap(e=>[e.v,e.p.vt].filter(Boolean).map(t=>({y:e,v:t,ata:t.parent}))),n=t.reduce((e,t)=>e+t.v.L.length,0),r=t[0].v.L[0].d.material,i=new oc;i.setAttribute(`position`,w8.direk.attributes.position),i.setAttribute(`normal`,w8.direk.attributes.normal),i.setIndex(new _s(w8.direk.index.array.slice(0,22*w8.adim),1));let a=new eo,[o,s]=[i,w8.kol].map(e=>{let t=new mu(e,r,n);return t.castShadow=!0,t.frustumCulled=!1,t.count=0,a.add(t),t}),c=new wi,l=new wi,u=new W,d=new ni,f=new W,p=new W(0,1,0);return a.gez=e=>{let n=0;for(let{y:r,v:i,ata:a}of t){let t=e&&i.uz;if(t!==!i.parent&&(t?a.remove(i):a.add(i)),t&&r.g.visible&&(i!==r.p.vt||r.p.visible))for(let e of i.L)e.g.visible&&(c.compose(e.g.position,d.identity(),f.set(1,e.H/52.8,1)).premultiply(a.matrixWorld),o.setMatrixAt(n,c),l.compose(u.copy(e.g.position).setY(e.g.position.y+e.H),d.setFromAxisAngle(p,e.u.rotation.y),e.k.scale).premultiply(a.matrixWorld),s.setMatrixAt(n++,l))}a.visible=n>0,o.count=s.count=n,o.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0},a}(Z);hS.add(eD);function tD(e){if(Tw&&!cC&&(Tw=!1,pw(!0)),iC){let t=Z[$],n=t?uC(t):0;rC=Math.min(1,rC+e/(ww?ww.T.id===`sabah`?10:15:yT?18:t?26:22)),t&&!yT&&t.secim===null&&n<t.karar.t&&uC(t)>=t.karar.t&&(rC=(t.karar.t*t.gun+.01)/(t.gun+t.gecik),pw(!1)),rC>=1&&pw(!1),sC=!0,aE()}if(Math.abs(aC-oC)>.001&&(aC=fS(aC,oC,1-Math.exp(-e*6)),Math.abs(aC-oC)<.004&&(aC=oC)),cC){let t=cC;t.t=Math.min(1,t.t+e/t.s);let n=t.t<.5?4*t.t**3:1-(-2*t.t+2)**3/2;gS.position.lerpVectors(t.e0,t.e,n),gS.position.y+=Math.sin(Math.PI*n)*t.yay,_S.target.lerpVectors(t.a0,t.a,n),t.t>=1&&(cC=null)}tC?(tC.kare(e),rC=tC.zaman,tC.degisti&&(TS>0||wE%3==0)&&(sC=!0)):(_S.target.x=dS(_S.target.x,-1300,1550),_S.target.z=dS(_S.target.z,-1450,1350),_S.target.y=dS(_S.target.y,Z[$]?.D.su?.tunel?-60:0,200),_S.update());{let e=Math.max(0,gC.H.yuk(gS.position.x,gS.position.z))+7;gS.position.y<e&&(gS.position.y=e)}let t=Z[$],n=t?uC(t):rC;{let r=tC?Math.min(n,.83):hw===`gece`?1:hw===`gunduz`?.31:n;r<.56&&(r=fS(r,.56,aC));let i=uS||!e||cS.has(`t`)&&_w<0?1:1-Math.exp(-e*(!tC&&(hw!==`oto`||performance.now()-_w<2200)?2.4:cC?2.2:iC||uE||tC?14:4));if((_E=Math.abs(r-_E)<6e-4?r:fS(_E,r,i))!==yS.t&&(TS>0||!e||wE%3==0||_E===r)){Math.abs(_E-vE)>.0015&&(sC=!0,vE=_E),yS.uygula(_E,wS);let e=Math.round((.25*(_E<.17)+S3.uGunduz.value)*20)/20;e!==yE&&document.body.style.setProperty(`--gun`,Math.min(1,yE=e))}S3.uGece.value=iS(_E);let a=0;if(t){let e=gE(Math.atan2(yS.yon.x,yS.yon.z)-t.az-(t.id in bC?0:t.don||0));a=(dS(e,-.96,.96)-e)*(1-Y(.45,.56,_E))}bE=Math.abs(a-bE)<.003?a:fS(bE,a,i),Math.abs(bE-xE)>.004&&(TS>0||!e||wE%3==0||bE===a)&&(sC=!0,xE=bE)}let r=S3.uGece.value;bS.position.copy(gS.position),cE(e);for(let t of Z)t.su?.ac&&t.su.ac(+(Z[$]===t),uS||cS.has(`t`)?1:e/1.6)&&(sC=!0);{let e=gS.position.distanceTo(_S.target),t=S3.uGunduz.value;hS.fog.near=Math.max(480,e*.8)*(1+.45*t),hS.fog.far=Math.max(1900,e*2.2+300)*(1+.4*t)}gC.gez(uS?0:e,r,hS.fog),Z.forEach((e,t)=>{let n=uC(e),r=e.u;r.uT.value=n,r.uGoz.value=$<0||t===$?aC:aC*0,r.uOde.value=e.gecikme?n>=.999?9:n-e.gecikme(n,e.secim,e.karar.t)/e.gun:9,r.uRisk.value=e.gecik?e.karar.t:0;let i=e.yk&&t===$,a=e.su?.ac&&!e.acik;e.p.visible=!i&&!a,e.yk&&(e.yk.visible=i&&!a),e.ag&&(e.ag.visible=!(i&&e.yag)),e.yag&&(e.yag.visible=i),e.id===`fener`&&(e.g.visible=!Z[$]?.D.su?.tunel),(i?e.yk:e.p).gez(n),e.su?.gez(n),e.v&&(e.v.uzak(!(t===$||nC>=0&&e.sm===nC)),e.v.gez(n))}),eD.gez(TS===0);let i=t?pE.set(t.x,t.y,t.z):nC>=0?pE.set(g7[nC].x,0,g7[nC].z):pE.set(60,0,-20),a=t?Math.max(t.cap,t.boy)*1.35:nC>=0?g7[nC].r*1.25:1450,o=Math.max(1100,a*1.5),s=`${$}|${nC}|${sC}`;if(sC||s!==CE){xS.target.position.copy(i),xS.position.copy(i).addScaledVector(mE.copy(yS.yon).applyAxisAngle(hE,bE),o);let e=xS.shadow.camera;e.left=e.bottom=-a,e.right=e.top=a,e.near=50,e.far=o*2.2,e.updateProjectionMatrix(),mS.shadowMap.needsUpdate=!0,sC=!1,CE=`${$}|${nC}|false`}}function nD(){if(tC&&tC.isaretle(),yT||tC){for(let e of aw)e.classList.remove(`var`);return}let e=innerWidth,t=innerHeight,n=xC()?424:0,r=xC()?t:Q(`#panel`).getBoundingClientRect().top+8,i=[],a=(a,o,s,c,l)=>{pE.set(o,s,c).project(gS);let u=(1-pE.y)/2*t,d=l&&pE.z<1&&(!xC()||(pE.x+1)/2*e>n+70)&&u>90&&u<r&&Math.abs(pE.x)<.96&&Math.abs(pE.y)<.86;if(a.classList.toggle(`var`,d),!d)return;let f=dS((pE.x+1)/2*e,85,e-85),p=u;for(let e=0;e<3;e++)for(let[e,t]of i)Math.abs(e-f)<172&&Math.abs(t-p)<33&&(p=t+34);i.push([f,p]),a.style.transform=`translate(${f}px,${p}px) translate(-50%,-100%)`};sw.forEach((e,t)=>a(e,g7[t].x,130,g7[t].z,nC<0)),ow.forEach((i,o)=>{let s=Z[o],c=o===TC||$<0&&nC<0&&!!s.D.su?.tunel||$<0&&nC<0&&gS.position.distanceTo(pE.set(s.x,s.y,s.z))<900,l=nC<0&&!c;if(i.classList.toggle(`nok`,l),!l){a(i,s.x,s.y+(s.D.su?.tunel?24:s.boy+14),s.z,o!==$&&(c||nC>=0&&s.sm===nC&&($<0||xC())));return}pE.set(s.x,s.y+s.boy+14,s.z).project(gS);let u=(pE.x+1)/2*e,d=(1-pE.y)/2*t,f=pE.z<1&&(!xC()||u>n+24)&&d>70&&d<r-14&&d<t-130&&Math.abs(pE.x)<.98;i.classList.toggle(`var`,f),f&&(i.style.transform=`translate(${u}px,${d}px) translate(-50%,-50%)`)})}function rD(e){requestAnimationFrame(rD);let t=Math.min(.1,(e-SE)/1e3);SE=e,uS||(S3.uSaat.value+=t),tD(t),yT?TT(t):SS.render(t),nD(),++wE>40&&!document.hidden&&t<.09&&(TE=TE*.96+t*.04,wE%90==0&&TE>.026&&(TS>0||EE>.6)&&(TS>0?eC(TS-1):(EE-=.15,mS.setPixelRatio(Math.min(devicePixelRatio,1.5)*EE),fE()),TE=.016,wE=0))}cS.has(`t`)&&(rC=+cS.get(`t`)),mw[cS.get(`isik`)]&&(hw=cS.get(`isik`)),dw(),fE(),uT=!cS.has(`t`)&&!cS.has(`kalite`),cS.has(`semt`)?wC(g7.findIndex(e=>e.id===cS.get(`semt`)),!0):CC(Math.max(-1,Z.findIndex(e=>e.id===cS.get(`yapi`))),!0),cS.has(`t`)&&bw(+cS.get(`t`)),cS.has(`goz`)&&(oC=aC=1,Q(`#goz`).setAttribute(`aria-pressed`,!0),tE()),pw(!1),cS.has(`karar`)&&(xw(+cS.get(`karar`)),bw(+cS.get(`t`)),pw(!1));{let e=[...o5,d5()].find(e=>e.id===cS.get(`tur`));e&&eT(e),cS.has(`gec`)&&$>=0&&(Cw(2),mT(Math.max(0,+cS.get(`gec`)||0))),cS.has(`kiyas`)&&(CT(!0),bw(+cS.get(`t`)||1),pw(!1))}cS.get(`gosteri`)!==`1`&&(uS||cS.has(`gosteri`)||[`yapi`,`semt`,`tur`,`t`,`kiyas`,`goz`,`karar`,`gec`,`kalite`].some(e=>cS.has(e))||(()=>{try{return localStorage.getItem(hT)}catch{return 0}})())||gT();function iD(){let e=[];hS.traverse(t=>{(!t.visible||t.frustumCulled)&&(e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1)});let t=SS.renderTarget1;mS.shadowMap.needsUpdate=!0,mS.setRenderTarget(t),mS.render(hS,gS),mS.setRenderTarget(null);for(let[t,n,r]of e)t.visible=n,t.frustumCulled=r;sC=!0,tD(0),SS.render(0)}{tD(0),mC(.88),mS.setRenderTarget(SS.renderTarget1);let e=mS.compileAsync(hS,gS).catch(()=>0);mS.setRenderTarget(null),await Promise.race([e,new Promise(e=>setTimeout(e,9e3))]),mC(.97),SE=performance.now()}requestAnimationFrame(e=>{SE=e;let t=mS.getContext(),n=new Uint8Array(4),r=()=>{let e=1e9;for(let r=0;r<4;r++){let i=performance.now();SS.render(0),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),r&&(e=Math.min(e,performance.now()-i))}return e};cS.has(`kalite`)?(eC(+cS.get(`kalite`)),tD(0),SS.render(0)):(eC(lS?0:2),tD(0),!lS&&r()>15?(eC(1),tD(0),r()>19&&(eC(0),tD(0),SS.render(0))):SS.render(0)),iD(),Q(`#yukle`).classList.add(`git`),document.body.dataset.hazir=`1`,rD(e)});{let e=d5().L;ow.forEach((t,n)=>t.classList.toggle(`bugun`,e.includes(Z[n].id)))}window.__s={get gost(){return tC},gosteriBasla:gT,gosteriBitir:_T,vakaDenetle:te,vakaBoy:P,eksik:u,sabahTuru:d5,turBasla:eT,ISLEM:vT,TURLAR:o5,sonuc:g5,karneResmi:E5,kiyasla:CT,zamanla:bw,get tur(){return ww},SM:g7,semte:wC,detay:yC,yakinlar:_C,bes:SS,isilti:wS,gunes:xS,GN:yS,get saat(){return _E},S:hS,ORTAK:S3,R:mS,kam:gS,K:_S,Y:Z,C:gC,git:CC,guncelle:tD,kaliteSec:eC,get hiz(){return[`kalite ${TS}`,TE,EE,mS.info.render.triangles,mS.info.render.calls]}};