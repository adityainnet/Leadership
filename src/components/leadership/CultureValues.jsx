import { motion, useAnimationFrame } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MessageCircle, BookOpen, Shield } from "lucide-react";
import { useRef, useState } from "react";

const values = [
    {
        icon: MessageCircle,
        title: "Collaboration & Transparency",
        description:
            "We share context openly, make decisions together, and believe the best ideas come from honest, cross-functional dialogue — not hierarchy.",
        tag: "Culture",
        color: "hsl(var(--primary))",
        bg: "from-primary/10 to-transparent",
    },
    {
        icon: BookOpen,
        title: "Continuous Learning",
        description:
            "Curiosity is a core trait here. We invest in growth — through mentorship, knowledge-sharing, and the freedom to explore new technologies and approaches.",
        tag: "Growth",
        color: "hsl(var(--accent))",
        bg: "from-accent/10 to-transparent",
    },
    {
        icon: Shield,
        title: "Accountability & Ownership",
        description:
            "Every person on our team owns their impact. We don't pass blame — we solve problems, learn from mistakes, and celebrate wins together.",
        tag: "Values",
        color: "hsl(var(--primary))",
        bg: "from-primary/10 to-transparent",
    },
];

const marqueeWords = [
    "Transparency", "·", "Ownership", "·", "Innovation", "·",
    "Growth", "·", "Curiosity", "·", "Collaboration", "·",
    "Accountability", "·", "Excellence", "·", "Trust", "·",
];

function MarqueeStrip() {
    const x = useRef(0);
    const [pos, setPos] = useState(0);
    const items = [...marqueeWords, ...marqueeWords];

    useAnimationFrame((_, delta) => {
        x.current -= delta * 0.04;
        const unit = 180 * marqueeWords.length;
        if (Math.abs(x.current) >= unit) x.current = 0;
        setPos(x.current);
    });

    return (
        <div className="relative overflow-hidden py-5 border-y border-border/30 my-16">
            <div
                className="flex gap-0 whitespace-nowrap will-change-transform"
                style={{ transform: `translateX(${pos}px)` }}
            >
                {items.map((word, i) => (
                    <span
                        key={i}
                        className={`inline-block px-6 text-sm font-body font-medium tracking-widest select-none ${word === "·"
                                ? "text-primary/40"
                                : "text-muted-foreground/40 hover:text-primary transition-colors duration-300"
                            }`}
                    >
                        {word}
                    </span>
                ))}
            </div>
            {/* Fade masks */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>
    );
}

function ValueCard({ item, index, isInView }) {
    const [hovered, setHovered] = useState(false);
    const Icon = item.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className="group relative"
        >
            {/* Animated SVG border */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ borderRadius: "1.5rem" }}
            >
                <motion.rect
                    x="1" y="1"
                    width="calc(100% - 2px)" height="calc(100% - 2px)"
                    rx="23" ry="23"
                    fill="none"
                    stroke={item.color}
                    strokeWidth="1.5"
                    strokeDasharray="600"
                    initial={{ strokeDashoffset: 600, opacity: 0 }}
                    animate={
                        isInView
                            ? { strokeDashoffset: hovered ? 0 : 600, opacity: hovered ? 0.5 : 0 }
                            : {}
                    }
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                />
            </svg>

            <div className="relative rounded-3xl border border-border/30 bg-card/20 backdrop-blur-xl overflow-hidden p-8 h-full">
                {/* Gradient wash */}
                <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.bg} pointer-events-none`}
                    animate={{ opacity: hovered ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                />

                {/* Top accent line */}
                <motion.div
                    className="absolute top-0 left-8 right-8 h-px"
                    style={{
                        background: `linear-gradient(90deg, transparent, ${item.color}60, transparent)`,
                    }}
                    animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0.3 }}
                    transition={{ duration: 0.4 }}
                />

                <div className="relative z-10">
                    {/* Tag pill */}
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
                        className="inline-flex items-center gap-1.5 mb-6 px-3 py-1 rounded-full border text-xs font-body font-semibold tracking-widest uppercase"
                        style={{
                            borderColor: `${item.color}30`,
                            color: item.color,
                            background: `${item.color}08`,
                        }}
                    >
                        <motion.span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: item.color }}
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        {item.tag}
                    </motion.div>

                    {/* Icon */}
                    <motion.div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border"
                        style={{
                            background: `${item.color}10`,
                            borderColor: `${item.color}25`,
                        }}
                        animate={{ scale: hovered ? 1.1 : 1, rotate: hovered ? 4 : 0 }}
                        transition={{ duration: 0.35, type: "spring", stiffness: 200 }}
                    >
                        <Icon className="h-6 w-6" style={{ color: item.color }} />
                    </motion.div>

                    <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground tracking-tight leading-tight mb-4">
                        {item.title}
                    </h3>

                    <p className="text-muted-foreground font-body text-sm leading-relaxed">
                        {item.description}
                    </p>

                    {/* Animated bottom bar */}
                    <motion.div
                        className="mt-8 h-px rounded-full"
                        style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}30)` }}
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : {}}
                        transition={{ duration: 1, delay: index * 0.15 + 0.5, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            originX: 0,
                            background: `linear-gradient(90deg, ${item.color}, ${item.color}20)`,
                            height: "1px",
                            borderRadius: "9999px",
                            marginTop: "2rem",
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
}

export default function CultureValues() {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <section className="relative py-32 px-6 overflow-hidden">
            {/* Background */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 80% 60% at 50% 50%, hsl(var(--secondary)/0.3) 0%, transparent 70%)",
                }}
            />

            {/* Floating ambient orbs */}
            <motion.div
                className="absolute top-20 -left-20 w-72 h-72 rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, hsl(var(--primary)/0.08), transparent 70%)",
                    filter: "blur(40px)",
                }}
                animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, hsl(var(--accent)/0.07), transparent 70%)",
                    filter: "blur(40px)",
                }}
                animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            <div ref={ref} className="relative max-w-6xl mx-auto">
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-4">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-3 mb-5"
                        >
                            <span className="w-6 h-px bg-primary" />
                            <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">
                                Who We Are
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-none"
                            style={{
                                background:
                                    "linear-gradient(135deg, hsl(var(--foreground)) 0%, hsl(var(--primary)/0.85) 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Culture & Values
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="max-w-xs text-sm font-body text-muted-foreground leading-relaxed"
                    >
                        Leadership shapes culture. Here's what ours looks like in practice — every day, in every decision.
                    </motion.p>
                </div>

                {/* Marquee strip */}
                <MarqueeStrip />

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {values.map((value, index) => (
                        <ValueCard key={value.title} item={value} index={index} isInView={isInView} />
                    ))}
                </div>
            </div>
        </section>
    );
}