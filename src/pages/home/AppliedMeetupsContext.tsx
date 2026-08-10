import { createContext, useContext, useState, type ReactNode } from "react";

interface AppliedMeetupsContextValue {
  isApplied: (id: string) => boolean;
  applyToMeetup: (id: string) => void;
}

const AppliedMeetupsContext =
  createContext<AppliedMeetupsContextValue | null>(null);

export function AppliedMeetupsProvider({ children }: { children: ReactNode }) {
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());

  const applyToMeetup = (id: string) => {
    setAppliedIds((prev) => new Set(prev).add(id));
  };

  const isApplied = (id: string) => appliedIds.has(id);

  return (
    <AppliedMeetupsContext.Provider value={{ isApplied, applyToMeetup }}>
      {children}
    </AppliedMeetupsContext.Provider>
  );
}

export function useAppliedMeetups() {
  const context = useContext(AppliedMeetupsContext);
  if (!context) {
    throw new Error(
      "useAppliedMeetups must be used within an AppliedMeetupsProvider",
    );
  }
  return context;
}
