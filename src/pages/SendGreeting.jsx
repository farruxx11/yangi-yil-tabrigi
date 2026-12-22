import { useEffect, useMemo, useState } from "react";
import { getNewYearTarget } from "../components/Countdown.jsx";

// Har bir kimga: standart murojaat va tabrik matnlari
const PEOPLE = [
  {
    id: "ota", label: "Otam", ism: "Aziz otajon",
    texts: [
      (n, y) => `${n}, ${y}-yil bilan chin dildan tabriklayman! Sizga mustahkam sog'lik, uzoq umr va xotirjamlik tilayman. Doim tog'dek suyanchimiz bo'lib turing.`,
      (n, y) => `${n}, yangi ${y}-yil muborak bo'lsin! Mehnatlaringiz ro'shnolik bilan qaytsin, uyimizda tinchlik va baraka bo'lsin. Sizdek otam borligidan faxrlanaman.`,
    ],
  },
  {
    id: "ona", label: "Onam", ism: "Mehribon onajon",
    texts: [
      (n, y) => `${n}, yangi ${y}-yil bilan tabriklayman! Sizga sog'lik, baxt va quvonch tilayman. Mehringiz bilan har doim yashayman, ko'p yashang.`,
      (n, y) => `${n}, ${y}-yil sizga omad va xotirjamlik olib kelsin! Dasturxoningiz to'kin, ko'nglingiz yorug' bo'lsin. Sizni juda yaxshi ko'raman.`,
    ],
  },
  {
    id: "dost", label: "Do'stim", ism: "Do'stim",
    texts: [
      (n, y) => `${n}, yangi ${y}-yil muborak! Yangi yilda barcha orzularing ushalsin, ishlaring yurishib ketsin. Do'stligimiz ham mustahkam bo'lsin!`,
      (n, y) => `${n}, ${y}-yil bilan! Kulgi, omad va sog'lik doim yoning bo'lsin. Yangi yilda ko'proq ko'rishaylik!`,
      (n, y) => `${n}, tabriklayman! ${y}-yilda yangi marralar, yangi g'alabalar tilayman. Yaxshi bayram qil!`,
    ],
  },
  {
    id: "aka", label: "Akam / ukam", ism: "Akajon",
    texts: [
      (n, y) => `${n}, ${y}-yil bilan tabriklayman! Sog'lik, omad va yutuqlar yor bo'lsin. Doim yonimda bo'lganingiz uchun rahmat.`,
      (n, y) => `${n}, yangi yil muborak! Qo'ling ko'p ishga yetsin, ko'zlagan maqsadlaringga erish. ${y}-yil senga omad olib kelsin!`,
    ],
  },
  {
    id: "opa", label: "Opam / singlim", ism: "Opajon",
    texts: [
      (n, y) => `${n}, ${y}-yil bilan chin dildan tabriklayman! Hayotingiz go'zal, ko'nglingiz yorug' bo'lsin. Sizni juda yaxshi ko'raman.`,
      (n, y) => `${n}, yangi yil muborak! Sog'lik, baxt va omad doim hamroh bo'lsin. ${y}-yilda orzularingiz ushalsin!`,
    ],
  },
  {
    id: "ustoz", label: "Ustozim", ism: "Hurmatli ustoz",
    texts: [
      (n, y) => `${n}, ${y}-yil bilan sizni tabriklayman! Bergan ilmingiz va tarbiyangiz uchun chuqur minnatdorman. Sizga sog'lik, baxt va ishlarda muvaffaqiyat tilayman.`,
    ],
  },
  {
    id: "hamkasb", label: "Hamkasbim", ism: "Hurmatli hamkasb",
    texts: [
      (n, y) => `${n}, yangi ${y}-yil bilan tabriklayman! Yangi yilda ishlarimiz yurishsin, jamoamiz yanada mustahkam bo'lsin. Sizga sog'lik va omad tilayman.`,
    ],
  },
  {
    id: "qarindosh", label: "Qarindoshim", ism: "Aziz qarindoshim",
    texts: [
      (n, y) => `${n}, ${y}-yil muborak bo'lsin! Oilangizga tinchlik, sog'lik va baraka tilayman. Bayramda dasturxonimiz birga bo'lsin.`,
    ],
  },
];

export default function SendGreeting() {
  const year = useMemo(() => getNewYearTarget().getFullYear(), []);
  const [personId, setPersonId] = useState("ota");
  const [idx, setIdx] = useState(0);
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  const person = PEOPLE.find((p) => p.id === personId);

  // Tanlov o'zgarganda matn qaytadan tuziladi
  useEffect(() => {
    const make = person.texts[idx % person.texts.length];
    const sign = from.trim() ? `\n\n— ${from.trim()}` : "";
    setText(make(name.trim() || person.ism, year) + sign);
  }, [person, idx, name, from, year]);

  function choosePerson(id) {
    setPersonId(id);
    setIdx(0);
    setStatus("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setStatus("Nusxalandi ✓");
    setTimeout(() => setStatus(""), 2500);
  }

  const enc = encodeURIComponent(text);
  const siteUrl = window.location.origin + window.location.pathname;
  const telegram = `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${enc}`;
  const whatsapp = `https://wa.me/?text=${enc}`;
  const sms = `sms:?body=${enc}`;
  const canShare = typeof navigator !== "undefined" && !!navigator.share;

  return (
    <section className="page send">
      <h1 className="title">Yaqinimga tabrik yo'llash</h1>
      <p className="lead">Kimga yozmoqchisiz? Tanlang, matnni o'zgartiring, nusxa oling yoki yuboring.</p>

      <div className="chips" role="group" aria-label="Kimga">
        {PEOPLE.map((p) => (
          <button
            key={p.id}
            className={`chip ${p.id === personId ? "on" : ""}`}
            aria-pressed={p.id === personId}
            onClick={() => choosePerson(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="fields">
        <label>
          Uning ismi (ixtiyoriy)
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={person.ism} />
        </label>
        <label>
          Sizning ismingiz (ixtiyoriy)
          <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Masalan: Farrux" />
        </label>
      </div>

      <label className="area">
        Tabrik matni
        <textarea rows="7" value={text} onChange={(e) => setText(e.target.value)} />
      </label>

      <div className="actions">
        {person.texts.length > 1 && (
          <button className="ghost" onClick={() => setIdx((i) => i + 1)}>Boshqa matn</button>
        )}
        <button className="btn small" onClick={copy}>Nusxa olish</button>
        {canShare && (
          <button className="ghost" onClick={() => navigator.share({ text }).catch(() => {})}>
            Ulashish
          </button>
        )}
        <a className="ghost" href={telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a className="ghost" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className="ghost" href={sms}>SMS</a>
      </div>
      <p className="status" role="status">{status}</p>
    </section>
  );
}
