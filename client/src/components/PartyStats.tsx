import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Heart, Cake, Star } from "lucide-react";

interface StatItemProps {
  icon: typeof Heart;
  value: number;
  label: string;
  delay: number;
  suffix?: string;
}

function StatItem({ icon: Icon, value, label, delay, suffix = "" }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <Card className="p-6 text-center hover-elevate">
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-full bg-primary/10">
            <Icon className="h-8 w-8 text-primary" />
          </div>
        </div>
        <p className="text-4xl md:text-5xl font-display font-bold text-foreground">
          {count}{suffix}
        </p>
        <p className="text-muted-foreground mt-2 text-lg">{label}</p>
      </Card>
    </motion.div>
  );
}

export default function PartyStats() {
  const stats = [
    { icon: Star, value: 365, label: "Days of Awesomeness", suffix: "+" },
    { icon: Heart, value: 1000, label: "Birthday Wishes", suffix: "+" },
    { icon: Cake, value: 99, label: "Cake Slices Deserved", suffix: "" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto">
      {stats.map((stat, index) => (
        <StatItem key={stat.label} {...stat} delay={index * 0.2} />
      ))}
    </div>
  );
}
