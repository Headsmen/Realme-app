import React from "react";
import "../App.css";
import Header from "../components/Header/Header";
import RealmePresentation from "../components/RealmePresentation/RealmePresentation";
import { AudioWearable } from "../components/Audio & Wearable/Audio&Wearable";
import { Footer } from "../components/footer/footer";
import { GadgetAccessories } from "../components/GadgetAccessories/GadgetAccessories";
import { RealmeCSeries } from "../components/RealmeCSeries/RealmeCSeries";
import { SmartLife } from "../components/SmartLife/SmartLife";

export const MainPage = () => {
  return (
    <>
      <RealmePresentation />
      <GadgetAccessories />
      <RealmeCSeries />
      <AudioWearable />
      <SmartLife />
    </>
  );
};

export default MainPage;
