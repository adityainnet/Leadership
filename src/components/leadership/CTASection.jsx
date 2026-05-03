import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
    const [ref, isInView] = useInView({ threshold: 0.3 });

    return (
        <section ref={ref} className="relative py-32 px-6">
            <div className="max-w-3xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground tracking-tight leading-tight">
                        Ready to build something
                        <span className="text-primary"> meaningful</span>?
                    </h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.12 }}
                    className="mt-6 text-lg text-muted-foreground font-body font-light leading-relaxed"
                >
                    Whether you're looking to collaborate, explore opportunities, or simply
                    connect — we'd love to hear from you. Great things start with a conversation.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.24 }}
                    className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Button
                        size="lg"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-medium text-sm px-8 py-6 rounded-full group transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                    >
                        Start a Conversation
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-border/60 text-foreground hover:bg-secondary/50 font-body font-medium text-sm px-8 py-6 rounded-full transition-all duration-300"
                    >
                        Work With Our Team
                    </Button>
                </motion.div>
            </div>

            {/* Bottom decorative glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/5 blur-3xl rounded-full" />
        </section>
    );
}