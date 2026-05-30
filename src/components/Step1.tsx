import { useOnboardingStore } from "@/lib/store/onboardingStore";
import { Card, CardContent } from "@/components/ui/card";
import { TypographyH2 } from "@/components/Typography";
import { cn } from "@/lib/utils";

const OPTIONS = [
  {
    id: 1,
    label: "wish1",
    emoji: "😌",
  },
  {
    id: 2,
    label: "wish2",
    emoji: "😴",
  },
  {
    id: 3,
    label: "wish3",
    emoji: "⚖️",
  },
  {
    id: 4,
    label: "wish4",
    emoji: "💚",
  },
  {
    id: 5,
    label: "wish5",
    emoji: "😊",
  },
];

export default function Step1() {
  const selectedOption = useOnboardingStore((s) => s.selectedOption);

  const setOption = useOnboardingStore((s) => s.setOption);

  const handleSelect = (opt: number) => {
    setOption(opt);
  };

  return (
    <div className="space-y-10 max-w-[588px] w-full h-full">
      <TypographyH2>What is your main wish?</TypographyH2>

      <ul className="flex flex-col gap-4">
        {OPTIONS.map((opt) => (
          <li key={opt.id}>
            <Card
              className={cn(
                "cursor-pointer hover:shadow-md transition-all duration-300 p-0",
                selectedOption === opt.id &&
                  "border-primary ring-2 ring-primary",
              )}
              onClick={() => handleSelect(opt.id)}
            >
              <CardContent className="px-4 py-6 text-[22px] flex items-center gap-3">
                {opt.emoji} {opt.label}
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
