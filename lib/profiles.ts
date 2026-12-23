import profiles from "@/app/_data/profiles.json";

export const PROJECT_IDS = [
  "casa-teca",
  "rede-de-mar",
  "kilombo-villas",
  "cotaindie",
  "truiv",
  "ibf",
  "serrao-de-castro",
];

type Localized<T> = Partial<Record<string, T>>;

export interface Profile {
  metadata?: { title?: Localized<string>; description?: Localized<string> };
  header?: {
    tag?: Localized<string>;
    heading?: Localized<string>;
    description?: Localized<string>;
  };
  about?: { description?: Localized<string[]>; stack?: string[] };
  projects?: string[];
}

export function getProfile(role?: string): Profile | undefined {
  const key = role?.toLowerCase();
  return key && Object.hasOwn(profiles, key)
    ? (profiles as Record<string, Profile>)[key]
    : undefined;
}

export function pick<T>(value: Localized<T> | undefined, locale: string) {
  return value?.[locale];
}

/** Project indexes in display order. */
export function getProjectOrder(profile?: Profile): number[] {
  const first = (profile?.projects ?? []).map((id) => PROJECT_IDS.indexOf(id));
  const wanted = first.filter((i) => i >= 0);
  const rest = PROJECT_IDS.map((_, i) => i).filter((i) => !wanted.includes(i));
  return [...wanted, ...rest];
}
