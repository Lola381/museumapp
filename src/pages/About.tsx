import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import curators from "@/assets/curators.jpg";
import galleryInterior from "@/assets/gallery-interior.jpg";
import ScrollReveal from "@/components/museum/ScrollReveal";

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-10 pt-8 pb-16 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[80px] border-r-[80px] border-t-[100px] border-l-transparent border-r-transparent opacity-5"
          style={{ borderTopColor: "hsl(var(--museum-red))" }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.p
          className="museum-label mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Our Legacy
        </motion.p>
        <motion.h1
          className="museum-heading text-5xl sm:text-7xl md:text-[8rem] font-bold leading-[0.9] mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          THE LIVING
          <br />
          COMPOSITION
        </motion.h1>

        <motion.p
          className="museum-body-italic text-base md:text-lg max-w-md mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Founded in 1894, Abh stands not as a static vault of history, but as a breathing entity
          where every brushstroke continues to vibrate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/tickets" className="ticket-btn">
            Buy Ticket
          </Link>
        </motion.div>
      </section>

      {/* Curator's Hand */}
      <section className="px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <ScrollReveal>
            <img
              src={curators}
              alt="Curators examining artwork"
              className="w-full h-80 object-cover"
              loading="lazy"
            />
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <h2 className="museum-heading-dark text-3xl md:text-4xl font-bold mb-4">
              The Curator's Hand
            </h2>
            <p className="museum-body text-sm mb-4">
              At the heart of Abh lies the "Digital Curator" philosophy. We believe art is a
              conversation that transcends the canvas. Our mission is to bridge the gap between
              historical weight and digital immediacy.
            </p>
            <p className="font-accent italic text-lg text-foreground mb-4">
              "We do not display art; we choreograph the viewer's journey through time."
            </p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Dr. Elena Maris, Director
            </p>
            <Link to="/gallery" className="cta-btn mt-6 inline-flex text-[10px]">
              Est. 1894
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 md:px-10 py-16 border-t border-border">
        <ScrollReveal>
          <h2 className="museum-heading text-5xl md:text-7xl font-bold mb-4">Mission</h2>
          <p className="museum-body text-sm max-w-lg">
            To preserve the tactile soul of masterpieces while amplifying their resonance
            through innovative technological curation.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          <ScrollReveal delay={0.1}>
            <div className="border border-border p-6">
              <div className="w-8 h-8 rounded-full bg-museum-red mb-4 flex items-center justify-center">
                <span className="text-xs" style={{ color: "hsl(var(--museum-cream))" }}>◉</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Visual Immersion</h3>
              <p className="museum-body text-xs">
                Spatial layouts designed to isolate the observer and the observed.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="border border-border p-6">
              <div className="w-8 h-8 rounded-full bg-museum-dark mb-4 flex items-center justify-center">
                <span className="text-xs" style={{ color: "hsl(var(--museum-cream))" }}>◆</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Digital Provenance</h3>
              <p className="museum-body text-xs">
                Every exhibition is tracked by blockchain of narrative, ensuring the story evolves with every visitor.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 px-6 md:px-10" style={{ background: "hsl(var(--museum-red))" }}>
        <ScrollReveal>
          <blockquote className="font-accent italic text-2xl md:text-4xl text-center leading-snug" style={{ color: "hsl(var(--museum-cream))" }}>
            "Art is not what you see,
            <br />
            but what you make
            <br />
            others see."
          </blockquote>
        </ScrollReveal>
      </section>

      {/* Digital Curator */}
      <section className="px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <ScrollReveal>
            <p className="museum-label mb-2">Future Vision</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              The Digital
              <br />
              Curator
              <br />
              Program
            </h2>
            <p className="museum-body text-sm mb-6">
              In 2024, we launched our initiative to redefine the museum experience. Through
              augmented soundscapes and adaptive lighting, the Abh walls react to your presence.
              The "Digital Curator" uses AI to learn your aesthetic preferences, subtly shifting
              the gallery's focus to tell a story uniquely tailored to you.
            </p>
            <Link to="/about" className="cta-btn inline-flex text-[10px]">
              Learn About the Tech
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <img
              src={galleryInterior}
              alt="Digital art installation"
              className="w-full h-72 object-cover"
              loading="lazy"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-10 py-16 text-center border-t border-border">
        <ScrollReveal>
          <h2 className="font-accent text-2xl md:text-3xl text-foreground mb-3">
            Experience the Composition
          </h2>
          <p className="museum-body text-sm mb-8">
            Plan your visit to the heart of the digital Renaissance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/tickets" className="cta-btn">
              Book Your Ticket
            </Link>
            <Link
              to="/visit"
              className="inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium border border-foreground text-foreground transition-colors duration-300 hover:bg-foreground hover:text-card"
            >
              Contact Press
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 py-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
        <span className="font-accent italic text-foreground">abh.</span>
        <div className="flex gap-6 text-xs text-muted-foreground uppercase tracking-wider">
          <span>Instagram</span>
          <span>Journal</span>
          <span>Press</span>
        </div>
        <span className="text-[10px] text-muted-foreground">© 2025 Abh Museum Foundation</span>
      </footer>
    </div>
  );
}
