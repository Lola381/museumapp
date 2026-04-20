import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import girlPearl from "@/assets/girl-pearl-earing.png";
import starryNight from "@/assets/compressed/Van_Gogh_-_Starry_Night_.jpg";

export default function Home() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "calc(100vh - 80px)", minHeight: "700px" }}>
      {/* THE ART - top left, overlapping with image */}
      <motion.div
        className="absolute top-[5%] left-6 md:left-10 z-10 select-none pointer-events-none"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <h1 className="museum-heading leading-[0.88] text-[clamp(5.5rem,15vw,14rem)]">
          THE
          <br />
          ART
        </h1>
      </motion.div>

      {/* Center artwork - positioned center, overlapping text */}
      <motion.div
        className="absolute z-20"
        style={{
          top: "0",
          left: "22%",
          width: "clamp(280px, 42vw, 500px)",
          height: "100%",
        }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Link to="/artwork/girl-with-a-pearl-earring" className="block h-full group">
          <img
            src={girlPearl}
            alt="Girl with a Pearl Earring"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            width={768}
            height={1024}
          />
        </Link>
      </motion.div>

      {/* Eagle icon + Right side info text */}
      <motion.div
        className="absolute top-[10%] z-10 max-w-[200px] text-left hidden md:block"
        style={{ right: "clamp(24px, 5vw, 60px)" }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="mb-4 opacity-40">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="text-foreground">
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="40" fill="currentColor" opacity="0.5">🦅</text>
          </svg>
        </div>
        <p className="font-ogg-italic text-[13px] leading-[1.65] text-muted-foreground">
          Each work is an encounter with time — where beauty does not fade, but
          transforms. We invite you to experience art not as an object on display,
          but as a living dialogue between the artist and the viewer.
        </p>
      </motion.div>

      {/* OPEN DAILY - right side, below description */}
      <motion.div
        className="absolute z-10 hidden md:block"
        style={{ top: "50%", right: "clamp(24px, 5vw, 60px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-baseline gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-foreground font-semibold">Open Daily</p>
          <div className="text-right">
            <p className="text-[12px] text-foreground font-body">10:00 AM</p>
            <p className="text-[12px] text-foreground font-body">— 06:00 PM</p>
          </div>
        </div>
      </motion.div>

      {/* Bottom: IS ALWAYS / A Story / TELLS */}
      <motion.div
        className="absolute bottom-[1%] z-30 select-none pointer-events-none"
        style={{ right: "0", left: "18%" }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        <div className="text-right pr-6 md:pr-10">
          <p className="museum-heading leading-[0.82] text-[clamp(3.5rem,10vw,10rem)] tracking-tight">
            <span className="text-[0.5em] tracking-[0.05em]">IS </span>ALWAYS
          </p>
          <p className="font-ogg-italic text-[clamp(1.8rem,4.5vw,4rem)] leading-none -mt-2" style={{ color: "hsl(var(--museum-red))" }}>
            A Story
          </p>
          <p className="museum-heading leading-[0.82] text-[clamp(4rem,12vw,12rem)] tracking-tight -mt-2">
            TELLS
          </p>
        </div>
      </motion.div>

      {/* Bottom left: Buy Ticket card — uses Starry Night thumbnail */}
      <motion.div
        className="absolute bottom-[4%] left-6 md:left-10 z-30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Link to="/tickets" className="block group">
          <div className="flex flex-col items-start gap-1 py-4 px-5 transition-colors duration-300" style={{ background: "hsl(var(--museum-dark))", color: "hsl(var(--museum-cream))" }}>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
              Buy Ticket
            </span>
            <div className="w-full border-t border-dashed mt-2 pt-3" style={{ borderColor: "hsl(var(--museum-cream) / 0.25)" }}>
              <div className="w-16 h-12 overflow-hidden border" style={{ borderColor: "hsl(var(--museum-gold))" }}>
                <img
                  src={starryNight}
                  alt=""
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
}
