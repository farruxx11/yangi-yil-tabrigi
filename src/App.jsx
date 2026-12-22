import { Routes, Route, NavLink } from "react-router-dom";
import Background from "./components/Background.jsx";
import Snow from "./components/Snow.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Wishes from "./pages/Wishes.jsx";
import SendGreeting from "./pages/SendGreeting.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app">
      <Background />
      <Snow />
      <header className="nav">
        <NavLink to="/" end>Bosh sahifa</NavLink>
        <NavLink to="/tilaklar">Tilaklar</NavLink>
        <NavLink to="/yaqinlarga-tabrik">Yaqinimga tabrik</NavLink>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tilaklar" element={<Wishes />} />
          <Route path="/yaqinlarga-tabrik" element={<SendGreeting />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
