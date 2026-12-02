/**
 * The pro forma. It mirrors the team's Google Sheet: scripts/pro-forma/model.py copies the sheet's inputs, checks
 * its totals and writes proFormaData.json, which this file reads. build_xlsx.py writes the same model into
 * trO-pro-forma.xlsx with live formulas. The sheet has 2027 by month and 2028 and 2029 by year.
 */
import data from "./proFormaData.json";

const a = data.assumptions;
const [first, second] = data.years;

export const sheetUrl = data.sheetUrl;

export const assumptions = {
  eventPrice: a.event_price[0],
  personalPrice: a.personal_price[0],
  personalCost: a.personal_band_cost[0],
  proPrice: a.pro_price[0],
  proCost: a.pro_cost[0],
  proAttachFirstYear: a.pro_attach[0],
  proAttach: a.pro_attach[1],
  eventSetupCost: a.event_setup_cost[0],
  eventBandCostFirst: a.event_band_cost[0],
  eventBandCostLast: a.event_band_cost[2],
  usesPerBandMonth: a.uses_per_band_month,
  raise: a.seed,
};

/** 2027 cost per attendee served: shipping and setup plus that year's band fleet, spread over the attendees. */
export const eventCostPerAttendee = (first.operations + first.fleet) / first.attendees;
export const eventMargin = 1 - eventCostPerAttendee / assumptions.eventPrice;
export const personalMargin = 1 - assumptions.personalCost / assumptions.personalPrice;
export const proMargin = 1 - assumptions.proCost / assumptions.proPrice;

export type Month = { index: number; label: string; revenue: number; expenses: number; ebitda: number; cash: number };

/** 2027 by month, the only year the sheet breaks out monthly. */
export const months: Month[] = data.months.map((month) => ({
  index: month.index,
  label: month.month.split(" ")[0],
  revenue: month.revenue,
  expenses: month.cogs + month.sga,
  ebitda: month.ebitda,
  cash: month.cash,
}));

export const years = data.years.map((year) => ({
  year: year.year,
  attendeeEvents: year.attendees,
  personalUnits: year.personal_adds,
  personalTotal: year.personal_total,
  eventsRevenue: year.rev_events,
  personalRevenue: year.rev_personal + year.rev_pro,
  revenue: year.revenue,
  grossMargin: (year.revenue - year.cogs) / year.revenue,
  expenses: year.cogs + year.sga,
  ebitda: year.ebitda,
  cashAtEnd: year.cash_end,
}));

export type Year = (typeof years)[number];

const f = data.useOfFunds;
const monthlyCost = (year: number) => `$${a.monthly_costs[year] / 1000}K`;

/** The first 24 months (2027 and 2028), by the sheet's own cost lines. */
export const useOfFunds = {
  raise: a.seed,
  categories: [
    { id: "operating", label: "Operating costs", detail: `${monthlyCost(0)} a month in 2027 and ${monthlyCost(1)} in 2028`, amount: f.operating },
    { id: "operations", label: "Event operations", detail: "Shipping and setting up bands at each event", amount: f.operations },
    { id: "personal", label: "trO Personal bands", detail: "Making the bands we sell", amount: f.personal_hw },
    { id: "fleet", label: "Conference band fleet", detail: "Bands bought each year, used about twice a month", amount: f.fleet },
    { id: "pro", label: "trO Pro service", detail: "AI notes and cloud for subscribers", amount: f.pro_service },
  ],
  revenueOverRunway: f.revenue,
  cashAtMilestone: second.cash_end,
  lowestCash: f.lowest_cash,
};

export const totalSpendOverRunway = useOfFunds.categories.reduce((total, category) => total + category.amount, 0);

/** The first month revenue covers every cost. */
export const firstProfitableMonth = months.find((month) => month.ebitda > 0);
