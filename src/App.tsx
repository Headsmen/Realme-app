import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import { Routes, Route, Link } from "react-router-dom";
import RealmePresentation from "./components/RealmePresentation/RealmePresentation";
import { ButtonComponent } from "./components/Button/Button";
import {GadgetAccessories} from "./components/GadgetAccessories/GadgetAccessories"


function App() {
  return (
    <main className="main-wrapper">
      <Header />
      <RealmePresentation />
      <section className="section-body">
        <GadgetAccessories></GadgetAccessories>
      </section>
    </main>

  );
}

export default App;
