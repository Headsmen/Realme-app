import React from "react";
import styles from "./MiniBanner.module.css";
import { ButtonComponent } from "../Button/Button";

interface IProps {
    img: string;
    textMain: string;
    underTextMain: string;
    price: string;
    buttonColor?: string; 
    buttonText: string;
    colorButtonText: string;
}

export const MiniBanner = ({ 
    img, 
    textMain, 
    underTextMain, 
    price, 
    buttonColor, 
    buttonText,
    colorButtonText
}: IProps) => {
  return (
    <div className={styles.container}>
        <img className={styles.imgSize} src={img} alt="" />
        <p className={styles.textMain}>{textMain}</p>
        <p className={styles.underTextMain}>{underTextMain}</p>
        <p className={styles.price}>{price}</p>
        <ButtonComponent 
          text={buttonText} 
          colorBtn="primary"
          sx={{
            backgroundColor: buttonColor,
            color: colorButtonText
          }}
        />
    </div>
  );
};