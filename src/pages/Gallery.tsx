import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { artworks } from "@/lib/artworkData";
import ScrollReveal from "@/components/museum/ScrollReveal";

// -----------------------------------------------------------------------
// Each Artwork Card – elegant list-style with hover reveal
// -----------------------------------------------------------------------
function ArtworkCard({
  art,
  index,
  hoveredId,
  onEnter,
  onLeave,
}: {
  art: (typeof artworks)[0];
  index: number;
  hoveredId: string | null;
  onEnter: (id: string) => void;
  onLeave: () => void;
}) {
  const dimmed = hoveredId !== null && hoveredId !== art.id;
  const focused = hoveredId === art.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.055 }}
      onMouseEnter={() => onEnter(art.id)}
      onMouseLeave={onLeave}
      style={{
        opacity: dimmed ? 0.35 : 1,
        transition: "opacity 0.4s ease",
      }}
    >
      <Link to={`/artwork/${art.id}`} className="group block">
        <div className="flex gap-0 border-b border-border overflow-hidden">
          {/* Artwork thumbnail */}
          <div
            className="relative shrink-0 overflow-hidden"
            style={{
              width: focused ? "200px" : "120px",
              transition: "width 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
            }}
          >
            <div className="h-full" style={{ paddingBottom: "100%" }}>
              <img
                src={art.image}
                alt={art.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  transform: focused ? "scale(1.08)" : "scale(1)",
                  transition: "transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94)",
                  filter: dimmed ? "grayscale(0.4)" : "grayscale(0)",
                }}
              />
            </div>
          </div>

          {/* Info block */}
          <div className="flex-1 flex flex-col justify-between py-5 px-6 min-h-[120px]">
            <div>
              <p className="museum-label text-[9px] mb-1">{art.year}</p>
              <h3
                className="font-display text-xl md:text-2xl font-semibold text-foreground leading-tight"
                style={{
                  color: focused ? "hsl(var(--museum-red))" : undefined,
                  transition: "color 0.3s ease",
                }}
              >
                {art.title}
              </h3>
              <p className="font-accent italic text-sm text-muted-foreground mt-0.5">
                {art.artist}
              </p>
            </div>
            <div
              className="flex items-center gap-3 mt-4"
              style={{
                opacity: focused ? 1 : 0,
                transform: focused ? "translateX(0)" : "translateX(-8px)",
                transition: "opacity 0.35s ease, transform 0.35s ease",
              }}
            >
              <div className="w-8 h-px" style={{ background: "hsl(var(--museum-red))" }} />
              <span className="text-[9px] uppercase tracking-[0.22em] font-semibold" style={{ color: "hsl(var(--museum-red))" }}>
                View Work
              </span>
            </div>
          </div>

          {/* Medium tag — right side */}
          <div className="hidden md:flex items-center pr-6">
            <span
              className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground rotate-90 whitespace-nowrap"
              style={{ writingMode: "vertical-rl" }}
            >
              {art.medium.split(",")[0]}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// -----------------------------------------------------------------------
// Featured large artwork at the top
// -----------------------------------------------------------------------
function FeaturedWork({ art }: { art: (typeof artworks)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <ScrollReveal>
      <Link
        to={`/artwork/${art.id}`}
        className="block group relative overflow-hidden mb-0"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Wide cinematic image strip */}
        <div className="relative h-[50vh] min-h-[340px] overflow-hidden">
          <img
            src={art.image}
            alt={art.title}
            className="w-full h-full object-cover"
            style={{
              objectPosition: "center 20%",
              transform: hovered ? "scale(1.04)" : "scale(1)",
              transition: "transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
            }}
          />
          {/* Dark gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, rgba(20,13,8,0.75) 0%, rgba(20,13,8,0.2) 55%, transparent 80%)",
            }}
          />
          {/* Text overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
            <p className="museum-label text-[9px] mb-2" style={{ color: "hsl(var(--museum-red))" }}>
              Featured Work · {art.year}
            </p>
            <h2
              className="font-display text-3xl md:text-5xl font-bold leading-tight mb-1 max-w-md"
              style={{ color: "hsl(var(--museum-cream))" }}
            >
              {art.title}
            </h2>
            <p className="font-accent italic text-base" style={{ color: "hsl(var(--museum-cream) / 0.6)" }}>
              {art.artist}
            </p>
            <div
              className="flex items-center gap-3 mt-5"
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(6px)",
                transition: "opacity 0.4s ease, transform 0.4s ease",
              }}
            >
              <div className="w-10 h-px" style={{ background: "hsl(var(--museum-cream))" }} />
              <span className="text-[9px] uppercase tracking-[0.22em] font-semibold" style={{ color: "hsl(var(--museum-cream))" }}>
                View Detail
              </span>
            </div>
          </div>
        </div>
      </Link>
    </ScrollReveal>
  );
}

// -----------------------------------------------------------------------
// Main Gallery Page
// -----------------------------------------------------------------------
export default function Gallery() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const featured = artworks[1]; // Starry Night as feature
  const rest = artworks.filter((a) => a.id !== featured.id);

  // Split into two columns
  const leftCol = rest.filter((_, i) => i % 2 === 0);
  const rightCol = rest.filter((_, i) => i % 2 !== 0);

  return (
    <div className="bg-background">
      {/* ---- Page Header ---- */}
      <div className="px-6 md:px-10 pt-10 pb-8 border-b border-border">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="museum-label text-[10px] mb-2">The Collection</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground leading-[0.9]">
              Masterworks
              <br />
              <span className="font-accent italic font-normal text-museum-red">
                &amp; Beyond
              </span>
            </h1>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
              Est. 1894
            </p>
            <p className="font-accent italic text-sm text-muted-foreground max-w-[220px] leading-relaxed">
              {artworks.length} works spanning five centuries of human expression
            </p>
          </div>
        </motion.div>
      </div>

      {/* ---- Featured Artwork ---- */}
      <FeaturedWork art={featured} />

      {/* ---- Two-Column List Grid ---- */}
      <div className="px-6 md:px-10 py-12">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-px bg-border" />
            <p className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground font-semibold">
              Full Collection
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-x-8">
          {/* Left column */}
          <div>
            {leftCol.map((art, i) => (
              <ArtworkCard
                key={art.id}
                art={art}
                index={i * 2}
                hoveredId={hoveredId}
                onEnter={setHoveredId}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>

          {/* Right column — offset slightly for editorial feel */}
          <div className="md:mt-16">
            {rightCol.map((art, i) => (
              <ArtworkCard
                key={art.id}
                art={art}
                index={i * 2 + 1}
                hoveredId={hoveredId}
                onEnter={setHoveredId}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ---- Pull Quote ---- */}
      <ScrollReveal>
        <section
          className="mx-6 md:mx-10 my-8 px-8 md:px-16 py-12 flex items-center gap-8"
          style={{ background: "hsl(var(--museum-dark))" }}
        >
          <div
            className="shrink-0 w-1 self-stretch"
            style={{ background: "hsl(var(--museum-red))" }}
          />
          <blockquote
            className="font-accent italic text-xl md:text-2xl leading-snug"
            style={{ color: "hsl(var(--museum-cream) / 0.85)" }}
          >
            "Art is not what you see, but what you make others see."
            <footer className="mt-3 text-[10px] uppercase tracking-[0.25em] not-italic" style={{ color: "hsl(var(--museum-cream) / 0.35)" }}>
              Edgar Degas
            </footer>
          </blockquote>
        </section>
      </ScrollReveal>

      {/* ---- Footer CTA ---- */}
      <ScrollReveal>
        <div className="px-6 md:px-10 py-14 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="font-accent italic text-lg text-muted-foreground">
            Exploring the infinite canvas of human expression
          </p>
          <Link to="/tickets" className="cta-btn">
            Plan Your Visit
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
