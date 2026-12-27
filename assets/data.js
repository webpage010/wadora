/* =====================================================================
   WADORA TRIPS - ALL THE CONTENT YOU MAY WANT TO CHANGE IS IN THIS FILE
   ---------------------------------------------------------------------
   Every text is a list in this order:  [English, Arabic, Italian, Russian]

   PRICE:   o:[ [["Per person",...], 40] ]    40 = US dollars
            p:null  =  "Ask for price" (the guest asks you on WhatsApp)
            To set a price, write the number instead of null.
   HIDE A TRIP:  add  hide:true  to it.
   PHOTO:   img:"name"  =  assets/img/name.jpg
   REVIEWS: put only real reviews from your guests in REVIEWS below.
   After you change something: save, upload. (Run "node tools/build.mjs"
   only if you ADD a new trip or destination: it makes the new page.)
   ===================================================================== */
(function (root) {
const CONFIG = {
  name: "Wadora Trips",
  site: "https://wadoratrips.com",
  whatsapp: "201108001243",
  phone: "+20 110 800 1243",
  // Approximate rates for 1 US dollar. Used only for the "about" prices. Bookings are always in USD.
  rates: { USD: 1, EUR: 0.86, GBP: 0.75, EGP: 47.5 },
  // Christmas / New Year bar and snow. It shows itself from 15 December to 7 January every year.
  season: true
};

/* Only real guests. Example: {name:"Anna", stars:5, trip:"ras-mohamed-yacht", text:"..."} */
const REVIEWS = [];

const CATS = {
  sea:      { n: ["Boat Trips", "رحلات بحرية", "Gite in barca", "Морские прогулки"], img: "ras-mohamed" },
  desk:     { n: ["Desert Safari", "سفاري صحراوية", "Safari nel deserto", "Сафари в пустыне"], img: "safari" },
  tour:     { n: ["Historical & City Tours", "جولات تاريخية ومدن", "Tour storici e città", "Исторические и городские туры"], img: "pyramids" },
  fun:      { n: ["Activities", "أنشطة", "Attività", "Развлечения"], img: "dolphins" },
  night:    { n: ["Nightlife & Parties", "سهرات وحفلات", "Vita notturna", "Ночная жизнь"], img: "nightclub" },
  spa:      { n: ["Massage & Spa", "مساج وسبا", "Massaggi e spa", "Массаж и спа"], img: "hammam" },
  transfer: { n: ["Transfers", "انتقالات", "Trasferimenti", "Трансферы"], img: "transfer" }
};

const RED = ["Warm sea, bright coral and calm bays", "بحر دافئ وشعاب ملونة وخلجان هادئة", "Mare caldo, coralli colorati e baie tranquille", "Тёплое море, яркие кораллы и тихие бухты"];
const DEST = [
  { id: "sharm-el-sheikh", img: "sharm", n: ["Sharm El Sheikh", "شرم الشيخ", "Sharm El Sheikh", "Шарм-эль-Шейх"],
    s: ["Yacht days, desert evenings and the sunrise on Mount Moses. This is our home.", "أيام على اليخت وأمسيات في الصحراء وشروق من جبل موسى. هنا بيتنا.", "Giornate in yacht, serate nel deserto e l'alba sul Monte Mosè. Questa è casa nostra.", "Яхты днём, пустыня вечером и рассвет на горе Моисея. Здесь наш дом."],
    a: ["Sharm sits where the Sinai mountains meet the Red Sea, so one holiday gives you two very different worlds. In the morning you can swim over the reefs of Ras Mohamed. In the afternoon you can ride through red canyons, then drink tea with Bedouin hosts after sunset. Naama Bay, the Old Market and Soho Square are the places for an evening walk, and Dahab, St. Catherine and Cairo can all be reached on a trip from your hotel.", "تقع شرم الشيخ حيث تلتقي جبال سيناء بالبحر الأحمر، لذلك تعيش عالمين مختلفين في إجازة واحدة. صباحًا تسبح فوق شعاب رأس محمد، وبعد الظهر تنطلق بين الجبال الحمراء ثم تشرب الشاي مع البدو بعد الغروب. خليج نعمة والسوق القديم وسوهو سكوير أماكن رائعة للمشي مساءً، ويمكنك زيارة دهب وسانت كاترين والقاهرة برحلة من فندقك.", "Sharm si trova dove le montagne del Sinai incontrano il Mar Rosso: una sola vacanza, due mondi diversi. La mattina nuoti sulle barriere di Ras Mohammed, il pomeriggio attraversi i canyon rossi e dopo il tramonto bevi il tè con i beduini. Naama Bay, il Mercato Vecchio e Soho Square sono perfetti per la sera, mentre Dahab, Santa Caterina e Il Cairo si visitano in gita dall'hotel.", "Шарм лежит там, где горы Синая встречаются с Красным морем, и один отпуск открывает два разных мира. Утром вы плаваете над рифами Рас-Мухаммеда, днём едете среди красных гор, а после заката пьёте чай у бедуинов. Для вечерней прогулки есть Наама-Бей, Старый рынок и Сохо-сквер, а Дахаб, Святая Екатерина и Каир доступны на экскурсии из отеля."] },
  { id: "cairo", img: "cairo", n: ["Cairo", "القاهرة", "Il Cairo", "Каир"],
    s: ["The Pyramids, great museums, old bazaars and the Nile at night.", "الأهرامات والمتاحف الكبرى والأسواق القديمة والنيل ليلًا.", "Le Piramidi, i grandi musei, i vecchi bazar e il Nilo di notte.", "Пирамиды, великие музеи, старые базары и ночной Нил."],
    a: ["Few cities hold this much history in one place. The Giza plateau stands at the edge of the city, and the Grand Egyptian Museum is close to it. In the old quarters, narrow streets lead past mosques, churches and workshops to Khan El Khalili. End the day on the Nile, when the bridges light up and the city slows down a little.", "قليل من المدن يجمع كل هذا التاريخ في مكان واحد. هضبة الجيزة على طرف المدينة وبالقرب منها المتحف المصري الكبير. وفي الأحياء القديمة تقودك الشوارع الضيقة بين المساجد والكنائس والورش إلى خان الخليلي. اختم يومك على النيل حين تضيء الجسور وتهدأ المدينة قليلًا.", "Poche città raccolgono tanta storia in un solo luogo. L'altopiano di Giza è ai margini della città, vicino al Grande Museo Egizio. Nei quartieri antichi le vie strette passano tra moschee, chiese e botteghe fino a Khan El Khalili. Chiudi la giornata sul Nilo, quando i ponti si illuminano.", "Мало где столько истории собрано в одном месте. Плато Гиза стоит на краю города, рядом Большой Египетский музей. В старых кварталах узкие улицы ведут мимо мечетей, церквей и мастерских к Хан-эль-Халили. Завершите день на Ниле, когда загораются мосты."] },
  { id: "hurghada", img: "hurghada", n: ["Hurghada", "الغردقة", "Hurghada", "Хургада"],
    s: ["Island beaches, dolphins and the easiest road to Luxor.", "شواطئ الجزر والدلافين وأسهل طريق إلى الأقصر.", "Spiagge sulle isole, delfini e la strada più comoda per Luxor.", "Островные пляжи, дельфины и удобная дорога в Луксор."],
    a: ["Hurghada stretches along the coast with a busy marina, long beaches and a line of islands just offshore. Boats leave in the morning for white sand and shallow reefs. Behind the town is the Eastern Desert, made for quads and starry skies, and Luxor is close enough for a full-day trip.", "تمتد الغردقة على الساحل بمارينا حيوية وشواطئ طويلة ومجموعة جزر قريبة. تنطلق المراكب صباحًا إلى الرمال البيضاء والشعاب الضحلة. وخلف المدينة الصحراء الشرقية المثالية للكواد والنجوم، والأقصر قريبة بما يكفي لرحلة يوم كامل.", "Hurghada si allunga sulla costa con una marina vivace, lunghe spiagge e una fila di isole vicine. Le barche partono al mattino verso sabbia bianca e reef poco profondi. Alle spalle c'è il Deserto Orientale, ideale per i quad e le stelle, e Luxor si raggiunge in giornata.", "Хургада тянется вдоль берега: оживлённая марина, длинные пляжи и цепочка островов рядом. Утром катера уходят к белому песку и мелким рифам. За городом Восточная пустыня для квадроциклов и звёздного неба, а до Луксора можно доехать за один день."] },
  { id: "makadi-bay", img: "makadi", n: ["Makadi Bay", "خليج مكادي", "Makadi Bay", "Макади-Бей"], s: RED,
    a: ["Makadi Bay is a quiet resort bay south of Hurghada. Its house reefs start close to the beach, which makes it a good choice for families and first-time snorkelers. Boat trips, safaris and Luxor are all possible from here.", "خليج مكادي منطقة منتجعات هادئة جنوب الغردقة. تبدأ شعابه قريبًا من الشاطئ، لذلك يناسب العائلات ومن يجرب السنوركلينج لأول مرة. ومنه يمكنك الوصول إلى الرحلات البحرية والسفاري والأقصر.", "Makadi Bay è una baia tranquilla a sud di Hurghada. Il reef inizia vicino alla spiaggia: ideale per famiglie e per chi prova lo snorkeling per la prima volta. Da qui si raggiungono gite in barca, safari e Luxor.", "Макади-Бей — тихая курортная бухта к югу от Хургады. Риф начинается рядом с пляжем, поэтому здесь удобно семьям и новичкам в снорклинге. Отсюда доступны морские прогулки, сафари и Луксор."] },
  { id: "el-gouna", img: "gouna", n: ["El Gouna", "الجونة", "El Gouna", "Эль-Гуна"],
    s: ["Lagoons, small bridges, kite beaches and relaxed evenings.", "بحيرات وجسور صغيرة وشواطئ كايت وأمسيات هادئة.", "Lagune, piccoli ponti, spiagge per il kite e serate rilassate.", "Лагуны, мостики, кайт-пляжи и спокойные вечера."],
    a: ["El Gouna is built around lagoons north of Hurghada. People come for kitesurfing, the marina restaurants and the slow rhythm. It is also a comfortable base for island boats, the desert and a long day in Luxor.", "بنيت الجونة حول بحيرات شمال الغردقة. يأتي إليها الناس من أجل الكايت سيرف ومطاعم المارينا والإيقاع الهادئ. وهي أيضًا نقطة مريحة لرحلات الجزر والصحراء ويوم طويل في الأقصر.", "El Gouna è costruita intorno alle lagune a nord di Hurghada. Ci si viene per il kitesurf, i ristoranti della marina e il ritmo lento. È anche una base comoda per isole, deserto e Luxor.", "Эль-Гуна построена вокруг лагун к северу от Хургады. Сюда едут за кайтсёрфингом, ресторанами марины и спокойным ритмом. Отсюда удобно ездить на острова, в пустыню и в Луксор."] },
  { id: "sahl-hasheesh", img: "sahl", n: ["Sahl Hasheesh", "سهل حشيش", "Sahl Hasheesh", "Сахль-Хашиш"], s: RED,
    a: ["Sahl Hasheesh is a wide, sheltered bay with a long promenade, about half an hour from Hurghada. Come for quiet beach days, then take a boat to the islands or a sunset ride into the desert.", "سهل حشيش خليج واسع ومحمي بممشى طويل، على بعد نحو نصف ساعة من الغردقة. استمتع بأيام هادئة على الشاطئ ثم انطلق بالمركب إلى الجزر أو برحلة غروب في الصحراء.", "Sahl Hasheesh è una baia ampia e riparata con una lunga passeggiata, a circa mezz'ora da Hurghada. Giornate tranquille in spiaggia, poi una barca per le isole o un giro nel deserto al tramonto.", "Сахль-Хашиш — широкая защищённая бухта с длинной набережной, примерно в получасе от Хургады. Спокойные дни на пляже, катер к островам или закат в пустыне."] },
  { id: "soma-bay", img: "soma", n: ["Soma Bay", "سوما باي", "Soma Bay", "Сома-Бей"], s: RED,
    a: ["Soma Bay is a peninsula with sea on three sides and mountains behind it. Steady wind, clear water and a famous house reef bring divers and kitesurfers back every year.", "سوما باي شبه جزيرة يحيط بها البحر من ثلاث جهات والجبال من خلفها. الرياح الثابتة والمياه الصافية والشعاب الشهيرة تعيد الغواصين ومحبي الكايت كل عام.", "Soma Bay è una penisola con il mare su tre lati e le montagne alle spalle. Vento costante, acqua limpida e un reef famoso riportano ogni anno sub e kitesurfer.", "Сома-Бей — полуостров: с трёх сторон море, позади горы. Ровный ветер, чистая вода и известный риф каждый год возвращают сюда дайверов и кайтеров."] },
  { id: "safaga", img: "safaga", n: ["Safaga", "سفاجا", "Safaga", "Сафага"], s: RED,
    a: ["Safaga is a calm port town with sandy beaches and healthy reefs that see fewer boats. It is also the closest of the coast resorts to Luxor, so the day trip is shorter from here.", "سفاجا مدينة ميناء هادئة بشواطئ رملية وشعاب سليمة ومراكب أقل. وهي أيضًا من أقرب مدن الساحل إلى الأقصر، لذلك تكون رحلة اليوم الواحد أقصر.", "Safaga è una tranquilla città portuale con spiagge sabbiose e reef in salute, con meno barche. È anche la località più vicina a Luxor, quindi la gita è più breve.", "Сафага — спокойный портовый город с песчаными пляжами и здоровыми рифами, где меньше катеров. Отсюда ближе всего до Луксора, и поездка короче."] },
  { id: "el-alamein", img: "alamein", n: ["El Alamein", "العلمين", "El Alamein", "Эль-Аламейн"],
    s: ["White sand, the turquoise Mediterranean and a place in world history.", "رمال بيضاء وبحر متوسط فيروزي ومكان في تاريخ العالم.", "Sabbia bianca, Mediterraneo turchese e un posto nella storia.", "Белый песок, бирюзовое Средиземное море и место в мировой истории."],
    a: ["El Alamein is the summer side of Egypt. The north coast has fine white sand and very clear water, and the new city has a modern seafront. The war museum and the cemeteries tell the story of the famous battle of 1942.", "العلمين هي وجه مصر الصيفي. للساحل الشمالي رمال بيضاء ناعمة ومياه شديدة الصفاء، وللمدينة الجديدة واجهة بحرية حديثة. ويحكي المتحف الحربي والمقابر قصة معركة 1942 الشهيرة.", "El Alamein è il lato estivo dell'Egitto. La costa nord ha sabbia bianca finissima e acqua limpida, e la città nuova un lungomare moderno. Il museo e i cimiteri raccontano la battaglia del 1942.", "Эль-Аламейн — летняя сторона Египта. На северном берегу мелкий белый песок и очень чистая вода, у нового города современная набережная. Музей и кладбища рассказывают о битве 1942 года."] }
];

/* Short points shown as "Highlights" */
const TAGS = {
  reef: ["Colourful coral reefs", "شعاب مرجانية ملونة", "Barriere coralline colorate", "Яркие коралловые рифы"],
  snork: ["Snorkeling in clear water", "سنوركلينج في مياه صافية", "Snorkeling in acque limpide", "Снорклинг в чистой воде"],
  island: ["Time on a white-sand island", "وقت على جزيرة رملها أبيض", "Tempo su un'isola di sabbia bianca", "Время на острове с белым песком"],
  sunset: ["Sunset views", "مشاهدة الغروب", "Vista del tramonto", "Закатные виды"],
  sunrise: ["Sunrise from the summit", "الشروق من القمة", "Alba dalla vetta", "Рассвет на вершине"],
  music: ["Music and show", "موسيقى وعروض", "Musica e spettacolo", "Музыка и шоу"],
  dry: ["You stay dry, no swimming needed", "بدون بلل ولا سباحة", "Resti asciutto, non serve nuotare", "Вы остаётесь сухими, плавать не нужно"],
  fam: ["A good choice for families", "مناسبة للعائلات", "Ideale per le famiglie", "Подходит для семей"],
  photo: ["Great photo stops", "أماكن رائعة للتصوير", "Ottime soste fotografiche", "Отличные места для фото"],
  bed: ["Meet Bedouin life", "تعرّف على حياة البدو", "Incontro con la vita beduina", "Знакомство с жизнью бедуинов"],
  mount: ["Sinai mountain scenery", "مناظر جبال سيناء", "Paesaggi montani del Sinai", "Горные пейзажи Синая"],
  desert: ["Open desert ride", "انطلاق في الصحراء المفتوحة", "Corsa nel deserto aperto", "Поездка по открытой пустыне"],
  hist: ["Thousands of years of history", "آلاف السنين من التاريخ", "Migliaia di anni di storia", "Тысячи лет истории"],
  bazaar: ["Free time in the bazaar", "وقت حر في البازار", "Tempo libero al bazar", "Свободное время на базаре"],
  begin: ["Beginners are welcome", "مناسبة للمبتدئين", "Adatto ai principianti", "Можно новичкам"],
  relax: ["Slow, relaxing pace", "إيقاع هادئ ومريح", "Ritmo lento e rilassante", "Спокойный, расслабленный темп"],
  priv: ["Private for your group", "خاصة لمجموعتك", "Privato per il tuo gruppo", "Только для вашей компании"],
  door: ["From your hotel door", "من باب الفندق", "Dalla porta dell'hotel", "От дверей отеля"],
  dol: ["See dolphins up close", "مشاهدة الدلافين عن قرب", "Delfini da vicino", "Дельфины вблизи"],
  adren: ["Speed and adrenaline", "سرعة وأدرينالين", "Velocità e adrenalina", "Скорость и адреналин"],
  stars: ["Sky full of stars", "سماء مليئة بالنجوم", "Cielo pieno di stelle", "Небо, полное звёзд"],
  town: ["Easy walk through town", "جولة سهلة في المدينة", "Passeggiata in città", "Лёгкая прогулка по городу"],
  cross: ["Two countries on one holiday", "بلدان في إجازة واحدة", "Due paesi in una vacanza", "Две страны за один отпуск"],
  adult: ["Adults 18+ only", "للكبار فقط +18", "Solo adulti 18+", "Только для взрослых 18+"],
  nile: ["The Nile and the city lights", "النيل وأضواء المدينة", "Il Nilo e le luci della città", "Нил и огни города"]
};

const PP = ["Per person", "للفرد", "Per persona", "На человека"];
const ASK = [[PP, null]];
const COAST = ["hurghada", "makadi-bay", "el-gouna", "sahl-hasheesh", "soma-bay", "safaga"];
const D = { h1: ["1 hour", "ساعة", "1 ora", "1 час"], h2: ["2 hours", "ساعتان", "2 ore", "2 часа"], h23: ["2–3 hours", "2–3 ساعات", "2–3 ore", "2–3 часа"], h3: ["3 hours", "3 ساعات", "3 ore", "3 часа"], h4: ["4 hours", "4 ساعات", "4 ore", "4 часа"], h5: ["5 hours", "5 ساعات", "5 ore", "5 часов"], h6: ["6 hours", "6 ساعات", "6 ore", "6 часов"], half: ["Half day", "نصف يوم", "Mezza giornata", "Полдня"], full: ["Full day", "يوم كامل", "Giornata intera", "Весь день"], eve: ["Evening", "مساءً", "Sera", "Вечер"], night: ["Night", "ليلًا", "Notte", "Ночь"], noon: ["Afternoon", "بعد الظهر", "Pomeriggio", "Днём"], over: ["Overnight", "رحلة ليلية", "Notturna", "Ночью"], sea: ["8–9 hours", "8–9 ساعات", "8–9 ore", "8–9 часов"], din: ["5–10 PM", "5–10 مساءً", "17:00–22:00", "17:00–22:00"], d5: ["5 AM – 5 PM", "5 ص – 5 م", "05:00–17:00", "05:00–17:00"], d7: ["7 AM – 6 PM", "7 ص – 6 م", "07:00–18:00", "07:00–18:00"], vary: ["Depends on route", "حسب المسار", "Dipende dal percorso", "Зависит от маршрута"] };
const DAY = { every: ["Every day", "كل يوم", "Ogni giorno", "Каждый день"], moses: ["Sun, Wed, Fri", "الأحد والأربعاء والجمعة", "Dom, mer, ven", "Вс, ср, пт"], cath: ["Sat, Mon, Thu", "السبت والاثنين والخميس", "Sab, lun, gio", "Сб, пн, чт"], ask: ["Ask us for the days", "اسألنا عن المواعيد", "Chiedici i giorni", "Уточните дни"] };

const TRIPS = [
/* ---------- Your trips and your prices, taken from the old website ---------- */
{ id: "ras-mohamed-yacht", d: ["sharm-el-sheikh"], c: "sea", top: 1, img: "ras-mohamed", more: ["reef", "yacht"], tm: D.sea, tg: ["reef", "snork", "island", "fam"],
  n: ["Ras Mohamed Yacht Trip", "رحلة رأس محمد باليخت", "Gita in yacht a Ras Mohammed", "Яхт-тур в Рас-Мухаммед"],
  t: ["Sail to the marine reserve, snorkel coral reefs, swim at White Island, buffet lunch on board.", "إبحار للمحمية وسنوركلينج بين الشعاب والجزيرة البيضاء وغداء بوفيه على اليخت.", "Naviga fino alla riserva marina, snorkeling tra le barriere coralline, nuoto all'Isola Bianca e pranzo a buffet a bordo.", "Выход к морскому заповеднику, снорклинг у рифов, купание у Белого острова и обед «шведский стол» на борту."],
  inc: [["Yacht trip to the reserve", "رحلة اليخت إلى المحمية", "Uscita in yacht alla riserva", "Прогулка на яхте в заповедник"], ["Buffet lunch on board", "غداء بوفيه على اليخت", "Pranzo a buffet a bordo", "Обед «шведский стол» на борту"]],
  o: [[PP, 40]] },
{ id: "yacht-dinner-cruise", d: ["sharm-el-sheikh"], c: "night", top: 1, img: "dinner-cruise", tm: D.din, tg: ["sunset", "music", "photo"],
  n: ["Yacht Dinner Cruise", "عشاء على اليخت", "Cena in yacht", "Ужин на яхте"],
  t: ["Sunset sailing, open buffet, DJ, shows and a party on deck. Pickup 5 PM, back by 10 PM.", "إبحار وقت الغروب وبوفيه مفتوح وDJ وعروض وحفلة على السطح. التحرك 5 م والعودة 10 م.", "Navigazione al tramonto, buffet libero, DJ, spettacoli e festa sul ponte. Partenza ore 17, rientro alle 22.", "Закатный круиз, шведский стол, диджей, шоу и вечеринка на палубе. Выезд в 17:00, возвращение к 22:00."],
  inc: [["Pickup at 5 PM", "التحرك 5 مساءً", "Partenza alle 17:00", "Выезд в 17:00"], ["Open buffet", "بوفيه مفتوح", "Buffet libero", "Шведский стол"], ["DJ and shows", "DJ وعروض", "DJ e spettacoli", "Диджей и шоу"]],
  o: [[PP, 30]] },
{ id: "desert-safari", d: ["sharm-el-sheikh"], c: "desk", top: 1, veh: 1, img: "safari", more: ["camels"], tm: D.noon, tg: ["desert", "bed", "sunset", "mount"],
  n: ["Desert Safari", "رحلة سفاري", "Safari nel deserto", "Сафари в пустыне"],
  t: ["Quad or buggy adventure, Bedouin village and sunset over the Sinai mountains. Add dinner, a camel or a horse ride if you like.", "مغامرة كواد أو باجي وقرية بدوية وغروب بين جبال سيناء. ويمكنك إضافة العشاء أو ركوب الجمل أو الخيل.", "Avventura in quad o buggy, villaggio beduino e tramonto sulle montagne del Sinai. Se vuoi, aggiungi cena, cammello o cavallo.", "Квадроцикл или багги, бедуинская деревня и закат в горах Синая. По желанию добавьте ужин, верблюда или лошадь."],
  o: [[["Single quad", "كواد فردي", "Quad singolo", "Одиночный квадроцикл"], 20], [["Double quad", "كواد مزدوج", "Quad doppio", "Двойной квадроцикл"], 30], [["Buggy (2 seats)", "باجي ثنائي", "Buggy (2 posti)", "Багги (2 места)"], 35], [["Buggy (4 seats)", "باجي رباعي", "Buggy (4 posti)", "Багги (4 места)"], 45]],
  x: [[["Bedouin dinner", "عشاء بدوي", "Cena beduina", "Бедуинский ужин"], 10], [["VIP Bedouin dinner", "عشاء بدوي VIP", "Cena beduina VIP", "Бедуинский ужин VIP"], 15], [["Camel ride 10 min", "جمل 10 دقائق", "Cammello 10 min", "Верблюд 10 мин"], 5], [["Camel trek 30 min", "جمل 30 دقيقة", "Escursione in cammello 30 min", "Поездка на верблюде 30 мин"], 10], [["Horse ride 1h", "خيل ساعة", "Cavallo 1 ora", "Верховая езда 1 час"], 20]] },
{ id: "dolphin-experience", d: ["sharm-el-sheikh"], c: "fun", top: 1, img: "dolphins", tm: D.half, tg: ["dol", "fam", "photo"],
  n: ["Dolphin Experience", "رحلة الدولفين", "Esperienza con i delfini", "Дельфинарий"],
  t: ["Transport included. Watch dolphins up close, see the show and take photos with trainers.", "شامل المواصلات. مشاهدة الدلافين عن قرب وعروضها مع التصوير.", "Trasporto incluso. Osserva i delfini da vicino, goditi lo spettacolo e scatta foto con gli istruttori.", "Трансфер включён. Дельфины вблизи, шоу и фото с тренерами."],
  inc: [["Transport", "المواصلات", "Trasporto", "Трансфер"]],
  o: [[["Watch & interact", "مشاهدة وتفاعل", "Osservazione e interazione", "Просмотр и общение"], 30], [["Swim with dolphins 15 min", "سباحة مع الدولفين 15 د", "Nuoto con i delfini 15 min", "Плавание с дельфинами 15 мин"], 85]] },
{ id: "submarine-trip", d: ["sharm-el-sheikh"], c: "sea", top: 1, img: "submarine", more: ["reef"], tm: D.h23, tg: ["reef", "dry", "fam"],
  n: ["Submarine Trip", "رحلة الغواصة", "Gita in sottomarino", "Подводная лодка"],
  t: ["See coral reefs and colorful fish through big windows, no diving needed. Great for families.", "شاهد الشعاب والأسماك من النوافذ بدون غوص. مناسبة للعائلات والأطفال.", "Scopri barriere coralline e pesci colorati dalle grandi finestre, senza immersioni. Ideale per le famiglie.", "Кораллы и яркие рыбы через большие иллюминаторы, без погружения. Отлично для семей."],
  o: [[PP, 40]] },
{ id: "mount-moses", d: ["sharm-el-sheikh"], c: "tour", top: 1, img: "st-catherine", tm: D.over, day: DAY.moses, tg: ["sunrise", "mount", "hist"], wear: 1,
  n: ["St. Catherine & Mount Moses", "سانت كاترين وجبل موسى", "Santa Caterina e Monte Mosè", "Монастырь Св. Екатерины и гора Моисея"],
  t: ["Sun, Wed, Fri · 8 PM–2 PM. Night hike to the summit for sunrise, then St. Catherine Monastery. Wear comfy shoes and warm clothes.", "أحد وأربعاء وجمعة · 8 م–2 م. صعود ليلي لقمة الجبل لمشاهدة الشروق ثم الدير. حذاء مريح وملابس دافئة.", "Dom, mer, ven · 20:00–14:00. Salita notturna alla vetta per l'alba, poi il Monastero di Santa Caterina. Scarpe comode e abiti caldi.", "Вс, ср, пт · 20:00–14:00. Ночной подъём на вершину к рассвету, затем монастырь Св. Екатерины. Удобная обувь и тёплая одежда."],
  o: [[PP, 40]] },
{ id: "st-catherine-dahab", d: ["sharm-el-sheikh"], c: "tour", img: "dahab", more: ["st-catherine"], tm: D.d5, day: DAY.cath, tg: ["mount", "hist", "bazaar"],
  n: ["St. Catherine & Dahab", "سانت كاترين ودهب", "Santa Caterina e Dahab", "Св. Екатерина и Дахаб"],
  t: ["Sat, Mon, Thu · 5 AM–5 PM. Mountain heritage and the relaxed seaside town of Dahab.", "سبت واثنين وخميس · 5 ص–5 م. تراث الجبال وأجواء دهب.", "Sab, lun, gio · 05:00–17:00. Patrimonio di montagna e relax nella cittadina di Dahab.", "Сб, пн, чт · 05:00–17:00. Горное наследие и отдых в приморском Дахабе."],
  o: [[PP, 40]] },
{ id: "dahab-blue-hole", d: ["sharm-el-sheikh"], c: "sea", top: 1, img: "blue-hole", more: ["dahab"], tm: D.d7, tg: ["snork", "reef", "bazaar"],
  n: ["Dahab & Blue Hole", "دهب والبلو هول", "Dahab e Blue Hole", "Дахаб и Блю-Хоул"],
  t: ["Snorkel the famous Blue Hole, then free time in Dahab's promenade and bazaars. Protectorate ticket included.", "سنوركلينج في البلو هول ثم وقت حر في دهب. شامل تذكرة المحمية.", "Snorkeling al famoso Blue Hole, poi tempo libero a Dahab tra lungomare e bazar. Biglietto della riserva incluso.", "Снорклинг в знаменитой Блю-Хоул, затем свободное время в Дахабе: набережная и базары. Билет в заповедник включён."],
  inc: [["Protectorate ticket", "تذكرة المحمية", "Biglietto della riserva", "Билет в заповедник"]],
  o: [[PP, 40]] },
{ id: "dahab-three-pools", d: ["sharm-el-sheikh"], c: "sea", img: "three-pools", more: ["dahab"], tm: D.d7, tg: ["snork", "bazaar", "relax"],
  n: ["Dahab & Three Pools", "دهب والثري بولز", "Dahab e Three Pools", "Дахаб и Три бассейна"],
  t: ["Snorkel in crystal-clear Three Pools, then shop and stroll in Dahab.", "سنوركلينج في الثري بولز ثم تسوق وتجول في دهب.", "Snorkeling nelle acque cristalline di Three Pools, poi shopping e passeggiata a Dahab.", "Снорклинг в прозрачных водах Three Pools, затем шопинг и прогулка по Дахабу."],
  o: [[PP, 20]] },
{ id: "cairo-day-trip", d: ["sharm-el-sheikh"], c: "tour", top: 1, img: "pyramids", more: ["gem"], tm: D.full, tg: ["hist", "photo", "nile"],
  n: ["Cairo Day Trip", "رحلة القاهرة", "Gita al Cairo", "Поездка в Каир"],
  t: ["Giza Pyramids, Sphinx, the new Egyptian Museum and lunch on a Nile boat. Full day, back late at night.", "أهرامات الجيزة وأبو الهول والمتحف المصري وغداء في مركب بالنيل. يوم كامل.", "Piramidi di Giza, Sfinge, nuovo Museo Egizio e pranzo su una barca sul Nilo. Giornata intera, rientro a notte fonda.", "Пирамиды Гизы, Сфинкс, новый Египетский музей и обед на лодке по Нилу. Целый день, возвращение поздно ночью."],
  inc: [["Lunch on a Nile boat", "غداء في مركب بالنيل", "Pranzo su una barca sul Nilo", "Обед на лодке по Нилу"]],
  o: [[PP, 95]] },
{ id: "nightclub-pass", d: ["sharm-el-sheikh"], c: "night", top: 1, img: "nightclub", tm: D.night, day: DAY.every, tg: ["music", "adult"],
  n: ["Nightclub Pass", "تذكرة ديسكو", "Ingresso discoteca", "Вход в клуб"],
  t: ["Pick your night: a different top club each day of the week.", "اختر ليلتك: نادٍ مختلف كل يوم من الأسبوع.", "Scegli la tua serata: un locale diverso ogni giorno della settimana.", "Выберите вечер: каждый день недели — другой клуб."],
  o: [[["Sat – Vibe", "السبت – فايب", "Sab – Vibe", "Сб – Vibe"], 30], [["Sun – Pacha", "الأحد – باشا", "Dom – Pacha", "Вс – Pacha"], 30], [["Mon – Caligula", "الاثنين – كاليجولا", "Lun – Caligula", "Пн – Caligula"], 30], [["Tue – Calmera", "الثلاثاء – كالميرا", "Mar – Calmera", "Вт – Calmera"], 30], [["Wed – La Dolce Vita", "الأربعاء – لا دولتشي فيتا", "Mer – La Dolce Vita", "Ср – La Dolce Vita"], 50], [["Thu – Space", "الخميس – سبيس", "Gio – Space", "Чт – Space"], 30], [["Fri – Taj Mahal", "الجمعة – تاج محل", "Ven – Taj Mahal", "Пт – Taj Mahal"], 35]] },

/* ---------- NEW trips. No price yet: write yours instead of null, or add hide:true ---------- */
{ id: "tiran-island", d: ["sharm-el-sheikh"], c: "sea", img: "tiran", more: ["reef"], tm: D.full, tg: ["reef", "snork", "fam"],
  n: ["Tiran Island Boat Trip", "رحلة جزيرة تيران", "Gita in barca all'isola di Tiran", "Морская прогулка к острову Тиран"],
  t: ["A day at sea along the reefs of the Straits of Tiran. Jump in with a mask, dry off on deck and look out for the old shipwrecks on the reef edge.", "يوم في البحر بين شعاب مضيق تيران. انزل الماء بالقناع واسترح على السطح وابحث عن حطام السفن القديمة على حافة الشعاب.", "Una giornata in mare lungo i reef dello Stretto di Tiran. Tuffati con la maschera, asciugati sul ponte e cerca i vecchi relitti sul bordo del reef.", "День в море у рифов пролива Тиран. Плавайте с маской, отдыхайте на палубе и ищите старые затонувшие суда у края рифа."], o: ASK },
{ id: "intro-dive", d: ["sharm-el-sheikh", "hurghada"], c: "sea", img: "dive", more: ["reef"], tm: D.full, tg: ["begin", "reef", "photo"],
  n: ["First Scuba Dive", "أول تجربة غوص", "Prima immersione subacquea", "Первое погружение с аквалангом"],
  t: ["Never dived before? Start with a short lesson, then go under with an instructor beside you. Certified divers can ask us for guided dives.", "لم تجرب الغوص من قبل؟ ابدأ بشرح قصير ثم انزل ومعك مدرب بجانبك. ويمكن للغواصين المعتمدين طلب غطسات بمرشد.", "Mai fatto immersioni? Si comincia con una breve lezione, poi si scende con un istruttore accanto. I sub brevettati possono chiederci immersioni guidate.", "Никогда не ныряли? Сначала короткий урок, затем погружение с инструктором рядом. Сертифицированные дайверы могут запросить погружения с гидом."], o: ASK },
{ id: "parasailing-water-sports", d: ["sharm-el-sheikh"], c: "fun", img: "parasailing", tm: D.h2, tg: ["adren", "photo"],
  n: ["Parasailing & Water Sports", "باراسيلنج وألعاب مائية", "Parasailing e sport acquatici", "Парасейлинг и водные развлечения"],
  t: ["See the coast from the air, then hold on tight on the banana boat. Pick one activity or build your own mix.", "شاهد الساحل من الجو ثم تمسّك جيدًا على قارب الموز. اختر نشاطًا واحدًا أو كوّن مجموعتك.", "Guarda la costa dall'alto, poi tieniti forte sul banana boat. Scegli un'attività o crea la tua combinazione.", "Посмотрите на берег с высоты, а потом держитесь крепче на «банане». Выберите одно развлечение или соберите свой набор."], o: ASK },
{ id: "ras-mohamed-by-bus", d: ["sharm-el-sheikh"], c: "fun", img: "ras-coast", more: ["reef"], tm: D.h6, tg: ["snork", "mount", "photo"],
  n: ["Ras Mohamed by Bus", "رأس محمد بالباص", "Ras Mohammed in autobus", "Рас-Мухаммед на автобусе"],
  t: ["The national park by land: the salt lake, the mangroves, wide viewpoints and swimming straight from the shore. Good if you get seasick.", "المحمية عن طريق البر: البحيرة المالحة وأشجار المانجروف ونقاط المشاهدة والسباحة من الشاطئ مباشرة. مناسبة لمن يعاني من دوار البحر.", "Il parco nazionale via terra: lago salato, mangrovie, punti panoramici e bagno direttamente dalla riva. Ideale per chi soffre il mal di mare.", "Национальный парк по суше: солёное озеро, мангры, смотровые точки и купание прямо с берега. Удобно тем, кого укачивает."], o: ASK },
{ id: "sharm-city-tour", d: ["sharm-el-sheikh"], c: "tour", img: "mosque", tm: D.h4, tg: ["town", "photo", "bazaar"],
  n: ["Sharm City Tour", "جولة مدينة شرم الشيخ", "Tour della città di Sharm", "Обзорная экскурсия по Шарму"],
  t: ["The Al Sahaba Mosque, the Heavenly Cathedral and the lanes of the Old Market in one easy evening, with time for shopping and mint tea.", "مسجد الصحابة والكاتدرائية السمائية وشوارع السوق القديم في أمسية سهلة مع وقت للتسوق وشاي بالنعناع.", "La Moschea Al Sahaba, la Cattedrale Celeste e le vie del Mercato Vecchio in una serata, con tempo per shopping e tè alla menta.", "Мечеть Ас-Сахаба, Небесный собор и улочки Старого рынка за один лёгкий вечер, с покупками и мятным чаем."], o: ASK },
{ id: "cairo-by-plane", d: ["sharm-el-sheikh"], c: "tour", img: "gem", more: ["pyramids", "sphinx"], tm: D.full, day: DAY.ask, tg: ["hist", "photo"],
  n: ["Cairo by Plane", "القاهرة بالطائرة", "Il Cairo in aereo", "Каир на самолёте"],
  t: ["Fly instead of driving through the night. You land in Cairo in the morning with a full day for the Pyramids and the Grand Egyptian Museum.", "سافر بالطائرة بدل القيادة ليلًا. تصل القاهرة صباحًا ومعك يوم كامل للأهرامات والمتحف المصري الكبير.", "Vola invece di viaggiare tutta la notte. Arrivi al Cairo al mattino con un giorno intero per le Piramidi e il Grande Museo Egizio.", "Лететь вместо ночной дороги. Утром вы в Каире, и весь день — на пирамиды и Большой Египетский музей."], o: ASK },
{ id: "petra-day-trip", d: ["sharm-el-sheikh"], c: "tour", img: "petra", tm: D.full, day: DAY.ask, tg: ["cross", "hist", "photo"], pass: 1,
  n: ["Petra Day Trip, Jordan", "رحلة البتراء بالأردن", "Gita a Petra, Giordania", "Поездка в Петру, Иордания"],
  t: ["Cross to Jordan and walk through the narrow Siq until the Treasury appears in front of you. A long day that you will remember.", "اعبر إلى الأردن وامشِ في السيق الضيق حتى تظهر الخزنة أمامك. يوم طويل لن تنساه.", "Passa in Giordania e cammina nello stretto Siq finché il Tesoro appare davanti a te. Una giornata lunga e indimenticabile.", "Переправа в Иорданию и путь по узкому ущелью Сик, пока перед вами не появится Сокровищница. Долгий и незабываемый день."], o: ASK },
{ id: "bedouin-night", d: ["sharm-el-sheikh"], c: "desk", img: "stars", more: ["camels"], tm: D.eve, tg: ["stars", "bed", "relax"],
  n: ["Bedouin Night & Stargazing", "ليلة بدوية ومشاهدة النجوم", "Notte beduina e stelle", "Бедуинская ночь и звёзды"],
  t: ["Leave the city lights behind. Sit by the fire, eat the Bedouin way and look at the planets and stars in the dark desert sky.", "اترك أضواء المدينة خلفك. اجلس حول النار وتناول الطعام على الطريقة البدوية وشاهد الكواكب والنجوم في سماء الصحراء.", "Lascia le luci della città. Siediti accanto al fuoco, mangia alla maniera beduina e guarda pianeti e stelle nel cielo del deserto.", "Оставьте огни города позади. Костёр, еда по-бедуински, планеты и звёзды в тёмном небе пустыни."], o: ASK },
{ id: "coloured-canyon", d: ["sharm-el-sheikh"], c: "desk", img: "canyon", more: ["dahab"], tm: D.full, day: DAY.ask, tg: ["mount", "photo", "bed"], wear: 1,
  n: ["Coloured Canyon by Jeep", "الكانيون الملون بالجيب", "Canyon Colorato in jeep", "Цветной каньон на джипе"],
  t: ["Drive off-road into Sinai and walk between rock walls striped in red, gold and violet. Some parts are narrow, so wear good shoes.", "انطلق بالجيب داخل سيناء وامشِ بين جدران صخرية بخطوط حمراء وذهبية وبنفسجية. بعض الأجزاء ضيقة فارتدِ حذاءً جيدًا.", "In fuoristrada nel Sinai e poi a piedi tra pareti di roccia rosse, oro e viola. Alcuni passaggi sono stretti: servono buone scarpe.", "На внедорожнике вглубь Синая, затем пешком между красными, золотыми и фиолетовыми скалами. Местами узко, нужна хорошая обувь."], o: ASK },
{ id: "aqua-park", d: ["sharm-el-sheikh"], c: "fun", img: "aquapark", tm: D.full, tg: ["fam", "adren"],
  n: ["Aqua Park Day", "يوم في الأكوا بارك", "Giornata all'acquapark", "День в аквапарке"],
  t: ["Slides for brave people, pools for small children and sunbeds for everybody else. The easiest family day in Sharm.", "ألعاب مائية للشجعان ومسابح للأطفال وكراسي للاسترخاء لمن يريد الراحة. أسهل يوم عائلي في شرم.", "Scivoli per i coraggiosi, piscine per i piccoli e lettini per tutti gli altri. La giornata in famiglia più facile di Sharm.", "Горки для смелых, бассейны для малышей и шезлонги для остальных. Самый простой семейный день в Шарме."], o: ASK },
{ id: "hammam-massage", d: ["sharm-el-sheikh", ...COAST], c: "spa", img: "hammam", tm: D.h2, tg: ["relax"],
  n: ["Hammam & Massage", "حمام ومساج", "Hammam e massaggio", "Хаммам и массаж"],
  t: ["Warm stone, steam, a soft foam wash and a massage. Book it for the start of your holiday, or for the day after the mountain.", "حجر دافئ وبخار ورغوة ناعمة ومساج. احجزه في بداية إجازتك أو في اليوم التالي لصعود الجبل.", "Pietra calda, vapore, schiuma morbida e massaggio. Perfetto a inizio vacanza o il giorno dopo la montagna.", "Тёплый камень, пар, мягкая пена и массаж. Хорошо в начале отпуска или на следующий день после горы."], o: ASK },
{ id: "airport-transfer", d: ["sharm-el-sheikh", "cairo", ...COAST], c: "transfer", img: "transfer", tm: D.vary, tg: ["door", "priv"], car: 1,
  n: ["Private Airport Transfer", "توصيل خاص من وإلى المطار", "Trasferimento privato aeroporto", "Индивидуальный трансфер из аэропорта"],
  t: ["Send us your flight number and your hotel. We agree the price before you travel, so there is nothing to discuss when you land.", "أرسل رقم رحلتك واسم فندقك. نتفق على السعر قبل السفر فلا نقاش عند الوصول.", "Mandaci il numero del volo e l'hotel. Concordiamo il prezzo prima del viaggio, così all'arrivo non c'è nulla da discutere.", "Пришлите номер рейса и отель. Цену согласуем до поездки, и после прилёта обсуждать нечего."], o: [[["Per car", "للسيارة", "Per auto", "За машину"], null]] },
{ id: "city-transfer", d: ["sharm-el-sheikh"], c: "transfer", img: "sharm", tm: D.vary, tg: ["door", "priv"], car: 1,
  n: ["Naama Bay, Soho & Old Market Transfer", "توصيل خليج نعمة وسوهو والسوق القديم", "Transfer Naama Bay, Soho e Mercato Vecchio", "Трансфер: Наама-Бей, Сохо, Старый рынок"],
  t: ["Go out for the evening without bargaining for a taxi. Tell us where and when, and we arrange the way there and back.", "اخرج مساءً بدون مفاوضات مع التاكسي. أخبرنا بالمكان والوقت ونرتب لك الذهاب والعودة.", "Esci la sera senza trattare con i taxi. Dicci dove e quando: organizziamo andata e ritorno.", "Вечер в городе без торга с таксистами. Скажите куда и когда, мы организуем дорогу туда и обратно."], o: [[["Per car", "للسيارة", "Per auto", "За машину"], null]] },

{ id: "giza-pyramids-sphinx", d: ["cairo"], c: "tour", top: 1, img: "sphinx", more: ["cairo", "camels"], tm: D.h4, tg: ["hist", "photo"],
  n: ["Giza Pyramids & Sphinx", "أهرامات الجيزة وأبو الهول", "Piramidi di Giza e Sfinge", "Пирамиды Гизы и Сфинкс"],
  t: ["Half a day on the Giza plateau: the three great pyramids, the panorama point and the Sphinx. Go early for soft light and fewer people.", "نصف يوم على هضبة الجيزة: الأهرامات الثلاثة ونقطة البانوراما وأبو الهول. اذهب مبكرًا لضوء أجمل وزحام أقل.", "Mezza giornata sull'altopiano di Giza: le tre piramidi, il punto panoramico e la Sfinge. Meglio presto, con luce morbida e meno gente.", "Полдня на плато Гиза: три великие пирамиды, панорамная площадка и Сфинкс. Лучше утром: мягкий свет и меньше людей."], o: ASK },
{ id: "grand-egyptian-museum", d: ["cairo"], c: "tour", top: 1, img: "gem", more: ["cairo", "sphinx"], tm: D.full, tg: ["hist", "photo"],
  n: ["Grand Egyptian Museum & Pyramids", "المتحف المصري الكبير والأهرامات", "Grande Museo Egizio e Piramidi", "Большой Египетский музей и пирамиды"],
  t: ["Meet the giant statue of Ramses, climb the grand staircase and see the treasures of Tutankhamun, then cross to the Pyramids next door.", "قابل تمثال رمسيس العملاق واصعد الدرج العظيم وشاهد كنوز توت عنخ آمون ثم انتقل إلى الأهرامات القريبة.", "La statua gigante di Ramses, la grande scalinata e i tesori di Tutankhamon, poi le Piramidi lì accanto.", "Гигантская статуя Рамсеса, большая лестница и сокровища Тутанхамона, а затем пирамиды по соседству."], o: ASK },
{ id: "egyptian-museum", d: ["cairo"], c: "tour", top: 1, img: "egyptian-museum", tm: D.h4, tg: ["hist", "town"],
  n: ["Egyptian Museum, Tahrir", "المتحف المصري بالتحرير", "Museo Egizio di Piazza Tahrir", "Египетский музей на площади Тахрир"],
  t: ["The classic pink museum in the centre of Cairo, full of statues, coffins and small objects from daily life in ancient Egypt.", "المتحف الوردي الكلاسيكي في قلب القاهرة، مليء بالتماثيل والتوابيت وأدوات الحياة اليومية في مصر القديمة.", "Il classico museo rosa nel centro del Cairo, pieno di statue, sarcofagi e oggetti della vita quotidiana dell'antico Egitto.", "Классический розовый музей в центре Каира: статуи, саркофаги и предметы повседневной жизни Древнего Египта."], o: ASK },
{ id: "old-cairo-khan-el-khalili", d: ["cairo"], c: "tour", top: 1, img: "khan", tm: D.h4, tg: ["town", "bazaar", "hist"],
  n: ["Old Cairo & Khan El Khalili", "القاهرة القديمة وخان الخليلي", "Vecchio Cairo e Khan El Khalili", "Старый Каир и Хан-эль-Халили"],
  t: ["Coptic churches, historic mosques and then the bazaar: lamps, spices, silver and a glass of tea in an old café.", "كنائس قبطية ومساجد تاريخية ثم البازار: مصابيح وتوابل وفضة وكوب شاي في مقهى قديم.", "Chiese copte, moschee storiche e poi il bazar: lampade, spezie, argento e un tè in un vecchio caffè.", "Коптские церкви, старинные мечети, а затем базар: лампы, специи, серебро и чай в старом кафе."], o: ASK },
{ id: "sound-and-light-show", d: ["cairo"], c: "night", top: 1, img: "sound-light", tm: D.eve, tg: ["photo", "hist", "fam"],
  n: ["Pyramids Sound & Light Show", "عرض الصوت والضوء بالأهرامات", "Spettacolo Suoni e Luci alle Piramidi", "Шоу «Звук и свет» у пирамид"],
  t: ["After dark the Pyramids and the Sphinx become a stage, with coloured light and a story about the kings who built them.", "بعد حلول الظلام تصبح الأهرامات وأبو الهول مسرحًا بالأضواء الملونة وحكاية الملوك الذين بنوها.", "Dopo il tramonto Piramidi e Sfinge diventano un palcoscenico, con luci colorate e la storia dei re che le costruirono.", "После заката пирамиды и Сфинкс становятся сценой: цветной свет и рассказ о царях, которые их построили."], o: ASK },
{ id: "nile-dinner-cruise", d: ["cairo"], c: "night", top: 1, img: "nile", tm: D.eve, tg: ["nile", "music", "photo"],
  n: ["Nile Dinner Cruise", "عشاء نيلي", "Cena in crociera sul Nilo", "Ужин-круиз по Нилу"],
  t: ["Dinner on the water while Cairo passes by the window, with live music and traditional dance.", "عشاء على الماء والقاهرة تمر أمام النافذة، مع موسيقى حية ورقص تقليدي.", "Cena sull'acqua mentre Il Cairo scorre dalla finestra, con musica dal vivo e danze tradizionali.", "Ужин на воде, за окном проплывает Каир, живая музыка и традиционные танцы."], o: ASK },

{ id: "island-beach-day", d: COAST, c: "sea", top: 1, img: "island", more: ["reef"], tm: D.full, tg: ["island", "snork", "fam"],
  n: ["Giftun Islands Beach Day", "يوم على شواطئ جزر الجفتون", "Giornata alle isole Giftun", "День на островах Гифтун"],
  t: ["Sail to the islands off Hurghada, swim over the reef on the way and spend the afternoon on pale sand by shallow blue water.", "أبحر إلى الجزر أمام الغردقة واسبح فوق الشعاب في الطريق واقضِ بعد الظهر على رمال فاتحة ومياه زرقاء ضحلة.", "In barca verso le isole davanti a Hurghada, un tuffo sul reef e il pomeriggio su sabbia chiara e acqua bassa e blu.", "На катере к островам у Хургады, по пути купание над рифом, а днём светлый песок и мелкая голубая вода."], o: ASK },
{ id: "dolphin-house", d: COAST, c: "sea", top: 1, img: "wild-dolphins", more: ["reef"], tm: D.full, tg: ["dol", "snork", "reef"],
  n: ["Dolphin House Snorkeling", "سنوركلينج بيت الدلافين", "Snorkeling alla Dolphin House", "Снорклинг у «Дома дельфинов»"],
  t: ["A boat day to the reefs where wild dolphins often rest. They are free animals, so nobody can promise a meeting, but the reef is worth it anyway.", "يوم بحري إلى الشعاب التي ترتاح عندها الدلافين البرية كثيرًا. هي حيوانات حرة فلا أحد يضمن رؤيتها، لكن الشعاب تستحق الرحلة.", "Una giornata in barca verso i reef dove spesso riposano i delfini selvatici. Sono liberi, quindi nessuno può garantire l'incontro, ma il reef merita comunque.", "День на катере у рифов, где часто отдыхают дикие дельфины. Они свободны, встречу обещать нельзя, но риф прекрасен в любом случае."], o: ASK },
{ id: "super-desert-safari", d: COAST, c: "desk", top: 1, img: "safari", more: ["camels", "stars"], tm: D.h6, tg: ["desert", "bed", "sunset", "stars"],
  n: ["Super Desert Safari", "سوبر سفاري صحراوية", "Super safari nel deserto", "Супер-сафари в пустыне"],
  t: ["Quad, buggy, jeep and camel in one afternoon in the Eastern Desert, ending in a Bedouin village as the sun goes down.", "كواد وباجي وجيب وجمل في يوم واحد في الصحراء الشرقية، وينتهي في قرية بدوية مع الغروب.", "Quad, buggy, jeep e cammello in un solo pomeriggio nel Deserto Orientale, fino a un villaggio beduino al tramonto.", "Квадроцикл, багги, джип и верблюд за один день в Восточной пустыне, а на закате бедуинская деревня."], o: ASK },
{ id: "luxor-day-trip", d: COAST, c: "tour", top: 1, img: "luxor", more: ["hatshepsut"], tm: D.full, tg: ["hist", "photo"],
  n: ["Luxor & Valley of the Kings", "الأقصر ووادي الملوك", "Luxor e la Valle dei Re", "Луксор и Долина царей"],
  t: ["Painted royal tombs, the terraces of Hatshepsut and the giant columns of Karnak. An early start, and the best history day in Egypt.", "مقابر ملكية ملونة ومدرجات حتشبسوت وأعمدة الكرنك العملاقة. بداية مبكرة وأجمل يوم تاريخي في مصر.", "Tombe reali dipinte, le terrazze di Hatshepsut e le colonne giganti di Karnak. Si parte presto, per il miglior giorno di storia in Egitto.", "Расписные царские гробницы, террасы Хатшепсут и гигантские колонны Карнака. Ранний выезд и лучший исторический день в Египте."], o: ASK },
{ id: "cairo-from-hurghada", d: COAST, c: "tour", top: 1, img: "cairo", more: ["gem", "sphinx"], tm: D.full, tg: ["hist", "photo"],
  n: ["Cairo & Grand Museum by Bus", "القاهرة والمتحف الكبير بالباص", "Il Cairo e il Grande Museo in autobus", "Каир и Большой музей на автобусе"],
  t: ["Leave the coast at night, wake up near the Pyramids. One long day for Giza and the Grand Egyptian Museum, then back to the sea.", "غادر الساحل ليلًا واستيقظ قرب الأهرامات. يوم طويل للجيزة والمتحف المصري الكبير ثم العودة إلى البحر.", "Parti di notte e svegliati vicino alle Piramidi. Una lunga giornata tra Giza e il Grande Museo Egizio, poi ritorno al mare.", "Ночью выезд с побережья, утром вы у пирамид. Долгий день в Гизе и Большом Египетском музее, затем обратно к морю."], o: ASK },

{ id: "alamein-private-boat", d: ["el-alamein"], c: "sea", top: 1, img: "alamein", tm: D.h4, tg: ["priv", "relax", "fam"],
  n: ["Private Boat Trip", "رحلة بمركب خاص", "Gita in barca privata", "Прогулка на частном катере"],
  t: ["Your own boat on the turquoise north coast. Stop where the water looks best, swim and have a slow afternoon.", "مركبك الخاص على الساحل الشمالي الفيروزي. توقف حيث الماء أجمل واسبح واستمتع بوقت هادئ.", "La tua barca sulla costa nord turchese. Fermati dove l'acqua è più bella, nuota e goditi un pomeriggio lento.", "Ваш собственный катер на бирюзовом северном побережье. Остановки в красивых местах, купание и спокойный день."], o: [[["Per boat", "للمركب", "Per barca", "За катер"], null]], car: 1 },
{ id: "alamein-speedboat", d: ["el-alamein"], c: "sea", top: 1, img: "speedboat", tm: D.h1, tg: ["priv", "adren"],
  n: ["Speedboat Ride", "جولة لانش سريع", "Giro in motoscafo", "Прогулка на скоростном катере"],
  t: ["Fast, fun and over too soon. See the towers of New Alamein from the sea and stop for a swim if you like.", "سريعة وممتعة وتنتهي بسرعة. شاهد أبراج العلمين الجديدة من البحر وتوقف للسباحة إن أردت.", "Veloce, divertente e finisce troppo presto. Guarda le torri di New Alamein dal mare e fermati per un tuffo.", "Быстро, весело и слишком коротко. Башни Нового Аламейна с моря и остановка для купания по желанию."], o: [[["Per boat", "للمركب", "Per barca", "За катер"], null]], car: 1 },
{ id: "alamein-war-museum", d: ["el-alamein"], c: "tour", top: 1, img: "alamein-museum", tm: D.half, tg: ["hist", "town"],
  n: ["El Alamein War Museum & Memorials", "متحف العلمين الحربي والمقابر", "Museo militare e memoriali di El Alamein", "Военный музей и мемориалы Эль-Аламейна"],
  t: ["The museum, the tanks outside it and the quiet cemeteries of the nations that fought here in 1942.", "المتحف والدبابات خارجه والمقابر الهادئة للدول التي قاتلت هنا عام 1942.", "Il museo, i carri armati all'esterno e i cimiteri silenziosi delle nazioni che combatterono qui nel 1942.", "Музей, танки перед ним и тихие кладбища стран, воевавших здесь в 1942 году."], o: ASK }
];

const W = { CONFIG, REVIEWS, CATS, DEST, TAGS, DAY, TRIPS };
if (typeof module !== "undefined" && module.exports) module.exports = W; else root.WADORA = W;
})(typeof window !== "undefined" ? window : globalThis);
