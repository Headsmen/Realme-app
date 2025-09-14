import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { addToCart, CartItem, clearCart, removeFromCart, updateQuantity } from '../cartSlice';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Специфичные для корзины хуки
export const useCart = () => {
  const cart = useAppSelector(state => state.cart);
  return cart;
};

export const useCartActions = () => {
  const dispatch = useAppDispatch();
  
  return {
    addToCart: (item: CartItem) => dispatch(addToCart(item)),
    removeFromCart: (id: string | number) => dispatch(removeFromCart(id)),
    updateQuantity: (id: string | number, quantity: number) => 
      dispatch(updateQuantity({ id, quantity })),
    clearCart: () => dispatch(clearCart()),
  };
};