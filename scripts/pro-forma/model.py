"""trO pro forma, mirrored from the team's Google Sheet "trO Guerilla Financial Pro Forma":
https://docs.google.com/spreadsheets/d/1UTVsGuQS7-1fd4SCXA2jU1t3ls3OuVafycfrTh_cX2g

The sheet has 2027 by month and 2028 and 2029 as yearly totals. This file copies the sheet's inputs and
assumptions, recomputes every derived row the way the sheet does, and checks the results against the sheet's own
printed totals so the deck can never drift from it. Every input is a team estimate unless a comment names a source.

Running it prints the yearly summary and writes src/content/proFormaData.json, which the slides read.
build_xlsx.py writes the same model into trO-pro-forma.xlsx with live formulas.
"""
import json
import os

SHEET_URL = "https://docs.google.com/spreadsheets/d/1UTVsGuQS7-1fd4SCXA2jU1t3ls3OuVafycfrTh_cX2g"
YEARS = (2027, 2028, 2029)
MONTHS = [f"{m} 2027" for m in "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()]

# Overall Model Assumptions block of the sheet, one value per year (year 1, 2, 3).
A = dict(
    conference_attendees=[58_000, 146_000, 458_000],
    personal_customers=[3_800, 9_500, 30_000],
    monthly_growth=[0.07, 0.08, 0.10],
    pro_attach=[0.30, 0.45, 0.45],  # based on competitors' subscription rates (Plaud reports nearly 50%)
    event_price=[9, 9, 9],
    personal_price=[99, 99, 99],
    pro_price=[8, 8, 8],
    monthly_costs=[85_000, 125_000, 250_000],
    personal_band_cost=[21, 18, 17],
    event_setup_cost=[2.5, 2.4, 2.3],  # ship and install, per band per event
    pro_cost=[1.5, 1.5, 1.5],  # per subscriber-month
    monthly_churn=[0.05, 0.05, 0.05],
    fleet_bought=[5_374, 10_040, 36_272],  # event bands bought each year, at 2 uses per band per month
    event_band_cost=[6, 5.5, 5],
    uses_per_band_month=2,
    seed=750_000,
)

# 2027 monthly inputs from the sheet.
CONFERENCE_2027 = [3242, 3469, 3712, 3972, 4250, 4548, 4866, 5207, 5571, 5961, 6378, 6824]
PERSONAL_ADDS_2027 = [0, 0, 0, 0, 0, 0, 0, 0, 856, 916, 980, 1049]
# The sheet types these two yearly subscription revenue totals in directly.
SUBSCRIPTION_REVENUE = {2028: 355_578, 2029: 1_156_551}

# Printed totals in the sheet, used only to check this file.
SHEET_TOTALS = {
    "revenue": [920_333, 2_610_078, 8_248_551],
    "cogs": [261_198, 643_291, 1_961_613],
    "sga": [1_020_000, 1_500_000, 3_000_000],
    "ebitda": [-360_865, 466_787, 3_286_938],
    "cash_end": [389_135, 855_922, 4_142_860],
}


def month_row(i, personal_total):
    attendees = CONFERENCE_2027[i]
    adds = PERSONAL_ADDS_2027[i]
    rev_events = attendees * A["event_price"][0]
    rev_personal = adds * A["personal_price"][0]
    rev_pro = personal_total * A["pro_attach"][0] * A["pro_price"][0]
    fleet = A["fleet_bought"][0] * A["event_band_cost"][0] * attendees / A["conference_attendees"][0]
    personal_hw = adds * A["personal_band_cost"][0]
    operations = attendees * A["event_setup_cost"][0]
    pro_service = personal_total * A["pro_attach"][0] * A["pro_cost"][0]
    cogs = fleet + personal_hw + operations + pro_service
    revenue = rev_events + rev_personal + rev_pro
    sga = A["monthly_costs"][0]
    return dict(month=MONTHS[i], index=i, attendees=attendees, personal_adds=adds, personal_total=personal_total,
                rev_events=rev_events, rev_personal=rev_personal, rev_pro=rev_pro, revenue=revenue,
                fleet=fleet, personal_hw=personal_hw, operations=operations, pro_service=pro_service, cogs=cogs,
                sga=sga, ebitda=revenue - cogs - sga)


def build_months():
    rows, personal_total, cash = [], 0, A["seed"]
    for i in range(12):
        personal_total += PERSONAL_ADDS_2027[i]
        row = month_row(i, personal_total)
        cash += row["ebitda"]
        row["cash"] = cash
        rows.append(row)
    return rows


def later_year(y, cash_before, personal_before):
    attendees, adds = A["conference_attendees"][y], A["personal_customers"][y]
    rev_events = attendees * A["event_price"][y]
    rev_personal = adds * A["personal_price"][y]
    rev_pro = SUBSCRIPTION_REVENUE[YEARS[y]]
    fleet = A["fleet_bought"][y] * A["event_band_cost"][y]
    personal_hw = adds * A["personal_band_cost"][y]
    operations = attendees * A["event_setup_cost"][y]
    pro_service = rev_pro / A["pro_price"][y] * A["pro_cost"][y]
    revenue = rev_events + rev_personal + rev_pro
    cogs = fleet + personal_hw + operations + pro_service
    sga = A["monthly_costs"][y] * 12
    ebitda = revenue - cogs - sga
    return dict(year=YEARS[y], attendees=attendees, personal_adds=adds, personal_total=personal_before + adds,
                rev_events=rev_events, rev_personal=rev_personal, rev_pro=rev_pro, revenue=revenue,
                fleet=fleet, personal_hw=personal_hw, operations=operations, pro_service=pro_service, cogs=cogs,
                sga=sga, ebitda=ebitda, cash_end=cash_before + ebitda)


SUMMED = ("attendees", "personal_adds", "rev_events", "rev_personal", "rev_pro", "revenue", "fleet", "personal_hw", "operations", "pro_service", "cogs", "sga", "ebitda")


def build_years(months):
    first = {key: sum(m[key] for m in months) for key in SUMMED}
    first.update(year=2027, personal_total=months[-1]["personal_total"], cash_end=months[-1]["cash"])
    second = later_year(1, first["cash_end"], first["personal_total"])
    third = later_year(2, second["cash_end"], second["personal_total"])
    return [first, second, third]


def check_against_sheet(years):
    for key, expected in SHEET_TOTALS.items():
        for year, value in zip(years, expected):
            assert abs(year[key] - value) <= 5, f"{key} {year['year']}: model {year[key]:.0f}, sheet {value}"


def use_of_funds(months, years):
    """The first 24 months (2027 by month plus 2028), by the sheet's own cost lines."""
    total = lambda key: sum(y[key] for y in years[:2])
    return dict(operating=total("sga"), operations=total("operations"), personal_hw=total("personal_hw"), fleet=total("fleet"),
                pro_service=total("pro_service"), revenue=total("revenue"), cash_at_milestone=years[1]["cash_end"],
                lowest_cash=min(m["cash"] for m in months))


if __name__ == "__main__":
    months = build_months()
    years = build_years(months)
    check_against_sheet(years)
    funds = use_of_funds(months, years)
    for y in years:
        print(y["year"], {k: round(v) for k, v in y.items() if k != "year"}, f"GM {(y['revenue'] - y['cogs']) / y['revenue']:.1%}")
    print("funds", {k: round(v) for k, v in funds.items()})
    print("matches the Google Sheet totals")
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    data = dict(sheetUrl=SHEET_URL, assumptions=A, months=[{k: (round(v, 2) if isinstance(v, float) else v) for k, v in m.items()} for m in months],
                years=years, useOfFunds=funds)
    with open(os.path.join(root, "src/content/proFormaData.json"), "w") as f:
        json.dump(data, f, indent=1)
