import CircularProgress from "@/components/CircularProgress";
import { Button } from "@/components/ui/button";
import { useOnboardingStore } from "@/lib/store/onboardingStore";
import { useState, useEffect } from "react";
import { TypographyH4 } from "./Typography";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Rating } from "@/components/ui/rating";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    rating: 5,
    author: "John",
    text: "I love this website! It makes practicing so easy and relaxing.",
  },
];

export default function Step3() {
  const [progress, setProgress] = useState(0);

  const reset = useOnboardingStore((s) => s.reset);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          return 100;
        }

        return prev + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col w-full items-center gap-6">
      <CircularProgress value={progress} />

      {progress < 100 ? (
        <div className="text-center">
          <TypographyH4>Creating something good for you…</TypographyH4>

          <p className="text-foreground-neutral-secondary text-lg font-[200]">
            This will only take a moment — your item is almost ready.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Button size="xl" onClick={reset}>
            Start over
          </Button>
        </motion.div>
      )}

      <motion.ul
        className="mt-auto max-w-[538px] w-full flex flex-col gap-3"
        initial={{ opacity: 0, y: -35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {testimonials.map(({ id, rating, author, text }) => (
          <li key={id}>
            <Card
              key={id}
              className=" gap-3 bg-background-primary-lime border-1 border-border-primary-lime shadow-none ring-0"
            >
              <CardHeader className="flex items-center justify-between">
                <Rating value={rating} readonly size={20} />

                <p className="text-foreground-neutral-primary font-nunito font-semibold text-[16px]">
                  {author}
                </p>
              </CardHeader>

              <CardContent>
                <p className="text-foreground-neutral-primary font-nunito text-sm whitespace-pre-line text-left">
                  {text}
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
