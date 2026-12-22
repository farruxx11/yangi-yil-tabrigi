import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Countdown, { getNewYearTarget } from "../components/Countdown.jsx";

const KEY = "tabrik_rahmat";

function readSaved() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}
function save(v) {
  try {
    if (v) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
    /* brauzer saqlashga ruxsat bermasa, e'tibor bermaymiz */
  }
}

export default function Home() {
  const target = useMemo(() => getNewYearTarget(), []);
  // Rahmat bosilgan bo'lsa, sahifa yangilanganda tabrik qayta chiqmaydi
  const [seen, setSeen] = useState(readSaved);
  const [justThanked, setJustThanked] = useState(false);

  function thank() {
    save(true);
    setJustThanked(true);
  }
  function showAgain() {
    save(false);
    setSeen(false);
    setJustThanked(false);
  }

  return (
    <section className="hero">
      <h1 className="year">{target.getFullYear()}</h1>

      {seen ? (
        <>
          <p className="welcome">Yana xush kelibsiz!</p>
          <button className="link-btn" onClick={showAgain}>Tabrikni qayta ko'rish</button>
        </>
      ) : (
        <>
          <h2 className="greet">Kelayotgan yangi yil bilan tabriklayman!</h2>
          <p className="lead">
            Yangi yil sizga sog'lik, baxt va quvonch olib kelsin. Orzularingiz
            ushalsin, uyingizdan baraka arimasin.
          </p>
          {justThanked ? (
            <p className="thanks" role="status">
              Sizga ham katta rahmat, yaxshi bayram! 🎄
            </p>
          ) : (
            <button className="btn" onClick={thank}>Rahmat</button>
          )}
        </>
      )}

      <p className="until">Yangi yilgacha qoldi:</p>
      <Countdown target={target} />

      <div className="cta-row">
        <Link className="cta" to="/yaqinlarga-tabrik">Yaqinimga tabrik yo'llash</Link>
      </div>
    </section>
  );
}
