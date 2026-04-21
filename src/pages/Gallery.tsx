import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import Lightbox from "@/components/Lightbox";
import { galleryImages, categories } from "@/lib/gallery-data";

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = active === "All" ? galleryImages : galleryImages.filter((img) => img.category === active);
  const srcs = filtered.map((img) => img.src);

  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <SectionHeading label="Complete Collection" title="Gallery" subtitle="All our work in one place. Filter by category to find exactly what you're looking for." />

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-[10px] uppercase tracking-[0.2em] font-sans border transition-all duration-300 ${
                  active === cat
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:border-muted-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group cursor-pointer overflow-hidden break-inside-avoid relative"
                onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-colors duration-500 flex items-center justify-center">
                  <span className="font-serif text-xl italic text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {img.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Lightbox
        images={srcs}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((i) => (i + 1) % srcs.length)}
        onPrev={() => setLightboxIndex((i) => (i - 1 + srcs.length) % srcs.length)}
      />
    </Layout>
  );
};

export default Gallery;
