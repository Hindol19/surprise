import { useRef } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import BirthdayCake from "@/components/BirthdayCake";
import MessageCarousel from "@/components/MessageCarousel";
import PartyStats from "@/components/PartyStats";

export default function BirthdayPage() {
  const cakeRef = useRef<HTMLDivElement>(null);

  const scrollToCake = () => {
    cakeRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection founderName="Arun" onCelebrate={scrollToCake} />

      <section
        ref={cakeRef}
        className="py-16 md:py-24 px-4 bg-gradient-to-b from-muted/30 to-background"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Time to Light the Candles!
            </h2>
            <p className="text-lg text-muted-foreground">
              Every candle represents a year of incredible leadership
            </p>
          </motion.div>

          <BirthdayCake />
        </div>
      </section>

      {/* <section className="py-16 md:py-24 px-4 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Birthday Wishes
            </h2>
            <p className="text-lg text-muted-foreground">
              Messages from your adoring team
            </p>
          </motion.div>

          <MessageCarousel />
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              By The Numbers
            </h2>
            <p className="text-lg text-muted-foreground">
              Because every founder needs some fun metrics!
            </p>
          </motion.div>

          <PartyStats />
        </div>
      </section> */}

      <footer className="py-12 px-4 bg-muted/30 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xl md:text-2xl font-display font-semibold text-foreground mb-2">
            Here's to another amazing year!
          </p>
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Made with <Heart className="h-4 w-4 text-primary fill-primary" /> - Hindol, Anushka, Ricky
          </p>
        </motion.div>
      </footer>
    </div>
  );
}
