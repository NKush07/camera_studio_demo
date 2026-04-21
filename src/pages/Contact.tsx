import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "@/hooks/use-toast";

const eventTypes = ["Wedding", "Pre-Wedding", "Maternity", "Baby & Kids", "Fashion", "Corporate", "Event", "Product", "Other"];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", eventType: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", phone: "", eventType: "", message: "" });
  };

  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionHeading label="Get in Touch" title="Contact Us" subtitle="Ready to create something beautiful? Let's talk." />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              <input
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-transparent border-b border-border py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-transparent border-b border-border py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
              />
              <input
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="bg-transparent border-b border-border py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
              />
              <select
                value={form.eventType}
                onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                className="bg-transparent border-b border-border py-3 text-sm font-sans text-foreground focus:outline-none focus:border-foreground transition-colors"
              >
                <option value="" className="bg-background">Select Event Type</option>
                {eventTypes.map((t) => (
                  <option key={t} value={t} className="bg-background">{t}</option>
                ))}
              </select>
              <textarea
                placeholder="Tell us about your vision..."
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="bg-transparent border-b border-border py-3 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
              />
              <button
                type="submit"
                className="mt-4 px-10 py-4 bg-foreground text-background text-xs uppercase tracking-[0.2em] font-sans hover:bg-muted-foreground transition-colors duration-300 self-start"
              >
                Send Message
              </button>
            </motion.form>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <div className="flex flex-col gap-6">
                {[
                  { icon: Mail, label: "Email", value: "hello@studiovanguard.com" },
                  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                  { icon: MapPin, label: "Studio", value: "123, Creative Lane, Bhopal, MP, India" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <item.icon size={18} className="text-muted-foreground mt-1 shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-sans mb-1">{item.label}</p>
                      <p className="text-sm font-sans">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="aspect-video border border-border overflow-hidden mt-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234741.0074481!2d77.26!3d23.26!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c69b0de2b1b3b%3A0x637bdd8e7f5d0a2!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  title="Studio Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
