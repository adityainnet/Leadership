import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Eye, Layers, Lightbulb, Users, Plus, Minus } from "lucide-react";
import { useState } from "react";

const principles = [
    {
        icon: Eye,
        number: "01",
        title: "Long-Term Vision",
        description:
            "We make decisions with a ten-year horizon. Quick wins are nice, but lasting impact is the standard we hold ourselves to. Every roadmap item is weighed against where we want to be — not just next quarter, but next decade.",
        accent: "hsl(var(--primary))",
    },
    {
        icon: Layers,
        number: "02",
        title: "Scalable & Clean Systems",
        description:
            "Every system we design is built to grow — architecturally sound, well-documented, and free from unnecessary complexity. We refactor before we regret, and document before we forget.",
        accent: "hsl(var(--accent))",
    },
    {
        icon: Lightbulb,
        number: "03",
        title: "Innovation & Ownership",
        description:
            "We create space for experimentation and trust our people to take bold, thoughtful action without waiting for permission. Innovation isn't a department — it's an expectation woven into how we work every day.",
        accent: "hsl(var(--primary))",
    },
    {
        icon: Users,
        number: "04",
        title: "User-Centric Solutions",
        description:
            "The user is always the starting point. We ship solutions that are not just functional but genuinely delightful to use. Every product decision starts with a simple question: does this make someone's day better?",
        accent: "hsl(var(--accent))",
    },
];

function PrincipleRow({ item, index, isInView }) {
    const [open, setOpen] = useState(false);
    const Icon = item.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.13, ease: [0.16, 1, 0.3, 1] }}
            className="group"
        >
            <motion.button
                onClick={() => setOpen((v) => !v)}
                className="w-full text-left"
                whileHover="hovered"
            >
                <div className="relative flex items-center gap-6 py-7 border-b border-border/40 transition-colors duration-300 group-hover:border-primary/30">
                    {/* Number */}
                    <span className="relative shrink-0 text-xs font-heading font-bold tracking-widest text-muted-foreground/40 group-hover:text-primary transition-colors duration-300 w-8">
                        {item.number}
                    </span>

                    {/* Icon bubble */}
                    <div className="relative shrink-0 w-11 h-11 rounded-2xl border border-border/50 bg-secondary/30 flex items-center justify-center transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/5">
                        <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                    </div>

                    {/* Title */}
                    <h3 className="flex-1 text-xl md:text-2xl font-heading font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                        {item.title}
                    </h3>

                    {/* Toggle icon */}
                    <motion.div
                        className="shrink-0 w-8 h-8 rounded-full border border-border/40 flex items-center justify-center text-muted-foreground group-hover:border-primary/40 group-hover:text-primary transition-colors duration-300"
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {open ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                    </motion.div>
                </div>
            </motion.button>

            {/* Expandable content */}
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="flex gap-6 pb-8 pt-4 pl-14 md:pl-24">
                            {/* Accent side bar */}
                            <motion.div
                                className="shrink-0 w-px self-stretch rounded-full"
                                style={{ background: `linear-gradient(180deg, ${item.accent}, transparent)` }}
                                initial={{ scaleY: 0 }}
                                animate={{ scaleY: 1 }}
                                exit={{ scaleY: 0 }}
                                transition={{ duration: 0.4 }}
                                style={{ originY: 0, background: `linear-gradient(180deg, ${item.accent}, transparent)` }}
                            />
                            <motion.p
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -10, opacity: 0 }}
                                transition={{ duration: 0.35, delay: 0.1 }}
                                className="text-base font-body text-muted-foreground leading-relaxed"
                            >
                                {item.description}
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function PhilosophySection() {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <section className="relative py-32 px-6 overflow-hidden">
            {/* Ambient side glow */}
            <motion.div
                className="absolute -right-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, hsl(var(--primary)/0.07) 0%, transparent 70%)",
                    filter: "blur(60px)",
                }}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute -left-40 top-1/3 w-[400px] h-[400px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, hsl(var(--accent)/0.05) 0%, transparent 70%)",
                    filter: "blur(50px)",
                }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            <div ref={ref} className="relative max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 mb-5"
                    >
                        <span className="w-6 h-px bg-primary" />
                        <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">
                            Core Principles
                        </span>
                    </motion.div>

                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-none"
                            style={{
                                background:
                                    "linear-gradient(135deg, hsl(var(--foreground)) 0%, hsl(var(--primary)/0.85) 50%, hsl(var(--foreground)/0.7) 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Our Principles
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="max-w-xs text-sm font-body text-muted-foreground leading-relaxed"
                        >
                            Tap each principle to explore the thinking behind how we build and lead.
                        </motion.p>
                    </div>

                    {/* Animated underline */}
                    <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{ originX: 0 }}
                        className="mt-8 h-px w-full rounded-full"
                        style={{
                            background:
                                "linear-gradient(90deg, hsl(var(--primary)/0.5), hsl(var(--accent)/0.3), transparent)",
                            originX: 0,
                        }}
                    />
                </div>

                {/* Principle rows */}
                <div>
                    {principles.map((item, index) => (
                        <PrincipleRow key={item.number} item={item} index={index} isInView={isInView} />
                    ))}
                </div>
            </div>
        </section>
    );
}