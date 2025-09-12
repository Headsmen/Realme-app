import React from "react";
import Header from "../Header/Header";
import "../../App.css";
import { Footer } from "../footer/footer";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />
      <main>
        <section className="main-wrapper">{children}</section>
      </main>
      <Footer />
    </>
  );
};

export default Layout;
