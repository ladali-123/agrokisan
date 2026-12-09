
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Header from "./components/Header";
import Vision from "./components/Vision";
import Footer from "./components/Footer";
import Support from "./components/Support";
import Value from "./components/Value";
import Serve from "./components/Serve";
import About from "./components/About";
import Contact from "./components/Contact";
import Founder from "./components/Founder";
import Brand from "./components/Brand";
import Harvest from "./components/Harvest";
import Farming from "./components/Farming";

const HomePage = () => (
  <>
    <Home />
    <Header />
    <Vision />
    <Value />
    <Serve />
    <Support />
    <Founder />
  </>
);

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Company */}
        <Route path="/about" element={<About />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Brand */}
        <Route path="/brand" element={<Brand />} />

        {/* Post Harvest Value Chain */}
        <Route
          path="/solutions/post-harvest-value-chain"
          element={<Harvest />}
        />

        {/* Precision Farming Solutions */}
        <Route
          path="/solutions/precision-farming"
          element={<Farming />}
        />

        {/* Redirect unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
