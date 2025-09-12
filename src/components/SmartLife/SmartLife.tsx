import React from "react";
import styles from "../RealmeCSeries/RealmeCSeries.module.css";
import { ButtonComponent } from "../Button/Button";
import { MiniBanner } from "../MiniBanner/MiniBanner";

export const SmartLife = () => {
  return (
    <section>
      <div className={styles.paddingItem}>
        <div className={styles.CenterElement}>
          <p className={styles.centerTagP}>Smart Life</p>
          <p className={styles.undercenterTagP}>Dear to Leap</p>
          <ButtonComponent
            text="View all types"
            colorBtn="primary"
            sx={{
              marginTop: 2,
              fontSize: 14,
              fontWeight: 600,
              width: 140,
              height: 41,
              borderRadius: 3,
              backgroundColor: "black",
              color: "white",
              "&:hover": {
                backgroundColor: "#333333",
              },
            }}
          />
        </div>
        <div className={styles.Banners}>
          <img className={styles.banner} src="./banner2.svg" alt="" />
          <MiniBanner
            img="./productimage3.svg"
            textMain="Realme Ca"
            underTextMain="Perlindungan Maksimal"
            price="Rp 699.000"
            buttonColor="#FFCA00"
            buttonText="Chek specs"
            colorButtonText="black"
          />

          <MiniBanner
            img="./productimage4.svg"
            textMain="Realme Ha"
            underTextMain="Mengeringkan dengan Cepat"
            price="Rp 299.000"
            buttonColor="#FFCA00"
            buttonText="Chek specs"
            colorButtonText="black"
          />
        </div>
      </div>
      <div className={styles.marginBottom}></div>
    </section>
  );
};
