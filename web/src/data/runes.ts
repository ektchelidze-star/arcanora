/**
 * Elder Futhark meanings — two schools kept apart (spec §2: distinguish sources; never blend them silently).
 *  thorsson: key words from Edred Thorsson, Futhark: A Handbook of Rune Magic (1984), "Lore of the Elder Futhark",
 *            PDF page of each entry. Esoteric (Rune-Gild) reading built on the reconstructed names and rune poems.
 *  blum:     the keynote of Ralph Blum, The New Book of Runes ("Interpreting the Runes"), PDF page. A modern
 *            (1982) divinatory school: own rune order, own titles, reversals; some meanings depart from the
 *            historical names (e.g. Uruz, Hagalaz), which the page points out.
 * Our condensed translation; no long quotations.
 */
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
const t = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
export interface RuneMeaning { nameMeaning: T3; thorsson: { keys: T3; page: number }; blum: { title: string; keynote: T3; page: number } }

export const RUNE_MEANINGS: Record<string, RuneMeaning> = {
  fehu: { nameMeaning: t("პირუტყვი, მოძრავი ქონება", "cattle, movable wealth", "скот, движимое богатство"),
    thorsson: { keys: t("მოძრავი ძალა · ენერგია, ნაყოფიერება · შექმნა და ნგრევა", "mobile force · energy, fertility · creation/destruction", "подвижная сила · энергия, плодородие · созидание/разрушение"), page: 37 },
    blum: { title: "Fehu — Possessions", keynote: t("აღსრულება: მიღწეული ამბიცია, დაკმაყოფილებული სიყვარული, მიღებული ჯილდო", "fulfilment: ambition satisfied, love fulfilled, rewards received", "исполнение: достигнутые цели, взаимная любовь, полученные награды"), page: 63 } },
  uruz: { nameMeaning: t("ველური ხარი (აუროქსი)", "aurochs, wild ox", "тур, дикий бык"),
    thorsson: { keys: t("არქეტიპული ფორმირება · ორგანული წესრიგი · სიბრძნე · ჯანმრთელობა, სიცოცხლისუნარიანობა", "archetypal patterning · organic organization · wisdom · health, vital strength", "архетипическое формирование · органический порядок · мудрость · здоровье, жизненная сила"), page: 39 },
    blum: { title: "Uruz — Strength", keynote: t("დასასრული და ახალი დასაწყისი: ძველი ფორმა ამოიწურა", "terminations and new beginnings: the old form has been outgrown", "окончания и новые начала: прежняя форма исчерпана"), page: 59 } },
  thurisaz: { nameMeaning: t("გოლიათი (თურსი), ეკალი", "giant (thurs), thorn", "великан (турс), шип"),
    thorsson: { keys: t("ნგრევისა და დაცვის ძალა · მოქმედება · მიმართული ძალა · განახლება ნგრევის შემდეგ", "force of destruction/defence · action · applied power · regeneration after destruction", "сила разрушения/защиты · действие · направленная сила · обновление после разрушения"), page: 41 },
    blum: { title: "Thurisaz — Gateway", keynote: t("კარიბჭე: სამუშაო შიგნითაც და გარეთაც; შეჩერდით ზღურბლზე", "the gateway: work to be done within and without; pause at the threshold", "врата: работа внутри и вовне; остановитесь на пороге"), page: 69 } },
  ansuz: { nameMeaning: t("ღმერთი (ასი), ოდინი", "a god (one of the Æsir), Odin", "бог (ас), Один"),
    thorsson: { keys: t("მიღება და გარდაქმნა · ნუმინოზური ცოდნა · შთაგონება, ექსტაზი · სიტყვა-სიმღერა", "reception–transformation · numinous knowledge · inspiration, ecstasy · word-song", "восприятие–преображение · нуминозное знание · вдохновение, экстаз · слово-песня"), page: 43 },
    blum: { title: "Ansuz — Signals", keynote: t("მიღება: შეტყობინებები, ნიშნები, საჩუქრები — გაფრთხილებაც საჩუქარია", "receiving: messages, signals, gifts — even a warning is a gift", "получение: послания, знаки, дары — даже предупреждение есть дар"), page: 57 } },
  raidho: { nameMeaning: t("მგზავრობა, ეტლი", "riding, wagon, journey", "езда, повозка, путь"),
    thorsson: { keys: t("სწორი ქმედება და წესრიგი · კოსმოსური ციკლური კანონი · რიტუალი · რიტმი · მოგზაურობა", "right action and order · cosmic cyclical law · ritual · rhythm · journey", "правильное действие и порядок · космический циклический закон · ритуал · ритм · путь"), page: 45 },
    blum: { title: "Raido — Journey", keynote: t("კავშირი და შეხამება; მოგზაურობის ბოლოს — გაერთიანება", "communication and attunement; reunion at the journey's end", "связь и согласование; воссоединение в конце пути"), page: 68 } },
  kenaz: { nameMeaning: t("ჩირაღდანი (ძვ. ინგლ.), წყლული (ძვ. სკანდ.)", "torch (OE), sore (ON)", "факел (др.-англ.), язва (др.-сканд.)"),
    thorsson: { keys: t("მართული ენერგია · უნარი · გარდაქმნა · განახლება · შექმნის ნება", "controlled energy · ability · transformation · regeneration · will to generate", "управляемая энергия · способность · преображение · обновление · воля к созиданию"), page: 47 },
    blum: { title: "Kano — Opening", keynote: t("გახსნა, სინათლე ბნელ ადგილას; თავისუფალი გაცემის სიხარული", "opening, light dispelling darkness; the joy of non-attached giving", "открытие, свет, рассеивающий тьму; радость бескорыстного дарения"), page: 64 } },
  gebo: { nameMeaning: t("საჩუქარი", "gift", "дар"),
    thorsson: { keys: t("ჯადოსნური ძალა · გამცემი–გაცემა–მიმღები · გაცვლა", "magical force · giver–giving–receiver · exchange", "магическая сила · дающий–дарение–получающий · обмен"), page: 49 },
    blum: { title: "Gebo — Partnership", keynote: t("პარტნიორობა — ოღონდ ორი მთლიანი არსების; შებრუნებული არ აქვს", "partnership — of separate, whole beings; it has no reversed form", "партнёрство — двух цельных существ; перевёрнутой формы нет"), page: 57 } },
  wunjo: { nameMeaning: t("სიხარული, სიამოვნება", "joy, delight", "радость, отрада"),
    thorsson: { keys: t("ჰარმონია · კეთილდღეობა · ერთობა · შეკავშირება", "harmony · well-being · fellowship · binding", "гармония · благополучие · общность · связывание"), page: 51 },
    blum: { title: "Wunjo — Joy", keynote: t("ნაყოფიანი ტოტი: ტანჯვის ვადა დასრულდა", "a fruit-bearing branch: the time of travail has ended", "плодоносящая ветвь: время тягот закончилось"), page: 63 } },
  hagalaz: { nameMeaning: t("სეტყვა", "hail", "град"),
    thorsson: { keys: t("კოსმოსური ნიმუში, ჩარჩო · დასრულება · ერთიანობა (კოსმოსური კვერცხი)", "cosmic pattern, framework · completion · union (cosmic egg)", "космический узор, каркас · завершение · единство (космическое яйцо)"), page: 53 },
    blum: { title: "Hagalaz — Disruption", keynote: t("ცვლილება და განთავისუფლება მატერიალური მიჯაჭვულობისგან", "change and liberation from identification with material reality", "перемена и освобождение от привязки к материальному"), page: 68 } },
  naudhiz: { nameMeaning: t("საჭიროება, გაჭირვება", "need, distress", "нужда, бедствие"),
    thorsson: { keys: t("წინააღმდეგობა · გაჭირვება · ხსნა (საჭიროების ცეცხლი) · გამოვლენისკენ წინსვლა", "resistance · distress · deliverance (need-fire) · stepping forth into manifestation", "сопротивление · бедствие · избавление (огонь нужды) · выход в проявление"), page: 55 },
    blum: { title: "Nauthiz — Constraint", keynote: t("შეზღუდვასთან გამკლავება; ჯერ გამოსწორება, მერე წინსვლა", "dealing with constraint; rectification before progress", "справиться с ограничением; сначала исправление, потом движение"), page: 60 } },
  isa: { nameMeaning: t("ყინული", "ice", "лёд"),
    thorsson: { keys: t("მსოფლიო ყინული · კონცენტრაცია · ეგო · უძრაობა", "world ice · concentration · ego · stasis", "мировой лёд · сосредоточение · эго · неподвижность"), page: 57 },
    blum: { title: "Isa — Standstill", keynote: t("სულიერი ზამთარი: შეჩერება, მოთმინება; შებრუნებული არ აქვს", "the winter of the spiritual life: standstill, patience; no reversed form", "духовная зима: остановка, терпение; перевёрнутой формы нет"), page: 70 } },
  jera: { nameMeaning: t("წელი, (კარგი) სეზონი", "year, (good) season", "год, (добрый) сезон"),
    thorsson: { keys: t("ციკლური განვითარება · მზის წლიური ციკლი · ჯილდო · ნაყოფი", "cyclical development · solar year cycle · reward · fruition", "циклическое развитие · солнечный годовой цикл · награда · плод"), page: 59 },
    blum: { title: "Jera — Harvest", keynote: t("სასიკეთო შედეგი, ოღონდ დროში — სწრაფი შედეგი არ მოელოდეთ", "beneficial outcome, but in its time — no quick results", "благой итог, но в своё время — быстрых результатов не ждите"), page: 64 } },
  eihwaz: { nameMeaning: t("უთხოვარი (ურთხელი)", "yew tree", "тис"),
    thorsson: { keys: t("ვერტიკალური კოსმოსური ღერძი · ინიციაცია · სიცოცხლე/სიკვდილი · გამძლეობა · დაცვა", "vertical cosmic axis · initiation · life/death · endurance · protection", "вертикальная космическая ось · посвящение · жизнь/смерть · стойкость · защита"), page: 61 },
    blum: { title: "Eihwaz — Defence", keynote: t("გამოცდისას ჩნდება ძალა, დაბრკოლება აირიდო", "as we are tested we find the power to avert blockage", "в испытании находится сила отвести препятствие"), page: 62 } },
  perthro: { nameMeaning: t("კამათლის ჭიქა (გაურკვეველი)", "dice cup (uncertain)", "стаканчик для жребия (неясно)"),
    thorsson: { keys: t("ორლოგი (ბედი) · დრო · ურდ–ვერდანდი–სკულდ · მიზეზი და შედეგი · ცვლილება", "ørlög (fate) · time · Urdhr–Verdhandi–Skuld · cause and effect · change", "ёрлёг (судьба) · время · Урд–Верданди–Скульд · причина и следствие · изменение"), page: 63 },
    blum: { title: "Perth — Initiation", keynote: t("მისტერიის რუნა: ის, რაც ჩვენს ძალაუფლებას აღემატება", "a mystery rune: that which lies beyond our manipulative powers", "руна тайны: то, что за пределами нашей власти"), page: 59 } },
  elhaz: { nameMeaning: t("ცხენირემი (ძვ. ინგლ.), დაცვა", "elk (OE), protection", "лось (др.-англ.), защита"),
    thorsson: { keys: t("დაცვა–შემოზღუდვა · სიცოცხლე · ბიფროსტი (ცისარტყელას ხიდი)", "protection–enclosure · life · Bifröst (the rainbow bridge)", "защита–ограждение · жизнь · Биврёст (радужный мост)"), page: 65 },
    blum: { title: "Algiz — Protection", keynote: t("ემოციების მართვა გარდამავალ დროს", "control of the emotions in times of transition", "владение эмоциями во время перемен"), page: 62 } },
  sowilo: { nameMeaning: t("მზე", "sun", "солнце"),
    thorsson: { keys: t("მზის ბორბალი · ჯადოსნური ნება · მეგზური · მიზანი და გზა · წარმატება, პატივი", "solar wheel · magical will · guide · goal and path · success, honour", "солнечное колесо · магическая воля · проводник · цель и путь · успех, честь"), page: 68 },
    blum: { title: "Sowelu — Wholeness", keynote: t("„ის, რასაც შენი ბუნება საჭიროებს“: სიმთლისკენ სწრაფვა", "\"that which your nature requires\": the impulse toward wholeness", "«то, что требует твоя природа»: стремление к целостности"), page: 71 } },
  tiwaz: { nameMeaning: t("ღმერთი ტიური", "the god Týr", "бог Тюр"),
    thorsson: { keys: t("სამართალი · მსოფლიო წესრიგი · გამარჯვება კანონით · თავგანწირვა · სულიერი დისციპლინა", "justice · world order · victory according to law · self-sacrifice · spiritual discipline", "справедливость · мировой порядок · победа по закону · самопожертвование · духовная дисциплина"), page: 70 },
    blum: { title: "Teiwaz — Warrior", keynote: t("სულიერი მეომარი: ბრძოლა საკუთარ თავთან, შედეგისადმი მიუჯაჭვავად", "the spiritual warrior: the battle is with the self, unattached to outcomes", "духовный воин: битва — с собой, без привязки к итогу"), page: 65 } },
  berkano: { nameMeaning: t("არყის ხე", "birch", "берёза"),
    thorsson: { keys: t("დედამიწა-დედა · დაბადება · სიცოცხლის ციკლი · შეკავება · წამი", "earth mother · birth · birth–life–death cycle · containment · the moment", "мать-земля · рождение · цикл жизни · вмещение · мгновение"), page: 73 },
    blum: { title: "Berkana — Growth", keynote: t("ნაყოფიერება, რომელიც ზრდას უწყობს ხელს", "a fertility that fosters growth", "плодородие, питающее рост"), page: 66 } },
  ehwaz: { nameMeaning: t("ცხენი", "horse", "конь"),
    thorsson: { keys: t("ჰარმონიული ორობა · სხვა სამყაროში მოგზაურობის საშუალება · ერთგულება · კანონიერი ქორწინება", "harmonious duality · vehicle of otherworldly journeys · trust, loyalty · lawful marriage", "гармоничная двойственность · проводник в иные миры · верность · законный брак"), page: 75 },
    blum: { title: "Ehwaz — Movement", keynote: t("გადასვლა და მოძრაობა: ახალი ადგილი, ახალი დამოკიდებულება", "transit and movement: new places, new attitudes", "переход и движение: новые места, новые взгляды"), page: 67 } },
  mannaz: { nameMeaning: t("ადამიანი", "human being", "человек"),
    thorsson: { keys: t("ღვთაებრივი სტრუქტურა და კავშირი · გონი · ინიციირებული", "divine structure · divine link · intelligence · the initiate", "божественная структура и связь · разум · посвящённый"), page: 77 },
    blum: { title: "Mannaz — The Self", keynote: t("საწყისი წერტილი მე-ა; სიცხადე და ცვლილებისთვის მზადყოფნა", "the starting point is the self; clarity and willingness to change", "отправная точка — я; ясность и готовность меняться"), page: 56 } },
  laguz: { nameMeaning: t("წყალი, ზღვა", "water, sea", "вода, море"),
    thorsson: { keys: t("სიცოცხლე · პირველადი წყალი · გადასვლა სიცოცხლეში და მისგან · ზრდა, სასიცოცხლო ძალა", "life · primal water · passage to and from life · growth, vital power", "жизнь · первичные воды · переход в жизнь и из неё · рост, жизненная сила"), page: 79 },
    blum: { title: "Laguz — Flow", keynote: t("უხილავი ძალები, რომლებიც კვებავენ და აკავშირებენ; ემოციების მიმოქცევა", "unseen powers that nourish and connect; the ebb and flow of emotion", "незримые силы, что питают и связывают; прилив и отлив чувств"), page: 67 } },
  ingwaz: { nameMeaning: t("ღმერთი ინგი", "the god Ing", "бог Инг"),
    thorsson: { keys: t("პოტენციური ენერგია · მომწიფება (გესტაცია)", "potential energy · gestation", "потенциальная энергия · вынашивание"), page: 81 },
    blum: { title: "Inguz — Fertility", keynote: t("ახალი დასაწყისი; გაზიარების მოთხოვნილება — შებრუნებული არ აქვს", "new beginnings; the need to share — no reversed form", "новые начала; потребность делиться — перевёрнутой формы нет"), page: 61 } },
  dagaz: { nameMeaning: t("დღე", "day", "день"),
    thorsson: { keys: t("სინათლე · პოლარობა · სინთეზი · „ოდინის პარადოქსი“", "light · polarity · syncretization · the \"Odinic paradox\"", "свет · полярность · синтез · «одинический парадокс»"), page: 83 },
    blum: { title: "Dagaz — Breakthrough", keynote: t("გარღვევა: სრული გარდაქმნა, 180-გრადუსიანი შემობრუნება", "breakthrough: complete transformation, a 180-degree turn", "прорыв: полное преображение, поворот на 180 градусов"), page: 70 } },
  othala: { nameMeaning: t("მემკვიდრეობითი მამული", "inherited estate", "наследственная земля"),
    thorsson: { keys: t("წმინდა შემოღობილი სივრცე · მემკვიდრეობითი ძალა · დაცული თავისუფლება · კეთილდღეობა", "sacred enclosure · inherited power · preserved freedom · prosperity", "священная ограда · унаследованная сила · сохранённая свобода · достаток"), page: 85 },
    blum: { title: "Othila — Separation", keynote: t("გზების გაყოფა: ძველი კანის ჩამოცილება", "separating paths: old skins must be shed", "расходящиеся пути: старую кожу нужно сбросить"), page: 58 } },
};

export const BLANK_RUNE = {
  title: t("ცარიელი რუნა (თანამედროვე, ბლუმი 1982)", "Blank rune (modern, Blum 1982)", "Пустая руна (современная, Блюм 1982)"),
  note: t("არ არის ისტორიული: ბლუმმა დაამატა 24 რუნას. ჩართულია მხოლოდ თქვენი არჩევით.", "Not historical: added to the 24 by Blum. Enabled only if you choose.", "Не историческая: добавлена Блюмом к 24 рунам. Включается только по вашему выбору."),
};
