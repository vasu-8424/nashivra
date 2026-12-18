export interface PillarCard {
  id: string;
  title: string;
  description: string;
}

export interface OfferingCard {
  id: string;
  name: string;
  summary: string;
  deliverables: string[];
}

export interface InitiativeItem {
  id: string;
  name: string;
  focus: string;
  description: string;
  outcome: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  status: "Active Offering" | "Active Initiative" | "In Development" | "Concept";
  objective: string;
  features: string[];
  stageNote: string;
}

export interface StatementItem {
  id: string;
  quote: string;
  attribution: string;
  subAttribution: string;
}
