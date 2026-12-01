import { Link } from "react-router-dom";
import { Coffee, Leaf, Gift } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const FooterBt = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let frameId;

    const updateVisibility = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - previousScrollY;

      if (currentScrollY < 40) {
        setIsVisible(true);
      } else if (difference > 8) {
        setIsVisible(false);
      } else if (difference < -8) {
        setIsVisible(true);
      }

      if (Math.abs(difference) > 8) {
        previousScrollY = currentScrollY;
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateVisibility);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  const items = [
    {
      label: "Beans",
      icon: Coffee,
      href: "/#beans",
    },
    {
      label: "Leaves",
      icon: Leaf,
      href: "/#leaves",
    },
    {
      label: "Gifts",
      icon: Gift,
      href: "/#gifts",
    },
  ];

  return (
    <motion.nav
      initial={false}
      animate={{
        y: isVisible ? 0 : 120,
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.94,
      }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-hidden={!isVisible}
      style={{ pointerEvents: isVisible ? "auto" : "none" }}
      className="fixed bottom-4 left-0 right-0 z-[90] px-4 md:hidden"
    >
      <div className="mx-auto flex max-w-80 items-center justify-around rounded-full border border-[#D7C8E4]/25 bg-[#F8F4FB]/95 px-3 py-0 shadow-[0_8px_30px_rgba(64,52,77,0.14)] bg-darkPurple/35 backdrop-blur-[3px]">
        {items.map(({ label, icon: Icon, href }) => (
          <Link
            key={label}
            to={href}
            className="group flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 text-lightCream transition-colors duration-200 hover:bg-[#EEE6F4] hover:text-[#795A9C] active:scale-95"
          >
            <Icon
              size={21}
              strokeWidth={1.7}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />

            <span className="text-[9px] font-semibold uppercase tracking-[0.12em]">
              {label}
            </span>
          </Link>
        ))}
      </div>
    </motion.nav>
  );
};

export default FooterBt;
