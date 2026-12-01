// Who the projects are (name, colours, site, tagline) comes from Fondamenta, so every site in the family agrees.
// What buijs.dev tells about them (the story, the status, the links) lives in src/cms/projects.yaml.
import { family, type FamilyProject, type ProjectId } from '@buijs-dev/fondamenta';
import { portfolio, type Portfolio } from '../cms';

export type { ProjectId };

export interface Project extends FamilyProject, Portfolio {}

/** Top layer first, the order of the stack and the Work section. */
export const projects: Project[] = family.map((p) => ({ ...p, ...portfolio[p.id] })).sort((a, b) => b.layer - a.layer);

export const projectById = (id: string): Project | undefined => projects.find((p) => p.id === id);
