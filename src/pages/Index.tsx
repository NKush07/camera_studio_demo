import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ArrowRight, Camera, Heart, Award, Users } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { galleryImages, testimonials, categories } from "@/lib/gallery-data";
import { useState } from "react";
import Lightbox from "@/components/Lightbox";

const stats = [
  { icon: Camera, value: "2500+", label: "Shoots Completed" },
  { icon: Heart, value: "1200+", label: "Happy Couples" },
  { icon: Award, value: "15+", label: "Awards Won" },
  { icon: Users, value: "8+", label: "Years Experience" },
];

const Index = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const featured = galleryImages.slice(0, 6);
  const featuredSrcs = featured.map((img) => img.src);

  return (
    <Layout>
      {/* Hero */}
      <header className="relative min-h-screen flex flex-col justify-end p-6 md:p-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
            alt="Wedding photography"
            className="w-full h-full object-cover brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 max-w-3xl mb-8 md:mb-16"
        >
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Professional Photography Studio
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight">
            Capturing <br />
            <span className="italic text-muted-foreground">Moments</span> That <br />
            Last Forever.
          </h1>
          <div className="flex gap-4 mt-10">
            <Link
              to="/contact"
              className="px-8 py-3 bg-foreground text-background text-xs uppercase tracking-[0.2em] font-sans hover:bg-muted-foreground transition-colors duration-300"
            >
              Book a Shoot
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-3 border border-foreground/30 text-xs uppercase tracking-[0.2em] font-sans text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </header>

      {/* Stats */}
      <section className="py-20 px-6 md:px-12 border-y border-border">
        <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="mx-auto mb-3 text-muted-foreground" size={24} />
              <p className="font-serif text-3xl md:text-4xl font-light">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-2 font-sans">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionHeading label="Why Choose Us" title="Art Meets Precision" subtitle="Every frame is a deliberate construction of light, shadow, and emotion." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Cinematic Storytelling", desc: "We don't just take photos — we craft visual narratives that capture the essence of your most cherished moments." },
              { title: "Premium Equipment", desc: "State-of-the-art cameras, lenses, and lighting to ensure every shot is gallery-worthy." },
              { title: "Personalized Experience", desc: "From concept to delivery, we tailor every shoot to your unique vision and style." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-border hover:border-muted-foreground/30 transition-colors duration-500"
              >
                <h3 className="font-serif text-2xl font-light mb-4">{item.title}</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-32 px-6 md:px-12 bg-card">
        <div className="max-w-screen-2xl mx-auto">
          <SectionHeading label="Portfolio" title="Selected Works" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group cursor-pointer overflow-hidden aspect-[4/3]"
                onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors font-sans">
              View All Work <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionHeading label="Testimonials" title="Client Stories" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="font-serif text-xl italic leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground font-sans">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-32 px-6 md:px-12 bg-card text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-4 font-sans">Limited Time Offer</p>
          <h2 className="font-serif text-4xl md:text-6xl font-light mb-4">20% Off Wedding Packages</h2>
          <p className="text-muted-foreground font-sans text-sm mb-8">Book before March 2025 and save on your dream wedding coverage.</p>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-foreground text-background text-xs uppercase tracking-[0.2em] font-sans hover:bg-muted-foreground transition-colors duration-300"
          >
            Book Your Date
          </Link>
        </motion.div>
      </section>

      <Lightbox
        images={featuredSrcs}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((i) => (i + 1) % featuredSrcs.length)}
        onPrev={() => setLightboxIndex((i) => (i - 1 + featuredSrcs.length) % featuredSrcs.length)}
      />
    </Layout>
  );
};

export default Index;
