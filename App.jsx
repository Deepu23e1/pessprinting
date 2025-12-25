import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import MegaMenu from "./MegaMenu";
import HurryNow from "./HurryNow";
import HeroSection from "./HeroSection";
import CardGrid from "./CardGrid";
import Category from "./Category";
import SubProductField from "./SubProductField";
import ProductDetailPage from "./ProductDetailPage";

import "./layout.css";
import "./Navbar.css";
import "./megaMenu.css";
import "./cards.css";
import "./hurryNow.css";
import "./hero.css";
import "./sidebar.css";

const data = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
    delivery: "Standard",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1523958203904-cdcb402031fd",
    delivery: "Express",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
    delivery: "Standard",
  },
];

function HomePage() {
  return (
    <div className="app-wrapper">
      {/* <Navbar />
      <MegaMenu />
      <HurryNow />
      <HeroSection /> */}
      <SubProductField />
      {/* <Category /> */}
      <div className="main-layout">
        <aside className="sidebar">
          <h4>Filters</h4>
          <select>
            <option>All Delivery</option>
          </select>
          <select>
            <option>Orientation</option>
          </select>
        </aside>

        <main className="content-area">
          <CardGrid templates={data} />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/category" element={<Category />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
    </Routes>
  );
}
