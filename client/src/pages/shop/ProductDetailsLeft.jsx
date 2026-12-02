import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Gift, Leaf, MapPin, Mountain, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import RoastLevel from "./RoastLevel";
import OxidationLevel from "./OxidationLevel";

const ProductDetailsLeft = ({
  product,
  productType,
  setProductType,
  productOptions = [],
  setCurrentProduct,
}) => {
  if (!product) return null;

  const isBeans = productType === "beans";

  const filteredOptions = productOptions.filter((option) =>
    isBeans ? option.category === "coffee" : option.category === "tea",
  );
  const optionCount = Math.max(filteredOptions.length, 1);

  const productDescription = product.shortDescription || product.description;

  const productTypeLabel = isBeans
    ? "Specialty Coffee"
    : product.teaType || "Specialty Tea";

  const productTaste =
    product.taste || product.flavors?.join(", ") || "Not specified";

  const productHeight = product.altitude || product.height || "Not specified";

  const details = [
    {
      label: "Origin",
      value: product.origin,
      icon: MapPin,
    },
    {
      label: "Product Type",
      value: productTypeLabel,
      icon: isBeans ? Coffee : Leaf,
    },
    {
      label: isBeans ? "Roast Level" : "Oxidation",
      value: isBeans
        ? product.roastLevel
          ? `${product.roastLevel}/5`
          : null
        : product.oxidation || null,
      icon: Sparkles,
    },
    {
      label: "Taste Profile",
      value: productTaste,
      icon: Coffee,
    },
    {
      label: "Grown At",
      value: productHeight,
      icon: Mountain,
    },
  ].filter((detail) => detail.value);

  return (
    <section
      className="relative w-full overflow-hidden text-[#40344D] transition-colors duration-300 dark:text-[#F2EAF8]"
      style={{ backgroundColor: product.color || product.imageColor }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 " />
        {product.characterImage && (
          <AnimatePresence mode="wait">
            <motion.img
              key={product.characterImage}
              src={product.characterImage}
              alt={product.name}
              initial={{ opacity: 0, x: -24, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -18, scale: 0.98 }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute bottom-0 left-0 h-[38%] w-[72%] object-contain object-bottom opacity-20 sm:h-[52%] sm:w-[56%] sm:opacity-40 lg:h-[88%] lg:w-[48%] lg:opacity-70"
            />
          </AnimatePresence>
        )}
      </div>
      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1240px] flex-col gap-5 px-4 pb-8 pt-5 sm:gap-6 sm:px-7 lg:ml-auto lg:px-10 lg:py-8">
        <div className="ml-auto flex w-full max-w-[420px] flex-wrap items-center justify-between gap-3">
          <div className="relative isolate flex rounded-full border border-white/20 bg-[#241B2D]/35 p-1 backdrop-blur-md">
            <motion.div
              className="absolute bottom-1 left-1 top-1 z-0 w-[calc((100%-8px)/2)] rounded-full bg-[#F8F4FB] shadow-sm"
              animate={{
                x: productType === "leaves" ? "100%" : "0%",
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 26,
                mass: 0.8,
              }}
            />

            {[
              { id: "beans", label: "Coffee", icon: Coffee },
              { id: "leaves", label: "Tea", icon: Leaf },
            ].map((option) => {
              const active = productType === option.id;
              const Icon = option.icon;

              return (
                <motion.button
                  key={option.id}
                  type="button"
                  onClick={() => setProductType(option.id)}
                  whileTap={{ scale: 0.97 }}
                  className={`relative z-10 flex min-w-[96px] cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors sm:min-w-[112px] sm:px-4 ${
                    active ? "text-[#40344D]" : "text-white/75 hover:text-white"
                  }`}
                >
                  <Icon size={14} />
                  <span>{option.label}</span>
                </motion.button>
              );
            })}
          </div>

          <Link
            to="/gift"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/90 transition-colors hover:bg-white/20"
          >
            <Gift size={14} strokeWidth={1.8} />
            Gifts
          </Link>
        </div>

        <div className="ml-auto flex w-full max-w-[420px] flex-col gap-4 sm:gap-5 lg:flex-1 lg:justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={product._id || product.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-white/20 bg-[#241B2D]/70 px-5 py-5 shadow-[0_12px_35px_rgba(36,27,45,0.12)] backdrop-blur-md sm:px-6 sm:py-6"
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/65">
                {isBeans
                  ? Number(product.roastLevel) <= 2
                    ? "Light Roast"
                    : Number(product.roastLevel) === 3
                    ? "Medium Roast"
                    : "Dark Roast"
                  : "Nepali Specialty Tea"}
              </p>
              <h2 className="header mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                {product.name}
              </h2>
              {productDescription && (
                <p className="mt-2 max-w-md text-xs leading-6 text-white/80 sm:text-sm">
                  {productDescription}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="rounded-3xl border border-white/15 bg-[#241B2D]/65 p-4 backdrop-blur-md sm:p-5">
            <div>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/65">
                Discover {isBeans ? "coffee origins" : "tea collection"}
              </p>
              <div
                className="relative grid w-full rounded-full border border-white/15 bg-black/10 p-1"
                style={{
                  gridTemplateColumns: `repeat(${optionCount}, minmax(0, 1fr))`,
                }}
              >
                <motion.div
                  className="absolute inset-y-1 rounded-full bg-[#F8F4FB] shadow-sm"
                  style={{
                    width: `calc((100% - 8px) / ${optionCount})`,
                  }}
                  animate={{
                    left: `calc(4px + ${filteredOptions.findIndex(
                      (option) => option._id === product._id,
                    )} * ((100% - 8px) / ${optionCount}))`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />

                {filteredOptions.map((option) => {
                  const active = product._id === option._id;
                  const label = isBeans
                    ? option.origin
                    : option.teaType || option.origin;

                  return (
                    <button
                      key={option._id}
                      type="button"
                      onClick={() => setCurrentProduct(option)}
                      className={`relative z-10 flex min-h-10 min-w-0 items-center justify-center whitespace-nowrap rounded-full px-1 py-2 text-center text-[9px] font-semibold transition-colors sm:px-2 sm:text-[11px] ${
                        active
                          ? "text-[#40344D]"
                          : "cursor-pointer text-white/80 hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 border-t border-white/15 pt-4">
              {isBeans ? (
                <RoastLevel
                  roastLevel={product.roastLevel}
                  products={filteredOptions}
                  onProductChange={setCurrentProduct}
                />
              ) : (
                <OxidationLevel
                  oxidation={product.oxidation}
                  products={filteredOptions}
                  onProductChange={setCurrentProduct}
                />
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-[#241B2D]/65 p-4 backdrop-blur-md sm:p-5">
            <h2 className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/65">
              Product profile
            </h2>

            {product.flavors?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {product.flavors.map((flavor) => (
                  <span
                    key={flavor}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white/90"
                  >
                    {flavor}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {details
                .filter(
                  (detail) =>
                    detail.label !== "Origin" &&
                    !(
                      product.flavors?.length &&
                      detail.label === "Taste Profile"
                    ),
                )
                .map((detail) => {
                  const DetailIcon = detail.icon;

                  return (
                    <div
                      key={detail.label}
                      className="rounded-2xl border border-white/10 bg-black/10 p-3"
                    >
                      <div className="flex items-center gap-2">
                        <DetailIcon
                          size={13}
                          className="shrink-0 text-white/70"
                        />
                        <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-white/60">
                          {detail.label}
                        </p>
                      </div>
                      <p className="mt-2 text-[10px] font-medium leading-relaxed text-white/90">
                        {detail.value}
                      </p>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsLeft;
