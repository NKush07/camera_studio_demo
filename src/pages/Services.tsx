import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/gallery-data";

const Services = () => (
  <Layout>
    <div className="pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-screen-xl mx-auto">
        <SectionHeading label="What We Offer" title="Our Services" subtitle="Tailored photography packages for every occasion and vision." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group border border-border overflow-hidden hover:border-muted-foreground/30 transition-colors duration-500"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-serif text-2xl font-light">{s.title}</h3>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-accent font-sans">{s.price}</span>
                </div>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-foreground text-background text-xs uppercase tracking-[0.2em] font-sans hover:bg-muted-foreground transition-colors duration-300"
          >
            Get a Custom Quote
          </Link>
        </div>
      </div>
    </div>
  </Layout>
);

export default Services;
