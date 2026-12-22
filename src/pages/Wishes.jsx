import { Link } from "react-router-dom";

const wishes = [
  "Yangi yilda sog'lik yor bo'lsin.",
  "Oilangizda tinchlik va mehr hukm sursin.",
  "Boshlagan ishlaringiz yaxshi natija bersin.",
  "Ko'zlagan maqsadlaringizga yeting.",
  "Dasturxoningiz to'kin, qalbingiz xotirjam bo'lsin.",
];

export default function Wishes() {
  return (
    <section className="page">
      <h1 className="title">Yangi yil tilaklari</h1>
      <ul className="wishes">
        {wishes.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
      <Link className="more" to="/">Orqaga qaytish</Link>
    </section>
  );
}
