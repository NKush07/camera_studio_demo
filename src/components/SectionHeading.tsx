import { motion } from "framer-motion";

interface Props {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

const SectionHeading = ({ label, title, subtitle, center = true }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className={`mb-16 md:mb-24 ${center ? "text-center" : ""}`}
  >
    {label && (
      <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4 font-sans">{label}</p>
    )}
    <h2 className="font-serif text-4xl md:text-6xl font-light tracking-tight">{title}</h2>
    {subtitle && (
      <p className="text-sm text-muted-foreground mt-4 max-w-[50ch] mx-auto font-sans">{subtitle}</p>
    )}
  </motion.div>
);

export default SectionHeading;
