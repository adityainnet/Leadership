import { useInView } from "@/hooks/useInView";
import { motion } from "framer-motion";
import ProfileCard from "./ProfileCard";

const leaders = [
    {
        name: "Alexander Mercer",
        role: "Founder & CEO",
        bio: "With over 15 years in product-led companies, Alexander drives the strategic vision behind everything we build. His focus: scalable systems, clear thinking, and relentless product quality. Previously led engineering at two YC-backed startups through Series B.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
        linkedin: "#",
        github: "#",
    },
    {
        name: "Sophia Chen",
        role: "Chief Technology Officer",
        bio: "Sophia brings deep expertise in distributed systems and cloud architecture. She's built platforms serving millions and leads our technical strategy with a focus on performance, reliability, and developer experience. Former principal engineer at a Fortune 500 tech company.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
        linkedin: "#",
        github: "#",
    },
    {
        name: "James Rivera",
        role: "Head of Product",
        bio: "James bridges the gap between user needs and technical execution. With a background in UX research and product strategy, he ensures every feature we ship is intentional, impactful, and deeply rooted in customer insight. Shipped products used by 2M+ users.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
        linkedin: "#",
    },
    {
        name: "Elena Voss",
        role: "VP of Engineering",
        bio: "Elena leads our engineering organization with a focus on clean architecture, team empowerment, and continuous delivery. She champions engineering excellence through thoughtful code review, mentorship, and a culture of technical ownership across every squad.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop",
        linkedin: "#",
        github: "#",
    },
];

export default function ProfilesSection() {
    const [ref, isInView] = useInView({ threshold: 0.08 });

    return (
        <section ref={ref} className="relative py-32 px-6 overflow-hidden">
            {/* Background noise texture overlay */}
            <div
                className="absolute inset-0 opacity-[0.025] pointer-events-none"
                style={{
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "repeat",
                    backgroundSize: "128px 128px",
                }}
            />

            {/* Large ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none">
                <motion.div
                    className="w-full h-full rounded-full"
                    style={{
                        background:
                            "radial-gradient(ellipse, hsl(var(--primary)/0.06) 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                    animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="relative max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-3 mb-4"
                        >
                            <span className="w-6 h-px bg-primary" />
                            <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-primary">
                                The Team
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-4xl md:text-5xl font-heading font-bold tracking-tight"
                            style={{
                                background:
                                    "linear-gradient(135deg, hsl(var(--foreground)) 0%, hsl(var(--primary)/0.85) 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Meet the Leaders
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-xs text-sm font-body text-muted-foreground leading-relaxed"
                    >
                        Four decades of combined experience — each bringing a distinct lens to the way we build, ship, and grow.
                    </motion.p>
                </div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {leaders.map((person, index) => (
                        <ProfileCard
                            key={person.name}
                            person={person}
                            index={index}
                            isInView={isInView}
                        />
                    ))}
                </div>

                {/* Bottom caption */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="mt-12 text-center"
                >
                    <span className="text-xs font-body text-muted-foreground/50 tracking-widest uppercase">
                        Building something that lasts
                    </span>
                </motion.div>
            </div>
        </section>
    );
}