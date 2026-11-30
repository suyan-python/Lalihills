import { ArrowLeft, ArrowRight, Gift, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../layouts/CartContext";
import Button from "../../components/Button";
import logo from "../../assets/logo/logo1.png";
import { motion, AnimatePresence } from "framer-motion";
import PaymentMethod from "./PaymentMethod";
import QRPayment from "./QRPayment";
import PaymentConfirmation from "./PaymentConfirmation";
import esewa from "../../assets/logo/payment/esewa.webp";
import khalti from "../../assets/logo/payment/khalti.png";
import connectips from "../../assets/logo/payment/connectips.png";
import nepalpay from "../../assets/logo/payment/nepalpay.png";

import { Sparkles, Check, QrCode } from "lucide-react";

const Checkout = () => {
  const { cartItems, cartTotal } = useCart();
  const { cartCount, setIsCartOpen, isCartOpen } = useCart();
  const [isGift, setIsGift] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    notes: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Prototype order:", {
      customer: formData,
      items: cartItems,
      total: cartTotal,
    });

    alert("Order prototype submitted successfully.");
  };

  if (cartItems.length === 0) {
    return (
      <main className="relative min-h-screen z-20 bg-lightWhite px-6 py-32 text-ink sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[7px] uppercase tracking-[0.35em] text-ink/40">
            Checkout
          </p>

          <h1 className="mt-4 font-title text-4xl uppercase tracking-[0.03em] sm:text-5xl">
            Your cart is empty.
          </h1>

          <p className="mx-auto mt-5 max-w-md text-[10px] leading-6 tracking-[0.08em] text-ink/50">
            There is nothing here yet. Explore our collection and find something
            worth bringing home.
          </p>

          <Button to={"/shop"} variant="dark" className="mt-5">
            Continue Shopping
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-20 flex min-h-screen flex-col bg-[#ECE6F4] text-[#40344D] transition-colors duration-300 dark:bg-[#1D1625] dark:text-[#F2EAF8] md:flex-row">
      {/* LEFT — CHECKOUT FORM */}
      <div className="flex w-full justify-center border-b border-[#D7C8E4] px-5 py-12 dark:border-[#51415F] sm:px-8 sm:py-16 md:w-[60%] md:border-b-0 md:border-r md:px-10 md:py-32 lg:px-14">
        <div className="w-full max-w-2xl">
          {/* HEADER */}
          <div className="border-b border-[#D7C8E4] pb-6 dark:border-[#51415F]">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h1 className="header text-4xl font-bold leading-none tracking-[-0.045em] text-[#40344D] dark:text-[#F2EAF8] sm:text-5xl">
                  Checkout
                </h1>

                <p className="mt-3 text-[11px] leading-5 text-[#766A80] dark:text-[#B9A9C7]">
                  You're just a few steps away from a little piece of the hills.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#766A80] dark:text-[#B9A9C7]">
                  Secure payment options
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { src: esewa, alt: "eSewa" },
                    { src: khalti, alt: "Khalti" },
                    { src: nepalpay, alt: "NepalPay" },
                    { src: connectips, alt: "connectIPS" },
                  ].map((payment) => (
                    <div
                      key={payment.alt}
                      className="flex h-8 items-center justify-center rounded-lg border border-[#D7C8E4] bg-white px-3 transition-colors hover:border-[#987BB2] dark:border-[#51415F] dark:bg-[#30243A]"
                    >
                      <img
                        src={payment.src}
                        alt={payment.alt}
                        className="h-5 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CHECKOUT FORM */}
          <form onSubmit={handleSubmit} className="mt-5">
            {/* SECTION 01 — CONTACT */}
            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#795A9C]/10 text-[9px] font-bold text-[#795A9C] dark:bg-[#B99AD8]/15 dark:text-[#B99AD8]">
                  01
                </span>

                <div>
                  <h2 className="header text-xl font-bold tracking-[-0.025em] text-[#40344D] dark:text-[#F2EAF8] sm:text-2xl">
                    Contact information
                  </h2>
                  <p className="mt-1 text-[9px] text-[#766A80] dark:text-[#B9A9C7]">
                    Where can we reach you?
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <InputField
                  label="Email address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <InputField
                    label="First name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />

                  <InputField
                    label="Last name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <InputField
                  label="Phone number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </section>

            {/* SECTION 02 — DELIVERY */}
            <section className="mt-12 border-t border-[#D7C8E4] pt-8 dark:border-[#51415F]">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#795A9C]/10 text-[9px] font-bold text-[#795A9C] dark:bg-[#B99AD8]/15 dark:text-[#B99AD8]">
                  02
                </span>

                <div>
                  <h2 className="header text-xl font-bold tracking-[-0.025em] text-[#40344D] dark:text-[#F2EAF8] sm:text-2xl">
                    Delivery address
                  </h2>
                  <p className="mt-1 text-[9px] text-[#766A80] dark:text-[#B9A9C7]">
                    Where should we send your order?
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <InputField
                  label="Street address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <InputField
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />

                  <InputField
                    label="Province"
                    name="province"
                    value={formData.province}
                    onChange={handleChange}
                    required
                  />
                </div>

                <InputField
                  label="Postal code"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </div>
            </section>

            {/* SECTION 03 — NOTES */}
            <section className="mt-12 border-t border-[#D7C8E4] pt-8 dark:border-[#51415F]">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#795A9C]/10 text-[9px] font-bold text-[#795A9C] dark:bg-[#B99AD8]/15 dark:text-[#B99AD8]">
                  03
                </span>

                <div>
                  <h2 className="header text-xl font-bold tracking-[-0.025em] text-[#40344D] dark:text-[#F2EAF8] sm:text-2xl">
                    A little something extra
                  </h2>
                </div>
              </div>

              {/* Gift checkbox */}
              <label className="mt-6 flex cursor-pointer items-center gap-4 rounded-xl border border-[#D7C8E4] bg-[#F8F4FB] p-4 transition-all duration-300 hover:border-[#987BB2] dark:border-[#51415F] dark:bg-[#30243A] dark:hover:border-[#B99AD8]">
                <input
                  type="checkbox"
                  checked={isGift}
                  onChange={(e) => setIsGift(e.target.checked)}
                  className="h-5 w-5 cursor-pointer accent-[#795A9C]"
                />

                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#40344D] dark:text-[#F2EAF8]">
                    This is a gift
                  </p>
                  <p className="mt-1 text-[11px] text-[#766A80] dark:text-[#B9A9C7]">
                    Add a personal message for someone special.
                  </p>
                </div>

                {/* <span className="text-xl">🎁</span> */}
                <Gift size={20} strokeWidth={1.6} />
              </label>

              {/* Message card */}
              {isGift && (
                <div className="mt-5 rounded-xl border border-[#D7C8E4] bg-[#F8F4FB] p-4 dark:border-[#51415F] dark:bg-[#30243A]">
                  <div className="mb-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#795A9C] dark:text-[#B99AD8]">
                      Your gift message
                    </p>
                    <p className="mt-1 text-[11px] text-[#766A80] dark:text-[#B9A9C7]">
                      We'll include this message with your gift.
                    </p>
                  </div>

                  <textarea
                    name="messageCard"
                    value={formData.messageCard || ""}
                    onChange={handleChange}
                    rows={4}
                    maxLength={250}
                    placeholder="Write something thoughtful..."
                    className="min-h-28 w-full resize-none rounded-lg border border-[#D7C8E4] bg-white px-4 py-3.5 text-sm leading-6 text-[#40344D] outline-none transition-all duration-200 placeholder:text-[#A99BB3] hover:border-[#987BB2] focus:border-[#795A9C] focus:ring-4 focus:ring-[#795A9C]/10 dark:border-[#51415F] dark:bg-[#241B2D] dark:text-[#F2EAF8] dark:placeholder:text-[#85758F] dark:focus:border-[#B99AD8]"
                  />

                  <p className="mt-2 text-right text-[10px] text-[#766A80] dark:text-[#B9A9C7]">
                    {(formData.messageCard || "").length}/250 characters
                  </p>
                </div>
              )}
            </section>

            {/* TRUST FEATURES */}
            <div className="mt-10 rounded-2xl border border-[#D7C8E4] bg-[#F8F4FB] p-5 dark:border-[#51415F] dark:bg-[#241B2D]">
              <div className="grid gap-5 sm:grid-cols-3">
                {/* Secure checkout */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEE6F4] text-[#795A9C] dark:bg-[#382B43] dark:text-[#B99AD8]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M12 3 5 6v5c0 4.5 3 7.5 7 10 4-2.5 7-5.5 7-10V6l-7-3Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-[#40344D] dark:text-[#F2EAF8]">
                      Secure checkout
                    </p>
                    <p className="mt-1 text-[9px] leading-4 text-[#766A80] dark:text-[#B9A9C7]">
                      Your information is protected.
                    </p>
                  </div>
                </div>

                {/* Delivery */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEE6F4] text-[#795A9C] dark:bg-[#382B43] dark:text-[#B99AD8]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M3 7h13v10H3z" />
                      <path d="M16 10h3l2 3v4h-5z" />
                      <circle cx="7" cy="18" r="1.5" />
                      <circle cx="18" cy="18" r="1.5" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-[#40344D] dark:text-[#F2EAF8]">
                      Reliable delivery
                    </p>
                    <p className="mt-1 text-[9px] leading-4 text-[#766A80] dark:text-[#B9A9C7]">
                      Carefully packed from the hills.
                    </p>
                  </div>
                </div>

                {/* Freshness */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEE6F4] text-[#795A9C] dark:bg-[#382B43] dark:text-[#B99AD8]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M20 11a8 8 0 1 1-2.34-5.66" />
                      <path d="M20 4v7h-7" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-[#40344D] dark:text-[#F2EAF8]">
                      Freshly prepared
                    </p>
                    <p className="mt-1 text-[9px] leading-4 text-[#766A80] dark:text-[#B9A9C7]">
                      Every order made with care.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* RIGHT — ORDER SUMMARY */}
      <aside className="relative w-full self-start bg-[#E4D9EE] px-5 py-12 dark:bg-[#241B2D] sm:px-8 sm:py-16 md:sticky md:top-0 md:w-[40%] md:px-8 md:py-20 lg:px-12">
        {/* Subtle ambient decoration */}
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#B99AD8]/10 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-lg">
          <div className="mb-7 border-b border-[#D7C8E4] pb-2 dark:border-[#51415F]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#795A9C] dark:text-[#B99AD8]">
                  Almost yours
                </p>

                <h2 className="header mt-2 text-2xl font-bold tracking-tight text-[#40344D] dark:text-[#F2EAF8]">
                  Your order
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C8E4] bg-[#F8F4FB] text-[#795A9C] dark:border-[#51415F] dark:bg-[#30243A] dark:text-[#B99AD8]">
                <ShoppingBag size={17} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <OrderSummary cartItems={cartItems} cartTotal={cartTotal} />
        </div>
      </aside>
    </main>
  );
};

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
}) => {
  return (
    <label className="group block w-full">
      <span className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#766A80] transition-colors duration-300 group-focus-within:text-[#795A9C] dark:text-[#B9A9C7] dark:group-focus-within:text-[#B99AD8]">
        {label}
        {required && (
          <span className="text-[#A62A34] dark:text-[#E58A94]">*</span>
        )}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="h-12 w-full rounded-xl border border-[#D7C8E4] bg-[#F8F4FB] px-4 text-sm tracking-wide text-[#40344D] outline-none transition-all duration-300 placeholder:text-[#A99BB3] hover:border-[#B99AD8] focus:border-[#795A9C] focus:bg-white focus:ring-4 focus:ring-[#795A9C]/10 dark:border-[#51415F] dark:bg-[#30243A] dark:text-[#F2EAF8] dark:placeholder:text-[#85758F] dark:hover:border-[#8C6BAA] dark:focus:border-[#B99AD8] dark:focus:bg-[#382B43] dark:focus:ring-[#B99AD8]/10"
      />
    </label>
  );
};

const OrderSummary = ({ cartItems, cartTotal }) => {
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const PROMO_CODE = "LAALI2026";
  const PROMO_DISCOUNT = 0.05;

  const subtotal = Number(cartTotal) || 0;

  const promoDiscount = promoApplied ? subtotal * PROMO_DISCOUNT : 0;

  const finalTotal = Math.max(0, subtotal - promoDiscount);

  const [paymentStep, setPaymentStep] = useState("checkout");
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [transactionId, setTransactionId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setPaymentStep("payment-method");
  };

  return (
    <aside className="lg:sticky lg:top-32 lg:self-start">
      <div className=" text-lightCream max-w-sm pb-10 ">
        {/* ORDER SUMMARY */}
        <div className=" ">
          <div className="divide-y divide-[#D7C8E4]/70 dark:divide-[#51415F]/70">
            {cartItems.map((item) => {
              const {
                product,
                quantity = 1,
                size,
                grind,
                purchaseType,
                frequency,
              } = item;

              const selectedGrams = Number.parseInt(
                String(size).replace(/\D/g, ""),
                10,
              );

              const selectedSize = product.sizeOptions?.find(
                (option) => Number(option.grams) === selectedGrams,
              );

              const itemPrice = Number(
                selectedSize?.price ?? item.unitPrice ?? product.price ?? 0,
              );

              const lineTotal = itemPrice * Number(quantity);

              return (
                <div
                  key={item.cartKey}
                  className="flex gap-4 py-5 first:pt-2 last:pb-2"
                >
                  {/* Product Image */}
                  <div className="relative h-[88px] w-[76px] shrink-0 overflow-hidden rounded-xl border border-[#D7C8E4]/70 bg-[#EEE6F4] dark:border-[#51415F] dark:bg-[#30243A]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="header text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#40344D] dark:text-[#F2EAF8]">
                          {product.name}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] uppercase tracking-[0.1em] text-[#766A80] dark:text-[#B9A9C7]">
                          {size && <span>{size}</span>}

                          {size && grind && (
                            <span className="h-2.5 w-px bg-[#B9A9C7]/60" />
                          )}

                          {grind && <span>{grind}</span>}

                          {(size || grind) && (
                            <span className="h-2.5 w-px bg-[#B9A9C7]/60" />
                          )}

                          <span>Qty {quantity}</span>
                        </div>

                        {purchaseType === "subscribe" && frequency && (
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#B99AD8]/30 bg-[#EEE6F4] px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-[#795A9C] dark:border-[#B99AD8]/25 dark:bg-[#30243A] dark:text-[#D8C2E8]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#987BB2]" />
                            {frequency} delivery
                          </div>
                        )}
                      </div>

                      <div className="shrink-0 text-right">
                        <span className="header text-[14px] font-semibold tracking-tight text-[#40344D] dark:text-[#F2EAF8]">
                          Rs. {lineTotal.toLocaleString()}
                        </span>

                        {quantity > 1 && (
                          <p className="mt-1 text-[8px] tracking-[0.04em] text-[#766A80]/70 dark:text-[#B9A9C7]/60">
                            Rs. {itemPrice.toLocaleString()} / unit
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PROMO CODE */}
        <div className="mt-7 rounded-2xl border border-[#D7C8E4] bg-[#F8F4FB] p-4 dark:border-[#51415F] dark:bg-[#241B2D] sm:p-5">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-[#EEE6F4] text-[#795A9C] dark:bg-[#382B43] dark:text-[#B99AD8]">
              <Sparkles size={14} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#40344D] dark:text-[#F2EAF8]">
                A little something extra
              </p>
              <p className="mt-0.5 text-[9px] text-[#766A80] dark:text-[#B9A9C7]">
                Have a promo code?
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => {
                setPromoCode(e.target.value);
                setPromoApplied(false);
              }}
              placeholder="ENTER CODE"
              disabled={promoApplied}
              className="h-11 min-w-0 flex-1 rounded-lg border border-[#D7C8E4] bg-white px-3.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#40344D] outline-none transition-all duration-200 placeholder:text-[#766A80]/50 hover:border-[#987BB2] focus:border-[#795A9C] focus:ring-2 focus:ring-[#987BB2]/10 disabled:bg-[#EEE6F4] disabled:text-[#766A80] dark:border-[#51415F] dark:bg-[#30243A] dark:text-[#F2EAF8] dark:placeholder:text-[#B9A9C7]/40 dark:focus:border-[#B99AD8] dark:disabled:bg-[#382B43]"
            />

            <button
              type="button"
              onClick={() => {
                if (promoCode.trim().toUpperCase() === PROMO_CODE) {
                  setPromoApplied(true);
                }
              }}
              disabled={promoApplied || !promoCode.trim()}
              className="h-11 shrink-0 rounded-lg bg-[#40344D] px-5 text-[9px] font-bold uppercase tracking-[0.13em] text-white transition-all duration-200 hover:bg-[#795A9C] disabled:cursor-not-allowed disabled:bg-[#D7C8E4] disabled:text-[#766A80] dark:bg-[#B99AD8] dark:text-[#241B2D] dark:hover:bg-[#C9AFE2] dark:disabled:bg-[#51415F] dark:disabled:text-[#B9A9C7]"
            >
              {promoApplied ? "Applied" : "Apply"}
            </button>
          </div>

          {promoApplied && (
            <div className="mt-3 flex items-center justify-between rounded-lg bg-[#EEE6F4] px-3 py-2 dark:bg-[#30243A]">
              <div className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#795A9C] text-white">
                  <Check size={11} />
                </span>

                <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#795A9C] dark:text-[#D8C2E8]">
                  {promoCode.toUpperCase()} applied
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPromoCode("");
                  setPromoApplied(false);
                }}
                className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#766A80] transition-colors hover:text-[#40344D] dark:text-[#B9A9C7] dark:hover:text-white"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {/* TOTALS */}
        <div className="mt-7">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-wide text-[#766A80] dark:text-[#B9A9C7]">
                Subtotal
              </span>

              <span className="header text-[13px] font-semibold text-[#40344D] dark:text-[#F2EAF8]">
                Rs.{" "}
                {subtotal.toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}
              </span>
            </div>

            {promoApplied && (
              <div className="flex items-center justify-between">
                <span className="text-[11px] tracking-wide text-[#795A9C] dark:text-[#B99AD8]">
                  Discount
                </span>

                <span className="header text-[13px] font-semibold text-[#795A9C] dark:text-[#B99AD8]">
                  − Rs.{" "}
                  {promoDiscount.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-wide text-[#766A80] dark:text-[#B9A9C7]">
                Shipping
              </span>

              <span className="text-[10px] text-[#766A80]/70 dark:text-[#B9A9C7]/60">
                Enter shipping address
              </span>
            </div>
          </div>

          {/* Grand Total */}
          <div className="mt-5 rounded-2xl border border-[#D7C8E4] bg-[#EEE6F4] p-4 dark:border-[#51415F] dark:bg-[#30243A] sm:p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="header text-[16px] font-bold tracking-tight text-[#40344D] dark:text-[#F2EAF8]">
                  Your total
                </p>

                <p className="mt-1 text-[8px] uppercase tracking-[0.12em] text-[#766A80] dark:text-[#B9A9C7]">
                  Including applicable charges
                </p>
              </div>

              <span className="header text-2xl font-bold tracking-tight text-[#40344D] dark:text-[#F2EAF8]">
                Rs.{" "}
                {(subtotal - (promoApplied ? promoDiscount : 0)).toLocaleString(
                  undefined,
                  {
                    maximumFractionDigits: 0,
                  },
                )}
              </span>
            </div>
          </div>
        </div>

        {/* PAYMENT ACTIONS */}
        <div className="mt-6 border-t border-[#D7C8E4] pt-6 dark:border-[#51415F]">
          {/* Place Order */}
          <button
            type="submit"
            className="group flex h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#40344D] px-6 text-white shadow-[0_8px_22px_rgba(64,52,77,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#795A9C] hover:shadow-[0_12px_28px_rgba(64,52,77,0.2)] active:translate-y-0 dark:bg-[#B99AD8] dark:text-[#241B2D] dark:hover:bg-[#C9AFE2] sm:px-8"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
              Place order
            </span>

            <ArrowRight
              size={15}
              strokeWidth={1.8}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#D7C8E4] dark:bg-[#51415F]" />
            <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-[#766A80]/60 dark:text-[#B9A9C7]/60">
              Or choose another way
            </span>
            <span className="h-px flex-1 bg-[#D7C8E4] dark:bg-[#51415F]" />
          </div>

          {/* QR Payment */}
          <button
            type="button"
            onClick={() => setPaymentStep("payment-method")}
            className="group flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#D7C8E4] bg-[#F8F4FB] px-6 text-[#40344D] transition-all duration-300 hover:border-[#987BB2] hover:bg-[#EEE6F4] active:scale-[0.99] dark:border-[#51415F] dark:bg-[#241B2D] dark:text-[#F2EAF8] dark:hover:border-[#B99AD8] dark:hover:bg-[#30243A] sm:px-8"
          >
            <QrCode
              size={15}
              strokeWidth={1.7}
              className="text-[#795A9C] dark:text-[#B99AD8]"
            />

            <span className="text-[9px] font-bold uppercase tracking-[0.16em]">
              Pay via QR
            </span>

            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>

          <p className="mt-4 text-center text-[8px] leading-5 tracking-[0.04em] text-[#766A80]/65 dark:text-[#B9A9C7]/60">
            Thoughtfully sourced. Carefully packed.
            <br />A little piece of the hills, on its way to you.
          </p>
        </div>

        {paymentStep === "payment-method" && (
          <PaymentMethod
            total={finalTotal}
            onSelect={(method) => {
              setPaymentMethod(method);
              setPaymentStep("qr");
            }}
            onBack={() => setPaymentStep("checkout")}
          />
        )}

        {paymentStep === "qr" && paymentMethod && (
          <QRPayment
            method={paymentMethod}
            total={finalTotal}
            transactionId={transactionId}
            setTransactionId={setTransactionId}
            onBack={() => {
              setTransactionId("");
              setPaymentStep("payment-method");
            }}
            onComplete={() => {
              setPaymentStep("confirmation");
            }}
          />
        )}

        {paymentStep === "confirmation" && (
          <PaymentConfirmation
            orderNumber="LH-1024"
            method={paymentMethod?.name}
            total={finalTotal}
          />
        )}
      </div>
    </aside>
  );
};

export default Checkout;
