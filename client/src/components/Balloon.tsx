import { motion } from "framer-motion";

interface BalloonProps {
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  delay?: number;
}

const sizeClasses = {
  sm: "w-12 h-16",
  md: "w-16 h-20",
  lg: "w-20 h-24",
};

export default function Balloon({ color, size = "md", className = "", delay = 0 }: BalloonProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay }}
    >
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
        className="relative"
      >
        <svg
          viewBox="0 0 80 100"
          className={sizeClasses[size]}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="40" cy="35" rx="32" ry="35" fill={color} />
          <ellipse cx="40" cy="35" rx="32" ry="35" fill="white" fillOpacity="0.2" />
          <ellipse cx="30" cy="22" rx="8" ry="10" fill="white" fillOpacity="0.4" />
          <polygon points="40,70 35,75 45,75" fill={color} />
          <path
            d="M40 75 Q42 85 38 95"
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
