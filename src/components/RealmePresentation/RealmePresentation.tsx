import React from "react";
import styles from "./RealmePresentation.module.css";
import { ButtonComponent } from "../Button/Button";

function RealmePresentation() {
  return (
    <section>
      <div className={styles.backgroundImg}>
        <div className={styles.position}>
          <div className={styles.marginTopText}>
            <h1 className={styles.textName}>Realme 10 Pro+ 5G </h1>
            <p className={styles.textDescrioption}>Curved Display, New Vision</p>
            <p className={styles.textHaracters}>
              120Hz Curved Vision display | 108MP Pro light Camera
            </p>

            <p className={styles.price}>Rp 5.999.000</p>
              <div className={styles.BtnFlex}>
                  <ButtonComponent
                      text="Check specs"
                      colorBtn="primary"
                      sx={{
                      
                      marginTop:2,
                      fontSize:14,
                      fontWeight: 600,
                      width: 127,
                      height:45,
                      borderRadius: 3,
                      backgroundColor: "black",
                      color: "white",
                      "&:hover": {
                          backgroundColor: "#333333",
                      },
                      }}
                  />
                  <ButtonComponent
                      text="Check specs"
                      colorBtn="primary"
                      sx={{
                      marginLeft:2 ,
                      marginTop:2,
                      fontSize:14,
                      fontWeight: 600,
                      width: 127,
                      height:45,
                      borderRadius: 3,
                      backgroundColor: "#FFCA00",
                      color: "black",
                      "&:hover": {
                          backgroundColor: "#333333",
                      },
                      }}
                  />
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}

export default RealmePresentation;
