# trO final venture pitch

This is our team's Final Venture Pitch for ACAD 183 (Product Management for Challenge-Based Innovation). It pitches trO, a wristband that saves every contact at a professional event with one tap and takes notes on the conversation only when both people agree.

The presentation is a website that runs in your browser. The live version is at **https://alexptully.github.io/tro-pitch/** and updates by itself a couple of minutes after any change lands on `main`. You don't need any programming experience to run it, present it, save it as a PDF or change its words.

## What's in this folder

| File | What it is |
| --- | --- |
| `trO-pro-forma.xlsx` | An export of our pro forma Google Sheet with live formulas (2027 by month, 2028 and 2029 by year). Upload it to Brightspace. |
| `brief.md` | The assignment requirements, the slide plan and where every number comes from |
| `CLAUDE.md` | Design and writing rules for anyone (or any Claude Code session) editing the deck |
| `src/content/` | Every word, number and source on the slides |

## Edit it on GitHub (no setup)

1. Open the file you want to change on GitHub, for example `src/content/content.ts` for slide text and notes, or `src/content/config.ts` for team names.
2. Click the pencil icon (**Edit this file**), make the change, then click **Commit changes**.
3. Choose **Create a new branch for this commit and start a pull request**, then open the pull request and merge it.
4. The **Actions** tab shows the deploy. When it turns green (about two minutes), the live site has your change. If it turns red, `npm run check` failed: usually an em dash or a typo in the code. Open the failed run to see the line.

## Run the slideshow on your computer

1. Install Node.js (the LTS version) from **https://nodejs.org** and restart your computer.
2. Open Terminal (Mac) or Command Prompt (Windows) in this folder.
3. Type `npm install` and press Enter. This takes a minute the first time.
4. Type `npm run dev` and press Enter.
5. Open **http://localhost:3000** in Chrome.

## Present it

| Key | What it does |
| --- | --- |
| → or Space, or click | Next step or slide |
| ← | Back |
| N | Show or hide the speaker notes, with who presents the slide |
| S | Open the presenter view in a new window |
| F | Full screen |
| P | Open the print version |
| Home and End | First and last slide |

### Present on two screens

1. Open the deck and press S. The presenter view opens in a new window with large speaker notes, the current slide, a small preview of what's up next and a talk timer.
2. Drag the deck window onto the projector or board screen and press F to make it full screen. Keep the presenter view on your laptop.
3. Advance from either window (arrow keys, Space, or the Back and Next buttons in the presenter view). The two windows stay on the same slide and step.

Both windows have to be open in the same browser on the same computer, because they sync through the browser itself. In the presenter view, "Open the slides for the audience" opens the deck if you started there instead.

The address bar shows the slide number (`/#9`), so you can jump straight to the part you are rehearsing. Slides 1 to 14 are the pitch (about 6.5 minutes), including the Business Model Canvas and the pro forma. Slide 15 is the sources.

## Save it as a PDF for Brightspace

1. With the deck running, press P (or open **http://localhost:3000/print**).
2. Press Ctrl+P (Windows) or Cmd+P (Mac) in Chrome.
3. Choose **Save as PDF**, set **Margins** to **None**, and turn on **Background graphics**.
4. Save. Each build step that matters gets its own page.

## Change the words and numbers

- Team names, speakers and links: `src/content/config.ts`. Anything in square brackets, like `[PRO FORMA SHEET LINK]`, still needs a real value.
- Slide text and speaker notes: `src/content/content.ts`
- Sources: `src/content/sources.ts`
- The pro forma: our Google Sheet is the source (https://docs.google.com/spreadsheets/d/1UTVsGuQS7-1fd4SCXA2jU1t3ls3OuVafycfrTh_cX2g/edit?usp=sharing). When it changes, copy the new inputs and totals into `scripts/pro-forma/model.py`, then run `python3 scripts/pro-forma/model.py` and `python3 scripts/pro-forma/build_xlsx.py`. The first checks the totals and updates the numbers on the slides; the second rebuilds the spreadsheet.

Before you share a change, run `npm run check`. It runs the type checker, the linter and a scan for em dashes, and it must pass.

## Before we present

- Check who presents what in `src/content/config.ts` (it's a first guess).
- `proFormaLink` points to our pro forma Google Sheet; the pro forma slide links to it.
- Read `brief.md`: it lists every team estimate in the pitch, so everyone can answer questions about them.
