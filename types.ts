
export enum LifeDomain {
  CAREER = 'Career',
  RELATIONSHIPS = 'Relationships',
  HEALTH = 'Health',
  FINANCE = 'Finance',
  FAMILY = 'Family',
  SELF = 'Self-Actualization',
  ADVENTURE = 'Experience/Adventure',
  INACTION = 'Risks Not Taken'
}

export type Intensity = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface RegretNode {
  id: string;
  domain: LifeDomain;
  age: number; // Age at which regret formed or peaked
  intensity: Intensity;
  title: string;
  description: string;
  isAction: boolean; // True if it's a regret of action, false if inaction
}

export interface HeatmapProfile {
  name: string;
  age: number;
  regrets: RegretNode[];
  summary: string;
}
