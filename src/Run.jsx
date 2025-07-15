import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header/Header";
import App from "./App";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import { setSkin } from "./App";
import { MidnightSkin } from "./assets/MidnightSkin";

const Run = () => {
  useEffect(() => {
    // Set the default skin when the app loads
    setSkin(MidnightSkin);
  });

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/play" replace />} />
        <Route path="/play" element={<App />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </Router>
  );
};

export default Run;
