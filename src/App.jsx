import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight, ExternalLink } from "lucide-react";
import Navbar from "./components/Navbar";
import Leadership from "./pages/Leadership";

const App = () => {
  const [email, setEmail] = useState("");

  const footerLinks = {
    explore: ["Services", "Process", "Tech Stack", "Outcomes"],
    support: ["Registration Guide", "Event Guidelines", "FAQs"]
  };

  return (
    <div className="bg-background min-h-screen text-foreground font-inter overflow-x-hidden">
      <Navbar />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Leadership />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── PREMIUM FOOTER ── */}
      <footer className="relative bg-secondary/30 border-t border-white/5 pt-20 pb-10 overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <span className="text-white font-bold text-xl">E</span>
                </div>
                <span className="font-space text-2xl font-bold tracking-tight">Eazyniti</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                We architect, build, and scale technology that powers the next generation of digital businesses.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/20 transition-all"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link Groups */}
            {Object.keys(footerLinks).map((group) => (
              <div key={group}>
                <h4 className="font-space text-sm font-bold uppercase tracking-widest text-foreground mb-6">
                  {group}
                </h4>
                <ul className="space-y-4">
                  {footerLinks[group].map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center group">
                        <ArrowRight className="w-0 h-3 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all mr-0 group-hover:mr-2" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter */}
            <div>
              <h4 className="font-space text-sm font-bold uppercase tracking-widest text-foreground mb-6">
                Stay Informed
              </h4>
              <p className="text-xs text-muted-foreground mb-6">
                Get the latest insights on tech and scaling.
              </p>
              <div className="flex gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/5 focus-within:border-primary/30 transition-all">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent border-none px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
                />
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary/90 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground">
            <p>© 2026 Eazyniti • All rights reserved</p>
            <div className="flex items-center gap-1.5">
              Designed & Built by <span className="text-foreground font-semibold">@Eazyniti</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
