import { AnimatePresence, motion } from "framer-motion";
import { useOnboardingStore } from "@/lib/store/onboardingStore";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";

const STEP_COMPONENTS: Record<number, React.ComponentType> = {
  1: Step1,
  2: Step2,
  3: Step3,
};

export default function Onboarding() {
  const step = useOnboardingStore((s) => s.step);

  const StepComponent = STEP_COMPONENTS[step];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-[792px] flex justify-center mt-[56px] text-center"
      >
        {StepComponent ? <StepComponent /> : null}
      </motion.div>
    </AnimatePresence>
  );
}
