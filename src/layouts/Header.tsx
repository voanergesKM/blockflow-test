import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useOnboardingStore } from "@/lib/store/onboardingStore";
import { Progress } from "@/components/ui/progress";

const Header = () => {
  const step = useOnboardingStore((state) => state.step);
  const goBack = useOnboardingStore((state) => state.goBack);

  const progress = (step / 3) * 100;

  return (
    <header className="sticky z-10 top-0 py-3 w-full h-[72px] mx-auto border-b border-border-secondary bg-background flex items-center">
      {step !== 3 && (
        <div className="flex items-center justify-center w-full max-w-[1440px] mx-auto gap-10 px-[120px]">
          <Button
            variant="ghost"
            size="icon"
            onClick={goBack}
            disabled={step === 1}
            aria-label="Go back"
            aria-disabled={step === 1}
          >
            <ChevronLeft className="size-8" />
          </Button>

          <Progress
            value={progress}
            className="h-2"
            aria-label="Progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      )}
    </header>
  );
};

export default Header;
