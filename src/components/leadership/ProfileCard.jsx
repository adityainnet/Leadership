import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Linkedin, Github, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";

export default function ProfileCard({ person, index, isInView }) {
    const cardRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useTransform(mouseY, [-80, 80], [6, -6]);
    const rotateY = useTransform(mouseX, [-150, 150], [-8, 8]);
    const springX = useSpring(rotateX, { stiffness: 120, damping: 18 });
    const springY = useSpring(rotateY, { stiffness: 120, damping: 18 });
    const glowX = useTransform(mouseX, [-150, 150], [0, 100]);
    const glowY = useTransform(mouseY, [-80, 80], [0, 100]);

    const handleMouseMove = (e) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setHovered(false);
    };

    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: isEven ? -60 : 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 1200 }}
        >
            <motion.div
                ref={cardRef}
                style={{ rotateX: springX, rotateY: springY }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={handleMouseLeave}
                className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card/30 backdrop-blur-xl transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/10"
            >
                {/* Magnetic spotlight glow */}
                <motion.div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                        background: hovered
                            ? `radial-gradient(380px circle at ${glowX.get()}% ${glowY.get()}%, hsl(var(--primary)/0.10), transparent 70%)`
                            : "none",
                    }}
                />

                {/* Top edge shimmer line */}
                <motion.div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{
                        background: "linear-gradient(90deg, transparent, hsl(var(--primary)/0.5), hsl(var(--accent)/0.4), transparent)",
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
                    transition={{ duration: 1, delay: index * 0.15 + 0.4 }}
                />

                <div className="flex flex-col sm:flex-row">
                    {/* Photo panel */}
                    <div className="relative sm:w-48 lg:w-56 shrink-0 overflow-hidden">
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 z-10"
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.4 }}
                        />
                        <motion.img
                            src={person.image}
                            alt={person.name}
                            className="w-full h-56 sm:h-full object-cover object-top"
                            initial={{ scale: 1.1, filter: "grayscale(60%)" }}
                            animate={isInView ? { scale: 1, filter: "grayscale(20%)" } : {}}
                            whileHover={{ scale: 1.06, filter: "grayscale(0%)" }}
                            transition={{ duration: 0.7 }}
                        />
                        {/* Number badge */}
                        <motion.div
                            className="absolute bottom-3 left-3 z-20 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm border border-primary/30 flex items-center justify-center"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.15 + 0.5, type: "spring" }}
                        >
                            <span className="text-xs font-heading font-bold text-primary">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                        </motion.div>
                    </div>

                    {/* Content panel */}
                    <div className="relative flex flex-col justify-between p-7 flex-1 min-w-0">
                        {/* Role tag top-right */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                            className="flex items-start justify-between gap-4 mb-4"
                        >
                            <div>
                                <h3 className="text-xl lg:text-2xl font-heading font-bold text-foreground tracking-tight leading-tight">
                                    {person.name}
                                </h3>
                                <span className="inline-block mt-2 text-xs font-body font-semibold tracking-[0.2em] uppercase text-primary">
                                    {person.role}
                                </span>
                            </div>
                            {/* Animated corner arrow */}
                            <motion.div
                                className="shrink-0 w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                whileHover={{ scale: 1.15, backgroundColor: "hsl(var(--primary)/0.2)" }}
                            >
                                <ArrowUpRight className="h-4 w-4 text-primary" />
                            </motion.div>
                        </motion.div>

                        {/* Divider */}
                        <motion.div
                            className="h-px bg-gradient-to-r from-primary/30 via-border/40 to-transparent mb-4"
                            initial={{ scaleX: 0 }}
                            animate={isInView ? { scaleX: 1 } : {}}
                            transition={{ duration: 0.8, delay: index * 0.15 + 0.45 }}
                            style={{ originX: 0 }}
                        />

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 0.7, delay: index * 0.15 + 0.5 }}
                            className="text-muted-foreground font-body text-sm leading-relaxed flex-1"
                        >
                            {person.bio}
                        </motion.p>

                        {/* Footer: social links + index line */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 + 0.6 }}
                            className="mt-6 flex items-center justify-between"
                        >
                            <div className="flex gap-2">
                                {person.linkedin && (
                                    <motion.a
                                        href={person.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.12, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="p-2 rounded-xl bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/40 hover:border-primary/30 transition-colors duration-300"
                                    >
                                        <Linkedin className="h-4 w-4" />
                                    </motion.a>
                                )}
                                {person.github && (
                                    <motion.a
                                        href={person.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.12, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="p-2 rounded-xl bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border/40 hover:border-primary/30 transition-colors duration-300"
                                    >
                                        <Github className="h-4 w-4" />
                                    </motion.a>
                                )}
                            </div>

                            {/* Subtle index track */}
                            <div className="flex gap-1 items-center">
                                {[0, 1, 2, 3].map((dot) => (
                                    <motion.div
                                        key={dot}
                                        className={`rounded-full transition-all duration-300 ${dot === index
                                                ? "w-4 h-1.5 bg-primary"
                                                : "w-1.5 h-1.5 bg-border/60"
                                            }`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}