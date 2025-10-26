import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Tokenomics from "./pages/Tokenomics";
import Ecosystem from "./pages/Ecosystem";
import Claim from "./pages/Claim";
import Docs from "./pages/Docs";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/tokenomics" element={<Tokenomics />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/claim" element={<Claim />} />
          <Route path="/docs" element={<Docs />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
