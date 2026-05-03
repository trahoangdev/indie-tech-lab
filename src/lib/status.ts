export type Status =
  | "Idea"
  | "Building"
  | "Live"
  | "Paused"
  | "Failed"
  | "Killed"
  | "Archived";

export const STATUS_META: Record<
  Status,
  { color: string; bg: string; border: string; icon: string; label: string }
> = {
  Idea: {
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.10)",
    border: "rgba(167,139,250,0.45)",
    icon: "lightbulb",
    label: "Idea",
  },
  Building: {
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.10)",
    border: "rgba(245,158,11,0.45)",
    icon: "hammer",
    label: "Building",
  },
  Live: {
    color: "#22C55E",
    bg: "rgba(34,197,94,0.10)",
    border: "rgba(34,197,94,0.45)",
    icon: "play",
    label: "Live",
  },
  Paused: {
    color: "#9CA3AF",
    bg: "rgba(156,163,175,0.10)",
    border: "rgba(156,163,175,0.45)",
    icon: "pause",
    label: "Paused",
  },
  Failed: {
    color: "#EF4444",
    bg: "rgba(239,68,68,0.10)",
    border: "rgba(239,68,68,0.45)",
    icon: "broken",
    label: "Failed",
  },
  Killed: {
    color: "#B84A4A",
    bg: "rgba(184,74,74,0.12)",
    border: "rgba(184,74,74,0.45)",
    icon: "skull",
    label: "Killed",
  },
  Archived: {
    color: "#9CA3AF",
    bg: "rgba(156,163,175,0.10)",
    border: "rgba(156,163,175,0.45)",
    icon: "archive",
    label: "Archived",
  },
};

export const isGraveyardStatus = (s: Status) => s === "Failed" || s === "Killed";
