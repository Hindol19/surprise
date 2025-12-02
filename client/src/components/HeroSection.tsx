import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { PartyPopper, ChevronDown } from "lucide-react";
import Balloon from "./Balloon";

interface HeroSectionProps {
  founderName?: string;
  onCelebrate?: () => void;
}

export default function HeroSection({ founderName = "Arun", onCelebrate }: HeroSectionProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3", "#F38181", "#A8D8EA"],
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleCelebrate = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3", "#F38181"],
    });
    onCelebrate?.();
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 px-4">
      <div className="absolute left-4 top-20 hidden md:block">
        <Balloon color="#FF6B6B" size="lg" delay={0} />
      </div>
      <div className="absolute left-12 top-40 hidden md:block">
        <Balloon color="#4ECDC4" size="md" delay={0.3} />
      </div>
      <div className="absolute right-8 top-24 hidden md:block">
        <Balloon color="#FFE66D" size="lg" delay={0.2} />
      </div>
      <div className="absolute right-16 top-48 hidden md:block">
        <Balloon color="#95E1D3" size="md" delay={0.5} />
      </div>
      <div className="absolute left-1/4 bottom-32 hidden lg:block">
        <Balloon color="#A8D8EA" size="sm" delay={0.7} />
      </div>
      <div className="absolute right-1/4 bottom-40 hidden lg:block">
        <Balloon color="#F38181" size="sm" delay={0.9} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, delay: 1, repeat: 2 }}
          className="inline-block mb-6"
        >
          <PartyPopper className="h-16 w-16 md:h-20 md:w-20 text-primary" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-4 text-foreground"
        >
          Happy Birthday!
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-primary mb-8"
        >
          {founderName}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto mb-10"
        >
          Wishing you a day filled with love, laughter, and lots of cake!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Button
            size="lg"
            onClick={handleCelebrate}
            className="text-lg px-8 py-6 font-display font-semibold"
            data-testid="button-celebrate"
          >
            <PartyPopper className="mr-2 h-5 w-5" />
            Let's Celebrate!
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
