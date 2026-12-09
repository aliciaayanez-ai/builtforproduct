# Built for Product

Product leadership for founders and teams with Alicia Yanez.

This checkout contains the approved website revision for builtforproduct.com.

## Content

The homepage introduces Alicia, explains why she started Built for Product, and describes her work in zero-to-one product discovery and delivery.

Work with me includes Build to Learn, a free 45-minute Product Diagnostic, and project or fractional product leadership. Full-time product roles are noted separately. No paid rates are displayed.

Six company examples retain their existing claims and results. Two complete testimonials are visible, with five more available in an expandable section. All seven have locally saved portraits and LinkedIn profile links. Sources are recorded under assets/companies and assets/testimonials.

## Booking

Every contact action is labeled Talk with me and leads to schedule/index.html. The booking page links to Alicia's existing Google appointment calendar in a new tab. The existing calendar offers a 30-minute intro chat; the page makes clear that the 45-minute diagnostic can be arranged on that call.

The former contact page redirects to the booking page and provides a fallback link. No email or mail-app contact path remains. The site does not submit a booking itself.

## Design

Static HTML, CSS and JavaScript with no build dependencies. The existing cream, navy and terracotta palette and Inter typography are retained. Desktop and mobile layouts use the same content and complete quotes.

## Local preview

Run `python3 -m http.server 8765 --bind 127.0.0.1` from this directory, then open http://127.0.0.1:8765/.

## Checks

Run `node --test tests/site.test.cjs` for navigation, mobile menu and case-study link regressions. Review desktop and mobile layouts and verify local links before publishing.
