export type SpinnerItem = {
  ref: string;
  label: string;
  title: string;
  type: "Rule" | "Table" | "Bluepages";
  prompt: string;
  inClass: string;
  takeHome: string;
};

export const SPINNER_ITEMS: SpinnerItem[] = [
  {
    ref: "B1",
    label: "Bluepages",
    title: "Bluepages Overview",
    type: "Bluepages",
    prompt: "Explain when the Bluepages are the right starting point for practitioner-focused citation work.",
    inClass: "Say whether the Bluepages or Whitepages would control a court brief citation.",
    takeHome: "Find one authority from a filing or motion and write it in a practitioner-style citation.",
  },
  {
    ref: "B10",
    label: "Cases",
    title: "Cases",
    type: "Bluepages",
    prompt: "Review the practitioner format for citing a case and identify each citation part out loud.",
    inClass: "Point out the case name, reporter, court, and year in one sample citation.",
    takeHome: "Build a full case citation from a reported decision and then convert it to a short form.",
  },
  {
    ref: "R1",
    label: "Sentences",
    title: "Citation Sentences and Clauses",
    type: "Rule",
    prompt: "Describe how citation placement changes when authority appears in a sentence versus a clause.",
    inClass: "Say whether the example should use a citation sentence or a citation clause.",
    takeHome: "Write one example with a citation sentence and one example with a citation clause.",
  },
  {
    ref: "R3",
    label: "Id. & Supra",
    title: "Id., Supra, Hereinafter",
    type: "Rule",
    prompt: "State when a repeat citation can use id. and when a different short form is required.",
    inClass: "Decide whether the second citation in a pair can use id.",
    takeHome: "Take two consecutive citations and decide whether id. is proper for the second one, then rewrite it.",
  },
  {
    ref: "R4",
    label: "Short Forms",
    title: "Short Citation Forms",
    type: "Rule",
    prompt: "Identify the difference between a full citation and a permissible short citation.",
    inClass: "Turn one full citation into a short citation.",
    takeHome: "Turn a full citation into the shortest proper form that still avoids ambiguity.",
  },
  {
    ref: "R5",
    label: "Quotations",
    title: "Quotations",
    type: "Rule",
    prompt: "Review the rules that govern alterations, omissions, and signals around quoted material.",
    inClass: "Identify whether brackets or an omission mark are needed in the quote.",
    takeHome: "Write a quoted parenthetical and mark any needed changes with the correct notation.",
  },
  {
    ref: "R6",
    label: "Abbrev.",
    title: "Abbreviations, Numerals, and Symbols",
    type: "Rule",
    prompt: "Identify one abbreviation rule that students routinely miss and explain why it matters.",
    inClass: "Fix one obvious abbreviation mistake in a citation.",
    takeHome: "Correct a citation that misuses abbreviations or numerical formatting and explain the rule used.",
  },
  {
    ref: "R10",
    label: "Cases",
    title: "Cases",
    type: "Rule",
    prompt: "Walk through the full order of elements in a case citation.",
    inClass: "Name the next element that belongs in the case citation.",
    takeHome: "Cite a case with a court and year parenthetical, then add a pincite.",
  },
  {
    ref: "R12",
    label: "Statutes",
    title: "Statutes",
    type: "Rule",
    prompt: "Explain the core parts of a statute citation and when a publisher or date is necessary.",
    inClass: "Identify the title number and code name in a statute citation.",
    takeHome: "Create one citation to a federal statute and one to a state code provision.",
  },
  {
    ref: "T1",
    label: "Jurisdictions",
    title: "United States Jurisdictions",
    type: "Table",
    prompt: "Use the jurisdiction table to locate the correct reporter or code abbreviation.",
    inClass: "Find the correct abbreviation for one jurisdiction.",
    takeHome: "Find the correct form for one state court or code citation and explain the lookup process.",
  },
  {
    ref: "T6",
    label: "Case Names",
    title: "Case Name Abbreviations",
    type: "Table",
    prompt: "Review how party names are abbreviated in case citations.",
    inClass: "Abbreviate one party name from a long caption.",
    takeHome: "Shorten a long case caption into a proper Bluebook case name.",
  },
];
