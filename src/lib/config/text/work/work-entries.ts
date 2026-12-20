import {arsenaleMotoExperience} from "./entries/arsenale-moto";
import {dacosSrlExperience} from "./entries/dacos-srl";
import {newArtVanguardExperience} from "./entries/new-art-vanguard";

const workEntries = [arsenaleMotoExperience, newArtVanguardExperience, dacosSrlExperience] as const;

export function newestFirst<T extends {sortStart: string}>(entries: readonly T[]) {
  return entries.toSorted((a, b) => b.sortStart.localeCompare(a.sortStart));
}

export const workExperiences = newestFirst(workEntries);
