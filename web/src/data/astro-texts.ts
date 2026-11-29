/**
 * Deterministic chart explanations (no AI): house topics, dignity images and solar phases,
 * written in our own words from knowledge/astrology-synthesis.md §III–V and astro-sources-western.md (Ibn Ezra).
 */
import type { T3 } from "./names";
const t3 = (ka: string, en: string, ru: string): T3 => ({ ka, en, ru });

/** Topics of the 12 houses (synthesis §IV: Ibn Ezra + Jyotisha). Moral verdicts of old books are omitted (§I.6). */
export const HOUSE_TOPIC: Record<number, T3> = {
  1: t3("სიცოცხლე, სხეული, გონება, ყოველი საქმის დასაწყისი", "life, body, mind, the beginning of every matter", "жизнь, тело, ум, начало всякого дела"),
  2: t3("ფული, საზრდო, დამხმარეები, მოულოდნელი", "money, sustenance, helpers, the unexpected", "деньги, пропитание, помощники, неожиданное"),
  3: t3("და-ძმები, მოკლე გზა, წერილი, ჭორი, რწმენა", "siblings, short journeys, letters, rumour, belief", "братья и сёстры, короткие поездки, письма, слухи, вера"),
  4: t3("მამა, სახლი, მიწა, დაფარული, ყოველი საქმის დასასრული", "father, home, land, what is hidden, the end of every matter", "отец, дом, земля, скрытое, конец всякого дела"),
  5: t3("შვილები, სიამოვნება, საჩუქარი, მაცნე", "children, pleasure, gifts, messengers", "дети, удовольствие, подарки, вестники"),
  6: t3("დროებითი სისუსტე, ქვეშევრდომები, მოტყუება", "passing ailments, subordinates, deception", "временные недуги, подчинённые, обман"),
  7: t3("პარტნიორი, ქორწინება, ღია მოწინააღმდეგე, დავა, კონტრაქტი", "partner, marriage, open opponents, disputes, contracts", "партнёр, брак, открытые противники, споры, договоры"),
  8: t3("მემკვიდრეობა, სხვისი ფული, შიში, დანაკარგი, დასრულებები", "inheritance, other people's money, fear, loss, endings", "наследство, чужие деньги, страх, утраты, завершения"),
  9: t3("შორი გზა, რწმენა, სიბრძნე, კანონი, სიზმარი", "long journeys, faith, wisdom, law, dreams", "дальние поездки, вера, мудрость, закон, сны"),
  10: t3("დედა, ხელისუფლება, რეპუტაცია, ხელობა", "mother, authority, reputation, profession", "мать, власть, репутация, ремесло"),
  11: t3("პატივი, კარგი სახელი, იმედები, მეგობრები, მოკავშირეები", "honour, good name, hopes, friends, allies", "честь, доброе имя, надежды, друзья, союзники"),
  12: t3("მწუხარება, შური, ფარული მოწინააღმდეგე, დახურული ადგილი, ფარული შრომა", "sorrow, envy, hidden opponents, secluded places, hidden work", "печаль, зависть, скрытые противники, закрытые места, скрытый труд"),
};

/** Ibn Ezra's images for the essential dignities (astro-sources-western.md §1). */
export const DIGNITY_IMAGE: Record<string, T3> = {
  domicile: t3("„ადამიანი თავის სახლში“", "“a person in their own house”", "«человек в своём доме»"),
  exaltation: t3("„თავისი წოდების მწვერვალზე“", "“at the height of their rank”", "«на вершине своего положения»"),
  triplicity: t3("„თავის ნათესავებთან“", "“among their kin”", "«среди своей родни»"),
  term: t3("„თავის სკამზე“", "“in their own seat”", "«на своём месте»"),
  face: t3("„თავის სამკაულებში“", "“in their finery”", "«в своих украшениях»"),
  detriment: t3("სახლის საპირისპირო ნიშანში: მოქმედებს თავისი ბუნების წინააღმდეგ", "in the sign opposite its home: acts against its own nature", "в знаке напротив обители: действует против своей природы"),
  fall: t3("ამაღლების საპირისპირო ნიშანში: წოდებიდან დაშვებული", "in the sign opposite its exaltation: lowered from its rank", "в знаке напротив экзальтации: лишён своего положения"),
  peregrine: t3("ღირსების გარეშე: სტუმარი უცხო სახლში", "without dignity: a guest in a stranger's house", "без достоинств: гость в чужом доме"),
};

/** Synthesis §V.3 — relation to the Sun. */
export const SOLAR_PHASE_TEXT: Record<string, T3> = {
  cazimi: t3("კაზიმი (მზის გულში, < 16′): სრული ძალა", "cazimi (in the heart of the Sun, < 16′): full strength", "казими (в сердце Солнца, < 16′): полная сила"),
  combust: t3("დამწვარი: ძალას მოკლებული", "combust: deprived of strength", "сожжена: лишена силы"),
  "under-beams": t3("სხივქვეშ: „ციხეშია“", "under the beams: “in prison”", "под лучами: «в темнице»"),
  free: t3("მზისგან თავისუფალი", "free of the Sun", "свободна от Солнца"),
};
