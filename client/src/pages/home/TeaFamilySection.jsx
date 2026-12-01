import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Leaf } from "lucide-react";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingBag, X, MapPin } from "lucide-react";

import { useCart } from "../../layouts/CartContext";
import useDisableAmbientMotion from "../../utils/useDisableAmbientMotion";

import { teaProducts, coffeeProducts } from "../../data/products";
import raani from "../../assets/characters/characters/raani.png";
import pattern from "../../assets/pattern/pattern2.png";

const raaniCharacter = [...teaProducts, ...coffeeProducts].find(
  (product) => product.characterImage === raani,
);

// Product card stagger animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// Individual product card animation
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Product card accent colors
const cardAccents = [
  { accent: "#795A9C" },
  { accent: "#8C6BAA" },
  { accent: "#604B76" },
  { accent: "#987BB2" },
];

function TeaProductCard({ product, index }) {
  const palette = cardAccents[index % cardAccents.length];
  const productLink = `/shop/tea/${product.slug}`;
  const disableAmbientMotion = useDisableAmbientMotion();

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { addToCart, setIsCartOpen } = useCart();

  const handleAddToCart = () => {
    addToCart(product, {
      quantity,
      purchaseType: "one-time",
    });

    setIsQuickViewOpen(false);
    setIsCartOpen(true);
    setQuantity(1);
  };

  const productDetails = [
    {
      label: "Origin",
      value: product.origin,
      icon: MapPin,
    },
    {
      label: "Tea Type",
      value: product.teaType,
      icon: Leaf,
    },
    {
      label: "Category",
      value: product.category,
      icon: Leaf,
    },
    {
      label: "Process",
      value: product.process,
      icon: null,
    },
    {
      label: "Altitude",
      value: product.altitude,
      icon: null,
    },
  ].filter((item) => item.value);

  return (
    <motion.article
      variants={cardVariants}
      transition={{ duration: 0.3 }}
      className={`group relative flex h-full flex-col rounded-[1.6rem] border border-[#DED2E9] bg-[#F8F4FB] p-3 shadow-[0_8px_30px_rgba(64,52,77,0.045)] transition-shadow duration-300 hover:z-50 hover:border-red hover:shadow-[0_18px_45px_rgba(64,52,77,0.12)] sm:p-4`}
    >
      <Link to={productLink} aria-label={`View ${product.name} details`}>
        {/* Product image */}
        <div
          className="relative flex aspect-[4/4.2] items-center justify-center overflow-hidden rounded-[1.2rem]"
          style={{
            backgroundColor: product.imageColor || "#F8F4FB",
          }}
        >
          {/* Pattern background */}
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-25"
            style={{ backgroundImage: `url("${pattern}")` }}
          />

          {/* Optional subtle overlay */}
          <div className="pointer-events-none absolute inset-0 z-[1] bg-white/10" />

          {/* Floating Character */}
          {product.characterImage && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.2,
                y: 20,
                rotate: -15,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotate: 0,
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                opacity: { duration: 0.35 },
                scale: {
                  type: "spring",
                  stiffness: 220,
                  damping: 12,
                  delay: 0.2 + index * 0.12,
                },
                y: {
                  type: "spring",
                  stiffness: 180,
                  damping: 12,
                  delay: 0.2 + index * 0.12,
                },
                rotate: {
                  type: "spring",
                  stiffness: 160,
                  damping: 12,
                  delay: 0.2 + index * 0.12,
                },
              }}
              className="absolute top-1/2 z-[2] h-28 w-20 -translate-y-1/2 sm:h-32 sm:w-26 md:h-40 md:w-32 lg:h-62 lg:w-52"
            >
              <motion.img
                src={product.characterImage}
                alt={`${product.name} character`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain drop-shadow-[0_5px_8px_rgba(55,39,68,0.18)]"
                animate={
                  disableAmbientMotion
                    ? undefined
                    : {
                        y: [0, -5, 0, -3, 0],
                        rotate: [0, 2, 0, -2, 0],
                      }
                }
                transition={
                  disableAmbientMotion
                    ? undefined
                    : {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              />
            </motion.div>
          )}

          {/* Decorative rings */}
          {/* <div className="pointer-events-none absolute -right-8 -top-8 z-[2] h-32 w-32 rounded-full border border-white/35" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 z-[2] h-40 w-40 rounded-full border border-white/35" /> */}

          {/* Hover arrow */}
          <span className="absolute bottom-3 right-3 z-[3] grid h-9 w-9 place-items-center rounded-full bg-white/75 text-[#49345E] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </Link>

      {/* Product information */}
      <div className="relative z-[2] flex flex-1 flex-col items-center justify-center px-1 pb-1 pt-2 sm:px-2 sm:pt-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className="text-[9px] font-semibold tracking-[0.18em] sm:text-[10px]"
            style={{ color: palette.accent }}
          >
            {product.teaType
              ? product.teaType.toUpperCase()
              : "LAALI HILLS TEA"}
          </span>
        </div>

        <Link to={productLink} className="w-full">
          <h3 className="header text-center text-lg font-semibold leading-tight text-[#40344D] sm:text-xl">
            {product.name}
          </h3>
        </Link>

        {product.flavors?.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            {product.flavors.slice(0, 3).map((flavor) => (
              <span
                key={flavor}
                className="rounded-full bg-[#EEE6F4] px-2.5 py-1 text-[9px] text-[#695779] sm:text-[10px]"
              >
                {flavor}
              </span>
            ))}
          </div>
        )}

        {/* Quick view trigger + popup */}
        <div
          className="relative z-50 mt-3 px-4 py-1 text-center  border border-red  rounded-full cursor-pointer"
          onMouseEnter={() => setIsQuickViewOpen(true)}
          onMouseLeave={() => setIsQuickViewOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsQuickViewOpen((previous) => !previous)}
            className="relative z-20 inline-flex items-center justify-center gap-1 text-xs  text-red font-light transition-all duration-200 hover:gap-2 cursor-pointer "
          >
            Hover {product.name}
            <ArrowRight size={14} />
          </button>

          <AnimatePresence>
            {isQuickViewOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.92,
                  y: 18,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.94,
                  y: 12,
                }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
  fixed inset-x-3 top-1/2 z-100
  w-auto -translate-y-1/2
  sm:inset-x-4
  md:inset-x-6
  lg:absolute lg:inset-x-auto lg:bottom-full lg:left-1/2
  lg:top-auto lg:mb-4 lg:w-[min(90vw,760px)]
  lg:-translate-x-1/2 lg:translate-y-0
"
              >
                <div
                  className="
  relative flex max-h-[88dvh] flex-col overflow-y-auto
  rounded-2xl border border-[#D7C8E4]
  bg-[#F8F4FB] shadow-[0_25px_80px_rgba(64,52,77,0.2)]
  sm:rounded-3xl
  lg:max-h-[min(85vh,650px)] lg:overflow-hidden
"
                >
                  {" "}
                  {/* Top decorative accent */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#C8B2DF] via-[#8C6BAA] to-[#D7C8E4]" />
                  <div
                    className="
  grid min-h-0 grid-cols-1
  sm:grid-cols-[0.75fr_1.25fr]
  lg:grid-cols-[0.85fr_1.35fr]
"
                  >
                    {" "}
                    {/* LEFT: Character */}
                    <div
                      className="
  relative flex min-h-[180px] flex-col
  items-center justify-center overflow-hidden
  px-4 py-5
  sm:min-h-[260px]
  lg:min-h-[390px]
"
                      style={{
                        backgroundColor: product.imageColor || "#ECE6F4",
                      }}
                    >
                      {/* Character background decoration */}
                      <div className="absolute h-48 w-48 rounded-full border border-white/50" />
                      <div className="absolute h-36 w-36 rounded-full border border-white/40" />
                      <div className="absolute h-24 w-24 rounded-full bg-white/20 blur-xl" />

                      {product.characterImage && (
                        <img
                          src={product.characterImage}
                          alt={`${product.name} character`}
                          className="
  relative z-10 h-36 w-full object-contain
  drop-shadow-[0_12px_15px_rgba(55,39,68,0.16)]
  sm:h-48
  lg:h-64
"
                        />
                      )}

                      {/* Character name */}
                      <span className="relative z-10 mt-2 rounded-full border border-[#D7C8E4] bg-[#F8F4FB] px-4 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#795A9C]">
                        {product.name}
                      </span>

                      {/* Character description */}
                      <span className="relative z-10 mt-3 max-w-[240px] text-center text-[9px] font-semibold uppercase tracking-[0.15em] text-[#795A9C]/80">
                        {product.shortDescription}
                      </span>

                      {/* View Full Details */}
                      <Link
                        to={`/shop/tea/${product.slug}`}
                        onClick={() => setIsQuickViewOpen(false)}
                        className="relative z-20 mt-5 inline-flex items-center gap-2 rounded-full border border-[#795A9C]/30 bg-[#F8F4FB]/80 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#604B76] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#795A9C] hover:bg-[#795A9C] hover:text-white hover:shadow-md"
                      >
                        View Full Details
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                    {/* RIGHT: Product details */}
                    <div
                      className="
  flex min-w-0 flex-col p-4
  sm:p-5
  lg:p-7
"
                    >
                      {/* Header */}
                      <div className="mb-5">
                        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#987BB2]">
                          LAALI HILLS · TEA COLLECTION
                        </span>

                        <h3 className="header mt-2 text-2xl font-semibold leading-tight text-[#40344D] sm:text-3xl">
                          {product.name}
                        </h3>

                        {product.shortDescription && (
                          <p className="mt-3 text-xs leading-6 text-[#766A80] sm:text-sm">
                            {product.shortDescription}
                          </p>
                        )}
                      </div>

                      {/* Product details */}
                      <div className="space-y-4">
                        {productDetails.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {productDetails.map((detail) => (
                              <div
                                key={detail.label}
                                className="rounded-xl border border-[#E4D9EC] bg-white/55 p-3"
                              >
                                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#987BB2]">
                                  {detail.label}
                                </p>

                                <p className="mt-1 text-xs font-semibold text-[#49345E]">
                                  {detail.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Flavour Profile */}
                        {product.flavors?.length > 0 && (
                          <div>
                            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#987BB2]">
                              Flavour Notes
                            </p>

                            <div className="flex flex-wrap gap-1.5">
                              {product.flavors.map((flavor) => (
                                <span
                                  key={flavor}
                                  className="rounded-full border border-[#D7C8E4] bg-[#EEE6F4] px-3 py-1.5 text-[10px] text-[#695779]"
                                >
                                  {flavor}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Purchase Bar */}
                      <div className="mt-auto shrink-0 border-t border-[#D7C8E4]/80 bg-[#F8F4FB] px-5 pt-3">
                        {/* Price & Quantity */}
                        <div className="flex items-center justify-between gap-4">
                          {/* Price */}
                          <div>
                            <p className="header mt-1 text-xl font-bold leading-none tracking-tight text-[#40344D]">
                              Rs.{" "}
                              {Number(product.price).toLocaleString("en-IN")}
                            </p>
                          </div>

                          {/* Quantity */}
                          <div className="flex h-9 items-center gap-3 rounded-full border border-[#D7C8E4] bg-white/70 px-3">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity((q) => Math.max(1, q - 1))
                              }
                              disabled={quantity <= 1}
                              className="cursor-pointer text-[#795A9C] transition hover:text-[#40344D] disabled:cursor-not-allowed disabled:opacity-30"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} strokeWidth={1.8} />
                            </button>

                            <span className="min-w-4 text-center text-xs font-semibold tabular-nums text-[#40344D]">
                              {quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => setQuantity((q) => q + 1)}
                              className="cursor-pointer text-[#795A9C] transition hover:text-[#40344D]"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} strokeWidth={1.8} />
                            </button>
                          </div>
                        </div>

                        {/* Add to Cart */}
                        <button
                          type="button"
                          onClick={handleAddToCart}
                          className="group mt-3 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#40344D] px-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F8F4FB] transition-all duration-300 hover:bg-[#795A9C] active:scale-[0.985]"
                        >
                          <ShoppingBag size={14} strokeWidth={1.7} />
                          Add to bag
                          <ArrowRight
                            size={14}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}
export default function TeaFamilySection({
  eyebrow = "Raani: let me introduce the family.",
  title = "The people in your cup.",
  description = "Each tea is one of us. We come from the hills, carrying our own flavours and stories.",
  viewAllLink = "/shop/tea",
}) {
  const disableAmbientMotion = useDisableAmbientMotion();

  return (
    <section className="relative overflow-hidden bg-[#ECE6F4] px-4 py-10 text-[#40344D] sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="relative mx-auto max-w-7xl">
        {/* Character Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-14 flex max-w-5xl flex-col items-center text-center md:mb-20"
          id="leaves"
        >
          {/* Small section label */}
          <span className="mb-7 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#987BB2] sm:text-[10px]">
            A little introduction
          </span>

          {/* Raani + Speech bubble */}
          <div className="relative flex w-full flex-col items-center justify-center gap-5 sm:flex-row sm:gap-7">
            {/* Raani character */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, y: 45, rotate: -12 }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotate: 0,
              }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                opacity: { duration: 0.35 },
                scale: {
                  type: "spring",
                  stiffness: 220,
                  damping: 12,
                  delay: 0.15,
                },
                y: {
                  type: "spring",
                  stiffness: 180,
                  damping: 13,
                  delay: 0.15,
                },
                rotate: {
                  type: "spring",
                  stiffness: 160,
                  damping: 12,
                  delay: 0.15,
                },
              }}
              className="relative z-10 flex h-52 md:h-72 w-52 md:w-72 shrink-0 flex-col items-center"
            >
              <motion.img
                src={raani}
                alt="Raani"
                className="h-full w-full object-contain drop-shadow-[0_12px_15px_rgba(75,48,100,0.15)]"
                animate={
                  disableAmbientMotion
                    ? undefined
                    : {
                        y: [0, -9, 0, -5, 0],
                        rotate: [0, 2, 0, -2, 0],
                      }
                }
                transition={
                  disableAmbientMotion
                    ? undefined
                    : {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.9,
                      }
                }
              />

              {/* Character name */}
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.65 }}
                className="absolute -bottom-2 whitespace-nowrap rounded-full border border-[#D7C8E4] bg-[#F8F4FB] px-4 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#795A9C]"
              >
                {raaniCharacter?.name || "Raani"}
              </motion.span>
            </motion.div>

            {/* Speech bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="relative max-w-2xl rounded-[2rem] border border-[#DCCFE8] bg-[#F8F4FB] px-6 py-7 shadow-[0_12px_35px_rgba(64,52,77,0.05)] sm:px-10 sm:py-9"
            >
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#987BB2]">
                Oh, hello there!
              </p>

              <h2 className="header text-2xl font-semibold leading-snug text-[#40344D] sm:text-3xl md:text-4xl">
                "I'm Raani.
                <span className="text-[#987BB2]">
                  {" "}
                  Let me introduce you to my tea family.
                </span>
                "
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#766A80] sm:text-base">
                The leaves keep their own people — quiet ones, and bold ones.
                You will meet them soon.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Tea Product Family */}
        {teaProducts.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-2 gap-4 md:grid-cols-4 sm:gap-5 xl:gap-6"
          >
            {teaProducts.map((product, index) => (
              <TeaProductCard
                key={product._id}
                product={product}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#CDBDDB] bg-white/35 px-6 py-16 text-center">
            <Leaf className="mx-auto mb-4 text-[#987BB2]" size={30} />

            <p className="font-heading text-lg font-semibold text-[#49345E]">
              The family is getting ready.
            </p>

            <p className="mt-2 text-sm text-[#766A80]">
              Our tea collection will be here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
