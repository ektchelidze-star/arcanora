"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { ReadingPanel } from "@/components/ReadingPanel";
import { Consult } from "./Consult";
import { BuildingChart } from "./BuildingChart";
import { BaziLink, type BaziLinkData } from "./BaziLink";
import { postJson } from "@/lib/client";
import type { Lang } from "@/lib/i18n";
import type { Dir, Mansion, Palace } from "@/lib/engines/fengshui/fengshui";

/** Feng Shui laboratory — first deterministic tools: personal kua (Ba Zhai) and the Flying Star calendar. */
type T3 = Record<Lang, string>;
const L = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });
const DIR: Record<Dir, T3> = {
  N: L("ჩრდილოეთი", "North", "Север"), NE: L("ჩრდილო-აღმოსავლეთი", "North-east", "Северо-восток"), E: L("აღმოსავლეთი", "East", "Восток"), SE: L("სამხრეთ-აღმოსავლეთი", "South-east", "Юго-восток"),
  S: L("სამხრეთი", "South", "Юг"), SW: L("სამხრეთ-დასავლეთი", "South-west", "Юго-запад"), W: L("დასავლეთი", "West", "Запад"), NW: L("ჩრდილო-დასავლეთი", "North-west", "Северо-запад"),
};
const MANSION: Record<Mansion, { name: string; t: T3; good: boolean }> = {
  shengQi: { name: "Sheng Qi 生氣", good: true, t: L("სიცოცხლის ძალა — ზრდა, წარმატება, ახალი შესაძლებლობები", "Generating breath — growth, success, new chances", "Порождающее дыхание — рост, успех, новые возможности") },
  tianYi: { name: "Tian Yi 天醫", good: true, t: L("ზეციური მკურნალი — ჯანმრთელობა და აღდგენა", "Heavenly doctor — health and recovery", "Небесный лекарь — здоровье и восстановление") },
  yanNian: { name: "Yan Nian 延年", good: true, t: L("ხანგრძლივი წლები — ურთიერთობები და ჰარმონია", "Longevity — relationships and harmony", "Долголетие — отношения и гармония") },
  fuWei: { name: "Fu Wei 伏位", good: true, t: L("მყარი პოზიცია — სიმშვიდე, პირადი განვითარება", "Stable position — calm, personal development", "Устойчивое положение — спокойствие, личное развитие") },
  huoHai: { name: "Huo Hai 禍害", good: false, t: L("ზიანი — წვრილმანი უსიამოვნებები", "Mishap — minor troubles", "Вред — мелкие неприятности") },
  wuGui: { name: "Wu Gui 五鬼", good: false, t: L("ხუთი მოჩვენება — დავა, არეულობა", "Five ghosts — quarrels, disorder", "Пять призраков — ссоры, беспорядок") },
  liuSha: { name: "Liu Sha 六煞", good: false, t: L("ექვსი დაბრკოლება — დაბრკოლებები, ჭორები", "Six killings — obstacles, gossip", "Шесть убийств — препятствия, сплетни") },
  jueMing: { name: "Jue Ming 絕命", good: false, t: L("სრული დანაკარგი — ტრადიციით ყველაზე ნაკლებად ხელსაყრელი", "Total loss — by tradition the least favourable", "Полная потеря — по традиции самое неблагоприятное") },
};
const STAR: Record<number, { colour: T3; element: T3; p9: T3 }> = {
  1: { colour: L("თეთრი", "white", "белая"), element: L("წყალი", "Water", "Вода"), p9: L("ხელსაყრელი — მომავლის ვარსკვლავი", "favourable — the coming star", "благоприятная — грядущая звезда") },
  2: { colour: L("შავი", "black", "чёрная"), element: L("მიწა", "Earth", "Земля"), p9: L("ავადმყოფობის ვარსკვლავი — ტრადიციით სიფრთხილე", "the illness star — caution by tradition", "звезда болезни — по традиции осторожность") },
  3: { colour: L("ნეფრიტისფერი", "jade", "нефритовая"), element: L("ხე", "Wood", "Дерево"), p9: L("დავისა და კამათის ვარსკვლავი", "the quarrel star", "звезда ссор") },
  4: { colour: L("მწვანე", "green", "зелёная"), element: L("ხე", "Wood", "Дерево"), p9: L("სწავლა და ლიტერატურა; ორაზროვანი", "study and letters; mixed", "учёба и литература; двойственная") },
  5: { colour: L("ყვითელი", "yellow", "жёлтая"), element: L("მიწა", "Earth", "Земля"), p9: L("ტრადიციით ყველაზე არახელსაყრელი — ამ სექტორში რემონტს ერიდებიან", "by tradition the most unfavourable — renovation in its sector is avoided", "по традиции самая неблагоприятная — ремонта в её секторе избегают") },
  6: { colour: L("თეთრი", "white", "белая"), element: L("ლითონი", "Metal", "Металл"), p9: L("ავტორიტეტი და დახმარება; ზომიერად ხელსაყრელი", "authority and help; moderately favourable", "авторитет и помощь; умеренно благоприятная") },
  7: { colour: L("წითელი", "red", "красная"), element: L("ლითონი", "Metal", "Металл"), p9: L("მე-9 პერიოდში დროს მოკლებული — დანაკარგი, დაპირისპირება", "out of its time in Period 9 — loss, conflict", "в 9-м периоде вне своего времени — потери, конфликты") },
  8: { colour: L("თეთრი", "white", "белая"), element: L("მიწა", "Earth", "Земля"), p9: L("ხელსაყრელი; წინა პერიოდის მთავარი ვარსკვლავი", "favourable; the main star of the previous period", "благоприятная; главная звезда прошлого периода") },
  9: { colour: L("იისფერი", "purple", "пурпурная"), element: L("ცეცხლი", "Fire", "Огонь"), p9: L("ამ პერიოდის მმართველი — ყველაზე ხელსაყრელი", "ruler of this period — the most favourable", "правитель периода — самая благоприятная") },
};
const T = {
  title: L("ფენ შუი — სივრცის ჰარმონიის ხელოვნება", "Feng Shui — the art of harmony in space", "Фэн-шуй — искусство гармонии пространства"),
  lead: L("ჩინური ტრადიცია ადამიანს, დროსა და საცხოვრებელ გარემოს ერთ მთლიანობად განიხილავს. აქ ნახავ ფენ შუის კლასიკურ სკოლებს და ზუსტ გამოთვლებს: შენს გუას რიცხვს, ხელსაყრელ მიმართულებებს და მფრინავი ვარსკვლავების კალენდარს. ჩვენ მხოლოდ იმას არ გეტყვით, რა შეცვალო — აგიხსნით, რატომ.",
    "Chinese tradition sees the person, time and the home as one whole. Here you find the classical schools of Feng Shui and exact calculations: your kua number, favourable directions and the Flying Star calendar. We do not just say what to change — we explain why.",
    "Китайская традиция видит человека, время и жилище как единое целое. Здесь — классические школы фэн-шуй и точные расчёты: твоё число гуа, благоприятные направления и календарь летящих звёзд. Мы не просто говорим, что изменить, — объясняем почему."),
  schools: L("კლასიკური სკოლები", "Classical schools", "Классические школы"),
  sForm: L("ფორმების სკოლა (Luan Tou) — შენობის ფორმა, გარემო, შესასვლელი, ავეჯი და მოძრაობა სივრცეში.", "Form School (Luan Tou) — building shape, surroundings, entrance, furniture and movement.", "Школа форм (Луань Тоу) — форма здания, окружение, вход, мебель и движение."),
  sCompass: L("კომპასის სკოლა (Li Qi) — მიმართულებები, 24 მთა და ლუოპანი.", "Compass School (Li Qi) — directions, the 24 Mountains and the luopan.", "Школа компаса (Ли Ци) — направления, 24 горы и лопань."),
  sBaZhai: L("რვა სასახლე (Ba Zhai) — ადამიანისა და სახლის გუა, აღმოსავლეთისა და დასავლეთის ჯგუფები.", "Eight Mansions (Ba Zhai) — personal and house gua, East and West groups.", "Восемь дворцов (Ба Чжай) — гуа человека и дома, восточная и западная группы."),
  sStars: L("მფრინავი ვარსკვლავები (Xuan Kong Fei Xing) — სივრცისა და დროის ურთიერთქმედება.", "Flying Stars (Xuan Kong Fei Xing) — the interplay of space and time.", "Летящие звёзды (Сюань Кун Фэй Син) — взаимодействие пространства и времени."),
  sWuXing: L("ხუთი ელემენტი (Wu Xing) — ხე, ცეცხლი, მიწა, ლითონი, წყალი; ფერები, მასალები, ფორმები.", "Five Phases (Wu Xing) — Wood, Fire, Earth, Metal, Water; colours, materials, shapes.", "Пять стихий (У Син) — дерево, огонь, земля, металл, вода; цвета, материалы, формы."),
  gua: L("შენი გუას რიცხვი", "Your kua number", "Твоё число гуа"),
  birth: L("დაბადების თარიღი", "Birth date", "Дата рождения"), time: L("დრო (არასავალდებულო)", "Time (optional)", "Время (необязательно)"),
  formula: L("ტრადიციული ფორმულა", "Traditional formula", "Традиционная формула"), male: L("მამაკაცის", "male", "мужская"), female: L("ქალის", "female", "женская"),
  formulaNote: L("კლასიკური ფორმულა ორ ვარიანტად არსებობს — მამაკაცის (იანი) და ქალის (ინი). აირჩიე, რომელი გამოვიყენოთ; სქესს არ ვარაუდობთ.", "The classical formula has two variants — male (yang) and female (yin). Choose which to apply; we never guess.", "Классическая формула имеет два варианта — мужской (ян) и женский (инь). Выбери, какой применить; мы не угадываем."),
  calc: L("გამოთვალე", "Calculate", "Рассчитать"), solar: L("ჩინური მზის წელი", "Chinese solar year", "Китайский солнечный год"),
  east: L("აღმოსავლეთის ჯგუფი", "East group", "Восточная группа"), west: L("დასავლეთის ჯგუფი", "West group", "Западная группа"),
  five: L("გუა 5 არ არსებობს (ცენტრია), ამიტომ ტრადიცია მას ცვლის", "Kua 5 does not exist (it is the centre), so the tradition replaces it", "Гуа 5 не существует (это центр), поэтому традиция его заменяет"),
  near: L("დაიბადე ლი ჩუნის (ჩინური წლის დასაწყისის) დღესთან ახლოს — შედეგის დასაზუსტებლად დაბადების დრო მიუთითე.", "You were born close to Li Chun (the start of the Chinese year) — enter the birth time to be sure.", "Ты родился рядом с Ли Чунь (началом китайского года) — укажи время рождения для точности."),
  good: L("ხელსაყრელი მიმართულებები", "Favourable directions", "Благоприятные направления"), bad: L("ნაკლებად ხელსაყრელი", "Less favourable", "Менее благоприятные"),
  use: L("ტრადიციულად ხელსაყრელ მიმართულებას იყენებენ ლოგინის თავისთვის, სამუშაო მაგიდისთვის (სახით ამ მიმართულებისკენ) და შესასვლელისთვის. ეს ავეჯის მოწყობის ტრადიციული წესია და არა გარანტია.",
    "Traditionally a favourable direction is used for the head of the bed, for the desk (facing it) and for the entrance. It is a traditional arrangement rule, not a guarantee.",
    "Традиционно благоприятное направление используют для изголовья кровати, рабочего стола (лицом к нему) и входа. Это традиционное правило расстановки, а не гарантия."),
  cal: L("მფრინავი ვარსკვლავების კალენდარი", "Flying Star calendar", "Календарь летящих звёзд"),
  year: L("წელი", "Year", "Год"), period: L("პერიოდი", "Period", "Период"), annual: L("წლის ვარსკვლავები", "Annual stars", "Звёзды года"),
  monthly: L("თვის ვარსკვლავები", "Monthly stars", "Звёзды месяца"), from: L("დან", "from", "с"),
  south: L("ჩინური ტრადიციით სამხრეთი ზემოთაა.", "By Chinese convention South is at the top.", "По китайской традиции юг вверху."),
  stars: L("ცხრა ვარსკვლავი (მე-9 პერიოდი, 2024–2043)", "The nine stars (Period 9, 2024–2043)", "Девять звёзд (9-й период, 2024–2043)"),
  soon: L("ეს კარი მალე გაიღება", "This door opens soon", "Эта дверь скоро откроется"),
  soonList: L("ფენ შუის აკადემია",
    "Feng Shui Academy",
    "Академия фэн-шуй"),
  src: L("წყარო: სტივენ სკინერი, „Flying Star Feng Shui“, მე-12 თავი და ცხრილი 2.5 (წლის, თვისა და პირადი ვარსკვლავები; პერიოდები). ფენ შუის ტრადიციული ცნებები (ცი, ხელსაყრელი მიმართულება) ტრადიციის ენაა და არა მეცნიერულად გაზომილი ძალა.",
    "Source: Stephen Skinner, Flying Star Feng Shui, ch. 12 and table 2.5 (annual, monthly and personal stars; periods). Traditional notions (qi, favourable direction) are the tradition's language, not scientifically measured forces.",
    "Источник: Стивен Скиннер, «Flying Star Feng Shui», гл. 12 и табл. 2.5 (звёзды года, месяца и личные; периоды). Традиционные понятия (ци, благоприятное направление) — язык традиции, а не научно измеренные силы."),
};
/** Overview (owner 2026-12-01): Feng Shui is more than furniture — place, time, person and the five phases. */
const ABOUT = L("ფენ შუი (風水, „ქარი და წყალი“) ჩინური ტრადიციაა, რომელიც ადამიანის, ადგილისა და დროის ურთიერთკავშირს იკვლევს. ის მხოლოდ ავეჯის განლაგება არ არის: ისტორიულად ფენ შუით სოფლის, სახლის, ტაძრისა და სამარხის ადგილს არჩევდნენ — მთების, წყლისა და ქარის მიხედვით. დღეს ის ეხება შენობის ფორმას და გარემოს, მიმართულებებს, დროის ციკლებს, ადამიანის ინდივიდუალურ რიცხვს და ბუნების ხუთ ელემენტს — ფერებში, მასალებსა და ფორმებში.",
  "Feng Shui (風水, “wind and water”) is a Chinese tradition that studies how person, place and time relate. It is not only furniture: historically it chose the site of a village, a house, a temple or a tomb by mountains, water and wind. Today it covers the building's form and surroundings, directions, cycles of time, a person's own number and the five phases in colours, materials and shapes.",
  "Фэн-шуй (風水, «ветер и вода») — китайская традиция о связи человека, места и времени. Это не только расстановка мебели: исторически по нему выбирали место для деревни, дома, храма и гробницы — по горам, воде и ветру. Сегодня он охватывает форму здания и окружение, направления, циклы времени, личное число человека и пять стихий в цветах, материалах и формах.");
const OFFER: { id: string; icon: string; t: T3; d: T3 }[] = [
  { id: "gua", icon: "☯", t: L("შენი გუა და მიმართულებები", "Your kua and directions", "Твоё гуа и направления"), d: L("რომელი მიმართულება გიწყობს ძილისთვის, მუშაობისთვის და შესასვლელისთვის", "Which directions suit you for sleep, work and the entrance", "Какие направления подходят для сна, работы и входа") },
  { id: "calendar", icon: "✦", t: L("დროის ციკლები", "Cycles of time", "Циклы времени"), d: L("წლისა და თვის მფრინავი ვარსკვლავები: სახლის რომელ ნაწილს რა ენერგია სტუმრობს ახლა", "Annual and monthly flying stars: which energy visits each part of the home now", "Летящие звёзды года и месяца: какая энергия сейчас в каждой части дома") },
  { id: "consult", icon: "⌂", t: L("სივრცის კონსულტაცია ფოტოებით", "Space consultation from photos", "Консультация по фото"), d: L("სახლი, ოფისი, საძინებელი, სამზარეულო, მაღაზია, ეზო — რა შეცვალო, სად, როგორ და რატომ", "Home, office, bedroom, kitchen, shop, garden — what to change, where, how and why", "Дом, офис, спальня, кухня, магазин, двор — что изменить, где, как и почему") },
  { id: "wuxing", icon: "❂", t: L("ხუთი ელემენტი", "The five phases", "Пять стихий"), d: L("ფერები, მასალები, ფორმები და მათი ურთიერთქმედება", "Colours, materials, shapes and how they interact", "Цвета, материалы, формы и их взаимодействие") },
  { id: "schools", icon: "❖", t: L("კლასიკური სკოლები", "Classical schools", "Классические школы"), d: L("ფორმები, კომპასი, რვა სასახლე, მფრინავი ვარსკვლავები", "Forms, compass, Eight Mansions, Flying Stars", "Формы, компас, восемь дворцов, летящие звёзды") },
  { id: "soon", icon: "…", t: L("მალე", "Coming soon", "Скоро"), d: L("ბინის გეგმა ბა-გუით, შენობის რუკა, ფენ შუი და ბა-ძი, აკადემია", "Floor plan with the bagua, building chart, Feng Shui and BaZi, academy", "План с багуа, карта здания, фэн-шуй и ба-цзы, академия") },
];
const PHASES: { name: T3; colour: T3; shape: T3; material: T3; dir: T3; season: T3 }[] = [
  { name: L("ხე", "Wood", "Дерево"), colour: L("მწვანე", "green", "зелёный"), shape: L("მაღალი, სვეტისებრი", "tall, columnar", "высокая, колонна"), material: L("ხე, მცენარეები, ბამბა", "wood, plants, cotton", "дерево, растения, хлопок"), dir: L("აღმოსავლეთი, სამხრეთ-აღმოსავლეთი", "East, South-east", "восток, юго-восток"), season: L("გაზაფხული", "spring", "весна") },
  { name: L("ცეცხლი", "Fire", "Огонь"), colour: L("წითელი", "red", "красный"), shape: L("სამკუთხა, წვეტიანი", "triangular, pointed", "треугольная, острая"), material: L("შუქი, სანთელი, ტყავი", "light, candles, leather", "свет, свечи, кожа"), dir: L("სამხრეთი", "South", "юг"), season: L("ზაფხული", "summer", "лето") },
  { name: L("მიწა", "Earth", "Земля"), colour: L("ყვითელი, ყავისფერი", "yellow, brown", "жёлтый, коричневый"), shape: L("კვადრატი, ბრტყელი", "square, flat", "квадрат, плоская"), material: L("კერამიკა, ქვა, თიხა", "ceramics, stone, clay", "керамика, камень, глина"), dir: L("ცენტრი, სამხრეთ-დასავლეთი, ჩრდილო-აღმოსავლეთი", "Centre, South-west, North-east", "центр, юго-запад, северо-восток"), season: L("სეზონთა მიჯნა", "between seasons", "межсезонье") },
  { name: L("ლითონი", "Metal", "Металл"), colour: L("თეთრი, ვერცხლისფერი", "white, silver", "белый, серебряный"), shape: L("წრე, თაღი", "round, arched", "круг, арка"), material: L("ლითონი", "metal", "металл"), dir: L("დასავლეთი, ჩრდილო-დასავლეთი", "West, North-west", "запад, северо-запад"), season: L("შემოდგომა", "autumn", "осень") },
  { name: L("წყალი", "Water", "Вода"), colour: L("შავი, მუქი ლურჯი", "black, dark blue", "чёрный, тёмно-синий"), shape: L("ტალღოვანი, თავისუფალი", "wavy, free-form", "волнистая, свободная"), material: L("მინა, სარკე, წყალი", "glass, mirrors, water", "стекло, зеркала, вода"), dir: L("ჩრდილოეთი", "North", "север"), season: L("ზამთარი", "winter", "зима") },
];
const WX = {
  title: L("ხუთი ელემენტი (უ სინი)", "The five phases (Wu Xing)", "Пять стихий (У-син)"),
  lead: L("ჩინურ აზროვნებაში ყველაფერი ხუთი ფაზის — ხის, ცეცხლის, მიწის, ლითონისა და წყლის — მოძრაობაა. ისინი ერთმანეთს შობენ (ხე → ცეცხლი → მიწა → ლითონი → წყალი → ხე) და ერთმანეთს აკავებენ (ხე → მიწა → წყალი → ცეცხლი → ლითონი → ხე). ფენ შუი ამ კავშირებით არჩევს ფერსა და მასალას: მაგალითად, ჩრდილოეთის (წყლის) სექტორს ლითონი ასაზრდოებს, მიწა კი ამძიმებს.",
    "In Chinese thought everything is the movement of five phases — Wood, Fire, Earth, Metal, Water. They generate one another (Wood → Fire → Earth → Metal → Water → Wood) and control one another (Wood → Earth → Water → Fire → Metal → Wood). Feng Shui chooses colours and materials by these links: e.g. Metal nourishes the North (Water) sector, Earth burdens it.",
    "В китайской мысли всё — движение пяти фаз: дерева, огня, земли, металла и воды. Они порождают друг друга (дерево → огонь → земля → металл → вода → дерево) и сдерживают (дерево → земля → вода → огонь → металл → дерево). Фэн-шуй выбирает цвет и материал по этим связям: например, металл питает северный (водный) сектор, а земля его отягощает."),
  h: [L("ელემენტი", "Phase", "Стихия"), L("ფერი", "Colour", "Цвет"), L("ფორმა", "Shape", "Форма"), L("მასალა", "Material", "Материал"), L("მიმართულება", "Direction", "Направление"), L("სეზონი", "Season", "Сезон")],
  warn: L("ფერს ან საგანს მხოლოდ ელემენტების დათვლით ნუ აირჩევ — მთავარია სივრცის ფუნქცია და შენი თავისუფლება მასში.", "Do not choose a colour or object only by counting elements — the room's use and your ease in it come first.", "Не выбирай цвет или вещь лишь подсчётом стихий — главное функция пространства и твоё удобство в нём."),
};
const MORE = {
  gua: L("გუა (მინ გუა) შენი დაბადების წლიდან გამოთვლილი ტრიგრამაა. რვა სასახლის (ბა ჯაი) სკოლაში ის ოთხ ხელსაყრელ და ოთხ ნაკლებად ხელსაყრელ მიმართულებას აჩვენებს. ყველაზე ხშირად მათ იყენებენ ლოგინის თავისთვის, სამუშაო მაგიდისთვის (სახით ხელსაყრელი მიმართულებისკენ) და, თუ შესაძლებელია, შესასვლელისთვის. აღმოსავლეთის ჯგუფის (1, 3, 4, 9) ადამიანებს ტრადიციულად აღმოსავლეთის ჯგუფის სახლი უხდება, დასავლეთისას (2, 6, 7, 8) — დასავლეთისა.",
    "The kua (ming gua) is a trigram worked out from your birth year. In the Eight Mansions school it gives four favourable and four less favourable directions — most often used for the head of the bed, the desk (facing a good direction) and, where possible, the entrance. East-group people (1, 3, 4, 9) are traditionally suited to East-group houses, West-group (2, 6, 7, 8) to West-group ones.",
    "Гуа (мин гуа) — триграмма по году рождения. В школе восьми дворцов она даёт четыре благоприятных и четыре менее благоприятных направления — чаще всего для изголовья кровати, рабочего стола (лицом в хорошую сторону) и, если можно, входа. Людям восточной группы (1, 3, 4, 9) традиционно подходят дома восточной группы, западной (2, 6, 7, 8) — западной."),
  cal: L("მფრინავი ვარსკვლავების სკოლა ამბობს, რომ სივრცის ხარისხი დროში იცვლება. ცხრა ვარსკვლავი ყოველ წელს და თვეს ლო შუს ცხრა უჯრაში — სახლის ცხრა ნაწილში — სხვადასხვაგვარად „დაფრინავს“. ბადე აჩვენებს, რომელ ნაწილს რომელი ვარსკვლავი სტუმრობს: სადაც 5 დგას, ტრადიციულად რემონტსა და დიდ ხმაურს ერიდებიან, ხოლო 9 და 8 ხელსაყრელია აქტიური ცხოვრებისთვის.",
    "The Flying Star school says a space's quality changes in time. Each year and month the nine stars “fly” differently through the nine cells of the Lo Shu — the nine parts of a home. The grid shows which star visits which part: where 5 stands, renovation and loud activity are traditionally avoided, while 9 and 8 favour active use.",
    "Школа летящих звёзд говорит, что качество пространства меняется во времени. Каждый год и месяц девять звёзд по-разному «летают» по девяти клеткам Ло Шу — девяти частям дома. Сетка показывает, какая звезда в какой части: где стоит 5, традиционно избегают ремонта и шума, а 9 и 8 благоприятны для активной жизни."),
};
const GRID: Palace[][] = [["SE", "S", "SW"], ["E", "C", "W"], ["NE", "N", "NW"]];
type Res = { personal: null | { bazi: BaziLinkData; solarYear: number; nearLiChun: boolean; kua: { value: number; raw: number; replaced5: boolean }; east: boolean; directions: Record<Mansion, Dir> };
  year: number; period: number; annual: { centre: number; chart: Record<Palace, number> }; months: { start: string; centre: number; chart: Record<Palace, number> }[] };

function LoShu({ chart, small }: { chart: Record<Palace, number>; small?: boolean }) {
  const { lang } = useLang();
  return <div className={`fs-grid${small ? " fs-grid--s" : ""}`}>{GRID.flat().map((p) => (
    <div key={p} data-star={chart[p]}><b>{chart[p]}</b>{!small && <span>{p === "C" ? "·" : DIR[p as Dir][lang]}</span>}</div>))}</div>;
}

export default function FengShuiPage() {
  const { lang } = useLang();
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC";
  const [date, setDate] = useState(""), [time, setTime] = useState(""), [formula, setFormula] = useState<"male" | "female" | null>(null);
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [res, setRes] = useState<Res | null>(null), [err, setErr] = useState<unknown>(null), [month, setMonth] = useState(0);
  async function load(withBirth: boolean) {
    setErr(null);
    try {
      const r = await postJson<Res>("/api/fengshui", { year, ...(withBirth && date && formula ? { birth: { date, time: time || undefined, timeZone: tz }, formula } : {}) });
      setRes((prev) => (withBirth ? r : { ...r, personal: prev?.personal ?? null }));
      const now = Date.now(); const idx = r.months.findLastIndex((m) => new Date(m.start).getTime() <= now); setMonth(idx >= 0 ? idx : 0);
    } catch (e) { setErr(e); }
  }
  useEffect(() => { void load(false); }, [year]); // eslint-disable-line react-hooks/exhaustive-deps
  const fmt = (iso: string) => new Date(iso).toLocaleDateString(lang === "ka" ? "en-GB" : lang, { day: "numeric", month: "short" });

  return (
    <div className="stack" style={{ ["--stack-gap" as string]: "var(--space-6)" }}>
      <header className="stack" style={{ ["--stack-gap" as string]: "var(--space-3)" }}><h1>{T.title[lang]}</h1><p className="lead">{T.lead[lang]}</p><p style={{ margin: 0 }}>{ABOUT[lang]}</p></header>
      <nav className="fs-offer" aria-label="Feng Shui">{OFFER.map((o) => (
        <a key={o.id} href={`#${o.id}`} className="card card--interactive"><span className="fs-offer__icon" aria-hidden>{o.icon}</span><strong>{o.t[lang]}</strong><span className="caption">{o.d[lang]}</span></a>))}</nav>

      <section className="card" id="schools"><p className="overline">{T.schools[lang]}</p>
        <ul className="fs-schools">{[T.sForm, T.sCompass, T.sBaZhai, T.sStars, T.sWuXing].map((s, i) => <li key={i}>{s[lang]}</li>)}</ul></section>

      <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
        <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }} id="gua">{T.gua[lang]}</h2>
        <p style={{ margin: 0 }}>{MORE.gua[lang]}</p>
        <div className="cyc-form">
          <label className="field"><span className="label">{T.birth[lang]}</span><input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <label className="field"><span className="label">{T.time[lang]}</span><input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
          <div className="field"><span className="label">{T.formula[lang]}</span>
            <div className="seg" role="radiogroup">{(["male", "female"] as const).map((f) => <label key={f}><input type="radio" name="fml" checked={formula === f} onChange={() => setFormula(f)} />{T[f][lang]}</label>)}</div>
            <span className="hint">{T.formulaNote[lang]}</span></div>
        </div>
        <div className="form-actions"><button className="btn btn--primary btn--lg" disabled={!date || !formula} onClick={() => load(true)}>{T.calc[lang]}</button></div>
        {res?.personal && (() => { const p = res.personal; return (
          <div className="stack rise" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
            <div className="fs-kua"><b>{p.kua.value}</b><div><p style={{ margin: 0 }}>{p.east ? T.east[lang] : T.west[lang]} · {T.solar[lang]}: {p.solarYear}</p>
              {p.kua.replaced5 && <p className="caption" style={{ margin: 0 }}>{T.five[lang]}: 5 → {p.kua.value}</p>}
              {p.nearLiChun && <p className="caption" style={{ margin: 0, color: "var(--danger)" }}>{T.near[lang]}</p>}</div></div>
            <div className="cyc-cal">
              {[true, false].map((good) => (
                <div key={String(good)} className="stack" style={{ ["--stack-gap" as string]: "var(--space-2)" }}>
                  <p className="overline" style={{ margin: 0 }}>{good ? T.good[lang] : T.bad[lang]}</p>
                  <ul className="fs-mansions" data-good={good || undefined}>{(Object.keys(MANSION) as Mansion[]).filter((m) => MANSION[m].good === good).map((m) => (
                    <li key={m}><strong>{DIR[p.directions[m]][lang]}</strong><span>{MANSION[m].name}</span><i>{MANSION[m].t[lang]}</i></li>))}</ul>
                </div>))}
            </div>
            <p className="caption" style={{ margin: 0 }}>{T.use[lang]}</p>
            <BaziLink bazi={p.bazi} directions={p.directions} />
          </div>); })()}
      </section>

      {err != null && <ReadingPanel error={err} />}
      {res && (
        <section className="card stack" style={{ ["--stack-gap" as string]: "var(--space-4)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)", alignItems: "end", justifyContent: "space-between" }}>
            <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }} id="calendar">{T.cal[lang]}</h2>
            <label className="field" style={{ minWidth: 120 }}><span className="label">{T.year[lang]}</span>
              <input className="input" type="number" min={1900} max={2100} value={year} onChange={(e) => setYear(Number(e.target.value) || year)} /></label>
          </div>
          <p style={{ margin: 0 }}>{MORE.cal[lang]}</p>
          <p style={{ margin: 0 }}>{T.period[lang]}: <strong>{res.period}</strong> · {T.annual[lang]}: <strong>{res.annual.centre}</strong> ({T.from[lang]} {fmt(res.months[0].start)})</p>
          <div className="fs-cal">
            <div><p className="overline">{T.annual[lang]} · {res.year}</p><LoShu chart={res.annual.chart} /></div>
            <div><p className="overline">{T.monthly[lang]}</p>
              <div className="fs-months">{res.months.map((m, i) => (
                <button key={i} type="button" aria-pressed={i === month} onClick={() => setMonth(i)}><span>{fmt(m.start)}</span><b>{m.centre}</b></button>))}</div>
              <LoShu chart={res.months[month].chart} small /></div>
          </div>
          <p className="caption" style={{ margin: 0 }}>{T.south[lang]}</p>
          <div><p className="overline">{T.stars[lang]}</p>
            <ul className="fs-stars">{Object.entries(STAR).map(([n, s]) => <li key={n} data-star={n}><b>{n}</b> {s.colour[lang]} · {s.element[lang]} — {s.p9[lang]}</li>)}</ul></div>
        </section>
      )}

      <BuildingChart />

      <div id="consult"><Consult kua={res?.personal?.kua.value ?? null} /></div>

      <section className="card stack" id="wuxing" style={{ ["--stack-gap" as string]: "var(--space-3)" }}>
        <h2 style={{ fontSize: "var(--fs-h3)", margin: 0 }}>{WX.title[lang]}</h2>
        <p style={{ margin: 0 }}>{WX.lead[lang]}</p>
        <div style={{ overflowX: "auto" }}><table className="gem-table fs-wx"><thead><tr>{WX.h.map((h, i) => <th key={i}>{h[lang]}</th>)}</tr></thead>
          <tbody>{PHASES.map((ph, i) => <tr key={i}><td><strong>{ph.name[lang]}</strong></td><td>{ph.colour[lang]}</td><td>{ph.shape[lang]}</td><td>{ph.material[lang]}</td><td>{ph.dir[lang]}</td><td>{ph.season[lang]}</td></tr>)}</tbody></table></div>
        <p className="caption" style={{ margin: 0 }}>{WX.warn[lang]}</p>
      </section>

      <section className="card" id="soon"><p className="overline">{T.soon[lang]}</p><p style={{ margin: 0 }}>{T.soonList[lang]}</p></section>
      <p className="caption">{T.src[lang]}</p>
    </div>
  );
}
