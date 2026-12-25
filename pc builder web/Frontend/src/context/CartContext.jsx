import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({
  children,
}) {

  // ==========================================
  // LOAD CART FROM LOCAL STORAGE
  // ==========================================

  const [cartItems, setCartItems] =
    useState(() => {

      const savedCart =
        localStorage.getItem("cyberrig-cart");

      return savedCart
        ? JSON.parse(savedCart)
        : [];

    });

  // ==========================================
  // SAVE TO LOCAL STORAGE
  // ==========================================

  useEffect(() => {

    localStorage.setItem(
      "cyberrig-cart",
      JSON.stringify(cartItems)
    );

  }, [cartItems]);

  // ==========================================
  // ADD TO CART
  // ==========================================

  const addToCart = (product) => {

    setCartItems((prevItems) => {

      const existingItem =
        prevItems.find(
          (item) =>
            item.id === product.id
        );

      // IF PRODUCT ALREADY EXISTS

      if (existingItem) {

        return prevItems.map((item) =>

          item.id === product.id

            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }

            : item

        );

      }

      // ADD NEW PRODUCT

      return [

        ...prevItems,

        {
          ...product,
          quantity: 1,
        },

      ];

    });

  };

  // ==========================================
  // REMOVE FROM CART
  // ==========================================

  const removeFromCart = (id) => {

    setCartItems((prevItems) =>

      prevItems.filter(
        (item) => item.id !== id
      )

    );

  };

  // ==========================================
  // INCREASE QUANTITY
  // ==========================================

  const increaseQuantity = (id) => {

    setCartItems((prevItems) =>

      prevItems.map((item) =>

        item.id === id

          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }

          : item

      )

    );

  };

  // ==========================================
  // DECREASE QUANTITY
  // ==========================================

  const decreaseQuantity = (id) => {

    setCartItems((prevItems) =>

      prevItems.map((item) =>

        item.id === id &&
        item.quantity > 1

          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }

          : item

      )

    );

  };

  // ==========================================
  // CLEAR CART
  // ==========================================

  const clearCart = () => {

    setCartItems([]);

  };

  // ==========================================
  // TOTAL ITEMS
  // ==========================================

  const totalItems =
    cartItems.reduce(

      (total, item) =>
        total + item.quantity,

      0

    );

  // ==========================================
  // TOTAL PRICE
  // ==========================================

  const totalPrice =
    cartItems.reduce(

      (total, item) =>
        total +
        item.price * item.quantity,

      0

    );

  // ==========================================
  // CONTEXT VALUE
  // ==========================================

  return (

    <CartContext.Provider
      value={{

        cartItems,

        addToCart,

        removeFromCart,

        increaseQuantity,

        decreaseQuantity,

        clearCart,

        totalItems,

        totalPrice,

      }}
    >

      {children}

    </CartContext.Provider>

  );

}

// ==========================================
// CUSTOM HOOK
// ==========================================

export function useCart() {

  return useContext(CartContext);

}