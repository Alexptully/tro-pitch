"""Writes trO-pro-forma.xlsx in the layout of the team's Google Sheet, with live formulas, from the inputs in model.py."""
import os
import sys

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter as col

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import model  # noqa: E402

A = model.A
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

FONT = "Arial"
BLUE, BLACK, GREEN, BOLD = Font(name=FONT, color="0000FF"), Font(name=FONT), Font(name=FONT, color="008000"), Font(name=FONT, bold=True)
YELLOW, HEAD = PatternFill("solid", fgColor="FFFF00"), PatternFill("solid", fgColor="E8E2D6")
CUR, CUR2, NUM, PCT = "$#,##0;($#,##0);-", "$#,##0.00;($#,##0.00);-", "#,##0;(#,##0);-", "0.0%;(0.0%);-"

MONTH_COLS = list(range(2, 14))  # B..M
Y1, Y2, Y3 = 14, 15, 16  # N, O, P
YEAR_COLS = (Y1, Y2, Y3)

wb = Workbook()
ws = wb.active
ws.title = "Pro Forma"
ws["A1"] = "Guerilla Financial Pro Forma: trO (team estimates; 2027 by month, 2028 and 2029 by year)"
ws["A1"].font = Font(name=FONT, bold=True, size=13)
for c, label in zip(MONTH_COLS + list(YEAR_COLS), [m.split()[0] + " 27" for m in model.MONTHS] + ["2027", "2028", "2029"]):
    cell = ws.cell(2, c, label)
    cell.font, cell.fill, cell.alignment = BOLD, HEAD, Alignment(horizontal="center")

R = dict(rev_h=3, conf=4, pers_total=5, pers_adds=6, rev_pers=7, rev_pro=8, rev_conf=9, rev=10,
         cogs_h=12, hw_conf=13, hw_pers=14, ops=15, pro_cost=16, cogs=17, gm=18,
         sga_h=20, opex=21, sga=22, ebitda=24, cash=25, assume=27)
LABELS = {
    "rev_h": "Revenue", "conf": "Conference band customers (attendees served)", "pers_total": "Personal band customers (total)",
    "pers_adds": "Personal band customers, gross adds", "rev_pers": "Personal band revenue", "rev_pro": "Subscription revenue (trO Pro)",
    "rev_conf": "Conference band revenue", "rev": "Total revenue", "cogs_h": "Expenses (Cost of Goods Sold)",
    "hw_conf": "Cost of hardware: conference band fleet", "hw_pers": "Cost of hardware: Personal bands", "ops": "Operations (ship and install per event)",
    "pro_cost": "Subscription service cost", "cogs": "Total COGS", "gm": "Gross margin", "sga_h": "SG&A (Operating Expenses)",
    "opex": "Monthly operating costs", "sga": "Total SG&A", "ebitda": "EBITDA", "cash": "Cash balance (end of period)",
}
FORMATS = {"conf": NUM, "pers_total": NUM, "pers_adds": NUM, "gm": PCT}
for key, label in LABELS.items():
    bold = key.endswith("_h") or key in ("rev", "cogs", "sga", "ebitda", "cash")
    ws.cell(R[key], 1, label).font = BOLD if bold else BLACK

# Overall Model Assumptions, one column per year.
ASSUMPTIONS = [
    ("conference_attendees", "Conference attendees served", NUM, "Team estimate"),
    ("personal_customers", "New Personal customers", NUM, "Team estimate"),
    ("monthly_growth", "Customer growth rate per month", PCT, "Team estimate"),
    ("pro_attach", "Share with a trO Pro subscription", PCT, "Based on competitors' subscription rates (Plaud reports nearly 50%, AI Weekly 2026)"),
    ("event_price", "Price per person at conferences", CUR2, "Pricing"),
    ("personal_price", "Price per trO Personal band", CUR2, "Pricing"),
    ("pro_price", "trO Pro price per month", CUR2, "Pricing"),
    ("monthly_costs", "Monthly operating costs", CUR, "Team estimate"),
    ("personal_band_cost", "Cost to make a Personal band", CUR2, "Based on our prototype; team estimate"),
    ("event_setup_cost", "Cost to ship and install a conference band, per event", CUR2, "Based on our prototype; team estimate"),
    ("pro_cost", "Cost to serve a Pro subscriber, per month", CUR2, "Based on our prototype; team estimate"),
    ("monthly_churn", "Monthly churn of active customers", PCT, "Team estimate"),
    ("fleet_bought", "Conference band fleet bought that year (2 uses per band per month)", NUM, "Team estimate"),
    ("event_band_cost", "Cost per conference band", CUR2, "Based on our prototype; team estimate"),
]
ws.cell(R["assume"], 1, "Overall Model Assumptions").font = BOLD
for j, header in enumerate(["Year 1 (2027)", "Year 2 (2028)", "Year 3 (2029)", "Source"]):
    cell = ws.cell(R["assume"], 2 + j, header)
    cell.font, cell.fill = BOLD, HEAD
ref = {}
for k, (key, label, fmt, source) in enumerate(ASSUMPTIONS):
    r = R["assume"] + 1 + k
    ws.cell(r, 1, label).font = BLACK
    for y in range(3):
        cell = ws.cell(r, 2 + y, A[key][y])
        cell.font, cell.fill, cell.number_format = BLUE, YELLOW, fmt
    ws.cell(r, 5, source).font = BLACK
    ref[key] = [f"${col(2 + y)}${r}" for y in range(3)]
seed_row = R["assume"] + 1 + len(ASSUMPTIONS)
ws.cell(seed_row, 1, "Seed funding (January 2027)").font = BLACK
cell = ws.cell(seed_row, 2, A["seed"])
cell.font, cell.fill, cell.number_format = BLUE, YELLOW, CUR
SEED = f"$B${seed_row}"
note_row = seed_row + 2
for i, text in enumerate([
    f"Mirrors the team's Google Sheet: {model.SHEET_URL}",
    "Blue numbers are typed-in inputs, black numbers are formulas and green numbers link to another sheet. Yellow cells are the levers.",
    "Conference customers and Personal adds are typed in for each 2027 month; 2028 and 2029 come from the assumptions table.",
    "2028 and 2029 subscription revenue are typed in from the team sheet, which builds them month by month with churn.",
    "The conference band fleet is bought each year and expensed in COGS, spread over 2027's months by attendees served.",
]):
    ws.cell(note_row + i, 1, text).font = BLACK


def put(key, c, value, font=BLACK):
    cell = ws.cell(R[key], c, value)
    cell.number_format, cell.font = FORMATS.get(key, CUR), font


def at(key, c):
    return f"{col(c)}{R[key]}"


def fill_month(i):
    c = MONTH_COLS[i]
    put("conf", c, model.CONFERENCE_2027[i], BLUE)
    put("pers_adds", c, model.PERSONAL_ADDS_2027[i], BLUE)
    put("pers_total", c, f"={at('pers_adds', c)}" if i == 0 else f"={at('pers_total', c - 1)}+{at('pers_adds', c)}")
    put("rev_pers", c, f"={at('pers_adds', c)}*{ref['personal_price'][0]}")
    put("rev_pro", c, f"={at('pers_total', c)}*{ref['pro_attach'][0]}*{ref['pro_price'][0]}")
    put("rev_conf", c, f"={at('conf', c)}*{ref['event_price'][0]}")
    put("hw_conf", c, f"={ref['fleet_bought'][0]}*{ref['event_band_cost'][0]}*{at('conf', c)}/{ref['conference_attendees'][0]}")
    put("hw_pers", c, f"={at('pers_adds', c)}*{ref['personal_band_cost'][0]}")
    put("ops", c, f"={at('conf', c)}*{ref['event_setup_cost'][0]}")
    put("pro_cost", c, f"={at('pers_total', c)}*{ref['pro_attach'][0]}*{ref['pro_cost'][0]}")
    put("opex", c, f"={ref['monthly_costs'][0]}")
    previous_cash = SEED if i == 0 else at("cash", c - 1)
    put("cash", c, f"={previous_cash}+{at('ebitda', c)}")


def fill_totals(c):
    put("rev", c, f"=SUM({at('rev_pers', c)}:{at('rev_conf', c)})")
    put("cogs", c, f"=SUM({at('hw_conf', c)}:{at('pro_cost', c)})")
    put("gm", c, f"=IF({at('rev', c)}=0,0,({at('rev', c)}-{at('cogs', c)})/{at('rev', c)})")
    put("sga", c, f"={at('opex', c)}")
    put("ebitda", c, f"={at('rev', c)}-{at('cogs', c)}-{at('sga', c)}")


def fill_year_one():
    a, b = col(MONTH_COLS[0]), col(MONTH_COLS[-1])
    for key in ("conf", "pers_adds", "rev_pers", "rev_pro", "rev_conf", "hw_conf", "hw_pers", "ops", "pro_cost", "opex"):
        put(key, Y1, f"=SUM({a}{R[key]}:{b}{R[key]})", BOLD)
    put("pers_total", Y1, f"={b}{R['pers_total']}", BOLD)
    fill_totals(Y1)
    put("cash", Y1, f"={b}{R['cash']}", BOLD)


def fill_later_year(c, y):
    put("conf", c, f"={ref['conference_attendees'][y]}")
    put("pers_adds", c, f"={ref['personal_customers'][y]}")
    put("pers_total", c, f"={at('pers_total', c - 1)}+{at('pers_adds', c)}")
    put("rev_pers", c, f"={at('pers_adds', c)}*{ref['personal_price'][y]}")
    put("rev_pro", c, model.SUBSCRIPTION_REVENUE[model.YEARS[y]], BLUE)
    put("rev_conf", c, f"={at('conf', c)}*{ref['event_price'][y]}")
    put("hw_conf", c, f"={ref['fleet_bought'][y]}*{ref['event_band_cost'][y]}")
    put("hw_pers", c, f"={at('pers_adds', c)}*{ref['personal_band_cost'][y]}")
    put("ops", c, f"={at('conf', c)}*{ref['event_setup_cost'][y]}")
    put("pro_cost", c, f"={at('rev_pro', c)}/{ref['pro_price'][y]}*{ref['pro_cost'][y]}")
    put("opex", c, f"={ref['monthly_costs'][y]}*12")
    fill_totals(c)
    put("cash", c, f"={at('cash', c - 1)}+{at('ebitda', c)}")


for i in range(12):
    fill_month(i)
    fill_totals(MONTH_COLS[i])
fill_year_one()
fill_later_year(Y2, 1)
fill_later_year(Y3, 2)
ws.column_dimensions["A"].width = 58
for c in range(2, Y3 + 1):
    ws.column_dimensions[col(c)].width = 12
ws.column_dimensions["E"].width = 14
ws.freeze_panes = "B3"

# Use of funds: the first 24 months, by the sheet's own cost lines.
uf = wb.create_sheet("Use of Funds")
pf = "'Pro Forma'"
both = lambda key: f"={pf}!{at(key, Y1)}+{pf}!{at(key, Y2)}"
uf["A1"] = "Use of funds: spending over the first 24 months (2027 and 2028), paid for by the $750K seed and by revenue"
uf["A1"].font = Font(name=FONT, bold=True, size=13)
for j, header in enumerate(["Category", "Amount", "Share"]):
    cell = uf.cell(3, 1 + j, header)
    cell.font, cell.fill = BOLD, HEAD
CATEGORIES = [
    ("Operating costs ($85K a month in 2027, $125K in 2028)", both("opex")),
    ("Event operations: shipping and setup", both("ops")),
    ("trO Personal bands", both("hw_pers")),
    ("Conference band fleet", both("hw_conf")),
    ("trO Pro service", both("pro_cost")),
]
for k, (name, formula) in enumerate(CATEGORIES):
    r = 4 + k
    uf.cell(r, 1, name).font = BLACK
    cell = uf.cell(r, 2, formula)
    cell.number_format, cell.font = CUR, GREEN
total_row = 4 + len(CATEGORIES)
uf.cell(total_row, 1, "Total spending, 24 months").font = BOLD
cell = uf.cell(total_row, 2, f"=SUM(B4:B{total_row - 1})")
cell.number_format, cell.font = CUR, BOLD
for k in range(len(CATEGORIES)):
    uf.cell(4 + k, 3, f"=B{4 + k}/$B${total_row}").number_format = PCT
LINKS = [
    ("Revenue over the same 24 months", both("rev"), CUR),
    ("Lowest cash balance (2027, by month)", f"=MIN({pf}!B{R['cash']}:M{R['cash']})", CUR),
    ("Cash at the end of 2028", f"={pf}!{at('cash', Y2)}", CUR),
    ("Attendees served in 2028", f"={pf}!{at('conf', Y2)}", NUM),
    ("Personal band customers at the end of 2028", f"={pf}!{at('pers_total', Y2)}", NUM),
]
for k, (label, formula, fmt) in enumerate(LINKS):
    r = total_row + 1 + k
    uf.cell(r, 1, label).font = BLACK
    cell = uf.cell(r, 2, formula)
    cell.number_format, cell.font = fmt, GREEN
uf.column_dimensions["A"].width = 52
uf.column_dimensions["B"].width = 16

# Market size
ms = wb.create_sheet("TAM SAM SOM")
ms["A1"] = "Market size for trO conference bands, priced at the fee per attendee"
ms["A1"].font = Font(name=FONT, bold=True, size=13)
for j, header in enumerate(["Market", "Who", "Participants a year", "Price", "Annual market", "Source"]):
    cell = ms.cell(3, 1 + j, header)
    cell.font, cell.fill = BOLD, HEAD
EIC = "EIC and Oxford Economics, 2026 Global Economic Significance of Business Events"
MARKET = [
    ("TAM", "Every business-event participant worldwide, 2025", 1_645_000_000, EIC),
    ("SAM", "Business-event participants in North America, 2025", 336_000_000, EIC),
    ("SOM", "Attendees served in our 2029 plan", None, "Our pro forma (team estimate)"),
]
for k, (name, who, participants, source) in enumerate(MARKET):
    r = 4 + k
    ms.cell(r, 1, name).font = BOLD
    ms.cell(r, 2, who).font = BLACK
    cell = ms.cell(r, 3, participants if participants else f"={pf}!{at('conf', Y3)}")
    cell.number_format, cell.font = NUM, (BLUE if participants else GREEN)
    cell = ms.cell(r, 4, f"={pf}!{ref['event_price'][2]}")
    cell.number_format, cell.font = CUR2, GREEN
    ms.cell(r, 5, f"=C{r}*D{r}").number_format = CUR
    ms.cell(r, 6, source).font = BLACK
ms.cell(8, 1, "SOM as a share of SAM").font = BLACK
ms.cell(8, 5, "=E6/E5").number_format = "0.00%"
for c, width in zip("ABCDEF", (8, 50, 20, 10, 18, 72)):
    ms.column_dimensions[c].width = width

wb.save(os.path.join(ROOT, "trO-pro-forma.xlsx"))
print("saved")
