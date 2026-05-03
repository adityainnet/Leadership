import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useRef, useState } from "react";
import { Code2, Server, BarChart3, Globe, ArrowUpRight } from "lucide-react";

const domains = [
    {
        icon: Code2,
        label: "Product Development",
        description: "End-to-end product strategy from ideation through launch — with a focus on iterative design and rapid validation.",
        level: 95,
        color: "hsl(var(--primary))",
        span: "lg:col-span-2",
    },
    {
        icon: Server,
        label: "System Architecture",
        description: "Distributed systems, microservices, and cloud-native platforms designed for reliability and performance at scale.",
        level: 90,
        color: "hsl(var(--accent))",
        span: "lg:col-span-1",
    },
    {
        icon: BarChart3,
        label: "SaaS & Growth",
        description: "Deep experience building and scaling SaaS platforms — from zero to millions in ARR with data-driven growth strategies.",
        level: 88,
        color: "hsl(var(--primary))",
        span: "lg:col-span-1",
    },
    {
        icon: Globe,
        label: "Digital Transformation",
        description: "Modernizing legacy systems and helping organizations adopt technologies that future-proof their operations.",
        level: 85,
        color: "hsl(var(--accent))",
        span: "lg:col-span-2",
    },
];

const technologies = [
    { name: "React", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "TypeScript", category: "Language" },
    { name: "PostgreSQL", category: "Database" },
    { name: "AWS", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "GraphQL", category: "API" },
    { name: "Redis", category: "Cache" },
    { name: "Kubernetes", category: "Orchestration" },
    { name: "Tailwind CSS", category: "Frontend" },
];

function SkillBar({ level, color, isInView, delay }) {
    return (
        <div className="mt-5 h-1 w-full rounded-full bg-border/30 overflow-hidden">
            <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${level}%` } : { width: 0 }}
                transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
            />
        </div>
    );
}

function DomainCard({ item, index, isInView }) {
    const [hovered, setHovered] = useState(false);
    const Icon = item.icon;

    return (
        <motion.div
            className={`group relative rounded-3xl border border-border/40 bg-card/30 backdrop-blur-xl overflow-hidden cursor-default ${item.span}`}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -4 }}
        >
            {/* Background fill on hover */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                style={{
                    background: `radial-gradient(ellipse 80% 60% at 30% 40%, ${item.color}10, transparent 70%)`,
                }}
            />

            {/* Top shimmer line */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-px"
                animate={{ opacity: hovered ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
                style={{
                    background: `linear-gradient(90deg, transparent, ${item.color}80, transparent)`,
                }}
            />

            <div className="relative z-10 p-7">
                {/* Icon + arrow row */}
                <div className="flex items-start justify-between mb-5">
                    <motion.div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                        style={{
                            background: `${item.color}12`,
                            borderColor: `${item.color}30`,
                        }}
                        animate={{ scale: hovered ? 1.1 : 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Icon className="h-5 w-5" style={{ color: item.color }} />
                    </motion.div>

                    <motion.div
                        className="w-8 h-8 rounded-xl border border-border/40 flex items-center justify-center"
                        animate={{
                            opacity: hovered ? 1 : 0,
                            x: hovered ? 0 : 8,
                            y: hovered ? 0 : -8,
                            borderColor: hovered ? `${item.color}50` : "hsl(var(--border)/0.4)",
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <ArrowUpRight className="h-3.5 w-3.5" style={{ color: item.color }} />
                    </motion.div>
                </div>

                <h3 className="text-lg font-heading font-bold text-foreground tracking-tight">
                    {item.label}
                </h3>

                {/* Level number */}
                <motion.div
                    className="text-3xl font-heading font-bold tabular-nums mb-1"
                    style={{ color: item.color }}
                    animate={{ opacity: hovered ? 1 : 0.7 }}
                >
                    {item.level}
                    <span className="text-base font-body text-muted-foreground ml-0.5">%</span>
                </motion.div>

                <p className="mt-2 text-sm font-body text-muted-foreground leading-relaxed">
                    {item.description}
                </p>

                <SkillBar level={item.level} color={item.color} isInView={isInView} delay={index * 0.12 + 0.4} />
            </div>
        </motion.div>
    );
}

export default function ExpertiseSection() {
    const [ref, isInView] = useInView({ threshold: 0.1 });
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
            {/* Parallax background layer */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    y: bgY,
                    background:
                        "radial-gradient(ellipse 70% 50% at 50% 60%, hsl(var(--primary)/0.05) 0%, transparent 70%)",
                }}
            />

            {/* Decorative corner accents */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 1.5 }}
                className="absolute top-16 right-16 w-32 h-32 pointer-events-none opacity-20"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at center, hsl(var(--primary)/0.4) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                }}
            />

            <div ref={ref} className="relative max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-3 mb-5"
                        >
                            <span className="w-6 h-px bg-primary" />
                            <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">
                                Expertise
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
                            What We Master
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="max-w-xs text-sm font-body text-muted-foreground leading-relaxed"
                    >
                        Domains where our leadership team has decades of hands-on, battle-tested expertise.
                    </motion.p>
                </div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                    {domains.map((domain, index) => (
                        <DomainCard key={domain.label} item={domain} index={index} isInView={isInView} />
                    ))}
                </div>
            </div>
        </section>
    );
}