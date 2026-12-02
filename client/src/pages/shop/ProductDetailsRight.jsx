import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const getContrastTextColor = (color) => {
  const match = /^#?([0-9a-f]{6})$/i.exec(color || "");

  if (!match) return "#FFFFFF";

  const channels = match[1].match(/.{2}/g).map((value) => {
    const channel = parseInt(value, 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance =
    0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];

  return luminance > 0.22 ? "#241B2D" : "#FFFFFF";
};

const ProductDetailsRight = ({
  product,
  selectedSize,
  setSelectedSize,
  selectedGrind,
  setSelectedGrind,
  quantity,
  setQuantity,
  purchaseType,
  setPurchaseType,
  frequency,
  setFrequency,
  onAddToCart,
  onCartOpen,
  darkMode,
  onThemeToggle,
}) => {
  const [activeInfo, setActiveInfo] = useState("Taste");
  const [added, setAdded] = useState(false);
  const [frequencyOpen, setFrequencyOpen] = useState(false);

  const frequencyOptions = [
    "Weekly",
    "Every 2 Weeks",
    "Every 4 Weeks",
    "Every 8 Weeks",
  ];

  const isCoffee = product?.type === "beans";
  const productColor = product?.color || product?.imageColor || "#795A9C";
  const productColorText = getContrastTextColor(productColor);
  const productTint = `color-mix(in srgb, ${productColor} 12%, #F6F2FB)`;
  const productMidTint = `color-mix(in srgb, ${productColor} 50%, #FFFFFF)`;
  const productBorderTint = `color-mix(in srgb, ${productColor} 35%, #D7C8E4)`;

  const subscriptionDiscount = product?.subscriptionDiscount ?? 0.1;

  const unitPrice = selectedSize?.price
    ? purchaseType === "subscribe"
      ? selectedSize.price * (1 - subscriptionDiscount)
      : selectedSize.price
    : 0;

  const originalTotal = selectedSize?.price * quantity;
  const discountedTotal = originalTotal * 0.9;

  const handleAddToCart = () => {
    onAddToCart();

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 3000);
  };

  const infoOptions = ["Taste", "Origin", "Ritual", "Order"];

  return (
    <div
      className="relative my-8 flex h-fit w-[calc(100vw-2rem)] max-w-xl flex-col justify-between self-center overflow-hidden rounded-[2rem] border border-deepPurple/45 bg-[#F6F2FB] text-[#40344D] shadow-[0_20px_70px_rgba(64,52,77,0.10)] transition-colors duration-300 dark:border-[#51415F] dark:bg-[#241B2D] dark:text-[#F2EAF8] dark:shadow-[0_20px_70px_rgba(0,0,0,0.30)] sm:my-12 lg:my-0 lg:w-full"
      style={
        darkMode
          ? undefined
          : {
              backgroundColor: productTint,
              borderColor: productBorderTint,
            }
      }
    >
      {/* TOP — INFORMATION */}
      <div className="z-10 min-h-0 min-h-[420px] shrink-0 overflow-y-auto sm:min-h-[500px] ">
        <div className="flex flex-col">
          {/* TOP NAV */}
          <div
            className="flex shrink-0 items-center justify-between gap-4 border-b border-[#D7C8E4] px-6 py-5 transition-colors duration-300 dark:border-[#51415F] sm:px-8 lg:px-10"
            style={darkMode ? undefined : { borderColor: productBorderTint }}
          >
            {/* INFO NAV */}
            <div className="min-w-0 flex-1">
              <div
                className="relative grid w-full max-w-lg grid-cols-4 rounded-full border border-[#D7C8E4] bg-[#D7C8E4] p-1 transition-colors duration-300 dark:border-[#51415F] dark:bg-[#30243A] sm:max-w-3xl"
                style={
                  darkMode
                    ? undefined
                    : {
                        backgroundColor: productMidTint,
                        borderColor: productBorderTint,
                      }
                }
              >
                <motion.div
                  className="absolute inset-y-1 rounded-full bg-[#F8F4FB] shadow-[0_2px_8px_rgba(64,52,77,0.12)] transition-colors duration-300 dark:bg-[#493853]"
                  style={{
                    width: `calc((100% - 8px) / ${infoOptions.length})`,
                    ...(darkMode
                      ? {}
                      : {
                          backgroundColor: productColor,
                          color: productColorText,
                        }),
                  }}
                  animate={{
                    left: `calc(4px + ${infoOptions.indexOf(
                      activeInfo,
                    )} * ((100% - 8px) / ${infoOptions.length}))`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />

                {infoOptions.map((item) => {
                  const active = activeInfo === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setActiveInfo(item)}
                      className={`relative z-10 flex h-9 min-w-0 items-center justify-center rounded-full px-2 text-[9px] tracking-[0.04em] transition-colors duration-300 sm:px-4 sm:text-[12px] ${
                        active
                          ? "font-semibold text-[#40344D] dark:text-[#F2EAF8]"
                          : "cursor-pointer text-[#766A80] hover:text-[#40344D] dark:text-[#B9A9C7] dark:hover:text-[#F2EAF8]"
                      }`}
                      style={
                        active && !darkMode
                          ? { color: productColorText }
                          : undefined
                      }
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ACTIONS */}
            <button
              type="button"
              onClick={onThemeToggle}
              aria-label="Toggle dark mode"
              className="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D7C8E4] bg-[#F8F4FB] px-3 text-[8px] font-bold uppercase tracking-[0.16em] text-[#40344D] transition-all duration-300 hover:border-[#987BB2] hover:bg-[#EEE6F4] dark:border-[#51415F] dark:bg-[#30243A] dark:text-[#F2EAF8] dark:hover:border-[#B99AD8] dark:hover:bg-[#493853] sm:px-4 sm:text-[9px]"
              style={
                darkMode
                  ? undefined
                  : {
                      backgroundColor: productTint,
                      borderColor: productBorderTint,
                    }
              }
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </div>

          {/* INFORMATION CONTENT */}
          <div className="px-6 py-3 sm:px-8 sm:pt-5 lg:px-9">
            <AnimatePresence mode="wait">
              {activeInfo === "Taste" && (
                <InfoPanel key="Taste" title="Taste">
                  <h1 className="header max-w-lg text-3xl leading-8 text-[#40344D] dark:text-[#F2EAF8]">
                    {product.origin || product.name}{" "}
                    <span className="italic text-[#795A9C]">
                      {product.process || product.teaType || product.category}
                    </span>
                  </h1>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-[#766A80] dark:text-[#C7BACF]">
                    {product.description}
                  </p>
                  {product.flavors?.length > 0 && (
                    <div className="mt-7">
                      <div className="flex flex-wrap gap-2">
                        {product.flavors.map((flavor) => (
                          <span
                            key={flavor}
                            className="rounded-full border border-[#D7C8E4] bg-white/50 px-3 py-2 text-[10px] font-semibold tracking-[0.02em] text-[#62566C] dark:border-[#51415F] dark:bg-white/5 dark:text-[#D8C8E4]"
                            style={
                              darkMode
                                ? undefined
                                : {
                                    backgroundColor: `color-mix(in srgb, ${productColor} 12%, #FFFFFF)`,
                                    borderColor: productBorderTint,
                                  }
                            }
                          >
                            {flavor}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </InfoPanel>
              )}

              {activeInfo === "Origin" && (
                <InfoPanel key="Origin" title="Origin">
                  <div className="max-w-lg">
                    <h3 className="header text-3xl leading-none  md:text-3xl dark:text-lightWhite">
                      Know your origin.
                    </h3>

                    {product.info?.origin?.blurb ? (
                      <p className="mt-5 text-sm leading-7 text-ink/80 dark:text-lightWhite">
                        {product.info.origin.blurb}
                      </p>
                    ) : (
                      <p className="mt-5 text-sm leading-7 text-ink/60 dark:text-lightWhite/70">
                        Origin details coming soon.
                      </p>
                    )}

                    <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6">
                      {product.altitude && (
                        <InfoValue
                          label="Altitude"
                          value={product.altitude}
                          productColor={productColor}
                          darkMode={darkMode}
                        />
                      )}
                      {product.process && (
                        <InfoValue
                          label="Process"
                          value={product.process}
                          productColor={productColor}
                          darkMode={darkMode}
                        />
                      )}
                      {product.info?.variety?.value && (
                        <InfoValue
                          label="Variety"
                          value={product.info.variety.value}
                          productColor={productColor}
                          darkMode={darkMode}
                        />
                      )}
                      {product.info?.harvest?.value && (
                        <InfoValue
                          label="Harvest"
                          value={product.info.harvest.value}
                          productColor={productColor}
                          darkMode={darkMode}
                        />
                      )}
                    </div>
                  </div>
                </InfoPanel>
              )}

              {activeInfo === "Ritual" && (
                <InfoPanel key="Ritual" title="Ritual">
                  {product.ritual ? (
                    <RitualPanel
                      ritual={product.ritual}
                      productColor={productColor}
                      productColorText={productColorText}
                      darkMode={darkMode}
                    />
                  ) : (
                    <p className="text-sm font-light leading-7 text-ink/60 dark:text-lightWhite">
                      Ritual information coming soon.
                    </p>
                  )}
                </InfoPanel>
              )}

              {activeInfo === "Order" && (
                <InfoPanel key="Order" title="Order">
                  <OrderPanel
                    product={product}
                    isCoffee={isCoffee}
                    purchaseType={purchaseType}
                    setPurchaseType={setPurchaseType}
                    frequency={frequency}
                    setFrequency={setFrequency}
                    frequencyOptions={frequencyOptions}
                    frequencyOpen={frequencyOpen}
                    setFrequencyOpen={setFrequencyOpen}
                    selectedSize={selectedSize}
                    setSelectedSize={setSelectedSize}
                    selectedGrind={selectedGrind}
                    setSelectedGrind={setSelectedGrind}
                    quantity={quantity}
                    setQuantity={setQuantity}
                    productColor={productColor}
                    productColorText={productColorText}
                    darkMode={darkMode}
                  />
                </InfoPanel>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      {/* FIXED PURCHASE BAR */}
      <div
        className="shrink-0 border-t border-[#E6DDEC] bg-[#EEE8F4] px-6 py-5 text-[#40344D] transition-colors duration-300 dark:border-[#51415F] dark:bg-[#30243A] dark:text-[#F2EAF8] sm:px-8 lg:px-9"
        style={
          darkMode
            ? undefined
            : {
                backgroundColor: productMidTint,
                borderColor: productBorderTint,
              }
        }
      >
        {" "}
        <div className="flex items-center justify-between gap-5">
          {/* PRODUCT SUMMARY */}
          <div className="min-w-0">
            <p className="header truncate text-base font-bold ">
              {product.name}
            </p>
            <p className="truncate text-[12px] text-[#766A80] dark:text-[#B9A9C7]">
              {selectedGrind} · {selectedSize?.grams}g · Qty {quantity}
            </p>
          </div>

          {/* PRICE + CART */}
          <div className="flex shrink-0 items-center gap-5 sm:gap-7">
            {/* <span className="header text-md">Rs. {total.toLocaleString()}</span> */}

            {purchaseType === "subscribe" ? (
              <div className="flex items-baseline gap-2">
                <span className="header text-lg font-bold text-[#40344D] dark:text-[#F2EAF8]">
                  Rs. {discountedTotal.toLocaleString()}
                </span>

                <span className="text-sm text-ink/35 line-through dark:text-lightWhite/35">
                  Rs. {originalTotal.toLocaleString()}
                </span>
              </div>
            ) : (
              <span className="header text-lg text-ink dark:text-lightWhite">
                NPR. {originalTotal.toLocaleString()}
              </span>
            )}

            <button
              type="button"
              onClick={handleAddToCart}
              className="cursor-pointer rounded-full bg-[#40344D] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#795A9C] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#987BB2] focus-visible:ring-offset-2 active:scale-[0.97] dark:focus-visible:ring-offset-[#30243A]"
              style={
                darkMode
                  ? undefined
                  : {
                      backgroundColor: productColor,
                      color: productColorText,
                    }
              }
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
      {/* SUCCESS NOTIFICATION */}
      <AnimatePresence>
        {added && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed left-1/2 top-24 z-[120] -translate-x-1/2 rounded-xl bg-[#40344D] px-6 py-4 text-center text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F2EAF8] shadow-2xl"
            style={
              darkMode
                ? undefined
                : {
                    backgroundColor: productColor,
                    color: productColorText,
                  }
            }
          >
            Added to Cart
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const InfoPanel = ({ title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    <div className="mt-1">{children}</div>
  </motion.div>
);

const InfoValue = ({ label, value, productColor, darkMode }) => (
  <div
    className="rounded-2xl border border-ink/5 bg-raised px-4 py-4 transition-colors duration-300 hover:border-ink/10 hover:bg-lightWhite dark:border-lightCream/10 dark:bg-ink/20 dark:hover:border-lightCream/15 dark:hover:bg-ink/30 sm:px-5 sm:py-5"
    style={
      darkMode
        ? undefined
        : {
            backgroundColor: `color-mix(in srgb, ${productColor} 12%, #FFFFFF)`,
            borderColor: `color-mix(in srgb, ${productColor} 35%, #D7C8E4)`,
          }
    }
  >
    <span className="text-[7px] font-medium uppercase tracking-[0.28em] text-stone dark:text-lightCream/45">
      {label}
    </span>

    <p className="mt-2 text-sm font-medium leading-5 tracking-[-0.01em] text-ink dark:text-lightCream/90">
      {value || "—"}
    </p>
  </div>
);

const PurchaseOption = ({ active, onClick, activeStyle, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl px-2 py-2 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#987BB2] focus-visible:ring-offset-1 dark:focus-visible:ring-offset-[#241B2D] ${
      active
        ? "bg-[#40344D] text-white shadow-sm shadow-[#40344D]/15 dark:bg-[#B99AD8] dark:text-[#241B2D] dark:shadow-black/20"
        : "text-[#766A80] hover:bg-[#EEE6F4] hover:text-[#40344D] dark:text-[#B9A9C7] dark:hover:bg-[#493853] dark:hover:text-[#F2EAF8]"
    }`}
    style={active ? activeStyle : undefined}
  >
    {children}
  </button>
);

const RitualPanel = ({ ritual, productColor, productColorText, darkMode }) => {
  const isCoffee = ritual.type === "pour-over";

  return (
    <div className="mx-auto w-full max-w-xl text-center ">
      {/* METHOD */}
      <div className="">
        <h3 className="header text-xl md:text-3xl leading-none tracking-[0.01em] dark:text-lightWhite ">
          {ritual.method}
        </h3>
      </div>

      {/* BREW VARIABLES */}
      <div className="mx-auto mt-2  flex gap-10 justify-center max-w-sm gap-y-4 sm:grid-cols-4   ">
        <RitualStat value={ritual.dose} label={ritual.doseLabel} />
        <RitualStat value={ritual.water} label={ritual.waterLabel} />
        <RitualStat value={ritual.temperature} label="Temp" />

        {isCoffee && ritual.ratio && (
          <RitualStat value={ritual.ratio} label="Ratio" />
        )}
      </div>

      {/* TIMER */}
      <div className="">
        {isCoffee ? (
          <CoffeeTimer
            ritual={ritual}
            productColor={productColor}
            productColorText={productColorText}
            darkMode={darkMode}
          />
        ) : (
          <TeaTimer
            ritual={ritual}
            productColor={productColor}
            productColorText={productColorText}
            darkMode={darkMode}
          />
        )}
      </div>
    </div>
  );
};

const RitualStat = ({ value, label }) => (
  <div className="flex flex-col items-center text-center  ">
    <p className="text-lg tracking-[-0.03em] text-ink dark:text-lightWhite">
      {value}
    </p>
    <p className="text-[7px] uppercase tracking-[0.2em] text-ink/75 dark:text-lightWhite/55">
      {label}
    </p>
  </div>
);

const CoffeeTimer = ({ ritual, productColor, productColorText, darkMode }) => {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  const totalTime = ritual.totalTime || 180;
  const steps = ritual.steps || [];

  const currentStep = useMemo(() => {
    return (
      [...steps].reverse().find((step) => elapsed >= step.time) || steps[0]
    );
  }, [steps, elapsed]);

  const progress = Math.min(elapsed / totalTime, 1);
  const circumference = 2 * Math.PI * 86;

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setElapsed((current) => {
        if (current >= totalTime) {
          setRunning(false);
          return totalTime;
        }

        return current + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running, totalTime]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  };

  const handleStart = () => {
    if (elapsed >= totalTime) {
      setElapsed(0);
    }

    setRunning(true);
  };

  const handlePause = () => {
    setRunning(false);
  };

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
  };

  const isComplete = elapsed >= totalTime;

  return (
    <div className="flex w-full flex-col items-center text-center">
      {/* TIMER */}
      <div className="relative h-40 w-40 sm:h-44 sm:w-44">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          {/* TRACK */}
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            className="text-[#D7C8E4]/80 dark:text-[#51415F]"
          />

          {/* PROGRESS */}
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            className="text-[#795A9C] transition-[stroke-dashoffset] duration-500 dark:text-[#B99AD8]"
            style={darkMode ? undefined : { color: productColor }}
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>

        {/* CENTER CONTENT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[7px] font-medium uppercase tracking-[0.24em] text-ink/35 dark:text-lightCream/45">
            {isComplete ? "Brew complete" : currentStep?.label || "Bloom"}
          </span>

          <span className="header mt-1 text-4xl leading-none tracking-[-0.05em] text-ink sm:text-5xl dark:text-lightCream">
            {formatTime(elapsed)}
          </span>

          {!isComplete && currentStep?.water && (
            <span className="mt-2 text-[8px] uppercase tracking-[0.18em] text-ink/40 dark:text-lightCream/40">
              {currentStep.water}
            </span>
          )}
        </div>
      </div>

      {/* CONTROLS */}
      <div className=" flex items-center justify-center gap-2">
        {!running ? (
          <button
            type="button"
            onClick={handleStart}
            className="min-w-[112px] cursor-pointer rounded-full bg-[#40344D] px-6 py-3 text-[8px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#795A9C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#987BB2] focus-visible:ring-offset-2 dark:bg-[#B99AD8] dark:text-[#241B2D] dark:hover:bg-[#C9AFE2] dark:focus-visible:ring-offset-[#241B2D] active:scale-[0.97]"
            style={
              darkMode
                ? undefined
                : {
                    backgroundColor: productColor,
                    color: productColorText,
                  }
            }
          >
            {isComplete ? "Brew Again" : elapsed > 0 ? "Resume" : "Start Brew"}
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePause}
            className="min-w-[112px] cursor-pointer rounded-full bg-[#40344D] px-6 py-3 text-[8px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#795A9C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#987BB2] focus-visible:ring-offset-2 dark:bg-[#B99AD8] dark:text-[#241B2D] dark:hover:bg-[#C9AFE2] dark:focus-visible:ring-offset-[#241B2D] active:scale-[0.97]"
            style={
              darkMode
                ? undefined
                : {
                    backgroundColor: productColor,
                    color: productColorText,
                  }
            }
          >
            Pause
          </button>
        )}

        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-ink/10 dark:border-lightCream/40 px-5 py-3 text-[8px] font-semibold uppercase tracking-[0.2em] text-ink/85 dark:text-lightCream/85 transition-all duration-300 hover:border-ink/25 dark:hover:border-lightCream/25 hover:text-ink dark:hover:text-lightCream cursor-pointer active:scale-[0.97]"
        >
          Reset
        </button>
      </div>

      <div className="mt-3">
        {isComplete && (
          <p className="text-[8px] uppercase tracking-[0.18em] text-ink">
            Ready to enjoy
          </p>
        )}
      </div>
    </div>
  );
};

const TeaTimer = ({ ritual, productColor, productColorText, darkMode }) => {
  const [method, setMethod] = useState("western");
  const [steepIndex, setSteepIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  const steepTimes = [
    { number: 1, duration: 180 },
    { number: 2, duration: 240 },
    { number: 3, duration: 300 },
  ];

  const currentSteep = steepTimes[steepIndex];
  const totalTime = currentSteep.duration;

  const progress = Math.min(elapsed / totalTime, 1);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  };

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setElapsed((current) => {
        if (current >= totalTime) {
          setRunning(false);
          return totalTime;
        }

        return current + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running, totalTime]);

  const handleMethodChange = (nextMethod) => {
    setMethod(nextMethod);
    setSteepIndex(0);
    setElapsed(0);
    setRunning(false);
  };

  const handleSteepChange = (index) => {
    setSteepIndex(index);
    setElapsed(0);
    setRunning(false);
  };

  const handleStart = () => {
    if (elapsed >= totalTime) {
      setElapsed(0);
    }

    setRunning(true);
  };

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
  };

  const isComplete = elapsed >= totalTime;

  return (
    <div className="mx-auto w-full max-w-md ">
      {/* METHOD */}
      <div className="flex flex-col items-center">
        <div
          className="mt-2 flex w-fit items-center justify-center rounded-full bg-ink/5 p-1 dark:bg-cream/15"
          style={
            darkMode
              ? undefined
              : {
                  backgroundColor: `color-mix(in srgb, ${productColor} 12%, #FFFFFF)`,
                }
          }
        >
          {[
            { id: "western", label: "Western" },
            { id: "gongfu", label: "Gongfu" },
          ].map((option) => {
            const active = method === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleMethodChange(option.id)}
                className={`rounded-full py-2.5 px-4 text-[12px] font-semibold  tracking-[0.02em] transition-all duration-300 ${
                  active
                    ? "bg-lightWhite text-ink shadow-sm dark:bg-[#B99AD8] dark:text-[#241B2D]"
                    : "text-ink/40 dark:text-lightWhite hover:text-ink cursor-pointer"
                }`}
                style={
                  active && !darkMode
                    ? {
                        backgroundColor: productColor,
                        color: productColorText,
                      }
                    : undefined
                }
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* STEEP OPTIONS */}
      <div className="mt-3 ">
        <div className="flex justify-center gap-5 ">
          {steepTimes.map((steep, index) => {
            const active = steepIndex === index;

            return (
              <button
                key={steep.number}
                type="button"
                onClick={() => handleSteepChange(index)}
                className={`rounded-4xl border py-1.5 px-3 w-fit text-center  transition-all duration-300 ${
                  active
                    ? "border-[#40344D] bg-[#40344D] text-white dark:border-[#B99AD8] dark:bg-[#B99AD8] dark:text-[#241B2D]"
                    : "cursor-pointer border-[#D7C8E4] text-[#62566C] hover:border-[#987BB2] hover:bg-[#F6F2FB] dark:border-[#51415F] dark:text-[#C7BACF] dark:hover:border-[#987BB2] dark:hover:bg-[#30243A]"
                }`}
                style={
                  active && !darkMode
                    ? {
                        backgroundColor: productColor,
                        borderColor: productColor,
                        color: productColorText,
                      }
                    : undefined
                }
              >
                <p
                  className={`text-[7px] uppercase tracking-[0.18em] font-bold ${
                    active
                      ? "text-lightCream/50 dark:text-[#241B2D]/65"
                      : "text-stone dark:text-[#B9A9C7]"
                  }`}
                  style={
                    active && !darkMode
                      ? { color: productColorText, opacity: 0.72 }
                      : undefined
                  }
                >
                  {steep.number === 1
                    ? "1st"
                    : steep.number === 2
                    ? "2nd"
                    : "3rd"}
                </p>

                <p className=" text-sm">{formatTime(steep.duration)}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* TIMER */}
      <div className="mt-1 text-center">
        <div className="relative mx-auto h-28 md:h-36 w-28 md:w-36">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="82"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              className="text-[#D7C8E4]/80 dark:text-[#51415F]"
            />

            <circle
              cx="100"
              cy="100"
              r="82"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              className="text-[#795A9C] transition-[stroke-dashoffset] duration-500 dark:text-[#B99AD8]"
              style={darkMode ? undefined : { color: productColor }}
              strokeDasharray={2 * Math.PI * 82}
              strokeDashoffset={2 * Math.PI * 82 * (1 - progress)}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[5px] md:text-[7px] uppercase tracking-[0.22em] text-stone dark:text-lightWhite/55">
              {isComplete
                ? "Steep complete"
                : `${currentSteep.number}${
                    currentSteep.number === 1
                      ? "st"
                      : currentSteep.number === 2
                      ? "nd"
                      : "rd"
                  } steep`}
            </span>

            <span className="header mt-1 text-2xl md:text-3xl leading-none tracking-[-0.04em] text-ink dark:text-lightWhite">
              {formatTime(elapsed)}
            </span>

            {!isComplete && (
              <span className="mt-2 text-[7px] uppercase tracking-[0.18em] text-ink/45 dark:text-lightWhite/55">
                {method === "western" ? "Western" : "Gongfu"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div className=" flex justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (isComplete) {
              setElapsed(0);
              setRunning(true);
            } else if (running) {
              setRunning(false);
            } else {
              setRunning(true);
            }
          }}
          className="min-w-[112px] cursor-pointer rounded-full bg-[#40344D] px-6 py-3 text-[8px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#795A9C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#987BB2] focus-visible:ring-offset-2 dark:bg-[#B99AD8] dark:text-[#241B2D] dark:hover:bg-[#C9AFE2] dark:focus-visible:ring-offset-[#241B2D] active:scale-[0.97]"
          style={
            darkMode
              ? undefined
              : {
                  backgroundColor: productColor,
                  color: productColorText,
                }
          }
        >
          {isComplete
            ? "Start Again"
            : running
            ? "Pause"
            : elapsed > 0
            ? "Resume"
            : "Start Steep"}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-ink/10 dark:border-lightCream/55 px-5 py-3 text-[8px] font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-lightCream/75 transition-all duration-300 hover:border-ink/25 hover:text-ink active:scale-[0.97]"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

const OrderPanel = ({
  product,
  isCoffee,
  purchaseType,
  setPurchaseType,
  frequency,
  setFrequency,
  frequencyOptions,
  frequencyOpen,
  setFrequencyOpen,
  selectedSize,
  setSelectedSize,
  selectedGrind,
  setSelectedGrind,
  quantity,
  setQuantity,
  productColor,
  productColorText,
  darkMode,
}) => {
  return (
    <div className="w-full space-y-5 text-[#40344D] dark:text-[#F2EAF8]">
      {/* PURCHASE PLAN + SIZE */}
      <div className="grid grid-cols-2 gap-5 sm:gap-8">
        {/* PURCHASE PLAN */}
        <div className="relative min-w-0">
          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#766A80] dark:text-[#B9A9C7]">
            Purchase plan
          </p>

          <div
            className="grid grid-cols-2 gap-1 rounded-2xl border border-[#D7C8E4] bg-white/65 p-1 dark:border-[#51415F] dark:bg-[#241B2D]/70"
            style={
              darkMode
                ? undefined
                : {
                    backgroundColor: `color-mix(in srgb, ${productColor} 12%, #FFFFFF)`,
                    borderColor: `color-mix(in srgb, ${productColor} 35%, #D7C8E4)`,
                  }
            }
          >
            <PurchaseOption
              active={purchaseType === "one-time"}
              activeStyle={
                darkMode
                  ? undefined
                  : {
                      backgroundColor: productColor,
                      color: productColorText,
                    }
              }
              onClick={() => {
                setPurchaseType("one-time");
                setFrequencyOpen(false);
              }}
            >
              <span className="text-[10px] font-semibold">One time</span>
            </PurchaseOption>

            <PurchaseOption
              active={purchaseType === "subscribe"}
              activeStyle={
                darkMode
                  ? undefined
                  : {
                      backgroundColor: productColor,
                      color: productColorText,
                    }
              }
              onClick={() => {
                setPurchaseType("subscribe");
                setFrequencyOpen(true);
              }}
            >
              <span className="flex flex-col items-center gap-0.5">
                <span className="text-[10px] font-semibold">Subscribe</span>
                <span
                  className={`text-[8px] font-bold tracking-wide text-[#795A9C] ${
                    purchaseType === "subscribe"
                      ? "dark:text-[#241B2D]"
                      : "dark:text-[#C9AFE2]"
                  }`}
                  style={
                    purchaseType === "subscribe" && !darkMode
                      ? { color: productColorText, opacity: 0.72 }
                      : undefined
                  }
                >
                  SAVE 10%
                </span>
              </span>
            </PurchaseOption>
          </div>

          {/* FREQUENCY SELECTOR */}
          <AnimatePresence>
            {purchaseType === "subscribe" && frequencyOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-full z-50 mt-2 w-full min-w-[150px] rounded-2xl border border-[#D7C8E4] bg-[#F8F4FB] p-2 shadow-[0_12px_35px_rgba(64,52,77,0.16)] dark:border-[#51415F] dark:bg-[#382B43] dark:shadow-[0_12px_35px_rgba(0,0,0,0.35)]"
                style={
                  darkMode
                    ? undefined
                    : {
                        backgroundColor: `color-mix(in srgb, ${productColor} 12%, #FFFFFF)`,
                        borderColor: `color-mix(in srgb, ${productColor} 35%, #D7C8E4)`,
                      }
                }
              >
                <p className="px-3 pb-2 pt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#987BB2] dark:text-[#B99AD8]">
                  Delivery frequency
                </p>

                <div className="space-y-1">
                  {frequencyOptions.map((option) => {
                    const active = frequency === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setFrequency(option);
                          setFrequencyOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-[9px] font-medium transition-all duration-200 ${
                          active
                            ? "bg-[#40344D] text-white dark:bg-[#B99AD8] dark:text-[#241B2D]"
                            : "text-[#766A80] hover:bg-[#EEE6F4] hover:text-[#40344D] dark:text-[#B9A9C7] dark:hover:bg-[#493853] dark:hover:text-[#F2EAF8]"
                        }`}
                        style={
                          active && !darkMode
                            ? {
                                backgroundColor: productColor,
                                color: productColorText,
                              }
                            : undefined
                        }
                      >
                        {option}
                        {active && (
                          <span className="text-[10px] font-bold">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SUBSCRIPTION INFO */}
          <AnimatePresence mode="wait">
            {purchaseType === "subscribe" && (
              <motion.div
                key={frequency}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-2 flex items-center gap-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#795A9C] dark:bg-[#B99AD8]" />
                <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#795A9C] dark:text-[#C9AFE2]">
                  {frequency}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SIZE */}
        <div className="min-w-0">
          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#766A80] dark:text-[#B9A9C7]">
            Select size
          </p>

          <div className="flex flex-wrap gap-2">
            {product.sizeOptions?.map((size) => {
              const active = selectedSize?.grams === size.grams;

              return (
                <button
                  key={size.grams}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] cursor-pointer rounded-full border px-3 py-2.5 text-[10px] font-semibold transition-all duration-200 ${
                    active
                      ? "border-[#40344D] bg-[#40344D] text-white shadow-md shadow-[#40344D]/15 dark:border-[#B99AD8] dark:bg-[#B99AD8] dark:text-[#241B2D]"
                      : "border-[#D7C8E4] bg-white/60 text-[#766A80] hover:border-[#987BB2] hover:text-[#40344D] dark:border-[#51415F] dark:bg-[#382B43] dark:text-[#B9A9C7] dark:hover:border-[#987BB2] dark:hover:text-[#F2EAF8]"
                  }`}
                  style={
                    active && !darkMode
                      ? {
                          backgroundColor: productColor,
                          borderColor: productColor,
                          color: productColorText,
                        }
                      : undefined
                  }
                >
                  {size.grams}g
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div
        className="h-px bg-[#D7C8E4]/80 dark:bg-[#51415F]"
        style={
          darkMode
            ? undefined
            : {
                backgroundColor: `color-mix(in srgb, ${productColor} 35%, #D7C8E4)`,
              }
        }
      />

      {/* GRIND / FORM + QUANTITY */}
      <div className="grid grid-cols-2 gap-5 sm:gap-8">
        {/* GRIND / FORM */}
        <div className="min-w-0">
          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#766A80] dark:text-[#B9A9C7]">
            {isCoffee ? "Choose your grind" : "Choose your form"}
          </p>

          <div className="flex flex-wrap gap-2">
            {(isCoffee ? product.grindOptions : product.formOptions)?.map(
              (option) => {
                const active = selectedGrind === option;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedGrind(option)}
                    className={`cursor-pointer rounded-full border px-3 py-2.5 text-[9px] font-semibold transition-all duration-200 ${
                      active
                        ? "border-[#40344D] bg-[#40344D] text-white dark:border-[#B99AD8] dark:bg-[#B99AD8] dark:text-[#241B2D]"
                        : "border-[#D7C8E4] bg-white/60 text-[#766A80] hover:border-[#987BB2] hover:text-[#40344D] dark:border-[#51415F] dark:bg-[#382B43] dark:text-[#B9A9C7] dark:hover:border-[#987BB2] dark:hover:text-[#F2EAF8]"
                    }`}
                    style={
                      active && !darkMode
                        ? {
                            backgroundColor: productColor,
                            borderColor: productColor,
                            color: productColorText,
                          }
                        : undefined
                    }
                  >
                    {option}
                  </button>
                );
              },
            )}
          </div>
        </div>

        {/* QUANTITY */}
        <div className="min-w-0">
          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#766A80] dark:text-[#B9A9C7]">
            Quantity
          </p>

          <div className="inline-flex h-10 items-center gap-4 rounded-full border border-[#D7C8E4] bg-white/65 px-3 dark:border-[#51415F] dark:bg-[#382B43]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-7 w-5 cursor-pointer items-center justify-center text-lg font-light text-[#766A80] transition-colors hover:text-[#40344D] disabled:cursor-not-allowed disabled:opacity-35 dark:text-[#B9A9C7] dark:hover:text-white"
            >
              −
            </button>

            <span className="min-w-4 text-center text-xs font-bold tabular-nums text-[#40344D] dark:text-[#F2EAF8]">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="flex h-7 w-5 cursor-pointer items-center justify-center text-lg font-light text-[#766A80] transition-colors hover:text-[#40344D] dark:text-[#B9A9C7] dark:hover:text-white"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* SUBSCRIPTION NOTE */}
      {purchaseType === "subscribe" && (
        <p className="text-[9px] leading-relaxed text-[#766A80] dark:text-[#B9A9C7]">
          A little something from the hills, delivered on your chosen schedule.
        </p>
      )}
    </div>
  );
};

export default ProductDetailsRight;
