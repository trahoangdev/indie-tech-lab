export const PUBLIC_LIFECYCLES = ["Published", "Updated", "Archived"] as const;

export function isPublicEntry<T extends { data: { lifecycle?: string } }>(entry: T) {
  return PUBLIC_LIFECYCLES.includes(entry.data.lifecycle as (typeof PUBLIC_LIFECYCLES)[number]);
}
