import { ExamConfig } from './exam-config.model';

export const EXAM: ExamConfig = {
  badge: "AI-Native SAFe",
  badgeColor: "#6a3fb0",
  title: "AI-Native SAFe Fundamentals",
  questionCount: 45,
  timeLimitMinutes: 90,
  passMark: 0.8,
  formats: "multiple choice questions with one answer each",
  questionCounts: [15, 30, 45],
  timeLimits: [0, 30, 60, 90],
  tip: "Distinguish outputs from outcomes in every question – that difference decides many answers.",
  colophon: "Independent practice app, not affiliated with or endorsed by Scaled Agile, Inc. SAFe and Scaled Agile Framework are registered trademarks of Scaled Agile, Inc. Questions written for this app, based on the book series.",
};
