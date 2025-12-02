import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface BirthdayCakeProps {
  onAllCandlesLit?: () => void;
}

export default function BirthdayCake({ onAllCandlesLit }: BirthdayCakeProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>([false, false, false, false, false]);
  const [allLit, setAllLit] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const toggleCandle = (index: number) => {
    if (allLit) return;
    const newLitCandles = [...litCandles];
    newLitCandles[index] = !newLitCandles[index];
    setLitCandles(newLitCandles);
  };

  useEffect(() => {
    if (litCandles.every((c) => c) && !allLit) {
      setAllLit(true);
      setShowMessage(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3", "#F38181"],
      });
      onAllCandlesLit?.();
    }
  }, [litCandles, allLit, onAllCandlesLit]);

  const candlePositions = [
    { x: 55, delay: 0 },
    { x: 95, delay: 0.1 },
    { x: 135, delay: 0.2 },
    { x: 175, delay: 0.3 },
    { x: 215, delay: 0.4 },
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <p className="text-lg text-muted-foreground mb-2">Click the candles to light them!</p>
        <p className="text-2xl font-display font-semibold text-primary">
          {litCandles.filter(Boolean).length} / 5 candles lit
        </p>
      </div>

      <div className="relative">
        <svg
          viewBox="0 0 270 200"
          className="w-64 md:w-80 h-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="30" y="100" width="210" height="80" rx="10" fill="#E8B4B8" />
          <rect x="30" y="100" width="210" height="80" rx="10" fill="white" fillOpacity="0.1" />
          
          <rect x="50" y="115" width="170" height="8" rx="4" fill="white" fillOpacity="0.5" />
          <rect x="50" y="145" width="170" height="8" rx="4" fill="white" fillOpacity="0.5" />

          <ellipse cx="135" cy="180" rx="120" ry="10" fill="#D4A4A8" />

          <rect x="20" y="80" width="230" height="25" rx="12" fill="#A8D8EA" />
          <rect x="20" y="80" width="230" height="25" rx="12" fill="white" fillOpacity="0.2" />
          
          {candlePositions.map((pos, index) => (
            <g key={index}>
              <motion.rect
                x={pos.x}
                y="50"
                width="10"
                height="30"
                rx="2"
                fill="#FFE66D"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: pos.delay, duration: 0.3 }}
                style={{ originY: 1, originX: 0.5 }}
              />
              <rect x={pos.x} y="50" width="10" height="30" rx="2" fill="white" fillOpacity="0.3" />

              <motion.g
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleCandle(index)}
                style={{ cursor: "pointer" }}
              >
                <AnimatePresence>
                  {litCandles[index] && (
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                    >
                      <motion.ellipse
                        cx={pos.x + 5}
                        cy="35"
                        rx="12"
                        ry="18"
                        fill="url(#flameGradient)"
                        animate={{ scaleY: [1, 0.95, 1], scaleX: [1, 1.05, 1] }}
                        transition={{ duration: 0.3, repeat: Infinity }}
                      />
                      <ellipse cx={pos.x + 5} cy="38" rx="4" ry="8" fill="#FFE66D" />
                    </motion.g>
                  )}
                </AnimatePresence>
                {!litCandles[index] && (
                  <circle
                    cx={pos.x + 5}
                    cy="45"
                    r="8"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    className="text-muted-foreground/50"
                  />
                )}
              </motion.g>
            </g>
          ))}

          <defs>
            <linearGradient id="flameGradient" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#FF6B6B" />
              <stop offset="50%" stopColor="#FFB347" />
              <stop offset="100%" stopColor="#FFE66D" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-2xl font-display font-bold text-primary">
              Make a wish!
            </p>
            <p className="text-muted-foreground italic mt-2">
              (Don't tell anyone or it won't come true!)
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
