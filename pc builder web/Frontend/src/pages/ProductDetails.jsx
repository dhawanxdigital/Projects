import {
  useState,
  useMemo,
  useEffect,
} from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import {
  Star,
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

import { products } from "../data/products";

import { useCart } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();

  const { addToCart } =
    useCart();

  const product =
    products.find(
      (item) =>
        item.id ===
        Number(id)
    );

  const [selectedImage,
    setSelectedImage] =
    useState(
      product?.image
    );

  const [quantity,
    setQuantity] =
    useState(1);

  // ==========================================
  // WISHLIST
  // ==========================================

  const [liked,
    setLiked] =
    useState(false);

  // ==========================================
  // LOAD WISHLIST
  // ==========================================

  useEffect(() => {

    const savedWishlist =
      JSON.parse(
        localStorage.getItem(
          "cyberrig-wishlist"
        )
      ) || [];

    const exists =
      savedWishlist.find(
        (item) =>
          item.id ===
          product?.id
      );

    if (exists) {

      setLiked(true);

    }

  }, [product]);

  // ==========================================
  // RELATED PRODUCTS
  // ==========================================

  //eslint-disable-next-line
  const relatedProducts =
    useMemo(() => {

      return products
        .filter(
          (item) =>
            item.category ===
              product?.category &&
            item.id !==
              product?.id
        )
        .slice(0, 3);

    }, [product]);

  // ==========================================
  // PRODUCT NOT FOUND
  // ==========================================

  if (!product) {

    return (

      <div className="min-h-screen bg-[#02030F] text-white flex items-center justify-center">

        <h1 className="text-3xl font-bold">

          Product Not Found

        </h1>

      </div>

    );

  }

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart =
    () => {

      addToCart(
        product,
        quantity
      );

      toast.success(
        "Added To Cart"
      );

    };

  // ==========================================
  // WISHLIST TOGGLE
  // ==========================================

  const handleWishlist =
    () => {

      const savedWishlist =
        JSON.parse(
          localStorage.getItem(
            "cyberrig-wishlist"
          )
        ) || [];

      const exists =
        savedWishlist.find(
          (item) =>
            item.id ===
            product.id
        );

      // REMOVE

      if (exists) {

        const updated =
          savedWishlist.filter(
            (item) =>
              item.id !==
              product.id
          );

        localStorage.setItem(
          "cyberrig-wishlist",

          JSON.stringify(
            updated
          )
        );

        setLiked(false);

        toast.success(
          "Removed From Wishlist"
        );

        return;

      }

      // ADD

      savedWishlist.push(
        product
      );

      localStorage.setItem(
        "cyberrig-wishlist",

        JSON.stringify(
          savedWishlist
        )
      );

      setLiked(true);

      toast.success(
        "Added To Wishlist"
      );

    };

  // ==========================================
  // STATUS
  // ==========================================

  return (

    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-28 pb-24">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-600/10 blur-[140px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* BREADCRUMB */}

        <div className="flex items-center gap-3 text-sm text-gray-500 mb-10">

          <Link
            to="/"
            className="hover:text-white transition"
          >

            Home

          </Link>

          <span>/</span>

          <Link
            to="/shop"
            className="hover:text-white transition"
          >

            Shop

          </Link>

          <span>/</span>

          <span className="text-cyan-400">

            {product.name}

          </span>

        </div>

        {/* MAIN SECTION */}

        <div className="grid lg:grid-cols-2 gap-12 mb-20">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            {/* MAIN IMAGE */}

            <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-[#0B1020]">

              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
              />

              <div className="absolute top-5 left-5 flex gap-3">

                <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-4 py-1 rounded-full text-xs">

                  {product.category}

                </span>

                <span className="bg-purple-500/10 border border-purple-500/20 text-purple-300 px-4 py-1 rounded-full text-xs">

                  {product.brand}

                </span>

              </div>

            </div>

            {/* GALLERY */}

            <div className="flex gap-4 mt-5">

              {product.gallery.map(
                (
                  image,
                  index
                ) => (

                  <button
                    key={index}
                    onClick={() =>
                      setSelectedImage(
                        image
                      )
                    }
                    className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition ${
                      selectedImage ===
                      image

                        ? "border-cyan-400"

                        : "border-purple-500/20"
                    }`}
                  >

                    <img
                      src={image}
                      alt="gallery"
                      className="w-full h-full object-cover"
                    />

                  </button>

                )
              )}

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            <div className="flex items-center gap-3 mb-5">

              <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs">

                {product.category}

              </span>

              <span className="text-gray-500 text-sm">

                {product.brand}

              </span>

            </div>

            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6">

              {product.name}

            </h1>

            {/* RATING */}

            <div className="flex items-center gap-2 mb-6">

              {[...Array(5)].map(
                (_, i) => (

                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i <
                      product.rating

                        ? "fill-yellow-400 text-yellow-400"

                        : "text-gray-600"
                    }`}
                  />

                )
              )}

              <span className="text-gray-400 ml-2">

                {product.rating}.0 (
                {
                  product.reviews
                }{" "}
                reviews)

              </span>

            </div>

            {/* DESCRIPTION */}

            <p className="text-gray-400 leading-8 text-lg mb-8">

              {product.description}

            </p>

            {/* PRICE */}

            <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-6 mb-8">

              <div className="flex items-center gap-4 mb-3">

                <h2 className="text-5xl font-black">

                  ${product.price}

                </h2>

                <span className="text-gray-500 line-through text-xl">

                  ${product.oldPrice}

                </span>

                <span className="text-green-400 font-semibold">

                  Save $
                  {(
                    product.oldPrice -
                    product.price
                  ).toFixed(0)}

                </span>

              </div>

              <p className="text-green-400 text-sm">

                ● In Stock

              </p>

            </div>

            {/* QUANTITY */}

            <div className="mb-8">

              <p className="text-gray-400 mb-4">

                Quantity

              </p>

              <div className="flex items-center gap-4">

                <div className="flex items-center bg-[#0B1020] border border-purple-500/20 rounded-2xl overflow-hidden">

                  <button
                    onClick={() =>
                      setQuantity(
                        Math.max(
                          1,
                          quantity -
                            1
                        )
                      )
                    }
                    className="w-14 h-14 flex items-center justify-center hover:bg-white/5 transition"
                  >

                    <Minus className="w-4 h-4" />

                  </button>

                  <div className="w-14 text-center font-semibold">

                    {quantity}

                  </div>

                  <button
                    onClick={() =>
                      setQuantity(
                        quantity +
                          1
                      )
                    }
                    className="w-14 h-14 flex items-center justify-center hover:bg-white/5 transition"
                  >

                    <Plus className="w-4 h-4" />

                  </button>

                </div>

              </div>

            </div>

            {/* BUTTONS */}

            <div className="flex flex-col sm:flex-row gap-4 mb-10">

              {/* ADD TO CART */}

              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                onClick={
                  handleAddToCart
                }
                className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/20"
              >

                <ShoppingCart className="w-5 h-5" />

                Add To Cart

              </motion.button>

              {/* BUY NOW */}

              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="flex-1 border border-purple-500/20 bg-[#0B1020] py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 hover:border-cyan-400/40 transition"
              >

                Buy Now

                <ArrowRight className="w-5 h-5" />

              </motion.button>

              {/* HEART */}

              <button
                onClick={
                  handleWishlist
                }
                className="w-16 rounded-2xl border border-purple-500/20 bg-[#0B1020] flex items-center justify-center hover:border-cyan-400/40 transition"
              >

                <Heart
                  className={`w-5 h-5 transition ${
                    liked

                      ? "fill-red-500 text-red-500"

                      : "text-white"
                  }`}
                />

              </button>

            </div>

            {/* FEATURES */}

            <div className="grid sm:grid-cols-3 gap-4">

              <div className="bg-[#0B1020] border border-purple-500/20 rounded-2xl p-5">

                <Truck className="w-6 h-6 text-cyan-400 mb-3" />

                <h3 className="font-semibold mb-1">

                  Free Shipping

                </h3>

                <p className="text-gray-500 text-sm">

                  On orders over $500

                </p>

              </div>

              <div className="bg-[#0B1020] border border-purple-500/20 rounded-2xl p-5">

                <ShieldCheck className="w-6 h-6 text-cyan-400 mb-3" />

                <h3 className="font-semibold mb-1">

                  Warranty

                </h3>

                <p className="text-gray-500 text-sm">

                  3 Years Coverage

                </p>

              </div>

              <div className="bg-[#0B1020] border border-purple-500/20 rounded-2xl p-5">

                <RotateCcw className="w-6 h-6 text-cyan-400 mb-3" />

                <h3 className="font-semibold mb-1">

                  Returns

                </h3>

                <p className="text-gray-500 text-sm">

                  30 Days Return

                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </div>

  );

}

export default ProductDetails;