import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import HeroSection from "./components/HeroSection";
import RevealRectSection from "./components/RevealRectSection";
import NavSection from "./components/NavSection";
import Shop from "./components/Shop";
import Cart from "./components/cart";
import "../src/app.css";

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="appShell">
      <main className="appMain">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <RevealRectSection />
              </>
            }
          />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      <NavSection />
    </div>
  );
}

