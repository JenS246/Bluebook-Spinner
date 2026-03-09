export type AnswerKeyEntry = {
  ref: string;
  title: string;
  studentFocus: string;
  studentCheck: string;
  sample: string;
  instructorLookFor: string;
  instructorAnswer: string;
  commonMiss: string;
};

export const ANSWER_KEY_ENTRIES: AnswerKeyEntry[] = [
  {
    ref: "B1",
    title: "Bluepages Overview",
    studentFocus: "Know that the Bluepages are for practitioner documents such as briefs, motions, and memos.",
    studentCheck: "Decide whether the assignment belongs in the Bluepages or the Whitepages.",
    sample: "Bluepages for court documents; Whitepages for law review and academic writing.",
    instructorLookFor: "The student should connect Bluepages to practice-oriented writing, not just say they are shorter.",
    instructorAnswer: "Use the Bluepages when the document is written for practice or court use. Use the Whitepages when the assignment is academic or law-review style.",
    commonMiss: "Describing the Bluepages only as a simplified version of the rules.",
  },
  {
    ref: "B10",
    title: "Cases",
    studentFocus: "Be able to identify the parts of a practitioner-style case citation.",
    studentCheck: "Point out the case name, reporter, page, court, and year.",
    sample: "Case Name, 123 F.3d 456, 458 (2d Cir. 2024).",
    instructorLookFor: "The student should identify the citation parts in order and mention the court when the reporter does not supply it.",
    instructorAnswer: "A full case citation generally includes the case name, volume, reporter, first page, pincite if any, and then the court and year if needed.",
    commonMiss: "Leaving out the court when the citation still needs it.",
  },
  {
    ref: "R1",
    title: "Citation Sentences and Clauses",
    studentFocus: "Know the difference between a citation sentence and a citation clause.",
    studentCheck: "Say whether the authority supports the whole sentence or just part of it.",
    sample: "Citation sentence: authority stands alone. Citation clause: authority is attached to the sentence with punctuation.",
    instructorLookFor: "The student should link placement and punctuation to the function of the citation in the sentence.",
    instructorAnswer: "A citation sentence is its own sentence and ends with its own period. A citation clause is attached to the surrounding sentence, often after a comma.",
    commonMiss: "Treating every citation as though it must be written as a full sentence.",
  },
  {
    ref: "R3",
    title: "Id., Supra, Hereinafter",
    studentFocus: "Know when `id.` is allowed and when a different repeat form is needed.",
    studentCheck: "Ask whether the immediately preceding authority is the same source.",
    sample: "`Id.` works only for the immediately preceding authority. `Supra` is often used for books and articles after a full citation.",
    instructorLookFor: "The student should understand that `id.` depends on the immediately preceding citation and that `supra` is source-dependent.",
    instructorAnswer: "Use `id.` only when the source is the same as the immediately preceding citation. If the source changes or another authority intervenes, `id.` is not proper.",
    commonMiss: "Using `id.` when a different authority appeared in between.",
  },
  {
    ref: "R4",
    title: "Short Citation Forms",
    studentFocus: "Know that short forms come only after a full citation and only when they are unambiguous.",
    studentCheck: "Turn a full citation into a shorter form without losing clarity.",
    sample: "Short case form often uses a shortened case name plus a pincite.",
    instructorLookFor: "The student should understand the conditions for using a short form, not just its appearance.",
    instructorAnswer: "A short citation omits information already supplied in a full citation, but only after the source has been fully introduced and only when the short form is clear.",
    commonMiss: "Using a short form before a full citation appears.",
  },
  {
    ref: "R5",
    title: "Quotations",
    studentFocus: "Know when changes to quoted text must be marked.",
    studentCheck: "Spot whether brackets or omission marks are needed.",
    sample: "Use brackets for alterations and omission marks when quoted words are left out.",
    instructorLookFor: "The student should identify the reason for the bracket or omission mark, not just the symbol.",
    instructorAnswer: "Brackets show an alteration to the quoted text, such as changed capitalization or an inserted clarifying word. Omission marks indicate omitted material.",
    commonMiss: "Changing quoted text without showing the change.",
  },
  {
    ref: "R6",
    title: "Abbreviations, Numerals, and Symbols",
    studentFocus: "Know that abbreviations and symbols are rule-based, not improvised.",
    studentCheck: "Fix one citation by applying a proper abbreviation or symbol.",
    sample: "Use standard legal abbreviations and the proper section symbol where required.",
    instructorLookFor: "The student should refer to Bluebook conventions rather than personal style preferences.",
    instructorAnswer: "Abbreviate only where the Bluebook authorizes it, and use standard forms for numbers, symbols, reporters, and institutions.",
    commonMiss: "Over-abbreviating words that should stay spelled out in that citation context.",
  },
  {
    ref: "R10",
    title: "Cases",
    studentFocus: "Know the standard order of a case citation.",
    studentCheck: "Recite the citation parts in order.",
    sample: "Case Name, 123 F.3d 456, 458 (2d Cir. 2024).",
    instructorLookFor: "The student should move through the citation in the correct order and know where the pincite goes.",
    instructorAnswer: "The standard order is case name, reporter volume, reporter abbreviation, first page, pincite if any, then court and year if required.",
    commonMiss: "Misplacing the court or year, or skipping the pincite when asked for one.",
  },
  {
    ref: "R12",
    title: "Statutes",
    studentFocus: "Know the core pieces of a statute citation.",
    studentCheck: "Identify the title number, code name, and section number.",
    sample: "42 U.S.C. § 1983.",
    instructorLookFor: "The student should distinguish a codified statute citation from other legislative sources.",
    instructorAnswer: "A statute citation usually includes the title number, code abbreviation, and section number. State code formats depend on the jurisdictional table entry.",
    commonMiss: "Confusing a code citation with a session law citation.",
  },
  {
    ref: "T1",
    title: "United States Jurisdictions",
    studentFocus: "Use T1 to confirm state-specific courts, reporters, and code abbreviations.",
    studentCheck: "Look up one jurisdiction and report the correct abbreviation.",
    sample: "T1 is the place to confirm state court and code forms rather than guessing them.",
    instructorLookFor: "The student should use the table as a lookup tool and identify the jurisdiction actually consulted.",
    instructorAnswer: "T1 supplies jurisdiction-specific abbreviations and formats for courts, reporters, and statutory codes.",
    commonMiss: "Guessing a state abbreviation instead of checking the table.",
  },
  {
    ref: "T6",
    title: "Case Name Abbreviations",
    studentFocus: "Know that only certain words in party names are abbreviated, and only according to the table.",
    studentCheck: "Shorten one party name using authorized abbreviations.",
    sample: "Abbreviate only the words the table allows in the case caption.",
    instructorLookFor: "The student should abbreviate selectively, not automatically shorten every word.",
    instructorAnswer: "T6 governs which common words in case names may be abbreviated and how those abbreviations should appear.",
    commonMiss: "Over-abbreviating the caption.",
  },
];

