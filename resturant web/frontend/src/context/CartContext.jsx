import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {

  return useContext(CartContext);

};

export default function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {

    try {

      const savedCart = localStorage.getItem('savoria-cart');

      return savedCart ? JSON.parse(savedCart) : [];

    } catch (error) {

      console.error('Cart Load Error:', error);

      return [];

    }

  });

  /* SAVE CART */

  useEffect(() => {

    try {

      localStorage.setItem(
        'savoria-cart',
        JSON.stringify(cartItems)
      );

    } catch (error) {

      console.error('Cart Save Error:', error);

    }

  }, [cartItems]);

  /* ADD TO CART */

  const addToCart = (dish) => {

    setCartItems((prev) => {

      const existingItem = prev.find(
        (item) => item.id === dish.id
      );

      if (existingItem) {

        return prev.map((item) =>

          item.id === dish.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item

        );

      }

      return [

        ...prev,

        {
          ...dish,
          quantity: 1,
        },

      ];

    });

  };

  /* REMOVE FROM CART */

  const removeFromCart = (id) => {

    setCartItems((prev) =>

      prev.filter((item) => item.id !== id)

    );

  };

  /* UPDATE QUANTITY */

  const updateQuantity = (id, quantity) => {

    if (quantity <= 0) {

      removeFromCart(id);

      return;

    }

    setCartItems((prev) =>

      prev.map((item) =>

        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item

      )

    );

  };

  /* CLEAR CART */

  const clearCart = () => {

    setCartItems([]);

  };

  /* TOTAL ITEMS */

  const totalItems = cartItems.reduce(

    (acc, item) => acc + item.quantity,

    0

  );

  /* TOTAL PRICE */

  const totalPrice = cartItems.reduce(

    (acc, item) => {

      const price = Number(
        String(item.price).replace('$', '')
      );

      return acc + price * item.quantity;

    },

    0

  );

  return (

    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >

      {children}

    </CartContext.Provider>

  );

}