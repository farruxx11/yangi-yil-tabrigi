import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page">
      <h1 className="title">Sahifa topilmadi</h1>
      <p className="lead">Bunday sahifa yo'q. Bosh sahifaga qayting.</p>
      <Link className="more" to="/">Bosh sahifa</Link>
    </section>
  );
}
