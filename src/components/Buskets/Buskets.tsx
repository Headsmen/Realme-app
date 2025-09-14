import React from 'react';
import { useCart, useCartActions } from '../Store/hooks/hook';


export const Buskets: React.FC = () => {
  const { items, totalAmount, totalQuantity } = useCart();
  const { removeFromCart, updateQuantity, clearCart } = useCartActions();
  
    console.log(items)

  return (
    <div>
      <h2>Корзина ({totalQuantity} товаров)</h2>
      <p>Общая сумма: {totalAmount} руб.</p>
      
      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {items.map(item => (
            <div key={item.id}>
              <h4>{item.name}</h4>
              <p>Цена: {item.price} руб.</p>
              <div>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <button onClick={() => removeFromCart(item.id)}>
                Удалить
              </button>
            </div>
          ))}
          <button onClick={clearCart}>Очистить корзину</button>
        </>
      )}
    </div>
  );
};

