import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Unit = "kg" | "lbs";

export interface OnboardingState {
  step: 1 | 2 | 3;
  selectedOption?: number;
  weight?: number;
  unit: Unit;
}

export interface OnboardingActions {
  setStep: (step: 1 | 2 | 3) => void;
  goBack: () => void;
  setOption: (option: number) => void;
  setWeight: (weight: number) => void;
  setUnit: (unit: Unit) => void;
  reset: () => void;
}

const initialState: OnboardingState = {
  step: 1,
  selectedOption: undefined,
  weight: undefined,
  unit: "lbs",
};

export const useOnboardingStore = create<OnboardingState & OnboardingActions>()(
  persist(
    (set, get) => ({
      step: 1,
      unit: "lbs",
      setStep: (step) => set({ step }),
      goBack: () => {
        const current = get().step;
        const newStep = current > 1 ? ((current - 1) as 1 | 2) : 1;
        set({ step: newStep });
      },
      setOption: (option) => set({ selectedOption: option, step: 2 }),
      setWeight: (weight) => set({ weight }),
      setUnit: (unit) => set({ unit }),
      reset: () => set(initialState),
    }),
    { name: "onboarding_state" },
  ),
);
