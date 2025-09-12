import React from "react";
import styles from "./RealmeCSeries.module.css";
import { ButtonComponent } from "../Button/Button";
import { MiniBanner } from "../MiniBanner/MiniBanner";

export const RealmeCSeries = () => {
  return (
    <section >

      <div className={styles.paddingItem}>

        <div className={styles.CenterElement}>
          <p className={styles.centerTagP}>Realme C Series</p>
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
          <img className={styles.banner} src="./banner.svg" alt="" />
          <MiniBanner
            img="./productimages.svg"
            textMain="Realme C33"
            underTextMain="50MP Sejutaan Terjangkau"
            price="Rp 1.599.000"
            buttonColor="#FFCA00"
            buttonText="Chek specs"
            colorButtonText="black"
          />

          <MiniBanner
            img="./productimage1.svg"
            textMain="Realme C55"
            underTextMain="64MP Kamera Juara"
            price="Rp 2.499.000"
            buttonColor="#FFCA00"
            buttonText="Chek specs"
            colorButtonText="black"
          />
        </div>
      </div>
    </section>
  );
};
