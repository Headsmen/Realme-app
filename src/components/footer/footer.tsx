import React from "react";
import styles from "./footer.module.css";
import { ButtonComponent } from "../Button/Button";
import { BlockFooter } from "../BlockFooterTXT/BlockFooterTXT";

export const Footer = () => {
  const objData = [
    {
      textMain: "Gratis Ongkir",
      textDescription: "Setiap pembelian diatas Rp 500.000",
    },
    {
      textMain: "Bisa Bayar di Tempat",
      textDescription: "Maksimal pembelian Rp 8.000.000",
    },
    {
      textMain: "Produk Originial",
      textDescription: "Garansi 100% Produk dan kualitas original",
    },
    {
      textMain: "Cicilan Tanpa Kartu Kredit",
      textDescription: "Dapatkan melalui aplikasi BRI Ceria",
    },
  ];

  return (
    <footer>
      <div className={styles.PaddingFooter}>
        <div className={styles.footerMain}>
          {objData.map((i, index) => {
            return (
              <BlockFooter
                key={index}
                textMain={i.textMain}
                textDescription={i.textDescription}
              />
            );
          })}
        </div>
        <div className={styles.blockUnderFooter}>
          <div className={styles.blockFooterUnderTextSize}>
            <p className={styles.textMain}>Dukungan</p>
            <p className={styles.textUnderMain}>FAQ</p>
            <p className={styles.textUnderMain}>Penyelesaian masalah</p>
            <p className={styles.textUnderMain}>Tempat pusat perbaikan</p>
          </div>

          <div className={styles.blockFooterUnderTextSize}>
            <p className={styles.textMain}>Tentang</p>
            <p className={styles.textUnderMain}>Brand Kami</p>
            <p className={styles.textUnderMain}>Ruang Redaksi</p>
            <p className={styles.textUnderMain}>Toko</p>
          </div>

          <div className={styles.blockFooterUnderTextSize}>
            <p className={styles.textMain}>Hubungi Kami</p>
            <p className={styles.textUnderMain}>service.id@realme.com</p>
            <img src="./Vector.svg" alt="" />
            <img src="./Vector1.svg" alt="" />
            <img src="./Vector2.svg" alt="" />
          </div>
          <div className={styles.blockFooterUnderText}>
            <img src="./logo 3.svg" alt="" />
            <p className={styles.textUnderMain}>
              "Realme - Menghubungkan <br /> Impian, Mengubah Hidup"
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
