import { useState } from "react";
import { motion } from "framer-motion";
import { useOnboardingStore, type Unit } from "@/lib/store/onboardingStore";
import { Button } from "@/components/ui/button";
import { TypographyH2 } from "./Typography";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { WeightInput } from "./WeightInput";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "./ui/card";
import WeightIcon from "@/assets/WeightIcon";

const MIN_KG = 10;
const MAX_KG = 200;
const MIN_LBS = 22;
const MAX_LBS = 485;

export default function Step2() {
  const unit = useOnboardingStore((s) => s.unit);
  const weight = useOnboardingStore((s) => s.weight);
  const setUnit = useOnboardingStore((s) => s.setUnit);
  const setWeight = useOnboardingStore((s) => s.setWeight);
  const setStep = useOnboardingStore((s) => s.setStep);

  const [value, setValue] = useState<string>(String(weight || ""));

  const handleContinue = () => {
    setStep(3);
  };

  const handleValueChange = (val: string) => {
    setValue(val);
    if (!validate(val, unit)) setWeight(Number(val));
  };

  const isError = validate(value, unit);

  return (
    <div className="flex flex-col items-center w-full h-full">
      <TypographyH2 className="mb-16">
        What is your <span className="text-accent">goal</span> weight?
      </TypographyH2>

      <div className="flex items-center flex-col">
        <Tabs
          defaultValue={unit}
          value={unit}
          onValueChange={(value) => setUnit(value as Unit)}
          className="mb-5 flex flex-col items-center gap-0 max-w-[566px]"
        >
          <TabsList className="mx-auto mb-5">
            <TabsTrigger value="lbs">lbs</TabsTrigger>
            <TabsTrigger value="kg">kg</TabsTrigger>
          </TabsList>

          <WeightInput
            unit={unit}
            value={value}
            onChange={handleValueChange}
            isError={isError}
          />
          <Description unit={unit} error={isError} />

          <TabsContent value="lbs"></TabsContent>

          <TabsContent value="kg" className="mt-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Card>
                <CardContent>
                  <div className="flex flex-row gap-2 items-center justify-center mb-2">
                    <WeightIcon />
                    <p className="text-foreground-neutral-primary">
                      Lose 5% of your weight
                    </p>
                  </div>

                  <p className="text-foreground-neutral-secondary font-[300] leading-[130%] whitespace-pre-line">
                    Even small, steady changes can make a meaningful difference.
                    {"\n"}
                    We’ll support you with a balanced plan to help you feel
                    lighter, healthier, and more confident over time.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      <Button
        disabled={isError || !value}
        onClick={handleContinue}
        className="mt-auto"
        size="xl"
      >
        Continue
      </Button>
    </div>
  );
}

function Description({ unit, error }: { unit: Unit; error: boolean }) {
  return (
    <p
      className={cn(
        "mt-3 font-[300]",
        error
          ? "!text-foreground-critical-pressed"
          : "text-foreground-neutral-tertiary",
      )}
    >
      Please enter a value from{" "}
      <span
        className={cn(
          "",
          error
            ? "!text-foreground-critical-pressed"
            : "text-foreground-neutral-secondary",
        )}
      >
        {unit === "kg" ? MIN_KG : MIN_LBS} {unit}
      </span>{" "}
      to{" "}
      <span
        className={cn(
          error
            ? "!text-foreground-critical-pressed"
            : "text-foreground-neutral-secondary",
        )}
      >
        {unit === "kg" ? MAX_KG : MAX_LBS} {unit}
      </span>
    </p>
  );
}

const validate = (val: string, unit: Unit) => {
  if (!val) return false;

  const num = Number(val);
  if (isNaN(num)) return true;
  if (unit === "kg") {
    return num < MIN_KG || num > MAX_KG;
  }
  return num < MIN_LBS || num > MAX_LBS;
};
