---
version: "1.0"
name: Your Best Solution Limited
description: "Design rules for yourbestsolution.co.uk. White pages, navy headlines, one burnt-orange action per screen, and the hospital idea as the one memorable picture."

colors:
  navy: "#003DA5"          # headlines, links, outline buttons
  action: "#B8500C"        # main buttons, play buttons, card taglines. White text on it scores 5.0:1
  action-hover: "#983F06"
  logo-orange: "#E87722"   # logo, the word Best and strapline in the header, original sections. Never behind white text on a button
  teal: "#008080"
  green: "#3A7D52"
  purple: "#5514B4"        # fifth in a five-item sequence only
  ink: "#1B2333"           # body text and sub-headlines
  ink-soft: "#4A5568"      # secondary text
  canvas: "#FFFFFF"
  tint: "#F3F6FB"          # pale blue sections
  cream: "#FAF8F3"         # FAQ section only
  footer: "#10203F"        # footer only
  hairline: "#D9E0EC"

typography:
  heading: { fontFamily: "Montserrat, Segoe UI, sans-serif", fontWeight: 800 }
  body: { fontFamily: "Open Sans, Segoe UI, sans-serif", fontWeight: 400 }
  h1: { fontSize: 50px, phone: 34px, lineHeight: 1.12 }
  h2: { fontSize: 38px, phone: 28px, lineHeight: 1.2 }
  h3: { fontSize: 22px, phone: 20px, lineHeight: 1.3 }
  lead: { fontSize: 22px, phone: 19px, lineHeight: 1.4 }
  text: { fontSize: 18px, phone: 18px, lineHeight: 1.6 }
  small: { fontSize: 15px, lineHeight: 1.5 }
  label: { fontSize: 12px }   # card labels and footer only, never smaller

rounded: { button: 10px, card: 14px, service-card: 16px, picture: 16px }

layout:
  container: 1280px
  side-margin: { laptop: 80px, phone: 20px }
  section-gap: { laptop: 88px, phone: 56px }
  header-height: { laptop: 169px, phone: 60px }
---

# YBSL website design rules

Read this before building or changing any page. If a request clashes with it, say so before building.

It describes the homepage that went live on 24 December 2026.

## Original sections

Five parts of the homepage keep their original design, and the rules below say where they differ:

1. Keep Up Or Give Up, with the four scans
2. The timing chart
3. The FAQs
4. The booking section
5. The footer

Do not restyle them to match the rest. Do not copy their style into new sections.

## 1. The idea

A manufacturing MD should know within one screen what YBSL does, who it is for and what to do next. White space and plain headlines carry the page. The hospital picture is what they remember.

## 2. Colour

- White is the default background and pale blue `tint` is the alternative. The only other backgrounds are the cream FAQs, the dark blue booking section and the dark blue footer.
- Headlines are navy, whole headline, one colour. The two exceptions are "Keep Up Or Give Up" and the booking headline, which are part orange.
- `action` orange means "click here" or "play". One filled orange button per screen, not counting play buttons.
- Orange also appears in the logo, the word Best, the strapline "Every Step. Every Specialist. Every Time.", the Compliance And Standards tab in the picker (`action` orange), and the original sections. Nowhere else.
- Text must be easy to read against its background: at least 4.5:1 (WCAG AA). White text on #E87722 scores 2.96:1, so never use it on a button.
- Approved exception to that: the #E87722 orange text in the header and the original sections. Do not add more of it.
- For sequences use navy, orange, teal, green, then purple as a fifth. Do not colour things at random.
- The timing chart keeps its four colours. New charts use one colour unless the colour carries meaning.

## 3. Type

- Montserrat for headings and buttons, Open Sans for everything else.
- These are website fonts. Word and PDF documents keep Aptos Display, Segoe UI and Aptos.
- Headings: every word starts with a capital letter. FAQ questions stay as written.
- The original sections keep their own, larger heading sizes.
- Headlines run to three lines at most. Paragraphs run to about 70 characters a line.
- Nothing people need to read is smaller than 15px. Card labels and the footer go down to 12px.

## 4. Layout

- One container, 1280px wide. Everything starts from the same left edge, and headings and text are left-aligned.
- The original sections keep their own width and spacing. The four scans, the FAQs and the booking section stay centred.
- Cards in a row are equal height and hold similar amounts of text. If one runs long, move the detail to its own page.

## 5. Header

- Keep this layout: email, phone and social icons on the top row, animated logo, company name and both straplines on the second, all eight menu links on the third.
- No booking button in the header. The booking button lives in the hero.
- The straplines appear in the header only, not again under the hero picture.
- On a phone: logo, name and a menu button. Email, phone and social icons sit inside the menu.

## 6. Hero

- Headline, one-line promise, short paragraph and all three buttons come before the picture.
- The three buttons are equal width in one full-width row under "Starts with a free 30-minute discussion call", in this order: Download the free guide, Take the free Screening, Book a free 30-minute call. Only the booking button is orange. On a phone they stack in the same order.
- All three buttons must be visible without scrolling on a 1440 x 900 laptop and on a phone.
- The hospital picture runs the full container width so the job titles can be read.

## 7. Buttons

- Main: `action` fill, white Montserrat bold, 56px high.
- Second: white fill, 2px navy outline, navy text.
- Every button that books a call or an Assessment uses the main style.
- Videos and the Contender demo show a large picture with an orange play button.
- Say what happens next. If a button opens the free call booking page, the words near it must mention the free call.

## 8. Steps

- One set of numbers per section. Never put steps 1 to 3 inside box 01.
- The client route is: free Screening, £995 Comprehensive Health Assessment, Full Review. The Full Review says "Price to Be Agreed".
- The Cure Alliance and Contender are described separately, not numbered as steps.

## 9. Pictures and proof

- Real photo of Rob wherever he speaks in the first person.
- Never crop the hospital picture, and never add a caption to it without Rob's approval.
- The homepage has two hospital pictures: the hero and the Cure Alliance Hospital diagram. Do not add a third.
- The diagram leads with the real job title, with the hospital role underneath, and a line below says the hospital pictures are illustrations.
- The diagram is followed by the picker: four group tabs, one large uncropped picture and a row for each service, worded as the question a buyer asks. Pointing at a row changes the picture. Clicking a row or the picture opens that service page in the same tab. All 16 services stay in the page code so search engines can read them.
- Screening subjects sit in navy rounded boxes with white lettering, with a link to the example report.
- Testimonials must be real, named and approved by the client.

## 10. Words

- British English, plain and direct.
- Lead times: the chart on the homepage is the master. Every page, PDF and report must match it.
- Straplines, word for word (as a heading, the first one follows the capitals rule): "The Bid and Tender Cure for UK Manufacturers", "Every Step. Every Specialist. Every Time.", "One Contact. One Plan."
- Never promise a win.

## 11. Check before anything goes live

1. Is there only one filled orange button on each screen, not counting play buttons?
2. Can all three hero buttons be seen without scrolling?
3. Outside the original sections, does everything line up on the same left edge?
4. Does all new text pass 4.5:1 contrast?
5. Does it work at 390px wide with no sideways scrolling?
6. Do the lead times match the homepage chart?
7. Has Rob approved it?
