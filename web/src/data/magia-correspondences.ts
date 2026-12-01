/**
 * MAGIA — Correspondence Atlas (planetary "things"), strictly from Agrippa, Three Books of Occult
 * Philosophy, Book I, ch. 23–29 (J.F. 1651 tr., ed. W. F. Whitehead, Chicago 1898 — public domain).
 * Only items named in those chapters; the claimed medical virtues of stones are left out on purpose.
 * Translations of plant/animal names follow the most likely modern identification; uncertain ones keep
 * the original name.
 */
import type { Lang } from "@/lib/i18n";
import type { MagicPlanet } from "@/lib/engines/magia/planetary-hours";

type Row = { key: "element" | "humour" | "taste" | "metal" | "stones" | "plants" | "animals" | "birds" | "fish"; ka: string; en: string; ru: string };
export interface PlanetCorr { planet: MagicPlanet; chapter: string; pages: string; rows: Row[] }

export const ROW_LABEL: Record<Row["key"], Record<Lang, string>> = {
  element: { ka: "სტიქია", en: "Element", ru: "Стихия" },
  humour: { ka: "სითხე (ჰუმორი)", en: "Humour", ru: "Гумор (сок)" },
  taste: { ka: "გემო", en: "Taste", ru: "Вкус" },
  metal: { ka: "მეტალი", en: "Metal", ru: "Металл" },
  stones: { ka: "ქვები", en: "Stones", ru: "Камни" },
  plants: { ka: "მცენარეები", en: "Plants and trees", ru: "Растения и деревья" },
  animals: { ka: "ცხოველები", en: "Animals", ru: "Животные" },
  birds: { ka: "ფრინველები", en: "Birds", ru: "Птицы" },
  fish: { ka: "თევზები და წყლის არსებები", en: "Fish and water creatures", ru: "Рыбы и водные существа" },
};

export const AGRIPPA_SOURCE = "H. C. Agrippa, Three Books of Occult Philosophy, Book I (tr. J. F., 1651; ed. W. F. Whitehead, Chicago 1898)";

export const CORRESPONDENCES: PlanetCorr[] = [
  { planet: "Sun", chapter: "I.23", pages: "91–95", rows: [
    { key: "element", ka: "კაშკაშა ალი", en: "the lucid flame", ru: "светлое пламя" },
    { key: "humour", ka: "უწმინდესი სისხლი და სიცოცხლის სული", en: "the purer blood and spirit of life", ru: "чистейшая кровь и дух жизни" },
    { key: "taste", ka: "მკვეთრი, სიტკბოში შერეული", en: "quick, mixed with sweetness", ru: "острый, смешанный со сладостью" },
    { key: "metal", ka: "ოქრო", en: "gold", ru: "золото" },
    { key: "stones", ka: "აეტიტი, „მზის თვალი“, კარბუნკული, ქრიზოლითი, ირისი, ჰელიოტროპი, ჰიაცინთი, პიროფილი, პანტაური, ტოპაზი, ლალი, აურიპიგმენტი", en: "aetites, the Eye of the Sun, carbuncle, chrysolite, iris, heliotrope, hyacinth, pyrophylus, pantaura, topaz, ruby, orpiment", ru: "аэтит, «око Солнца», карбункул, хризолит, ирис, гелиотроп, гиацинт, пирофил, пантавра, топаз, рубин, аурипигмент" },
    { key: "plants", ka: "კალენდულა, ლოტოსი, იორდასალამი, ქრისტესისხლა, ბარამბო, ჯანჯაფილი, ჯენტიანა, დიქტამნუსი, ვერბენა, დაფნა, კედარი, პალმა, იფანი, სურო, ვაზი, პიტნა, მასტიქა, ზაფრანა, ბალზამი, ქარვა, მუშკი, თაფლი, ალოეს ხე, მიხაკი, დარიჩინი, პილპილი, საკმეველი, მაიორანა", en: "marigold, lotus, peony, celandine, balm, ginger, gentian, dittany, vervain, bay, cedar, palm, ash, ivy, vine, mint, mastic, zedoary, saffron, balsam, amber, musk, yellow honey, lignum aloes, cloves, cinnamon, calamus, pepper, frankincense, sweet marjoram", ru: "календула, лотос, пион, чистотел, мелисса, имбирь, горечавка, ясенец, вербена, лавр, кедр, пальма, ясень, плющ, виноград, мята, мастика, зедоария, шафран, бальзам, амбра, мускус, жёлтый мёд, алоэ (дерево), гвоздика, корица, аир, перец, ладан, майоран" },
    { key: "animals", ka: "ლომი, ნიანგი, ვერძი, ტახი, ხარი, მგელი, ბაბუინი", en: "lion, crocodile, spotted wolf, ram, boar, bull, wolf, baboon", ru: "лев, крокодил, пятнистый волк, баран, кабан, бык, волк, павиан" },
    { key: "birds", ka: "ფენიქსი, არწივი, ორბი, გედი, მამალი, ყვავი, ქორი", en: "phoenix, eagle, vulture, swan, cock, crow, hawk", ru: "феникс, орёл, гриф, лебедь, петух, ворона, ястреб" },
    { key: "fish", ka: "სელაპი („ზღვის ხბო“), ნიჟარიანები, ზღვის ვარსკვლავი, სტრომბუსი, მარგალიტის ხამანწკა", en: "sea-calf, shell-fish, pulmo, starfish, strombi, pearl oyster", ru: "тюлень («морской телёнок»), моллюски, морская звезда, стромбы, жемчужница" },
  ] },
  { planet: "Moon", chapter: "I.24", pages: "95–97", rows: [
    { key: "element", ka: "მიწა, შემდეგ წყალი — ზღვისაც და მდინარისაც; ყოველივე ნოტიო", en: "earth, then water, of sea and rivers; all moist things", ru: "земля, затем вода — морская и речная; всё влажное" },
    { key: "humour", ka: "ფლეგმა, ოფლი, ცხიმი, კვერცხის ცილა", en: "phlegm, sweat, fat, whites of eggs", ru: "флегма, пот, жир, белок яиц" },
    { key: "taste", ka: "მარილიანი და უგემური", en: "salt and insipid", ru: "солёный и пресный" },
    { key: "metal", ka: "ვერცხლი", en: "silver", ru: "серебро" },
    { key: "stones", ka: "ბროლი, ვერცხლისფერი მარკაზიტი, თეთრი და მწვანე ქვები, სელენიტი, მარგალიტი, სტალაქტიტი, ბერილი (აკვამარინი)", en: "crystal, silver marcasite, white and green stones, selenite, pearls, stalactites, beryl (aquamarine)", ru: "хрусталь, серебристый марказит, белые и зелёные камни, селенит, жемчуг, сталактиты, берилл (аквамарин)" },
    { key: "plants", ka: "სელენოტროპიონი, პალმა, ესოპი, როზმარინი, აბრაჰამის ხე (agnus castus), ზეთისხილი", en: "selenotropion, palm, hyssop, rosemary, agnus castus, olive", ru: "селенотропион, пальма, иссоп, розмарин, авраамово дерево (agnus castus), олива" },
    { key: "animals", ka: "ძაღლი, ქამელეონი, ღორი, ირემი (ფური), თხა, ბაბუინი, პანტერა, კატა, ციბეტა, წავი, თაგვი", en: "dogs, chameleon, swine, hinds, goats, baboon, panther, cats, civet cat, otters, mice", ru: "собаки, хамелеон, свиньи, лани, козы, павиан, пантера, кошки, цивета, выдры, мыши" },
    { key: "birds", ka: "ბატი, იხვი, მურტალა, ყარყატი", en: "geese, ducks, dabchicks, heron", ru: "гуси, утки, поганки, цапля" },
    { key: "fish", ka: "კუ, ექენეისი, კიბორჩხალა, ხამანწკა, ბაყაყი", en: "aelurus, tortoise, echeneis, crabs, oysters, cockles, frogs", ru: "элур, черепаха, эхенеида, крабы, устрицы, сердцевидки, лягушки" },
  ] },
  { planet: "Saturn", chapter: "I.25", pages: "97–100", rows: [
    { key: "element", ka: "მიწა და წყალი", en: "earth and water", ru: "земля и вода" },
    { key: "humour", ka: "ნოტიო შავი ნაღველი", en: "moist black choler", ru: "влажная чёрная желчь" },
    { key: "taste", ka: "მჟავე, მწკლარტე, „მკვდარი“", en: "sour, tart, dead-like", ru: "кислый, терпкий, «мёртвый»" },
    { key: "metal", ka: "ტყვია; ოქროც — სიმძიმის გამო; ოქროსფერი მარკაზიტი", en: "lead; gold for its weight; golden marcasite", ru: "свинец; золото — из-за тяжести; золотистый марказит" },
    { key: "stones", ka: "ონიქსი, საფირონი, მურა იასპი, ქალცედონი, მაგნიტი; ყველა მუქი, მძიმე, მიწიერი", en: "onyx, ziazaa, camonius, sapphire, brown jasper, chalcedony, loadstone; all dark, weighty, earthy things", ru: "оникс, зиаза, камоний, сапфир, бурая яшма, халцедон, магнит; всё тёмное, тяжёлое, землистое" },
    { key: "plants", ka: "ასფოდელი, დრაკუნკულუსი, რუტა, კვლიავი, ხარისძირა, ბენზოინის ხე, მანდრაგორა, ოპიუმი, შავი ლეღვი, ფიჭვი, კვიპაროსი, ძილისყვავილა (pasque-flower)", en: "daffodil, dragon's-wort, rue, cummin, hellebore, the benzoin tree, mandrake, opium, black fig, pine, cypress, pas-flower", ru: "асфодель (нарцисс), драконов корень, рута, тмин, чемерица, бензойное дерево, мандрагора, опиум, чёрная смоковница, сосна, кипарис, прострел" },
    { key: "animals", ka: "თხუნელა, მგელი, ვირი, გომბეშო, კატა, ღორი, დათვი, აქლემი, ბაზილისკი, კურდღელი, მაიმუნი, ვეშაპი (დრაკონი), ჯორი, გველები, მორიელები, ჭიანჭველები", en: "mole, wolf, ass, toad, cat, hog, bear, camel, basilisk, hare, ape, dragon, mule, serpents, scorpions, ants", ru: "крот, волк, осёл, жаба, кошка, свинья, медведь, верблюд, василиск, заяц, обезьяна, дракон, мул, змеи, скорпионы, муравьи" },
    { key: "birds", ka: "წერო, სირაქლემა, ფარშევანგი, ჭოტი, ბუ, ღამურა, Vanellus (lapwing), ყვავი, მწყერი", en: "cranes, ostriches, peacocks, screech-owl, horned owl, bat, lapwing, crow, quail", ru: "журавли, страусы, павлины, сипуха, филин, летучая мышь, чибис, ворона, перепел" },
    { key: "fish", ka: "გველთევზა, სალამურა (მინოგა), ძაღლთევზა, კუ, ხამანწკა, ღრუბელი", en: "eel, lamprey, dog-fish, tortoise, oysters, cockles, sea-sponges", ru: "угорь, минога, морская собака, черепаха, устрицы, сердцевидки, морские губки" },
  ] },
  { planet: "Jupiter", chapter: "I.26", pages: "100–101", rows: [
    { key: "element", ka: "ჰაერი", en: "air", ru: "воздух" },
    { key: "humour", ka: "სისხლი და სიცოცხლის სული", en: "blood and the spirit of life", ru: "кровь и дух жизни" },
    { key: "taste", ka: "ტკბილი და სასიამოვნო", en: "sweet and pleasant", ru: "сладкий и приятный" },
    { key: "metal", ka: "კალა; ვერცხლი და ოქრო — ზომიერების გამო", en: "tin; silver and gold for their temperateness", ru: "олово; серебро и золото — за умеренность" },
    { key: "stones", ka: "ჰიაცინთი, ბერილი, საფირონი, ზურმუხტი, მწვანე იასპი, ჰაეროვანი ფერის ქვები", en: "hyacinth, beryl, sapphire, emerald, green jasper, stones of airy colours", ru: "гиацинт, берилл, сапфир, изумруд, зелёная яшма, камни воздушных цветов" },
    { key: "plants", ka: "რეჰანი, ანხუზა, მუსკატის ყვავილი (მაცისი), ნარდი, პიტნა, მასტიქა, კულმუხო, ია, ლენცოფა, ვერხვი, მუხა, ცხენისწაბლა, ბზა, წიფელი, თხილი, ცირცელი, თეთრი ლეღვი, მსხალი, ვაშლი, ვაზი, ქლიავი, იფანი, შინდი, ზეთისხილი, ქერი, ხორბალი, ქიშმიში, ძირტკბილა, შაქარი, ნიგოზი, ნუში, ფსტა, რევანდი, მანანა, სტირაქსი", en: "sea-green, garden basil, bugloss, mace, spike, mint, mastic, elecampane, violet, darnel, henbane, poplar, oak, horse-chestnut, holly, beech, hazel, service-tree, white fig, pear, apple, vine, plum, ash, dogwood, olive, barley, wheat, raisins, licorice, sugar, nuts, almonds, pistachios, peony root, myrobalan, rhubarb, manna, storax", ru: "молодило, базилик, воловик, мацис, нард, мята, мастика, девясил, фиалка, плевел, белена, тополь, дуб, конский каштан, падуб, бук, лещина, рябина домашняя, белая смоковница, груша, яблоня, виноград, слива, ясень, кизил, олива, ячмень, пшеница, изюм, солодка, сахар, орехи, миндаль, фисташки, корень пиона, миробалан, ревень, манна, стиракс" },
    { key: "animals", ka: "ირემი, სპილო, ცხვარი, ბატკანი", en: "hart, elephant, sheep, lambs", ru: "олень, слон, овцы, ягнята" },
    { key: "birds", ka: "ქათამი (და კვერცხის გული), კაკაბი, ხოხობი, მერცხალი, გუგული, ყარყატი, ვარხვი, არწივი", en: "hens (and egg yolk), partridge, pheasant, swallow, cuckoo, stork, pelican, eagle", ru: "куры (и желток), куропатка, фазан, ласточка, кукушка, аист, пеликан, орёл" },
    { key: "fish", ka: "დელფინი, ანჩოუსი, ლოქო", en: "dolphin, anchovy, sheat-fish", ru: "дельфин, анчоус, сом" },
  ] },
  { planet: "Mars", chapter: "I.27", pages: "101–102", rows: [
    { key: "element", ka: "ცეცხლი; ყოველივე დამწვარი და მკვეთრი", en: "fire; all adust and sharp things", ru: "огонь; всё жжёное и острое" },
    { key: "humour", ka: "ყვითელი ნაღველი", en: "choler", ru: "жёлтая желчь" },
    { key: "taste", ka: "მწარე, მწკლარტე, ენის მწველი, ცრემლის მომგვრელი", en: "bitter, tart, burning the tongue, causing tears", ru: "горький, терпкий, жгущий язык, вызывающий слёзы" },
    { key: "metal", ka: "რკინა და წითელი სპილენძი; ყოველივე ცეცხლოვანი, წითელი და გოგირდოვანი", en: "iron and red brass; all fiery, red and sulphureous things", ru: "железо и красная медь; всё огненное, красное и серное" },
    { key: "stones", ka: "ალმასი, მაგნიტი, სისხლისფერი ქვა (ჰემატიტი), იასპი, ამეთვისტო", en: "diamond, loadstone, bloodstone, jasper, the many-kinded stone, amethyst", ru: "алмаз, магнит, кровавик, яшма, «многосоставный» камень, аметист" },
    { key: "plants", ka: "ხარისძირა, ნიორი, ეიფორბია, ბოლოკი, დაფნა, აკონიტი, ჭინჭარი, ბაია, ხახვი, პრასი, მდოგვი, ეკლიანი ხეები, შინდი", en: "hellebore, garlic, euphorbium, ammoniac, radish, laurel, wolf's-bane, scammony, thistles, nettle, crow-foot, onions, leeks, mustard-seed, all thorny trees, dogwood", ru: "чемерица, чеснок, эуфорбий, аммониак, редька, лавр, аконит, скаммония, чертополох, крапива, лютик, лук, порей, горчица, все колючие деревья, кизил" },
    { key: "animals", ka: "ცხენი, ჯორი, თხა, ციკანი, მგელი, ლეოპარდი, გარეული ვირი, გველები, დრაკონები, კოღოები, ბუზები, ბაბუინი", en: "horse, mule, goat, kid, wolf, leopard, wild ass, serpents, dragons, gnats, flies, baboon", ru: "конь, мул, козёл, козлёнок, волк, леопард, дикий осёл, змеи, драконы, комары, мухи, павиан" },
    { key: "birds", ka: "არწივი, შევარდენი, ქორი, ორბი, ბუ, ჭოტი, კირკიტა, ძერა, ყვავი, ჭკა, კაჭკაჭი", en: "eagle, falcon, hawk, vulture, horn-owl, screech-owl, kestrels, kites, crows, daws, magpie", ru: "орёл, сокол, ястреб, гриф, филин, сипуха, пустельги, коршуны, вороны, галки, сорока" },
    { key: "fish", ka: "ქარიყლაპია, წვერა, ზუთხი", en: "pike, barbel, fork-fish, sturgeon, glaucus", ru: "щука, усач, вилохвост, осётр, главк" },
  ] },
  { planet: "Venus", chapter: "I.28", pages: "102–103", rows: [
    { key: "element", ka: "ჰაერი და წყალი", en: "air and water", ru: "воздух и вода" },
    { key: "humour", ka: "ფლეგმა სისხლთან, სული და თესლი", en: "phlegm with blood, spirit and seed", ru: "флегма с кровью, дух и семя" },
    { key: "taste", ka: "ტკბილი, ცხიმოვანი, სასიამოვნო", en: "sweet, unctuous, delectable", ru: "сладкий, маслянистый, приятный" },
    { key: "metal", ka: "ვერცხლი; სპილენძი — ყვითელიც და წითელიც", en: "silver; brass, both yellow and red", ru: "серебро; медь — жёлтая и красная" },
    { key: "stones", ka: "ბერილი, ქრიზოლითი, ზურმუხტი, საფირონი, მწვანე იასპი, სარდიონი, აეტიტი, ლაჟვარდი, მარჯანი", en: "beryl, chrysolite, emerald, sapphire, green jasper, carnelian, aetites, lapis lazuli, coral", ru: "берилл, хризолит, изумруд, сапфир, зелёная яшма, сердолик, аэтит, лазурит, коралл" },
    { key: "plants", ka: "ვერბენა, ია, ვენერას თმა (გვიმრა), კატაბალახა, რძიანა, ბეგქონდარა (თიმი), ლადანუმი, ამბრა, წითელი სანდალი, ქინძი, ტკბილი მსხალი, ლეღვი, ბროწეული, ვარდი, მირტი", en: "vervain, violet, maidenhair, valerian (phu), tithymal, thyme, ladanum, ambergris, red sandalwood, coriander, sweet pears, figs, pomegranates, rose, myrtle", ru: "вербена, фиалка, адиантум, валериана (фу), молочай, тимьян, ладанник, амбра, красный сандал, кориандр, сладкие груши, смоквы, гранаты, роза, мирт" },
    { key: "animals", ka: "ძაღლი, ბოცვერი, ცხვარი, თხა, ხარი, ხბო", en: "dogs, conies, sheep, goats, bull, calf", ru: "собаки, кролики, овцы, козы, бык, телёнок" },
    { key: "birds", ka: "გედი, ბოლოქანქალა, მერცხალი, ვარხვი, ყვავი, მტრედი, გვრიტი, ბეღურა, არწივი", en: "swan, wagtail, swallow, pelican, bergander, crow, pigeon, turtle-dove, sparrow, eagle", ru: "лебедь, трясогузка, ласточка, пеликан, пеганка, ворона, голубь, горлица, воробей, орёл" },
    { key: "fish", ka: "სარდინი, ორადა, მერლანგი, კიბორჩხალა", en: "pilchard, gilt-head, whiting, crab", ru: "сардина, дорада, мерланг, краб" },
  ] },
  { planet: "Mercury", chapter: "I.29", pages: "103–104", rows: [
    { key: "element", ka: "წყალი", en: "water", ru: "вода" },
    { key: "humour", ka: "შერეული სითხეები; ცხოველური სული", en: "mixed humours; the animal spirit", ru: "смешанные соки; животный дух" },
    { key: "taste", ka: "მრავალგვარი, უცნაური, შერეული", en: "various, strange, mixed", ru: "разнообразный, странный, смешанный" },
    { key: "metal", ka: "ვერცხლისწყალი, კალა, ვერცხლისფერი მარკაზიტი", en: "quicksilver, tin, silver marcasite", ru: "ртуть, олово, серебристый марказит" },
    { key: "stones", ka: "ზურმუხტი, აქატი, წითელი მარმარილო, ტოპაზი, მრავალფერი ქვები, მინა", en: "emerald, agate, red marble, topaz, many-coloured stones, glass", ru: "изумруд, агат, красный мрамор, топаз, разноцветные камни, стекло" },
    { key: "plants", ka: "თხილი, ხუთფურცელა, მერკურიალისი, ფუმარია, ანაგალისი, მაიორანა, ოხრახუში", en: "hazel, cinquefoil, herb mercury, fumitory, pimpernel, marjoram, parsley", ru: "лещина, лапчатка, пролеска, дымянка, очный цвет, майоран, петрушка" },
    { key: "animals", ka: "ძაღლი, დედოფალა (სინდიოფალა), მაიმუნი, მელა, ირემი, ჯორი, კურდღელი, ციბეტა", en: "dogs, weasels, apes, foxes, hart, mule, hare, civet cat", ru: "собаки, ласки, обезьяны, лисы, олень, мул, заяц, цивета" },
    { key: "birds", ka: "მეკანაფია, ბულბული, შავი შაშვი, ტოროლა, წრიპა, თუთიყუში, კაჭკაჭი, იბისი, პორფირიო", en: "linnet, nightingale, blackbird, lark, thrush, gnat-snapper, calandra, parrot, magpie, ibis, porphyrio, trochilus", ru: "коноплянка, соловей, чёрный дрозд, жаворонок, дрозд, мухоловка, каландра, попугай, сорока, ибис, порфирион, трохил" },
    { key: "fish", ka: "ფორკფიში, ბარაბულია (კეფალი)", en: "pourcontrel, fork-fish, mullet", ru: "пурконтрель, вилохвост, кефаль" },
  ] },
];
