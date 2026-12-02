import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import error from "../assets/icon/error.svg";
import Button from "./Button";

const NotFound = () => {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-ink px-6 py-20 text-lightCream sm:px-10 lg:px-16">
      {/* BACKGROUND WATERMARK */}
      <div className="pointer-events-none absolute inset-0 z-[-1] flex items-center justify-center">
        <motion.img
          src={error}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-[75vw] w-[75vw] max-h-[760px] max-w-[760px] object-contain opacity-[0.055] sm:h-[60vw] sm:w-[60vw] lg:h-[45vw] lg:w-[45vw]"
        />
      </div>

      {/* ATMOSPHERIC LIGHT */}
      <div
        className="pointer-events-none absolute inset-0 z-[-1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(185,154,216,0.10), transparent 60%)",
        }}
      />

      {/* EDGE OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-[-1] bg-gradient-to-b from-ink/20 via-transparent to-ink/60" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 mx-auto w-full max-w-xl text-center"
      >
        {/* EYEBROW */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mb-7 text-[10px] font-semibold uppercase tracking-[0.35em] text-lightCream/50"
        >
          Laali Hills · Lost in the hills
        </motion.p>

        {/* ERROR NUMBER */}
        <h1 className="font-heading text-[clamp(7rem,22vw,13rem)] font-bold leading-[0.8] tracking-[-0.09em] text-lightCream/[0.92]">
          404
        </h1>

        {/* DIVIDER */}
        <div className="mx-auto my-9 h-px w-12 bg-lightCream/30" />

        {/* MESSAGE */}
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-lightCream sm:text-3xl">
          Looks like you've wandered off.
        </h2>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-lightCream/60 sm:text-base">
          This path leads nowhere, but there's still plenty to discover in the
          hills. Let's get you back on track.
        </p>

        {/* CTA */}
        <div className="mt-9 flex justify-center">
          <Button to="/" variant="light" className="group">
            <span className="flex items-center gap-3">Return to the hills</span>
          </Button>
        </div>

        {/* FOOTER NOTE */}
        <p className="mt-14 text-[9px] font-medium uppercase tracking-[0.24em] text-lightCream/30">
          When the hills are happy, they are Laali.
        </p>
      </motion.div>
    </main>
  );
};

export default NotFound;
