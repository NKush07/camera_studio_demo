import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const About = () => (
  <Layout>
    <div className="pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-screen-xl mx-auto">
        <SectionHeading label="Our Story" title="About Studio Vanguard" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[3/4] overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800"
              alt="Photographer at work"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8 sticky top-32"
          >
            <h3 className="font-serif text-3xl font-light">The Vision Behind the Lens</h3>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Founded in 2016, Studio Vanguard was born from a passion for visual storytelling.
              We believe that every moment holds a story worth telling — and every story deserves
              to be told with artistry, authenticity, and care.
            </p>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Our founder, with over 8 years of experience capturing life's most intimate and
              extraordinary moments, leads a team of creative professionals who share a singular
              vision: to transform fleeting moments into timeless art.
            </p>
            <div className="h-px w-16 bg-border" />
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="font-serif text-3xl font-light">2500+</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1 font-sans">Projects Delivered</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-light">15+</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1 font-sans">Industry Awards</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Behind the Scenes */}
        <SectionHeading label="Behind the Scenes" title="Our Process" subtitle="From concept to final delivery, here's how we work." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600",
            "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600",
            "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=600",
          ].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-[4/3] overflow-hidden group"
            >
              <img src={src} alt="Behind the scenes" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </Layout>
);

export default About;
