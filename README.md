# Built For Product

Embedded product leadership for startups.

**Live site:** [builtforproduct.com](https://www.builtforproduct.com)

## About

I embed with founders to find the customer problem worth solving, decide what to build, and build products customers use and pay for — from discovery and strategy through launch and growth.

The opening is a single-column introduction: “Product building · Leadership · Advisory,” one headline, a short description, and links to scheduling and work. The company logo strip follows immediately.

Recent roles include VP of Product (full-time) at Synthefy, Fractional Head of Product at Arcade AI, and product leadership with eLLMo AI. Earlier work at Etsy, Walmart, and Uber includes $280M in incremental GMS at Etsy.

The homepage includes a responsive “Product leadership at” logo strip for these six companies, linking each company to its case study. Local artwork and source notes are in `assets/companies/`.

A short introduction and headshot follow the logo strip, ahead of the three “How I can help” options and working process. The introduction focuses on Alicia's role and approach.

The help options cover launching a product, improving conversion or retention, and embedded product leadership. Each includes compact company logos linked to the relevant cases: eLLMo AI, Arcade AI, Walmart, and Uber for launch work; Arcade AI, Etsy, Walmart, and Uber for improvement work; and all six companies for product leadership. Arcade's checkout result follows the supplied LinkedIn profile: guest drop-off reduced from 30% to 10%.

The homepage uses compact vertical spacing, two testimonials, and expandable case details. Earlier work at Etsy, Walmart, and Uber is grouped in one disclosure. Company links open the disclosure when needed, including direct fragment links.

The working process follows Discover, Build & Calibrate, and Measure & Iterate. Each step shows the question it answers and the output it leaves behind, with learning feeding the next cycle.

Embedded Project Support at $175/hour for a defined project, with scope, estimated hours, and budget agreed upfront. Four-week Diagnostic Sprint from $12,000. Fractional Head of Product from $15,000/month. Available for full-time product leadership roles, with a link to discuss a role and no monthly price. A defined project can start directly without a mandatory four-week diagnostic.

## Tech

Static site. HTML + CSS. Hosted on GitHub Pages. Zero dependencies. Zero monthly cost.

## Brand

Palette: Warm Authority — deep navy (`#1A1A2E`), terracotta (`#B64F35`), warm cream (`#FAF7F2`).

Font: [Inter](https://fonts.google.com/specimen/Inter).

## Contact

[Discuss your product](https://www.builtforproduct.com/schedule/) · [LinkedIn](https://linkedin.com/in/alicia-a-yanez) · [Email](https://www.builtforproduct.com/contact/)

The local `schedule/` page explains the conversation, what to prepare (stage, problem, decision maker), and links to Alicia's existing Google appointment calendar. The booking button opens Alicia's current Google appointment link in a new tab, so it also works from the framed local preview. Booking happens in Google's calendar flow. No booking is submitted by the website itself, and availability and meeting details are supplied by Google. Email CTAs lead to `contact/`, where visitors can copy the visible address, write in Gmail, or explicitly open their email app. Clipboard failures select the address for manual copying, and the address and compose links work without JavaScript. The former email-draft form has been removed.

## Local preview

Run `python3 -m http.server 8765 --bind 127.0.0.1` from this directory, then visit `http://127.0.0.1:8765/`.

## Regression checks

Run `node --test tests/site.test.cjs` for navigation, deep-link, and contact-copy regressions.
