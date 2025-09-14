import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./CenterBlock.module.css";
import { RealmeProduct } from "../../../types/types";
import RadioButtonsGroup from "../../Selection/Selection";
import Counter from "../../Counter/Counter";
import { ButtonComponent } from "../../Button/Button";
import { useCartActions } from "../../Store/hooks/hook";

interface Props {
  data: RealmeProduct;
}

export const CenterBlock = ({ data }: Props) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    data.color && data.color.length > 0 ? data.color[0].value : ""
  );
  const [selectedMemory, setSelectedMemory] = useState(
    data.memory && data.memory.length > 0 ? data.memory[0].value : ""
  );
  
  const { addToCart,  } = useCartActions();
  const store = useCartActions()

  // Добавляем проверку на существование данных
  if (!data || !data.imgBig) {
    return <div>Loading...</div>;
  }

  // Обработчик клика по миниатюре
  const handleThumbnailClick = (index: number) => {
    if (swiperInstance) {
      swiperInstance.slideTo(index);
    }
  };

  // Обработчик добавления в корзину
  const handleAddToCart = () => {
  console.log('handleAddToCart вызван');
  
  // Извлекаем числовое значение из цены (убираем символы валюты и т.д.)
  const priceValue = parseFloat(data.price.replace(/[^\d.]/g, ''));
  console.log('Цена после преобразования:', priceValue);
  
  // Создаем объект товара для корзины
  const cartItem = {
    id: data.id || Date.now().toString(),
    name: data.name,
    price: isNaN(priceValue) ? 0 : priceValue,
    quantity: quantity,
    image: data.imgBig && data.imgBig.length > 0 ? data.imgBig[0] : "",
    color: selectedColor,
    memory: selectedMemory
  };
  
  console.log('Объект товара:', cartItem);
  
  // Добавляем товар в корзину
  addToCart(cartItem);
  console.log('addToCart вызван');
  
  // Можно добавить уведомление пользователю
  alert("Товар добавлен в корзину!");
};


  return (
    <section className={styles.paddingItem}>
      <div className={styles.centerText}>
        <p className={styles.boldText}>Purchase Now</p>
        <p className={styles.slimText}>Specs</p>
      </div>
      <div className={styles.swiperAndProductInfo}>
        {/* Swiper для изображений */}
        <div className={styles.swipperMain}>
          <div className={styles.swiperContainer}>
            <Swiper
              spaceBetween={10}
              slidesPerView={1}
              className={styles.customSwiper}
              modules={[Navigation, Pagination, Autoplay]}
              onSwiper={setSwiperInstance}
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
            {data.imgBlock && data.imgBlock.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${data.name} view ${index + 1}`}
                className={styles.swiperImage}
                onClick={() => handleThumbnailClick(index)}
                style={{ cursor: "pointer" }}
              />
            ))}
          </div>
        </div>

        {/* Блок с информацией о продукте */}
        <div className={styles.productInfo}>
          <h1 className={styles.productName}>{data.name}</h1>
          <p className={styles.productPrice}>{data.price}</p>

          {data.color && data.color.length > 0 && (
            <div className={styles.colorSection}>
              <span className={styles.textColor}>{data.textColor}</span>
              <div className={styles.colorOptions}>
                <span className={styles.colorItem}>
                  <RadioButtonsGroup 
                    options={data.color} 
                    value={selectedColor}
                    onChange={setSelectedColor}
                  />
                </span>
              </div>
            </div>
          )}

          {data.memory && data.memory.length > 0 && (
            <div className={styles.configSection}>
              <span className={styles.configLabel}>{data.config}</span>
              <span className={styles.configMemory}>
                <RadioButtonsGroup 
                  options={data.memory} 
                  value={selectedMemory}
                  onChange={setSelectedMemory}
                />
              </span>
            </div>
          )}

          <div className={styles.quantitySection}>
            <span className={styles.unitLabel}>{data.unit}</span>
            <Counter 
              value={quantity}
              onChange={setQuantity}
            />
          </div>
          <div className={styles.busketBtn}>
            <ButtonComponent
              text="Basket"
              colorBtn="primary"
              onClick={handleAddToCart}
              sx={{
                marginTop: 2,
                fontSize: 14,
                fontWeight: 600,
                width: 140,
                height: 41,
                borderRadius: 30,
                backgroundColor: "black",
                color: "white",
                "&:hover": {
                  backgroundColor: "#333333",
                },
              }}
            />
            <ButtonComponent
              text="Purchase Now"
              colorBtn="primary"
              sx={{
                marginTop: 2,
                fontSize: 14,
                fontWeight: 600,
                width: 140,
                height: 41,
                borderRadius: 30,
                backgroundColor: "black",
                color: "white",
                "&:hover": {
                  backgroundColor: "#FFCA00",
                },
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};