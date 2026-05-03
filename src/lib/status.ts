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
    color: "#111111",
    bg: "#F3EFEB",
    border: "#D8D3CC",
    icon: "lightbulb",
    label: "Idea",
  },
  Building: {
    color: "#6D4300",
    bg: "rgba(255,153,0,0.12)",
    border: "rgba(255,153,0,0.45)",
    icon: "hammer",
    label: "Building",
  },
  Live: {
    color: "#1F7A3F",
    bg: "rgba(31,122,63,0.10)",
    border: "rgba(31,122,63,0.35)",
    icon: "play",
    label: "Live",
  },
  Paused: {
    color: "#615E5B",
    bg: "#E9EAEB",
    border: "#D8D3CC",
    icon: "pause",
    label: "Paused",
  },
  Failed: {
    color: "#9F2F20",
    bg: "rgba(159,47,32,0.09)",
    border: "rgba(159,47,32,0.32)",
    icon: "broken",
    label: "Failed",
  },
  Killed: {
    color: "#6F3C34",
    bg: "rgba(111,60,52,0.10)",
    border: "rgba(111,60,52,0.30)",
    icon: "skull",
    label: "Killed",
  },
  Archived: {
    color: "#615E5B",
    bg: "#E9EAEB",
    border: "#D8D3CC",
    icon: "archive",
    label: "Archived",
  },
};

export const isGraveyardStatus = (s: Status) => s === "Failed" || s === "Killed";
