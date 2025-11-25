export type Option = {
  label: string;
  value: string;
  description?: string;
};

export type Question = {
  id: string;
  title: string;
  helper?: string;
  options: Option[];
};

export type Supplement = {
  id: string;
  name: string;
  category: string;
  description: string;
  researchNote: string;
  amazonLink?: string;
  iHerbLink?: string;
};

export type AnswerMap = Record<string, string>;
