import React from "react";
import styles from "../RealmeCSeries/RealmeCSeries.module.css";
import { ButtonComponent } from "../Button/Button";
import { MiniBanner } from "../MiniBanner/MiniBanner";

export const AudioWearable = () => {
  return (
    <section>
      <div className={styles.paddingItem}>
        <div className={styles.CenterElement}>
          <p className={styles.centerTagP}>Audio & Wearable</p>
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
          <img className={styles.banner} src="./banner1.svg" alt="" />
          <MiniBanner
            img="./productimage.svg"
            textMain="Realme Pad"
            underTextMain="Peningkat Kinerja Kuat"
            price="Rp 2.399.000"
            buttonColor="#FFCA00"
            buttonText="Chek specs"
            colorButtonText="black"
          />

          <MiniBanner
            img="./productimage2.svg"
            textMain="Realme Bu"
            underTextMain="Kebebasan Musik Tanpa Batas"
            price="Rp 299.000"
            buttonColor="#FFCA00"
            buttonText="Chek specs"
            colorButtonText="black"
          />
        </div>
      </div>
    </section>
  );
};
