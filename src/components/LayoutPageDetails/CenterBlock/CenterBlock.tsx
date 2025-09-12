import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./CenterBlock.module.css";
import { RealmeProduct } from "../../../types/types";

interface Props {
  data: RealmeProduct;
}

export const CenterBlock = ({ data }: Props) => {
  // Добавляем проверку на существование данных
  if (!data || !data.imgBig) {
    return <div>Loading...</div>;
  }

  return (
    <section className={styles.paddingItem}>
      <div className={styles.centerText}>
        <p className={styles.boldText}>Purchase Now</p>
        <p className={styles.slimText}>Specs</p>
      </div>

      {/* Swiper для изображений */}
      <div className={styles.swipperMain}>
        <div className={styles.swiperContainer}>
          <Swiper
            spaceBetween={10}
            slidesPerView={1}
            className={styles.customSwiper}
          >
            {data.imgBig.map((img, index) => (
              <SwiperSlide key={index} className={styles.swiperSlide}>
                <img
                  src={img}
                  alt={`${data.name} view ${index + 1}`}
                  className={styles.swiperImage}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className={styles.blockMiniImg}>
          {data.imgBlock.map((img, index) => (
            <img
              src={img}
              alt={`${data.name} view ${index + 1}`}
              className={styles.swiperImage}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
