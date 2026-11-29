/**
 * Built-in birthplace list for the place autocomplete (no external geocoding service, no cost, no data
 * leaves the site). Coordinates: city centres, decimal degrees (east/north positive). Time zones: IANA
 * (historical offsets, e.g. Soviet-era Georgian time, come from the platform tz database).
 * A larger offline dataset (e.g. GeoNames cities15000, CC BY 4.0) can replace this list later.
 */
export interface Place { id: string; ka: string; en: string; ru: string; lat: number; lon: number; tz: string }

export const PLACES: Place[] = [
  // Georgia
  { id: "tbilisi", ka: "თბილისი", en: "Tbilisi", ru: "Тбилиси", lat: 41.7151, lon: 44.8271, tz: "Asia/Tbilisi" },
  { id: "kutaisi", ka: "ქუთაისი", en: "Kutaisi", ru: "Кутаиси", lat: 42.2679, lon: 42.6946, tz: "Asia/Tbilisi" },
  { id: "batumi", ka: "ბათუმი", en: "Batumi", ru: "Батуми", lat: 41.6168, lon: 41.6367, tz: "Asia/Tbilisi" },
  { id: "rustavi", ka: "რუსთავი", en: "Rustavi", ru: "Рустави", lat: 41.5495, lon: 44.9932, tz: "Asia/Tbilisi" },
  { id: "zugdidi", ka: "ზუგდიდი", en: "Zugdidi", ru: "Зугдиди", lat: 42.5088, lon: 41.8709, tz: "Asia/Tbilisi" },
  { id: "gori", ka: "გორი", en: "Gori", ru: "Гори", lat: 41.9842, lon: 44.1158, tz: "Asia/Tbilisi" },
  { id: "poti", ka: "ფოთი", en: "Poti", ru: "Поти", lat: 42.1462, lon: 41.6719, tz: "Asia/Tbilisi" },
  { id: "telavi", ka: "თელავი", en: "Telavi", ru: "Телави", lat: 41.9198, lon: 45.4731, tz: "Asia/Tbilisi" },
  { id: "samtredia", ka: "სამტრედია", en: "Samtredia", ru: "Самтредиа", lat: 42.1537, lon: 42.3352, tz: "Asia/Tbilisi" },
  { id: "khashuri", ka: "ხაშური", en: "Khashuri", ru: "Хашури", lat: 41.9946, lon: 43.5992, tz: "Asia/Tbilisi" },
  { id: "senaki", ka: "სენაკი", en: "Senaki", ru: "Сенаки", lat: 42.2704, lon: 42.0675, tz: "Asia/Tbilisi" },
  { id: "zestaponi", ka: "ზესტაფონი", en: "Zestaponi", ru: "Зестафони", lat: 42.1100, lon: 43.0400, tz: "Asia/Tbilisi" },
  { id: "marneuli", ka: "მარნეული", en: "Marneuli", ru: "Марнеули", lat: 41.4757, lon: 44.8086, tz: "Asia/Tbilisi" },
  { id: "akhaltsikhe", ka: "ახალციხე", en: "Akhaltsikhe", ru: "Ахалцихе", lat: 41.6390, lon: 42.9826, tz: "Asia/Tbilisi" },
  { id: "ozurgeti", ka: "ოზურგეთი", en: "Ozurgeti", ru: "Озургети", lat: 41.9244, lon: 42.0068, tz: "Asia/Tbilisi" },
  { id: "kobuleti", ka: "ქობულეთი", en: "Kobuleti", ru: "Кобулети", lat: 41.8214, lon: 41.7792, tz: "Asia/Tbilisi" },
  { id: "chiatura", ka: "ჭიათურა", en: "Chiatura", ru: "Чиатура", lat: 42.2900, lon: 43.2833, tz: "Asia/Tbilisi" },
  { id: "tkibuli", ka: "ტყიბული", en: "Tkibuli", ru: "Ткибули", lat: 42.3503, lon: 42.9983, tz: "Asia/Tbilisi" },
  { id: "mtskheta", ka: "მცხეთა", en: "Mtskheta", ru: "Мцхета", lat: 41.8411, lon: 44.7188, tz: "Asia/Tbilisi" },
  { id: "sighnaghi", ka: "სიღნაღი", en: "Sighnaghi", ru: "Сигнахи", lat: 41.6197, lon: 45.9222, tz: "Asia/Tbilisi" },
  { id: "borjomi", ka: "ბორჯომი", en: "Borjomi", ru: "Боржоми", lat: 41.8394, lon: 43.3792, tz: "Asia/Tbilisi" },
  { id: "sukhumi", ka: "სოხუმი", en: "Sukhumi", ru: "Сухуми", lat: 43.0015, lon: 41.0234, tz: "Asia/Tbilisi" },
  { id: "tskhinvali", ka: "ცხინვალი", en: "Tskhinvali", ru: "Цхинвали", lat: 42.2276, lon: 43.9686, tz: "Asia/Tbilisi" },
  // Neighbours and diaspora
  { id: "yerevan", ka: "ერევანი", en: "Yerevan", ru: "Ереван", lat: 40.1792, lon: 44.4991, tz: "Asia/Yerevan" },
  { id: "baku", ka: "ბაქო", en: "Baku", ru: "Баку", lat: 40.4093, lon: 49.8671, tz: "Asia/Baku" },
  { id: "istanbul", ka: "სტამბოლი", en: "Istanbul", ru: "Стамбул", lat: 41.0082, lon: 28.9784, tz: "Europe/Istanbul" },
  { id: "ankara", ka: "ანკარა", en: "Ankara", ru: "Анкара", lat: 39.9334, lon: 32.8597, tz: "Europe/Istanbul" },
  { id: "moscow", ka: "მოსკოვი", en: "Moscow", ru: "Москва", lat: 55.7558, lon: 37.6173, tz: "Europe/Moscow" },
  { id: "saint-petersburg", ka: "სანქტ-პეტერბურგი", en: "Saint Petersburg", ru: "Санкт-Петербург", lat: 59.9343, lon: 30.3351, tz: "Europe/Moscow" },
  { id: "sochi", ka: "სოჭი", en: "Sochi", ru: "Сочи", lat: 43.6028, lon: 39.7342, tz: "Europe/Moscow" },
  { id: "vladikavkaz", ka: "ვლადიკავკაზი", en: "Vladikavkaz", ru: "Владикавказ", lat: 43.0205, lon: 44.6819, tz: "Europe/Moscow" },
  { id: "kyiv", ka: "კიევი", en: "Kyiv", ru: "Киев", lat: 50.4501, lon: 30.5234, tz: "Europe/Kyiv" },
  { id: "minsk", ka: "მინსკი", en: "Minsk", ru: "Минск", lat: 53.9006, lon: 27.5590, tz: "Europe/Minsk" },
  { id: "athens", ka: "ათენი", en: "Athens", ru: "Афины", lat: 37.9838, lon: 23.7275, tz: "Europe/Athens" },
  { id: "rome", ka: "რომი", en: "Rome", ru: "Рим", lat: 41.9028, lon: 12.4964, tz: "Europe/Rome" },
  { id: "berlin", ka: "ბერლინი", en: "Berlin", ru: "Берлин", lat: 52.5200, lon: 13.4050, tz: "Europe/Berlin" },
  { id: "paris", ka: "პარიზი", en: "Paris", ru: "Париж", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris" },
  { id: "madrid", ka: "მადრიდი", en: "Madrid", ru: "Мадрид", lat: 40.4168, lon: -3.7038, tz: "Europe/Madrid" },
  { id: "london", ka: "ლონდონი", en: "London", ru: "Лондон", lat: 51.5074, lon: -0.1278, tz: "Europe/London" },
  { id: "warsaw", ka: "ვარშავა", en: "Warsaw", ru: "Варшава", lat: 52.2297, lon: 21.0122, tz: "Europe/Warsaw" },
  { id: "tel-aviv", ka: "თელ-ავივი", en: "Tel Aviv", ru: "Тель-Авив", lat: 32.0853, lon: 34.7818, tz: "Asia/Jerusalem" },
  { id: "dubai", ka: "დუბაი", en: "Dubai", ru: "Дубай", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai" },
  { id: "new-york", ka: "ნიუ-იორკი", en: "New York", ru: "Нью-Йорк", lat: 40.7128, lon: -74.0060, tz: "America/New_York" },
  { id: "los-angeles", ka: "ლოს-ანჯელესი", en: "Los Angeles", ru: "Лос-Анджелес", lat: 34.0522, lon: -118.2437, tz: "America/Los_Angeles" },
  { id: "toronto", ka: "ტორონტო", en: "Toronto", ru: "Торонто", lat: 43.6532, lon: -79.3832, tz: "America/Toronto" },
];
