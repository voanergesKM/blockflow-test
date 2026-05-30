import * as React from "react";

import { cn } from "@/lib/utils";
import type { Unit } from "@/lib/store/onboardingStore";

interface WeightInputProps {
  unit: Unit;
  value: string;
  onChange: (value: string) => void;
  isError: boolean;
}

export function WeightInput({
  unit,
  value,
  onChange,
  isError,
}: WeightInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const [focused, setFocused] = React.useState(false);

  const hasValue = value.length > 0;

  const handleFocus = () => {
    setFocused(true);
    inputRef.current?.focus();
  };

  const handleBlur = () => {
    setFocused(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (/^\d*$/.test(newValue)) {
      onChange(newValue);
    }
  };

  return (
    <div
      className={cn(
        "relative",
        "flex",
        "justify-center",
        "items-center",
        "flex-col",
        "border-b",
        "w-[255px]",
        isError
          ? "border-foreground-critical-pressed"
          : "border-foreground-neutral-secondary",
      )}
      onClick={handleFocus}
      onBlur={handleBlur}
    >
      {/* Invisible native input */}
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        value={value}
        onChange={handleChange}
        aria-label={`Weight in ${unit}`}
        aria-invalid={isError}
        className="
            absolute
            inset-0
            opacity-0
            cursor-text
          "
      />

      {/* Visual content */}
      <div
        className="
            flex
            items-baseline
            gap-3
            text-center
            select-none
            text-[44px]
          "
      >
        {!hasValue && !focused ? (
          <div
            className="
                flex
                items-baseline
                gap-3
                text-center
                select-none
            "
          >
            <span
              className="
                  tracking-tight
                  text-foreground-neutral-disabled
                "
            >
              Weight
            </span>

            <span
              className="
                  tracking-tight
                 text-foreground-neutral-primary
                "
            >
              {unit}
            </span>
          </div>
        ) : (
          <>
            <span
              className="
                  relative
                  tracking-tight
                  text-foreground-neutral-secondary
                "
            >
              {value || "\u200B"}
              {focused && (
                <span className="absolute -right-[6px] top-1/2 -translate-y-1/2 w-[2px] h-[38px] bg-primary animate-caret-blink" />
              )}
            </span>

            <span
              className="
                  tracking-tight
                  text-foreground-neutral-primary
                "
            >
              {unit}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
