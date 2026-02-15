
import { LifeDomain, HeatmapProfile, Intensity } from './types';

export const DOMAINS = Object.values(LifeDomain);
export const AGE_BRACKETS = [
  { label: 'Youth', range: [10, 20] },
  { label: 'Early Adulthood', range: [21, 30] },
  { label: 'The Grinding Years', range: [31, 40] },
  { label: 'Mid-Life', range: [41, 55] },
  { label: 'Maturity', range: [56, 70] },
  { label: 'Legacy', range: [71, 90] }
];

export const PRESET_PROFILES: HeatmapProfile[] = [
  {
    name: "The Rising Professional",
    age: 28,
    summary: "High career focus, starting to feel the 'Ghost Life' of missed travel and friendships.",
    regrets: [
      { id: '1', domain: LifeDomain.ADVENTURE, age: 22, intensity: 4, title: 'Skipped Gap Year', description: 'Worked through summer instead of traveling with friends.', isAction: false },
      { id: '2', domain: LifeDomain.RELATIONSHIPS, age: 25, intensity: 6, title: 'The One That Got Away', description: 'Prioritized a promotion over a move for a partner.', isAction: true },
      { id: '3', domain: LifeDomain.HEALTH, age: 27, intensity: 3, title: 'Posture & Burnout', description: 'Early signs of repetitive strain from 80-hour weeks.', isAction: false }
    ]
  },
  {
    name: "The Mid-Career Architect",
    age: 45,
    summary: "Success on paper, but haunting realizations about family time and health neglect.",
    regrets: [
      { id: '4', domain: LifeDomain.FAMILY, age: 38, intensity: 8, title: 'Missed Milestones', description: 'Absent for child\'s first steps due to a business trip.', isAction: false },
      { id: '5', domain: LifeDomain.INACTION, age: 32, intensity: 9, title: 'Unstarted Startup', description: 'Had the idea but stayed in the safe corporate job.', isAction: false },
      { id: '6', domain: LifeDomain.FINANCE, age: 40, intensity: 5, title: 'Lifestyle Creep', description: 'Buying assets that were actually liabilities.', isAction: true }
    ]
  },
  {
    name: "The Sage Elder",
    age: 70,
    summary: "Clarity on what truly matters; deep regrets are almost exclusively about silence and inaction.",
    regrets: [
      { id: '7', domain: LifeDomain.SELF, age: 50, intensity: 10, title: 'Hiding My Truth', description: 'Spent decades living the life others expected of me.', isAction: false },
      { id: '8', domain: LifeDomain.RELATIONSHIPS, age: 60, intensity: 7, title: 'Unspoken Words', description: 'Didn\'t reconcile with a sibling before they passed.', isAction: false },
      { id: '9', domain: LifeDomain.INACTION, age: 25, intensity: 8, title: 'Fear of Judgment', description: 'Didn\'t pursue an artistic passion because it wasn\'t "practical."', isAction: false }
    ]
  }
];
