/** Team placeholders. Anything in square brackets still needs a real value before we present. */
export const team = {
  productName: "trO",
  /** Shown on the title and closing slides, in this order. */
  members: ["Alex", "Cara", "Grace", "Alana", "Shin"],
  /** Opens from the pro forma slide. Paste the share link of our Google Sheets copy. */
  proFormaLink: "https://docs.google.com/spreadsheets/d/1UTVsGuQS7-1fd4SCXA2jU1t3ls3OuVafycfrTh_cX2g/edit?usp=sharing",
};

/**
 * Who presents which slides. The course requires every member to present a different part.
 * `from` and `to` are slide numbers, inclusive.
 */
export const speakerSections = [
  { speaker: "Alex", from: 1, to: 2 },
  { speaker: "Cara", from: 3, to: 4 },
  { speaker: "Grace", from: 5, to: 7 },
  { speaker: "Alana", from: 8, to: 11 },
  { speaker: "Shin", from: 12, to: 14 },
];

export function isPlaceholder(value: string) {
  return value.startsWith("[") && value.endsWith("]");
}

export function speakerFor(slideNumber: number) {
  return speakerSections.find((section) => slideNumber >= section.from && slideNumber <= section.to)?.speaker;
}
