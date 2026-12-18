# Changelog

## 2026-12-19

- The app download buttons work now. The passenger APK (`downloads/ipasada-passenger.apk`,
  42.3 MB) and the iPasada Rider APK (`downloads/ipasada-driver.apk`, 43.6 MB) are version 1.0.0
  from the `public` build, which talks to the live server. Every "Get the app" button, the file
  sizes and the QR codes turn on by themselves. The server now sends APKs with Android's file
  type so phones offer to install them. The README says how to swap in a newer build.

- The top menu now follows the page from top to bottom: How it works, Safety, Fares, Drivers,
  For TODAs and FAQ. Its main button, on the desktop and on phones, is "Get the app" instead of
  "Bring iPasada to your town", since the page now speaks to passengers first. The TODA form is
  still one tap away under For TODAs. Unused Filipino text from the old sections was removed.

- The footer now has three short columns: the app (get the app, drivers, FAQ), TODAs and towns
  (for TODAs, portal sign in, contact) and legal (Privacy Policy, Terms of Service, delete your
  account). A line says iPasada follows the Data Privacy Act (RA 10173). The 404 page links the
  same legal pages and points its button at the app downloads.

- A closing "Your next tricycle is a tap away" section at the bottom of the page, with the same
  passenger app buttons as the top, so people who read to the end don't have to scroll back up.
  It also links drivers to their app. The sticky phone button now says "Get the app" and steps
  aside wherever the app buttons or a form are already on screen.

- The FAQ now answers riders first, then drivers and TODAs, in 12 questions: how to book, booking
  without a smartphone, fares, paying, SOS, whether iPasada is in your town, becoming a driver,
  the fair queue, wallets and commission, deleting your account, data privacy and languages. The
  search engine copy of the FAQ in the page head matches it, so Google can show the answers.

- New "Delete your account" page (`delete-account.html`). Google Play asks for a web link where
  people can delete their account without the app. It gives the in-app steps for passengers and
  drivers (and what has to be settled first), a way to ask by email, and what is deleted and
  what is kept for the law. The Privacy and Terms pages link to it. The README lists which links
  to give the stores.

- The Terms page now shows the full Terms of Service (version 1.0) from the apps, instead of a
  placeholder, so the store listings and the site link to the real terms.

- The Privacy page now shows the full Privacy Policy (version 1.1) that passengers and drivers
  accept in the apps, instead of a short placeholder. The store listings need a working privacy
  policy link. A short part at the end covers this website's own forms and says it uses no
  tracking cookies. If the policy is changed in the portal, copy the new text here too.

- New "For drivers" section: a fair place in line, the terminal check in, earnings and boosts,
  discounts paid back in full, and how to join (sign up in the Rider app, endorsed by the TODA,
  approved by iPasada), with its own driver app buttons. The "tell me when iPasada opens in my
  town" form moved under the app downloads with a short note on why. The old feature and "Ride
  with iPasada" blocks are gone, and the nav's "Features" link is now "Drivers".

- New "Fares" section explaining how a fare is set: from the TODA's fare table, with the town's
  ordinance as the ceiling and approval before any change. It covers text bookings to unknown
  places (the driver enters the fare on arrival, capped by the ordinance), promos and points, and
  payment. It shows the real booking screen and no made up peso amounts.

- The big scrolling tagline now speaks to riders: "The tricycle at your corner, a fare you know
  before you ride, a trip your family can follow." Its words still light up one at a time.

- Safety has its own section now. Besides the SOS command center and the boarding PIN, it tells
  passengers about the texts their emergency contacts get, the "Are you OK?" ride check when a
  trip stops or leaves its route, trip chat without phone numbers, and rating the driver or
  reporting a lost item afterwards.

- New "Why ride with iPasada" section with four passenger benefits: checked TODA drivers, the
  fare before you book, a live trip link for family, and cash, GCash or Maya with points. Smaller
  extras follow (booking ahead, pabili and padala, larger text, notes for the driver). It
  replaces the passenger feature block and the "Passengers get" card, which said the same thing.

- New "How it works" for passengers, right under the hero: pick where you are going and see the
  fare, a driver from your TODA's queue accepts, then board with your PIN and pay. The old setup
  steps for TODAs now live in the "For TODAs" section.

- TODA presidents and town halls now have one section of their own, "For TODAs", lower on the
  page. It brings together what used to be spread around: the paper list versus iPasada
  comparison, the three setup steps, the six portal features, the portal recording, and the
  "Bring iPasada to your town" form. New buttons go straight to the portal's "Register your
  TODA" and "Check application status" pages, plus a sign in link for presidents already using it.

- The page now speaks to passengers first. The hero says "Book a TODA tricycle from your phone",
  shows the passenger app instead of the portal, and its main button gets the passenger app. The
  "who it's for" cards are gone. Google Play and App Store buttons appear on their own once their
  links are set in `main.js`, and the APK then becomes a small link, so the page is ready for the
  store launch without another change.

## 2026-12-17

- The live site no longer serves hidden files. Its `.git` folder was readable by anyone, which
  exposed the site's full history and settings. A new `.htaccess` blocks it.
- The "page not found" page now shows on the live site, and its links work there. Visitors were
  getting the plain Apache error, and the links still pointed at the old GitHub Pages address.

- Added a QR code to each app card, so someone reading the page on a computer can scan it and
  download the passenger or driver app straight to their phone. Phones show only the button. A
  code stays hidden until its APK is in `downloads/`, so it never leads to a missing file.

## 2026-12-10

- Added a "Get the app" section with download buttons for the passenger and driver Android
  apps, short install steps, and a nav link. Each button shows the file size once the APK is in
  `downloads/`, and shows "Coming soon" instead of a broken link until then. English and Filipino.

- Landing page, second pass: short looping clips from the real apps and portal replace most
  still screenshots (they play only while on screen, and not at all for visitors who turn off
  motion); a "who it's for" row for TODAs, towns, drivers and passengers; a section for
  passengers and drivers with a "tell me when it opens in my town" signup; dark mode that follows
  the phone or computer setting, with a switch; a "Bring iPasada to your town" bar that stays at
  the bottom on phones; and an English/Filipino switch for the whole page. The Filipino text is a
  first draft for a native speaker to check.
- The 404 page now links to `/ipasada-landing-page/`, so its styles, logo and links work when the
  site is served from GitHub Pages.
- First version of the iPasada landing page. It speaks to TODAs and town halls, shows the real
  portal, rider app and passenger app (cropped from the recorded walkthroughs), and ends with a
  "Bring iPasada to your town" form. Includes privacy, terms and 404 pages, a favicon and social
  sharing tags. The contact email and form endpoint are placeholders to fill in before launch.
