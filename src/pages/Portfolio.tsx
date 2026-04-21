import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import Lightbox from "@/components/Lightbox";
import { galleryImages, categories } from "@/lib/gallery-data";

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = active === "All" ? galleryImages : galleryImages.filter((img) => img.category === active);
  const srcs = filtered.map((img) => img.src);

  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <SectionHeading label="Our Work" title="Portfolio" subtitle="Browse our curated collection across all photography genres." />

          {/* Filters */}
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

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer overflow-hidden aspect-[4/3] relative"
                onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-500 flex items-end p-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {img.category}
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

export default Portfolio;
