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
    color: "var(--color-status-idea-text)",
    bg: "var(--color-status-idea-bg)",
    border: "var(--color-status-idea-border)",
    icon: "lightbulb",
    label: "Idea",
  },
  Building: {
    color: "var(--color-status-building-text)",
    bg: "var(--color-status-building-bg)",
    border: "var(--color-status-building-border)",
    icon: "hammer",
    label: "Building",
  },
  Live: {
    color: "var(--color-status-live-text)",
    bg: "var(--color-status-live-bg)",
    border: "var(--color-status-live-border)",
    icon: "play",
    label: "Live",
  },
  Paused: {
    color: "var(--color-status-paused-text)",
    bg: "var(--color-status-paused-bg)",
    border: "var(--color-status-paused-border)",
    icon: "pause",
    label: "Paused",
  },
  Failed: {
    color: "var(--color-status-failed-text)",
    bg: "var(--color-status-failed-bg)",
    border: "var(--color-status-failed-border)",
    icon: "broken",
    label: "Failed",
  },
  Killed: {
    color: "var(--color-status-killed-text)",
    bg: "var(--color-status-killed-bg)",
    border: "var(--color-status-killed-border)",
    icon: "skull",
    label: "Killed",
  },
  Archived: {
    color: "var(--color-status-archived-text)",
    bg: "var(--color-status-archived-bg)",
    border: "var(--color-status-archived-border)",
    icon: "archive",
    label: "Archived",
  },
};

export const isGraveyardStatus = (s: Status) => s === "Failed" || s === "Killed";
