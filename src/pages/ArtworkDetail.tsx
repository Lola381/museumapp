import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { artworks } from "@/lib/artworkData";
import ScrollReveal from "@/components/museum/ScrollReveal";

export default function ArtworkDetail() {
  const { id } = useParams();
  const artwork = artworks.find((a) => a.id === id);

  if (!artwork) {
    return <Navigate to="/gallery" replace />;
  }

  // Get 3 random related artworks (excluding the current one)
  const relatedArtworks = artworks
    .filter((a) => a.id !== artwork.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="px-6 md:px-10 py-8">
      {/* Main Artwork Section */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-auto object-cover shadow-lg"
            width={768}
            height={1024}
          />
          <div className="absolute top-6 left-6">
            <Link to="/tickets" className="ticket-btn text-[10px]">
              Buy Ticket · €24.00
            </Link>
          </div>
          <motion.div
            className="absolute bottom-4 right-4 left-[30%] px-4 py-3"
            style={{ background: "hsla(20, 10%, 12%, 0.8)" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="museum-label text-[9px] mb-1" style={{ color: "hsl(var(--museum-cream))" }}>Curator Note</p>
            <p className="font-accent italic text-xs" style={{ color: "hsl(var(--museum-cream))" }}>
              "{artwork.curatorNote}"
            </p>
          </motion.div>
        </motion.div>

        {/* Info */}
        <div>
          <motion.p
            className="museum-label mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Masterpiece Selection
          </motion.p>
          <motion.h1
            className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground font-bold leading-[1.05] mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {artwork.title}
          </motion.h1>

          <motion.div
            className="grid grid-cols-2 gap-4 text-sm border-t border-b border-border py-4 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div>
              <p className="museum-label text-[10px] mb-1">Artist</p>
              <p className="font-display font-semibold text-foreground">{artwork.artist}</p>
            </div>
            <div>
              <p className="museum-label text-[10px] mb-1">Year</p>
              <p className="font-display font-semibold text-foreground">{artwork.year}</p>
            </div>
            <div>
              <p className="museum-label text-[10px] mb-1">Medium</p>
              <p className="font-display font-semibold text-foreground">{artwork.medium}</p>
            </div>
            <div>
              <p className="museum-label text-[10px] mb-1">Location</p>
              <p className="font-display font-semibold text-foreground">{artwork.location}</p>
            </div>
          </motion.div>

          <motion.p
            className="museum-body text-sm mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {artwork.description}
          </motion.p>

          <motion.div
            className="flex items-center gap-4 mt-8 pt-6 border-t border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="w-12 h-px bg-border" />
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              A Story of Light & Shadow
            </p>
          </motion.div>
        </div>
      </div>

      {/* Related Artworks */}
      <section className="mt-20 mb-10">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl md:text-3xl text-foreground font-semibold">
              Related Artworks
            </h2>
            <Link to="/gallery" className="nav-link text-museum-red">
              View Collection
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedArtworks.map((art, i) => (
            <ScrollReveal key={art.id} delay={i * 0.1}>
              <Link to={`/artwork/${art.id}`} className="group block">
                <div className="overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="museum-label text-[10px] mt-3">{art.year}</p>
                <h3 className="font-display text-lg text-foreground font-semibold mt-1">{art.title}</h3>
                <p className="text-xs text-muted-foreground">{art.artist}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
