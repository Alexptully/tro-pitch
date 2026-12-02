# Brief: trO final venture pitch

This is the master brief for the deck. It sets what the deck must cover, the numbers and where each one comes from, and what the team still has to fill in. `CLAUDE.md` sets the design and writing rules.

## The assignment

ACAD 183, Product Management for Challenge-Based Innovation (Professor Michael Kanazawa), Fall 2026. Brightspace assignment "Final Venture Pitch", due December 1, 2026 at 5:00 PM. The specification is in the lecture slides (W11S22, "Assignment: Final Venture Idea Pitch"), because the syllabus says the latest slides hold assignment specs.

Goal: an end-to-end pitch for a disruptive business concept, by a team of 2 to 4. Our team has five members (Alex, Cara, Grace, Alana and Shin), so confirm the team size with the professor.

Required in the deck (10 to 12 slides):

1. Vision and strategy
2. Visual value proposition (VVP)
3. Customer profile
4. Solution description and unique value proposition (UVP)
5. TAM, SAM and SOM
6. Competitive analysis
7. Financial use of funds (one slide)

Also required with the submission:

- A pro forma financial model made from the course's simplified Google Sheets template (`trO-pro-forma.xlsx` follows its layout: months across, Revenue, COGS, SG&A, EBITDA, then the model assumptions in prose).
- A Business Model Canvas (appendix slide).
- Upload a copy of the slides and a copy of the spreadsheet to Brightspace.

Readout rules from W11S22: 5 to 7 minutes to present, then 2 to 3 minutes of questions. All required elements included. Every team member presents a different part.

An earlier version of the assignment (W10S20) asked for a venture at the intersection of an exponential technology and a global challenge (food, health, energy, mobility or housing). The latest version (W11S22) says "a Venture Idea of your team's choosing", so trO qualifies. If the professor still expects one of those challenges, raise it before presenting.

## The venture

trO started as a working prototype our team built in 2026. It is a wristband for professional events of every kind (conferences, trade shows, career fairs, association and corporate events), not only USC events. The band is also the event ticket: the organizer links it to a registration and you tap the gate to check in. You tap bands to swap contact info, the band takes notes on the conversation only when both people agree, and you can press a button to leave yourself a voice note. After the event you get one email with everyone you met, their contact info, the notes and your voice notes, sorted by person. The prototype uses a Seeed ESP32, NFC, LEDs, a microphone and a button. Vision line for the pitch: "One band gets you in the door and remembers everyone you meet."

Business model (team decision for this pitch, built to be profitable as a company):

- trO Events: organizers pay $9 per attendee, per event. The band replaces the printed badge and the door scan, and it comes back at the exit to be cleaned, charged and reused. Exhibitors can add lead capture for their booth (not priced in the pro forma).
- trO Personal: a $99 band people buy and keep. It is thinner and lower-profile than the event band, with no logo and a single small light, so it passes as everyday jewelry. It is their ticket at any trO event and an everyday contact and notes band. trO Pro adds unlimited AI notes for $8 a month.

## Slide plan and rubric map

| # | Slide | Footer tag |
| --- | --- | --- |
| 1 | Title and vision | Vision |
| 2 | The problem: opportunities come through people, we lose track of them, and each lost contact is a lost opportunity (network zoom) | Vision and strategy |
| 3 | Customer profile: the attendee who wears it, the organizer who pays | Customer profile |
| 4 | Solution: check in, tap, notes, reflect, the email after, the two versions (Events and Personal) and the prototype | Solution description |
| 5 | Visual value proposition (one-page, Librande template) | Visual value proposition |
| 6 | Unique value proposition (Geoffrey Moore template) | Unique value proposition |
| 7 | Blue Ocean strategy canvas | Strategy |
| 8 | Competitive analysis chart | Competitive analysis |
| 9 | TAM, SAM and SOM | TAM, SAM and SOM |
| 10 | Business Model Canvas | Business Model Canvas |
| 11 | Business model: unit economics and the monthly revenue and cost chart | Business model |
| 12 | Pro forma by year | Pro forma |
| 13 | Use of funds | Use of funds |
| 14 | Close | Vision |
| A1 | Sources | |

The Business Model Canvas and the pro forma are part of the spoken pitch, which takes the deck to 14 slides including the title and close, against the 10 to 12 in the assignment. The speaker notes run about 6.5 minutes at 150 words a minute.

## Numbers and sources

Every number on a slide has an entry in `src/content/sources.ts` and appears in that slide's footer.

- 70% of people hired in 2016 joined a company where they already had a connection. LinkedIn survey of 15,905 members in 17 countries, Feb to Mar 2017.
- 38% of professionals find it hard to stay in touch with their network. Same LinkedIn survey.
- 1.645 billion business-event participants and $1.292 trillion in direct spending worldwide in 2025, and 336 million participants in North America. Events Industry Council and Oxford Economics, 2026 Global Economic Significance of Business Events. The $785 per participant on the problem slide is our division of those two totals.
- Comparables: Plaud NotePin $159 (Plaud store); Plaud Pro $99.99 a year (Sacra); nearly 50% of Plaud buyers pay for a plan (AI Weekly, June 2026); Popl Pro $7.99 a month (Capterra); Klik smart badges sold to event organizers by Bizzabo (Bizzabo product page); LinkedIn QR code is free in the LinkedIn app (LinkedIn blog, 2018); Captag rents event wearables for $22 to $33 per device (Skift Meetings); Eventbrite charges 3.7% + $1.79 per paid ticket in the US (Eventbrite help center); printed card badges cost about $1 to $3 each (vFairs); lead retrieval costs $255 to $685 per show for the first licence (Vendelux, 2026).
- California requires the consent of all parties to record a confidential conversation. California Penal Code section 632.

Team estimates, labeled as estimates wherever they appear:

The pro forma is the team's Google Sheet, "trO Guerilla Financial Pro Forma" (https://docs.google.com/spreadsheets/d/1UTVsGuQS7-1fd4SCXA2jU1t3ls3OuVafycfrTh_cX2g/edit?usp=sharing). `scripts/pro-forma/model.py` copies its inputs, recomputes it and checks its totals, and the slides and `trO-pro-forma.xlsx` are generated from that. The sheet has 2027 by month and 2028 and 2029 by year.

- Conference attendees served: 58,000 in 2027, 146,000 in 2028 and 458,000 in 2029, at $9 each.
- New trO Personal customers: 3,800, 9,500 and 30,000 at $99; Personal launches in September 2027. Making a band costs $21, $18 and $17.
- trO Pro at $8 a month, with 30% of Personal customers subscribing in 2027 and 45% after; serving a subscriber costs $1.50 a month.
- Shipping and setting up a conference band costs $2.50, $2.40 and $2.30 per event. The conference fleet is bought each year (5,374, 10,040 and 36,272 bands at $6, $5.50 and $5), used about twice a month.
- Operating costs: $85K a month in 2027, $125K in 2028 and $250K in 2029.
- $750K seed in January 2027. Revenue is $920K, $2.61M and $8.25M; gross margin is 72%, 75% and 76%; EBITDA is ($361K), $467K and $3.29M; cash bottoms out at $268K in August 2027 and ends 2029 at $4.14M.

Our earlier deck's "60 to 75% of people got their job through their network" and "50%+ of professionals don't follow up after events" had no sources, so the deck uses the LinkedIn figures instead.

## Placeholders the team fills in (`src/content/config.ts`)

- Who presents which slides (current split: Alex 1 to 2, Cara 3 to 4, Grace 5 to 7, Alana 8 to 11, Shin 12 to 14)
- The pro forma link (now set to the team's Google Sheet; it opens from the pro forma slide)
