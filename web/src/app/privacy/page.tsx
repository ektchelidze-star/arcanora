"use client";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/lib/i18n";

/** Standard privacy policy (owner 2026-11-29: plain, standard, not over-strict). Contact address to be set by the owner. */
type S = { h: string; p: string[] };
const UPDATED = "2026-11-30";

const TEXT: Record<Lang, { title: string; lead: string; updated: string; sections: S[] }> = {
  en: {
    title: "Privacy Policy",
    lead: "This policy explains what information ARCANORA (arcanora.com) collects, why, and what choices you have.",
    updated: "Last updated",
    sections: [
      { h: "1. Information we collect", p: [
        "Account details: your email address and name, or the basic profile shared by Google or Facebook when you sign in with them. Passwords are stored only in hashed form.",
        "Birth data you enter: date, time and place of birth, and optionally a name. Guests' data is used only to calculate the chart and is not saved.",
        "AI readings you request are kept in your account history automatically (with the details they were based on, such as birth data or your question), so you can return to them; you can delete any reading at any time. Also your saved birth profiles and site preferences (language, theme).",
        "Coffee-cup photos are used only for the reading you request and are not kept afterwards.",
      ] },
      { h: "2. How we use it", p: [
        "To calculate charts, numbers and spreads, to produce readings, to keep your account and saved items, and to keep the site secure and working.",
        "We do not sell your personal data and we do not use it for advertising.",
      ] },
      { h: "3. AI readings", p: [
        "When you ask for an AI reading, the data needed for that reading (for example chart positions or the cards you entered) is sent to our AI provider, Anthropic, to generate the text. It is not used to identify you.",
      ] },
      { h: "4. Cookies", p: [
        "We use only the cookies needed to keep you signed in and to remember your preferences. We do not use advertising or tracking cookies.",
        "On your first visit the site picks a language from your IP address (Georgia or elsewhere) and your browser language. The address is compared on our server with a public list of Georgian IP ranges; it is not stored or sent to anyone.",
      ] },
      { h: "5. Service providers", p: [
        "Data is stored with our hosting and database providers (for example Neon). Sign-in may go through Google or Facebook, under their own privacy policies. These providers process data only to provide their service to us.",
      ] },
      { h: "6. How long we keep data", p: [
        "Account data and saved items are kept while your account exists. When you delete your account, your profiles, readings and sessions are deleted.",
      ] },
      { h: "7. Your rights", p: [
        "You can view, change or delete your saved data at any time from your account page, including deleting the whole account. You may also contact us to ask for a copy of your data or for a correction.",
      ] },
      { h: "8. Children", p: ["The site is not intended for children under 16."] },
      { h: "9. Changes", p: ["We may update this policy. The date above shows the latest version."] },
      { h: "10. Contact", p: ["Questions about privacy, requests for a copy of your data or for deletion: write to us at"] },
    ],
  },
  ka: {
    title: "კონფიდენციალურობის პოლიტიკა",
    lead: "ეს პოლიტიკა განმარტავს, რა ინფორმაციას აგროვებს ARCANORA (arcanora.com), რა მიზნით და რა არჩევანი გაქვთ.",
    updated: "ბოლო განახლება",
    sections: [
      { h: "1. რა ინფორმაციას ვაგროვებთ", p: [
        "ანგარიშის მონაცემები: ელფოსტა და სახელი, ან ძირითადი პროფილი, რომელსაც Google ან Facebook გადმოგვცემს მათი საშუალებით შესვლისას. პაროლები მხოლოდ დაშიფრული (ჰეშირებული) სახით ინახება.",
        "თქვენ მიერ შეყვანილი დაბადების მონაცემები: თარიღი, დრო, ადგილი და სურვილისამებრ სახელი. სტუმრის მონაცემები მხოლოდ რუკის გამოსათვლელად გამოიყენება და არ ინახება.",
        "თქვენ მიერ მოთხოვნილი AI წაკითხვები ავტომატურად ინახება თქვენი ანგარიშის ისტორიაში (იმ მონაცემებთან ერთად, რომლებსაც ეყრდნობა — მაგ. დაბადების მონაცემები ან კითხვა), რომ მათთან დაბრუნება შეძლოთ; ნებისმიერი წაკითხვის წაშლა ნებისმიერ დროს შეგიძლიათ. ასევე შენახული დაბადების პროფილები და საიტის პარამეტრები (ენა, თემა).",
        "ყავის ფინჯნის ფოტოები მხოლოდ მოთხოვნილი წაკითხვისთვის გამოიყენება და შემდეგ არ ინახება.",
      ] },
      { h: "2. როგორ ვიყენებთ", p: [
        "რუკების, რიცხვებისა და გაშლების გამოსათვლელად, წაკითხვების მოსამზადებლად, თქვენი ანგარიშისა და შენახული მასალის შესანარჩუნებლად და საიტის უსაფრთხო მუშაობისთვის.",
        "თქვენს პერსონალურ მონაცემებს არ ვყიდით და სარეკლამოდ არ ვიყენებთ.",
      ] },
      { h: "3. AI წაკითხვები", p: [
        "AI წაკითხვის მოთხოვნისას, ამისთვის საჭირო მონაცემები (მაგ. რუკის პოზიციები ან თქვენ მიერ შეყვანილი კარტები) ტექსტის შესაქმნელად ეგზავნება ჩვენს AI პროვაიდერს, Anthropic-ს. ისინი თქვენი იდენტიფიკაციისთვის არ გამოიყენება.",
      ] },
      { h: "4. ქუქი-ფაილები", p: [
        "ვიყენებთ მხოლოდ იმ ქუქი-ფაილებს, რომლებიც საჭიროა სისტემაში დარჩენისა და პარამეტრების დასამახსოვრებლად. სარეკლამო ან თვალთვალის ქუქი-ფაილებს არ ვიყენებთ.",
        "პირველი ვიზიტისას საიტი ენას IP მისამართისა (საქართველო თუ სხვა ქვეყანა) და ბრაუზერის ენის მიხედვით ირჩევს. მისამართი ჩვენს სერვერზე საქართველოს IP მისამართების საჯარო სიას შედარდება; ის არ ინახება და არავის გადაეცემა.",
      ] },
      { h: "5. მომსახურების მიმწოდებლები", p: [
        "მონაცემები ინახება ჩვენი ჰოსტინგისა და მონაცემთა ბაზის მიმწოდებლებთან (მაგ. Neon). შესვლა შეიძლება მოხდეს Google-ის ან Facebook-ის მეშვეობით, მათივე კონფიდენციალურობის პოლიტიკის შესაბამისად. ეს მიმწოდებლები მონაცემებს მხოლოდ ჩვენთვის მომსახურების გასაწევად ამუშავებენ.",
      ] },
      { h: "6. შენახვის ვადა", p: [
        "ანგარიშის მონაცემები და შენახული მასალა ინახება, სანამ ანგარიში არსებობს. ანგარიშის წაშლისას იშლება თქვენი პროფილები, წაკითხვები და სესიები.",
      ] },
      { h: "7. თქვენი უფლებები", p: [
        "ნებისმიერ დროს შეგიძლიათ ნახოთ, შეცვალოთ ან წაშალოთ შენახული მონაცემები ანგარიშის გვერდიდან, მათ შორის მთლიანად წაშალოთ ანგარიში. ასევე შეგიძლიათ მოგვმართოთ მონაცემების ასლის ან შესწორების მოთხოვნით.",
      ] },
      { h: "8. ბავშვები", p: ["საიტი არ არის განკუთვნილი 16 წლამდე პირებისთვის."] },
      { h: "9. ცვლილებები", p: ["პოლიტიკა შეიძლება განახლდეს. ზემოთ მითითებული თარიღი ბოლო ვერსიას აჩვენებს."] },
      { h: "10. კონტაქტი", p: ["კონფიდენციალურობასთან დაკავშირებული კითხვებისთვის, მონაცემების ასლის ან წაშლის მოთხოვნით მოგვწერეთ:"] },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    lead: "Эта политика объясняет, какие данные собирает ARCANORA (arcanora.com), зачем, и какой у вас есть выбор.",
    updated: "Последнее обновление",
    sections: [
      { h: "1. Какие данные мы собираем", p: [
        "Данные аккаунта: адрес электронной почты и имя или базовый профиль, который передают Google или Facebook при входе через них. Пароли хранятся только в хешированном виде.",
        "Введённые вами данные рождения: дата, время и место рождения, по желанию — имя. Данные гостей используются только для расчёта карты и не сохраняются.",
        "Запрошенные вами ИИ-толкования автоматически сохраняются в истории вашего аккаунта (вместе с данными, на которых они основаны, — например, данными рождения или вопросом), чтобы к ним можно было вернуться; любое толкование можно удалить в любой момент. Также сохранённые профили рождения и настройки сайта (язык, тема).",
        "Фото кофейной чашки используются только для запрошенного толкования и после этого не хранятся.",
      ] },
      { h: "2. Как мы их используем", p: [
        "Для расчёта карт, чисел и раскладов, подготовки толкований, ведения аккаунта и сохранённых материалов, а также для безопасной работы сайта.",
        "Мы не продаём ваши персональные данные и не используем их для рекламы.",
      ] },
      { h: "3. ИИ-толкования", p: [
        "Когда вы запрашиваете ИИ-толкование, необходимые для него данные (например, положения карты или введённые вами карты Таро) передаются нашему поставщику ИИ, Anthropic, для создания текста. Они не используются для вашей идентификации.",
      ] },
      { h: "4. Файлы cookie", p: [
        "Мы используем только cookie, необходимые для входа в аккаунт и запоминания настроек. Рекламные и отслеживающие cookie не используются.",
        "При первом посещении сайт выбирает язык по IP-адресу (Грузия или другая страна) и языку браузера. Адрес сравнивается на нашем сервере с публичным списком грузинских IP-диапазонов; он не сохраняется и никому не передаётся.",
      ] },
      { h: "5. Поставщики услуг", p: [
        "Данные хранятся у наших поставщиков хостинга и базы данных (например, Neon). Вход может выполняться через Google или Facebook согласно их собственным политикам конфиденциальности. Эти поставщики обрабатывают данные только для оказания нам своих услуг.",
      ] },
      { h: "6. Срок хранения", p: [
        "Данные аккаунта и сохранённые материалы хранятся, пока существует аккаунт. При удалении аккаунта удаляются ваши профили, толкования и сессии.",
      ] },
      { h: "7. Ваши права", p: [
        "Вы можете в любой момент просмотреть, изменить или удалить сохранённые данные на странице аккаунта, в том числе удалить аккаунт полностью. Также можно обратиться к нам за копией данных или их исправлением.",
      ] },
      { h: "8. Дети", p: ["Сайт не предназначен для лиц младше 16 лет."] },
      { h: "9. Изменения", p: ["Политика может обновляться. Дата выше указывает последнюю версию."] },
      { h: "10. Контакты", p: ["По вопросам конфиденциальности, для получения копии или удаления данных пишите нам:"] },
    ],
  },
};

/** Privacy contact (audit 2026-11-30): set NEXT_PUBLIC_CONTACT_EMAIL; until then the fallback mailbox on the domain is shown. */
const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "privacy@arcanora.com";

export default function PrivacyPage() {
  const { lang } = useLang();
  const x = TEXT[lang];
  return (
    <article className="stack" style={{ maxWidth: "var(--measure)" }}>
      <header>
        <h1>{x.title}</h1>
        <p className="lead">{x.lead}</p>
        <p className="caption">{x.updated}: {UPDATED}</p>
      </header>
      {x.sections.map((s) => (
        <section key={s.h}>
          <h2 style={{ fontSize: "var(--fs-h4, 1.15rem)" }}>{s.h}</h2>
          {s.p.map((p, i) => <p key={i}>{p}{s.h.startsWith("10.") && <> <a href={`mailto:${CONTACT}`}>{CONTACT}</a></>}</p>)}
        </section>
      ))}
    </article>
  );
}
