import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import galleryInterior from "@/assets/gallery-interior.jpg";
import ScrollReveal from "@/components/museum/ScrollReveal";

export default function Visit() {
  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-10 pt-8 pb-12" style={{ background: "hsl(var(--museum-cream))" }}>
        <div className="grid md:grid-cols-2 gap-8 items-end">
          <div>
            <motion.h1
              className="museum-heading text-5xl sm:text-7xl md:text-[6rem] font-bold leading-[0.9]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Visit
              <br />
              <span className="text-foreground">The Galler</span>y
            </motion.h1>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={galleryInterior}
              alt="Museum gallery interior"
              className="w-full h-64 md:h-80 object-cover"
            />
          </motion.div>
        </div>

        <motion.p
          className="museum-body-italic text-base max-w-md mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          A dialogue between history and the contemporary. We invite you to experience
          the composition in person at our central headquarters.
        </motion.p>
      </section>

      {/* Hours & Map */}
      <section className="px-6 md:px-10 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <ScrollReveal>
              <p className="museum-label mb-4">Opening Hours</p>
              <div className="space-y-3 text-sm">
                {[
                  { day: "Monday — Friday", hours: "10:00 — 18:00" },
                  { day: "Saturday", hours: "10:00 — 20:00" },
                  { day: "Sunday", hours: "11:00 — 17:00" },
                ].map((item) => (
                  <div key={item.day} className="flex justify-between border-b border-border pb-2">
                    <span className="font-display font-semibold text-foreground">{item.day}</span>
                    <span className="text-muted-foreground">{item.hours}</span>
                  </div>
                ))}
                <div className="flex justify-between">
                  <span className="font-display font-semibold text-foreground">Public Holidays</span>
                  <span className="text-muted-foreground font-medium">Closed</span>
                </div>
              </div>

              <Link to="/tickets" className="ticket-btn mt-6 inline-flex">
                Buy Ticket
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="mt-10">
                <p className="museum-label mb-3">Transport</p>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-display font-semibold text-foreground text-xs uppercase">Metro</p>
                    <p className="text-muted-foreground">
                      Line 2 (Red) & Line 5 (Blue) — Station "Palais Royal"
                    </p>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-xs uppercase">Bus</p>
                    <p className="text-muted-foreground">
                      Lines 21, 27, 39, 67, 68, 69, 72, 95 — Louvre-Rivoli
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1}>
            <div className="relative bg-[#4CAF50] h-80 md:h-full min-h-[300px] flex items-center justify-center overflow-hidden">
              {/* Simplified map */}
              <div className="absolute inset-0 opacity-30">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="1" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="1" />
                  <line x1="0" y1="300" x2="400" y2="300" stroke="white" strokeWidth="1" />
                  <line x1="100" y1="0" x2="100" y2="400" stroke="white" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="400" stroke="white" strokeWidth="1" />
                  <line x1="300" y1="0" x2="300" y2="400" stroke="white" strokeWidth="1" />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-8 h-10 bg-museum-red rounded-t-full flex items-center justify-center">
                  <span className="text-xs" style={{ color: "hsl(var(--museum-cream))" }}>◆</span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 px-3 py-2" style={{ background: "hsl(var(--museum-red))" }}>
                <p className="museum-label text-[9px]" style={{ color: "hsl(var(--museum-cream))" }}>Location</p>
                <p className="text-xs font-medium" style={{ color: "hsl(var(--museum-cream))" }}>
                  75001 Rue de Rivoli, Paris, France
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Inquiries */}
      <section className="px-6 md:px-10 py-16 border-t border-border">
        <div className="grid md:grid-cols-2 gap-12">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-foreground mb-8">Inquiries</h2>
            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-museum-red transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-museum-red transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={3}
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-museum-red transition-colors resize-none"
                />
              </div>
              <button type="button" className="cta-btn">
                Send Inquiry
              </button>
            </form>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal delay={0.1}>
              <p className="museum-label mb-2">Accessibility</p>
              <p className="museum-body text-sm">
                The Abh Museum is fully accessible to visitors with limited mobility.
                Wheelchairs are available at the information desk free of charge.
              </p>
              <div className="flex gap-3 mt-3 text-lg"></div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="museum-label mb-2">Direct Contact</p>
              <p className="font-accent text-lg text-foreground">+33 (0) 1 40 20 50 50</p>
              <p className="font-accent italic text-foreground">visitor.services@abh-museum.art</p>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
