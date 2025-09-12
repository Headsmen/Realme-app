import React from "react";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.headerWrapper}>
      <section className={styles.logContentLogoContainer}>
        <div className={styles.logContainer}>
          <img src="./logo.svg" alt="" className="logo" />
        </div>

        <nav className={styles.navContainer}>
          <ul className={styles.navListContainer}>
            <li className={styles.containerItem}>Smartphone</li>
            <li className={styles.containerItem}>TV</li>
            <li className={styles.containerItem}>Laptop</li>
            <li className={styles.containerItem}>Aksesoris</li>
          </ul>
        </nav>
      </section>
      <section className={styles.imgContainer}>
        <img className={styles.containerImg} src="/public/iconsearch.svg" alt="" />
        <img className={styles.containerImg} src="/public/iconcart.svg" alt="" />
        <img className={styles.containerImg} src="/public/iconuser.png" alt="" />
      </section>
    </header>
  );
};
//
export default Header;
