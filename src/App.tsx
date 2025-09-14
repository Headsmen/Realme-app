import { useState } from "react";
import "./App.css";
import { Router, Routes, Route } from "react-router-dom";
import { MainPage } from "../src/pages/MainPage";
import LayoutPageDetails from "./components/LayoutPageDetails/LayoutPageDetails";
import Layout from "./components/Layouts/Layout";
import { Buskets } from "./components/Buskets/Buskets";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<MainPage />} />
        {/* <Route path="*" element={<NotFound />} /> */}
        <Route path="/phoneDetail/:id" element={<LayoutPageDetails />} />
        <Route path="/busket" element={<Buskets/>}/>
      </Routes>
    </Layout>
  );
}

export default App;
