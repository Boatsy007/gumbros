/** A paragraph, or a bullet list when an array. */
export type Block = string | string[];
export type LegalDoc = {
  title: string;
  updated: string;
  intro: Block[];
  sections: { heading: string; body: Block[] }[];
};

export const TBC = "[to be confirmed]";
