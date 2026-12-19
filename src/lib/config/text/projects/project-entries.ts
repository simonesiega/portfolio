import {cfgParserProject} from "./entries/cfg-parser";
import {codexLimitsProject} from "./entries/codex-limits";
import {europeanTechOpportunities2027Project} from "./entries/european-tech-opportunities-2027";
import {firstClientProjects} from "./entries/first-client-projects";

const projectEntries = [
  europeanTechOpportunities2027Project,
  codexLimitsProject,
  firstClientProjects,
  cfgParserProject,
] as const;

export const projects = projectEntries.toSorted((firstProject, secondProject) => {
  return Number(secondProject.pinned) - Number(firstProject.pinned);
});
