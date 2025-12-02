import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const birthdayMessages = [
  {
    text: "Age is just a number... a really, really high number in your case!",
    author: "Your Loving Team",
  },
  {
    text: "You're not getting older, you're just becoming a classic!",
    author: "The Marketing Team",
  },
  {
    text: "Happy Birthday! May your code always compile on the first try!",
    author: "The Engineering Team",
  },
  {
    text: "Another year of pretending to understand our jokes. Thank you!",
    author: "The Interns",
  },
  {
    text: "You don't look a day over fabulous!",
    author: "The Design Team",
  },
  {
    text: "Birthdays are nature's way of telling us to eat more cake!",
    author: "The Snack Committee",
  },
];

export default function MessageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % birthdayMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + birthdayMessages.length) % birthdayMessages.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % birthdayMessages.length);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <Card className="p-8 md:p-12 min-h-[200px] flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-4"
            >
              <p className="text-xl md:text-2xl font-medium leading-relaxed">
                "{birthdayMessages[currentIndex].text}"
              </p>
              <p className="text-muted-foreground italic">
                — {birthdayMessages[currentIndex].author}
              </p>
            </motion.div>
          </AnimatePresence>
        </Card>

        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPrevious}
            data-testid="button-prev-message"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex gap-2">
            {birthdayMessages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted"
                }`}
                data-testid={`button-dot-${index}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            data-testid="button-next-message"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
