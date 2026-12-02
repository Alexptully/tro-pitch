import { assumptions, eventCostPerAttendee, eventMargin, firstProfitableMonth, personalMargin, proMargin, totalSpendOverRunway, useOfFunds, years, type Year } from "./proForma";
import { count, dollars, dollarsShort, percent } from "@/lib/format";
import type { SourceId } from "./sources";

const eventPrice = dollars(assumptions.eventPrice);
const personalPrice = dollars(assumptions.personalPrice);
const proPrice = dollars(assumptions.proPrice);
const [y2027, y2028, y2029] = years;
/** Team estimate for one event band, falling with volume (pro forma, 2027 to 2029). */
const bandCostRange = `${dollars(assumptions.eventBandCostLast)} to ${dollars(assumptions.eventBandCostFirst)}`;
const signed = (value: number) => (value < 0 ? `(${dollarsShort(-value)})` : dollarsShort(value));

/** Rounds a count for speech and slides: 166,300 reads as "166,000". */
const roughly = (value: number) => count(Math.round(value / 1000) * 1000);

export const title = {
  tagline: "Never lose a connection again.",
  visionLines: ["One band gets you in the door", "and remembers everyone you meet."],
  notes: [
    "Hi, we're Alex, Cara, Grace, Alana and Shin, and this is trO.",
    "We're building one band that gets you in the door and remembers everyone you meet.",
  ],
};

export const problem = {
  story: {
    thought: "“Who was the hardware person I met this morning?”",
    caption: "By the end of a conference day, most of the names are already gone.",
  },
  hired: {
    value: 70,
    headline: "Jobs and deals come through people you know",
    caption: "of people hired in 2016 joined a company where they already had a connection",
    source: "linkedinSurvey" as SourceId,
  },
  fading: {
    headline: "Then we lose track of the people we meet",
    value: 38,
    caption: "of professionals find it hard to stay in touch with their network",
    spend: 785,
    spendCaption: "of direct spending per business-event participant in 2025 ($1.29 trillion across 1.65 billion people)",
    source: "linkedinSurvey" as SourceId,
  },
  lost: {
    headline: "Every lost contact is a lost opportunity",
    outcomes: ["A new client", "A co-founder", "A mentor", "A job offer", "A friend"],
  },
  notes: [
    "Think about the last conference you went to. You met a dozen people, and by the flight home you were already asking yourself who the hardware person was.",
    "That matters, because most opportunities come through people. In a LinkedIn survey of almost sixteen thousand members, 70% of people hired in 2016 joined a company where they already knew someone.",
    "Staying in touch is the hard part: 38% of professionals in that same survey say they struggle with it. Meanwhile, companies spend about 785 dollars per attendee to send people to these events.",
    "Every name we lose could have been a client, a co-founder, a mentor or a job offer.",
  ],
};

export const customerProfile = {
  headline: "Who wears it and who pays",
  profiles: [
    {
      id: "attendee",
      who: "The attendee who wears it",
      role: "Professionals at conferences, trade shows, career fairs and meetups",
      jobs: ["Get in fast and meet the right people", "Remember who they met and what they talked about"],
      pains: ["Lines at check-in, then a badge that only shows a name", "Names and details blur by the end of the day"],
      gains: ["Every conversation saved, with notes", "One follow-up list the morning after"],
    },
    {
      id: "organizer",
      who: "The organizer who pays",
      role: "Conference organizers, associations, corporate event teams and career centers",
      jobs: ["Get people through the door quickly", "Show sponsors and exhibitors that the event paid off"],
      pains: ["Separate vendors for badges, door scanners and lead retrieval", "No record of who met whom once the room clears"],
      gains: ["One band replaces the badge, the scanner and the lead app", "Proof that the event created real connections"],
    },
  ],
  columns: { jobs: "Jobs", pains: "Pains", gains: "Gains" },
  notes: [
    "trO has two customers. The first is the attendee, who wears the band. They want to get in quickly, meet the right people and remember what they talked about. Today they wait in line for a badge, and by evening most of the names are gone.",
    "The second is the organizer, who pays for it. Today they buy badges, door scanning and lead retrieval from separate vendors, and they still can't tell who met whom. trO replaces all of that and gives them the record.",
  ],
};

export const solution = {
  headline: "How trO works",
  steps: [
    {
      id: "checkin",
      number: 1,
      name: "Check in",
      line: "Your band is your ticket, so you tap the gate and walk in",
      detail: "The organizer links each band to a registration. A light on the reader turns gold, and there's no badge to print or QR code to find.",
    },
    {
      id: "tap",
      number: 2,
      name: "Tap",
      line: "Tap bands, and you're saved to each other's contacts",
      detail: "Hold bands together for about a second. Both buzz, and each of you is added to the other's follow-up list.",
    },
    {
      id: "notes",
      number: 3,
      name: "Notes",
      line: "If both of you say yes, trO takes the notes",
      detail: "A blinking light shows that trO is taking notes. If either person said no, the tap only swaps contact info.",
    },
    {
      id: "reflect",
      number: 4,
      name: "Reflect",
      line: "Press the button and say a note about anyone",
      detail: "trO files the voice note under the right person and sends it to you after the event.",
    },
  ],
  gate: { label: "Checked in", event: "DevSummit 2027" },
  consent: "Yes",
  reflectCard: { name: "Jordan Lee", note: "Voice note: send her our GPU tooling demo on Monday" },
  after: {
    headline: "One email with everyone you met",
    subject: "Your 12 connections from DevSummit 2027",
    preview: "Contact info, bios and your voice notes, sorted by person.",
    button: "Open my connections",
    card: {
      name: "Jordan Lee",
      role: "Director of Engineering",
      bio: "Leads a GPU tooling team and is hiring two firmware engineers this spring.",
      channels: ["LinkedIn", "Email", "Portfolio", "Phone"],
      notesLabel: "Conversation notes",
      notesDetail: "AI summary, 1 voice note, follow-up idea",
      mockupLabel: "Prototype screens, sample data",
    },
  },
  versions: {
    headline: "Two ways to wear trO",
    options: [
      {
        id: "events",
        name: "trO Events",
        summary: "Handed out at the door and returned at the exit",
        price: eventPrice,
        payer: "per attendee, paid by the organizer",
        points: ["Works as the ticket and the badge", "Exhibitors add lead capture for their booth", "Cleaned, charged and reused about twice a month"],
      },
      {
        id: "personal",
        name: "trO Personal",
        summary: "A slimmer, logo-free band you wear every day",
        price: personalPrice,
        payer: `plus ${proPrice} a month for trO Pro`,
        points: ["Your ticket at any event that runs on trO", "Swaps contacts at coffee chats and client meetings", "Pro adds unlimited AI notes and search"],
      },
    ],
  },
  hardware: {
    label: "Under the hood",
    parts: [
      { id: "esp32", name: "ESP32-C3", detail: "Talks to other bands and your phone" },
      { id: "nfc", name: "NFC and LEDs", detail: "Opens the gate and swaps contacts" },
      { id: "mic", name: "Mic and button", detail: "Press to talk" },
    ],
    cost: bandCostRange,
    costCaption: "per event band, falling as volume grows (team estimate)",
  },
  notes: [
    "Here's how it works. Your band is your ticket, so you tap the gate and walk straight in.",
    "When you meet someone, you tap bands. Both of them buzz, and you're saved to each other's contacts without anyone pulling out a phone.",
    "If you both agree, trO also takes notes, and a light blinks so everyone knows. If either of you says no, it only swaps contact info. California requires everyone's consent to record, so consent is built into the hardware.",
    "If something comes to mind later, press the button and say it out loud. trO files that note under the right person.",
    "After the event, you get one email with everyone you met, their contact info and your notes.",
    `trO comes in two versions. The event band is handed out at the door and returned at the exit, and the organizer pays ${eventPrice} per attendee. trO Personal is a slimmer ${personalPrice} band with no logo that you keep and wear every day, and trO Pro adds unlimited notes for ${proPrice} a month.`,
    `We already have a working prototype built on an ESP32 with NFC, LEDs and a microphone. We expect each event band to cost ${dollars(assumptions.eventBandCostFirst)} at first and ${dollars(assumptions.eventBandCostLast)} as volume grows.`,
  ],
};

export const vvp = {
  headline: "Never lose a connection again",
  description:
    "trO is a wristband for professional events. It gets you in the door, swaps contacts with one tap, takes notes when both people agree, and sends one email with everyone you met.",
  callouts: [
    { id: "tap", title: "One tap", detail: "Checks you in and saves both people's contacts" },
    { id: "light", title: "A visible light", detail: "Means both people agreed to notes" },
    { id: "button", title: "One button", detail: "Leaves you a voice note about anyone" },
  ] as const,
  sidebar: {
    title: "The morning after, you have",
    items: ["Contact info each person chose to share", "Notes from conversations you both agreed to", "Your own voice notes, filed by person", "One email with all of it"],
  },
  note: "Nothing is recorded unless both people say yes.",
  notes: [
    "Put together, you leave every event with a complete record of who you met and what you talked about, and nobody had to pull out a phone or be recorded without saying yes.",
  ],
};

export const uvp = {
  template: [
    { kind: "frame", text: "For" },
    { kind: "fill", text: "professionals at conferences, trade shows and career fairs" },
    { kind: "frame", text: "who" },
    { kind: "fill", text: "lose track of the people they meet," },
    { kind: "frame", text: "trO is a" },
    { kind: "fill", text: "wristband that doubles as the event ticket" },
    { kind: "frame", text: "that" },
    { kind: "benefit", text: "saves every contact with one tap and remembers what you talked about." },
    { kind: "frame", text: "Unlike" },
    { kind: "fill", text: "printed badges, QR codes and note-taking pins," },
    { kind: "frame", text: "trO" },
    { kind: "difference", text: "takes notes only when both people agree and sends one follow-up list after the event." },
  ] as const,
  label: "Geoffrey Moore's value proposition template",
  notes: [
    "Here's our value proposition in one sentence. For professionals who lose track of the people they meet at events, trO is the ticket that also remembers everyone. Unlike badges, QR codes or recording pins, it only takes notes when both people agree, and it sends you one follow-up list afterward.",
  ],
};

export type CanvasPlayer = { id: string; name: string; ours?: boolean; scores: number[] };

export const strategy = {
  headline: "trO competes on memory and consent",
  factors: [
    { label: "Cost to the attendee", action: "Reduce" },
    { label: "Phone out mid-conversation", action: "Eliminate" },
    { label: "Speed at the door", action: "Raise" },
    { label: "Speed of the swap", action: "Raise" },
    { label: "Everyone at the event has one", action: "Raise" },
    { label: "Remembers what was said", action: "Create" },
    { label: "Consent built in", action: "Create" },
    { label: "Follow-up done for you", action: "Create" },
  ],
  players: [
    { id: "qr", name: "LinkedIn QR code", scores: [0, 10, 0, 4, 5, 0, 0, 2] },
    { id: "nfc", name: "NFC cards (Popl)", scores: [5, 4, 0, 8, 2, 1, 0, 4] },
    { id: "ticket", name: "Ticketing apps (Eventbrite)", scores: [4, 0, 6, 0, 8, 0, 0, 0] },
    { id: "badge", name: "Smart badges (Klik)", scores: [0, 0, 7, 9, 9, 1, 0, 6] },
    { id: "pin", name: "AI note pins (Plaud)", scores: [9, 0, 0, 0, 0, 9, 1, 4] },
    { id: "tro", name: "trO", ours: true, scores: [0, 0, 9, 9, 9, 8, 10, 9] },
  ] satisfies CanvasPlayer[],
  scaleLabel: "Offering level, team estimate (0 to 10)",
  legendHint: "Click a name to hide or show its line",
  notes: [
    "On this strategy canvas, each line is a tool people use today. Ticket apps get you in, QR codes pass along a name, and recording pins capture a conversation, but each one only does its own job.",
    "trO takes the phone out of the conversation and the cost off the attendee. It also adds three things nobody offers together: it remembers what was said, it asks for consent, and it handles the follow-up for you.",
  ],
};

export type Mark = "full" | "half" | "none";

export const competition = {
  headline: "Only trO asks both people before it takes notes",
  columns: [
    { id: "qr", name: "LinkedIn QR", price: "Free" },
    { id: "nfc", name: "Popl", price: "$7.99 a month" },
    { id: "ticket", name: "Eventbrite", price: "$1.79 + 3.7% per paid ticket" },
    { id: "badge", name: "Klik by Bizzabo", price: "Sold to organizers" },
    { id: "pin", name: "Plaud NotePin", price: "$159 plus plans" },
    { id: "tro", name: "trO", price: `${eventPrice} per attendee, or ${personalPrice} to own`, ours: true },
  ],
  rows: [
    { label: "Both people opt in before notes are taken", marks: ["none", "none", "none", "none", "none", "full"] },
    { label: "Works as the ticket at the door", marks: ["none", "none", "full", "half", "none", "full"] },
    { label: "Saves notes on what was said", marks: ["none", "half", "none", "half", "full", "full"] },
    { label: "Swap contacts without a phone", marks: ["none", "half", "none", "full", "none", "full"] },
    { label: "Everyone at the event has one", marks: ["half", "none", "full", "full", "none", "full"] },
    { label: "One follow-up list after the event", marks: ["half", "half", "none", "full", "half", "full"] },
  ] satisfies { label: string; marks: Mark[] }[],
  priceLabel: "Price",
  legend: { full: "Yes", half: "Partly", none: "No" },
  assessment: "Marks are our team's assessment of each product's public pages.",
  notes: [
    "Here's how we compare. QR codes and Popl swap a name, and you type your own notes. Eventbrite gets you through the door and stops there. Bizzabo's smart badges are our closest competitor, and Plaud's NotePin records conversations, but only the person wearing it gets a say.",
    "trO is the only option where both people opt in before any notes are taken, and it's also your ticket.",
  ],
};

const tam = 1_645_000_000 * assumptions.eventPrice;
const sam = 336_000_000 * assumptions.eventPrice;
const som = y2029.eventsRevenue;

export const market = {
  headline: "Every business event needs a way in",
  priceNote: `${eventPrice} per attendee, per event`,
  rings: [
    { id: "tam", label: "TAM", value: tam, line: "1.65 billion business-event participants worldwide, 2025", source: "eicStudy" as SourceId },
    { id: "sam", label: "SAM", value: sam, line: "336 million business-event participants in North America, 2025", source: "eicStudy" as SourceId },
    {
      id: "som",
      label: "SOM",
      value: som,
      line: `${roughly(y2029.attendeeEvents)} attendees served in our 2029 plan, ${(som / sam * 100).toFixed(2)}% of SAM`,
      source: "proForma" as SourceId,
    },
  ],
  footnote: `Every ring is priced at ${eventPrice} per attendee, per event, and counts trO Events only. Rings are not drawn to scale.`,
  notes: [
    `At ${eventPrice} per attendee, our total market is every business event in the world: 1.65 billion participants in 2025, or about ${dollarsShort(tam)} a year.`,
    `We'll start in North America, where we can ship and support the band fleet. That's 336 million participants, about ${dollarsShort(sam)} a year.`,
    `By 2029, our plan serves about ${roughly(y2029.attendeeEvents)} attendees, or ${dollarsShort(som)}. That's under a fifth of one percent of North America.`,
  ],
};

export const businessModel = {
  headline: "Organizers pay per attendee, and professionals buy their own",
  events: {
    name: "trO Events",
    price: eventPrice,
    priceCaption: "per attendee, per event, paid by the organizer",
    cost: dollars(eventCostPerAttendee, 2),
    costCaption: "our 2027 cost per attendee: shipping and setup, plus that year's band fleet",
    margin: percent(eventMargin),
    marginCaption: "gross margin",
    costShare: eventCostPerAttendee / assumptions.eventPrice,
  },
  personal: {
    name: "trO Personal",
    items: [
      { value: personalPrice, caption: `per band, at ${percent(personalMargin)} gross margin` },
      { value: `${proPrice} a month`, caption: `for trO Pro, at ${percent(proMargin)} gross margin` },
      { value: percent(assumptions.proAttach), caption: `of band buyers who subscribe from 2028 (${percent(assumptions.proAttachFirstYear)} in 2027; Plaud reports nearly 50%)` },
    ],
    source: "plaudAttach" as SourceId,
  },
  chart: {
    revenueLabel: "Revenue",
    expensesLabel: "Costs",
    profitableLabel: "Revenue covers every cost",
    caption: "2027 by month, the first year of the plan.",
    launchLabel: "trO Personal launches",
    cashLine: (lowest: number) => `With the ${dollarsShort(assumptions.raise)} seed, cash never drops below ${dollarsShort(lowest)}.`,
  },
  notes: [
    `We make money in two ways. Organizers pay ${eventPrice} per attendee. In our first year that costs us about ${dollars(eventCostPerAttendee, 2)} for shipping, setup and the band fleet, so we keep ${percent(eventMargin)}. Professionals buy trO Personal for ${personalPrice}, and we expect ${percent(assumptions.proAttachFirstYear)} of them to add Pro in the first year and ${percent(assumptions.proAttach)} after that, close to what Plaud reports for its recording pin.`,
    `Here's our first year month by month. Event revenue grows about 7% a month, and we lose money until trO Personal launches in September. From ${firstProfitableMonth?.label ?? "September"} on, revenue covers every cost.`,
  ],
};

export const funds = {
  headline: `We're raising a ${dollarsShort(useOfFunds.raise)} seed`,
  askCaption: `The seed carries us until trO Personal launches in September 2027, and revenue covers the rest of the ${dollarsShort(totalSpendOverRunway)} we spend over 24 months.`,
  milestonesLabel: "In 2028",
  milestones: [
    { value: dollarsShort(y2028.revenue), caption: "revenue" },
    { value: roughly(y2028.attendeeEvents), caption: "attendees served" },
    { value: count(Math.round(y2028.personalTotal / 100) * 100), caption: "Personal bands sold to date" },
    { value: signed(y2028.ebitda), caption: "EBITDA" },
  ],
  reserveLine: (cash: number) => `Cash never drops below ${dollarsShort(useOfFunds.lowestCash)}, and we reach December 2028 with ${dollarsShort(cash)} in the bank.`,
  notes: [
    `We're raising ${dollarsShort(useOfFunds.raise)}. It covers our losses in the first eight months, while we run conferences and build the first band fleet, until trO Personal launches in September 2027. Cash never drops below ${dollarsShort(useOfFunds.lowestCash)}.`,
    `In 2028 we expect ${dollarsShort(y2028.revenue)} in revenue from about ${roughly(y2028.attendeeEvents)} attendees and ${count(Math.round(y2028.personalTotal / 100) * 100)} Personal bands sold to date, with ${dollarsShort(y2028.ebitda)} in EBITDA and about ${dollarsShort(useOfFunds.cashAtMilestone)} in the bank.`,
  ],
};

export const closing = {
  signoff: "Thank you.",
  notes: [
    "We're building one band that gets you in the door and remembers everyone you meet, so the people you meet at an event stay in your life after it. Thank you, and we're happy to take questions.",
  ],
};

export const canvas = {
  headline: "Business Model Canvas",
  blocks: {
    partners: { title: "Key partners", items: ["Registration platforms we sync with", "A contract band manufacturer", "Speech-to-text and AI model providers", "Venues and production companies"] },
    activities: { title: "Key activities", items: ["Firmware and app development", "Shipping, cleaning and charging the band fleet", "Event sales and onsite support"] },
    resources: { title: "Key resources", items: ["Band hardware design", "Consent-first recording system", "The event band fleet"] },
    value: {
      title: "Value propositions",
      items: ["Attendees: in the door with a tap, every contact saved, notes when both agree", "Organizers: one band replaces the badge, the scanner and the lead app"],
    },
    relationships: { title: "Customer relationships", items: ["Pilot event first, then an annual contract", "Event-day support", "Self-serve app for Personal owners"] },
    channels: { title: "Channels", items: ["Direct sales to conference organizers", "Exhibitors who see trO at shows", "Online store for trO Personal"] },
    segments: { title: "Customer segments", items: ["Payers: conference organizers, associations, corporate event teams, career centers", "Wearers: attendees, exhibitors and Personal owners"] },
    costs: { title: "Cost structure", items: ["Band fleet and event operations", "Hardware and firmware contractors", "Cloud and AI notes", "Certification, privacy and legal"] },
    revenue: {
      title: "Revenue streams",
      items: [`${eventPrice} per attendee, per event`, `${personalPrice} per Personal band`, `${proPrice} a month for trO Pro`],
    },
  },
  notes: [
    "Here's the whole business on one canvas. Organizers pay for events, and professionals buy Personal bands and Pro. Our biggest costs are the band fleet and event operations.",
  ],
};

export const proFormaDetail = {
  headline: "Pro forma, by year",
  rows: [
    { label: "Attendees served", value: (year: Year) => count(year.attendeeEvents) },
    { label: "Personal bands sold", value: (year: Year) => count(year.personalUnits) },
    { label: "Revenue", value: (year: Year) => dollarsShort(year.revenue), key: true },
    { label: "Gross margin", value: (year: Year) => percent(year.grossMargin) },
    { label: "EBITDA", value: (year: Year) => signed(year.ebitda) },
    { label: "Cash at year end", value: (year: Year) => dollarsShort(year.cashAtEnd) },
  ],
  assumptions: [
    `${eventPrice} per attendee; ${dollars(assumptions.eventSetupCost, 2)} to ship and set up each band`,
    `${bandCostRange} per event band, each used about ${assumptions.usesPerBandMonth} times a month`,
    `${personalPrice} Personal band costing ${dollars(assumptions.personalCost)} to make in 2027`,
    `${proPrice} a month Pro, ${percent(assumptions.proAttachFirstYear)} attach in 2027 and ${percent(assumptions.proAttach)} after`,
    `${dollarsShort(useOfFunds.raise)} seed raised in January 2027`,
  ],
  assumptionsLabel: "Key assumptions (team estimates)",
  linkLabel: "Open the full pro forma spreadsheet",
  fileNote: "The full model, with every assumption and its source, is in our Google Sheet and in trO-pro-forma.xlsx.",
  notes: [
    `Here's the plan by year. Revenue grows from ${dollarsShort(y2027.revenue)} in 2027 to ${dollarsShort(y2028.revenue)} in 2028 and ${dollarsShort(y2029.revenue)} in 2029, with gross margin rising from ${percent(y2027.grossMargin)} to ${percent(y2029.grossMargin)}. We lose ${dollarsShort(-y2027.ebitda)} in the first year, then EBITDA turns positive at ${dollarsShort(y2028.ebitda)} in 2028 and reaches ${dollarsShort(y2029.ebitda)} in 2029.`,
  ],
};

export const appendix = {
  headline: "Sources",
  notes: ["Every number in the deck traces to one of these sources or to our pro forma."],
};
