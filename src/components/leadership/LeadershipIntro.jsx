import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useRef } from "react";

const highlightedWords = ["clarity", "long-term", "ownership", "innovation", "decades"];

function HighlightText({ text }) {
    const parts = text.split(new RegExp(`(${highlightedWords.join("|")})`, "gi"));
    return (
        <>
            {parts.map((part, i) =>
                highlightedWords.some((w) => w.toLowerCase() === part.toLowerCase()) ? (
                    <motion.span
                        key={i}
                        className="relative inline-block text-foreground font-medium"
                        initial={{ color: "hsl(var(--muted-foreground))" }}
                        whileInView={{ color: "hsl(var(--primary))" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        {part}
                        <motion.span
                            className="absolute bottom-0 left-0 h-px w-full bg-primary/50 rounded-full"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            style={{ originX: 0 }}
                        />
                    </motion.span>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
        </>
    );
}

const stats = [
    { number: "10×", label: "Thinking Horizon" },
    { number: "100%", label: "Product-Driven" },
    { number: "∞", label: "Curiosity" },
];

export default function LeadershipIntro() {
    const [ref, isInView] = useInView({ threshold: 0.15 });
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const leftX = useTransform(scrollYProgress, [0, 1], [-60, 60]);
    const rightX = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section ref={sectionRef} className="relative py-36 px-6 overflow-hidden">
            {/* Parallax bg blobs */}
            <motion.div
                style={{ x: leftX, opacity }}
                className="absolute -left-40 top-1/3 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, hsl(var(--primary)/0.07) 0%, transparent 70%)",
                    filter: "blur(40px)",
                    x: leftX,
                }}
            />
            <motion.div
                style={{ x: rightX }}
                className="absolute -right-40 bottom-1/3 w-[400px] h-[400px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, hsl(var(--accent)/0.07) 0%, transparent 70%)",
                    filter: "blur(40px)",
                    x: rightX,
                }}
            />

            {/* Decorative vertical lines */}
            <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                animate={isInView ? { scaleY: 1, opacity: 1 } : {}}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 0 }}
                className="absolute left-8 md:left-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent"
            />
            <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                animate={isInView ? { scaleY: 1, opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 1 }}
                className="absolute right-8 md:right-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent"
            />

            <div ref={ref} className="relative max-w-5xl mx-auto">
                {/* Section label */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3 mb-12"
                >
                    <span className="w-8 h-px bg-primary" />
                    <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">
                        Our Philosophy
                    </span>
                </motion.div>

                {/* Giant quote mark */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -top-6 -left-2 md:-left-8 text-[10rem] md:text-[14rem] font-heading font-bold leading-none select-none pointer-events-none"
                    style={{ color: "hsl(var(--primary)/0.06)" }}
                >
                    "
                </motion.div>

                {/* Main heading — split lines */}
                <div className="overflow-hidden mb-8">
                    <motion.h2
                        initial={{ y: 80, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-tight"
                        style={{
                            background:
                                "linear-gradient(135deg, hsl(var(--foreground)) 0%, hsl(var(--primary)/0.9) 50%, hsl(var(--foreground)/0.7) 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        How We Lead
                    </motion.h2>
                </div>

                {/* Animated divider */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{ originX: 0 }}
                    className="mb-12 h-px w-24 rounded-full"
                    style={{
                        background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)/0.5), transparent)",
                        boxShadow: "0 0 12px hsl(var(--primary)/0.4)",
                        originX: 0,
                    }}
                />

                {/* Two-column body text on large screens */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="text-lg md:text-xl font-body leading-relaxed text-muted-foreground"
                        style={{ fontVariantNumeric: "oldstyle-nums" }}
                    >
                        <HighlightText text="Our leadership is grounded in clarity — in decision-making, communication, and vision. We believe in building products that solve real problems, designing systems that scale gracefully, and fostering a culture where ownership and innovation aren't just encouraged — they're expected." />
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.9, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="text-lg md:text-xl font-body leading-relaxed text-muted-foreground"
                    >
                        <HighlightText text="We think in decades, not quarters. Every strategic choice is measured against its long-term impact — on our product, our people, and the industry we serve. Clarity of purpose guides every decision we make." />
                    </motion.p>
                </div>

                {/* Stats strip */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-16 grid grid-cols-3 gap-6 border-t border-border/40 pt-12"
                >
                    {stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.65 + i * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="group text-center md:text-left cursor-default"
                        >
                            <motion.div
                                className="text-3xl md:text-4xl font-heading font-bold text-primary tabular-nums"
                                initial={{ scale: 0.7, opacity: 0 }}
                                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                                transition={{ duration: 0.6, delay: 0.7 + i * 0.12, type: "spring", stiffness: 200 }}
                            >
                                {s.number}
                            </motion.div>
                            <div className="mt-1 text-xs font-body font-medium tracking-widest uppercase text-muted-foreground group-hover:text-primary/70 transition-colors duration-300">
                                {s.label}
                            </div>
                            <motion.div
                                className="mt-3 h-px bg-primary/20 rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={isInView ? { scaleX: 1 } : {}}
                                transition={{ duration: 0.8, delay: 0.8 + i * 0.1 }}
                                style={{ originX: 0 }}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}