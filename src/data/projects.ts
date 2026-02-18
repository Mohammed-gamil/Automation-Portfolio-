import { maintenanceDispatcher } from "./case-studies/maintenance-dispatcher";
import { leaseAuditor } from "./case-studies/lease-auditor";
import { cvAutomation } from "./case-studies/cv-automation";
import { gorillaRag } from "./case-studies/gorilla-rag";
import { weddingPlanner } from "./case-studies/wedding-planner";
import { CaseStudy } from "./case-studies/types";

// Assign sizes for the grid
maintenanceDispatcher.bentoSize = "large"; // Featured
leaseAuditor.bentoSize = "medium";
cvAutomation.bentoSize = "small";
gorillaRag.bentoSize = "medium";
weddingPlanner.bentoSize = "small";

export type { CaseStudy };

export const projects: CaseStudy[] = [
    maintenanceDispatcher,
    leaseAuditor,
    cvAutomation,
    gorillaRag,
    weddingPlanner,
];
