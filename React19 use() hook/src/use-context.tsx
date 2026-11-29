import { createContext, use } from "react";

interface ThermoContextInterface {
  accentColor: string;
}

interface StatusBadgeInterface {
  label: string;
  isCustomTheme: boolean;
}

export const ThermoContext = createContext<ThermoContextInterface | null>(null);

export function StatusBadge({ label, isCustomTheme }: StatusBadgeInterface) {
  if (!label) return;
  let backgroundColor = "#fff";
  if (isCustomTheme) {
    const theme = use(ThermoContext);
    if (theme) backgroundColor = theme.accentColor;
  }
  return <div style={{ backgroundColor }}>{label}</div>;
}
