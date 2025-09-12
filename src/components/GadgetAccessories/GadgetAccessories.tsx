import React from "react";
import styles from "./GadgetAccessories.module.css";


export const GadgetAccessories = () => {
  return (
    <section className={styles.paddingItem}>
        
            <div className={styles.blockPhone}>
                <img src="./categoryimage1.svg" alt="" />
                <p className={styles.pItem}>Smartphones</p>
            </div>
            <div className={styles.blockPhone}>
                <img src="./cateogoryimage2.svg" alt="" />
                <p className={styles.pItem}>TV</p>
            </div>
            <div className={styles.blockPhone}>
                <img src="./cateogoryimage3.svg" alt="" />
                <p className={styles.pItem}>Laptop</p>
            </div>
            <div className={styles.blockPhone}>
                <img src="./categoryimage4.svg" alt="" />
                <p className={styles.pItem}>Accessories</p>
            </div>

    </section>
) 

}

