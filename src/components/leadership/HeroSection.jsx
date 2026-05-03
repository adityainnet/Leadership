import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Animated floating orb
function FloatingOrb({ x, y, size, color, delay }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                background: color,
                filter: "blur(80px)",
            }}
            animate={{
                x: [0, 30, -20, 0],
                y: [0, -40, 20, 0],
                scale: [1, 1.15, 0.9, 1],
                opacity: [0.35, 0.55, 0.3, 0.35],
            }}
            transition={{
                duration: 12,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        />
    );
}

// Animated particle dot
function Particle({ x, y, delay }) {
    return (
        <motion.div
            className="absolute w-1 h-1 rounded-full bg-primary/40 pointer-events-none"
            style={{ left: `${x}%`, top: `${y}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], y: [0, -60] }}
            transition={{ duration: 4, delay, repeat: Infinity, ease: "easeOut" }}
        />
    );
}

// Word-by-word animated headline
const words = ["Leadership"];

function AnimatedWord({ word, index }) {
    return (
        <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 60, rotateX: -40 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
                duration: 0.9,
                delay: 0.3 + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
            }}
        >
            {word}
        </motion.span>
    );
}

const particles = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * 100,
    y: 40 + Math.random() * 50,
    delay: i * 0.5,
}));

export default function HeroSection() {
    const containerRef = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [hovered, setHovered] = useState(false);

    const rotateX = useTransform(mouseY, [-300, 300], [6, -6]);
    const rotateY = useTransform(mouseX, [-600, 600], [-8, 8]);
    const springX = useSpring(rotateX, { stiffness: 80, damping: 20 });
    const springY = useSpring(rotateY, { stiffness: 80, damping: 20 });

    const handleMouseMove = (e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    // Typewriter for subheading
    const subtext =
        "Experienced minds driving innovation, shaping strategy, and building for long-term growth — with clarity, conviction, and a product-first mindset.";
    const [displayed, setDisplayed] = useState("");
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setStarted(true), 1100);
        return () => clearTimeout(timeout);
    }, []);

    useEffect(() => {
        if (!started) return;
        if (displayed.length >= subtext.length) return;
        const timeout = setTimeout(() => {
            setDisplayed(subtext.slice(0, displayed.length + 1));
        }, 18);
        return () => clearTimeout(timeout);
    }, [started, displayed]);

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Deep background */}
            <div className="absolute inset-0 bg-background" />

            {/* Animated gradient mesh */}
            <motion.div
                className="absolute inset-0"
                animate={{ opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    background:
                        "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(var(--primary)/0.12) 0%, transparent 70%)",
                }}
            />

            {/* Floating orbs */}
            <FloatingOrb x={10} y={20} size={420} color="hsl(var(--primary)/0.18)" delay={0} />
            <FloatingOrb x={75} y={10} size={340} color="hsl(var(--accent)/0.14)" delay={3} />
            <FloatingOrb x={50} y={60} size={280} color="hsl(var(--primary)/0.10)" delay={6} />
            <FloatingOrb x={80} y={65} size={240} color="hsl(var(--accent)/0.12)" delay={1.5} />

            {/* Particles */}
            {particles.map((p, i) => (
                <Particle key={i} x={p.x} y={p.y} delay={p.delay} />
            ))}

            {/* Animated grid */}
            <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
                style={{
                    backgroundImage:
                        "linear-gradient(hsl(var(--primary)/0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.06) 1px, transparent 1px)",
                    backgroundSize: "72px 72px",
                    maskImage:
                        "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
                }}
            />

            {/* Scanline shimmer */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(180deg, transparent 0%, hsl(var(--primary)/0.03) 50%, transparent 100%)",
                    backgroundSize: "100% 4px",
                }}
                animate={{ backgroundPositionY: ["0px", "100px"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />

            {/* 3D tilt card */}
            <motion.div
                style={{ rotateX: springX, rotateY: springY, perspective: 1000 }}
                className="relative z-10 max-w-5xl mx-auto px-6 text-center"
            >
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-10 inline-flex items-center gap-2"
                >
                    <motion.span
                        className="relative inline-flex items-center gap-2 px-5 py-2 text-xs font-medium tracking-widest uppercase text-primary border border-primary/25 rounded-full bg-primary/5 font-body backdrop-blur-sm"
                        whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary)/0.5)" }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        {/* Animated ping dot */}
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                        </span>
                        Our Team
                    </motion.span>
                </motion.div>

                {/* Headline with 3D perspective */}
                <div className="perspective-1000 overflow-visible">
                    <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[110px] font-heading font-bold tracking-tight leading-none">
                        {/* Outlined stroke text */}
                        <motion.div
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.15 }}
                            className="block"
                            style={{
                                WebkitTextStroke: "1px hsl(var(--primary)/0.3)",
                                color: "transparent",
                                lineHeight: 1,
                            }}
                        >
                            {words[0]}
                        </motion.div>

                        {/* Solid fill text, slightly offset */}
                        <motion.div
                            className="block -mt-[0.88em] bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    "linear-gradient(135deg, hsl(var(--foreground)) 0%, hsl(var(--primary)/0.85) 60%, hsl(var(--accent)/0.7) 100%)",
                                lineHeight: 1,
                            }}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {words[0]}
                        </motion.div>
                    </h1>
                </div>

                {/* Glowing underline */}
                <motion.div
                    className="mx-auto mt-4 h-px"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "60%", opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        background:
                            "linear-gradient(90deg, transparent, hsl(var(--primary)), hsl(var(--accent)/0.6), transparent)",
                        boxShadow: "0 0 20px hsl(var(--primary)/0.5)",
                    }}
                />

                {/* Typewriter subtext */}
                <div className="mt-10 min-h-[4rem] flex items-start justify-center">
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-body leading-relaxed font-light">
                        {displayed}
                        <motion.span
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            className="inline-block w-0.5 h-5 bg-primary ml-0.5 align-middle"
                            style={{ display: displayed.length < subtext.length ? "inline-block" : "none" }}
                        />
                    </p>
                </div>

                {/* CTA buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                    className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                        <Button
                            size="lg"
                            className="relative overflow-hidden bg-primary text-primary-foreground font-body font-semibold text-sm px-9 py-6 rounded-full group transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40"
                        >
                            {/* Shimmer sweep */}
                            <motion.span
                                className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
                                animate={{ translateX: ["−100%", "200%"] }}
                                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                            />
                            Connect With Us
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                        <Button
                            size="lg"
                            variant="ghost"
                            className="text-muted-foreground hover:text-foreground font-body font-medium text-sm px-9 py-6 rounded-full border border-border/40 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                        >
                            Explore the Team
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Stats row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.3 }}
                    className="mt-16 flex flex-wrap justify-center gap-10"
                >
                    {[
                        { value: "15+", label: "Years Combined" },
                        { value: "4", label: "Visionary Leaders" },
                        { value: "2M+", label: "Users Impacted" },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.4 + i * 0.1 }}
                        >
                            <div className="text-2xl md:text-3xl font-heading font-bold text-primary">
                                {stat.value}
                            </div>
                            <div className="text-xs text-muted-foreground font-body tracking-wide mt-1">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
            >
                <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="h-4 w-4 text-primary" />
                </motion.div>
            </motion.div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </section>
    );
}