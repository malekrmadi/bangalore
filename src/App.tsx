import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import Menu from "./pages/Menu";
import Galerie from "./pages/Galerie";
import Ateliers from "./pages/Ateliers";
import Contact from "./pages/Contact";
import Avis from "./pages/Avis";
import Privatisation from "./pages/Privatisation";
import Mentions from "./pages/Mentions";
import Confidentialite from "./pages/Confidentialite";
import "./styles/theme.css";
import "./styles/global.css";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/galerie" element={<Galerie />} />
          <Route path="/ateliers" element={<Ateliers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/avis" element={<Avis />} />
          <Route path="/privatisation" element={<Privatisation />} />
          <Route path="/mentions-legales" element={<Mentions />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
