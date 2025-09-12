import React from "react";
import styles from "./BlockFooterTXT.module.css";
import { ButtonComponent } from "../Button/Button";

interface Props {
    textMain: string
    textDescription: String
}

export const BlockFooter = ({textMain, textDescription}: Props) => {
  return ( 
    <div className={styles.paddingItem}>
      <div className={styles.BlockFooter}>
        <div className={styles.miniBlockText}>
        <p className={styles.textMain}>{textDescription}</p>
        <p className={styles.textDescription}>{textMain}</p>
        </div>
      </div>
    </div>
  )}