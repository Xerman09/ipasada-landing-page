# iPasada landing page

The public landing page for iPasada: tricycle queues, rides and safety for Philippine towns.
It is aimed at TODA presidents and town halls, and its one action is "Bring iPasada to your town".

Plain HTML, CSS and JavaScript. No build step.

| File | What |
| --- | --- |
| `index.html` | The landing page |
| `styles.css` | All styles (Manrope, Phosphor icons) |
| `main.js` | Theme and language switches, mobile menu, scroll reveals, clips, tagline reveal, forms |
| `i18n.js` | Filipino text for every `data-i18n` key on the page (English stays in `index.html`) |
| `privacy.html`, `terms.html` | The full Privacy Policy and Terms of Service from the apps |
| `delete-account.html` | How to delete an account, for the store listings |
| `404.html` | Branded not found page |
| `assets/screens/` | Real screens cropped from the recorded app and portal walkthroughs |
| `assets/clips/` | Short silent loops cut from the same recordings, with poster frames |

## Run it locally

```powershell
python -m http.server 5180
```

Then open http://localhost:5180.

## Adding or changing text

Give the element a `data-i18n="some.key"` and add `'some.key'` to `fil` in `i18n.js`. For an
attribute such as `alt` or `placeholder`, use `data-i18n-attr="alt:some.key"`.

## App downloads

Store buttons: set each app's Google Play and App Store page in `STORE_LINKS` at the top of
`main.js` once the store has published it. A button stays hidden while its link is empty. When
an app has a store link, its APK becomes a small text link; without one, the APK is the main
download button.

The "Get the app" section links to `downloads/ipasada-passenger.apk` and
`downloads/ipasada-driver.apk`. Put the built APK files there with those exact names.
The files there now are version 1.0.0 from the `public` build profile (built on Expo on
2026-12-16, talking to `https://app-ipasada.usintellix.com`). To replace them with a newer
build, run `npx eas-cli build:list --platform android --limit 3` in `iTrikeMobile/apps/customer`
and `apps/rider`, download the newest `public` build, and save it here under the same name.
Each file is about 45 MB, under GitHub's 100 MB limit for one file.
The page checks for each file when it loads: if it is there, the button works and shows the
file size; if not, the button is greyed out and says "Coming soon".

Each card also has a QR code (`assets/qr-passenger.svg`, `assets/qr-driver.svg`) that opens
`https://ipasada.usintellix.com/downloads/ipasada-<app>.apk`. Make new codes if the site's
address or the file names change.

## Before going live

Fill in these placeholders:

- `CONTACT_EMAIL` in `main.js`.
- `{{dpo_email}}` in `privacy.html` and `delete-account.html`.
- Optional: set `FORM_ENDPOINT` in `main.js` to a form service that accepts a JSON POST.
  Without it, the form opens the visitor's email app with the message filled in.
- `404.html` uses links from the root of the site (`/styles.css`), so it works at any address
  depth on https://ipasada.usintellix.com. It will not work from a subfolder.
- `.htaccess` blocks hidden files such as `.git` and turns on the 404 page. It needs Apache.
- Have a native speaker review the Filipino text in `i18n.js`.
- Keep `privacy.html` and `terms.html` the same as the versions published in the portal's
  Terms/Privacy editor (they start as the apps' bundled text).
- Use `https://ipasada.usintellix.com/delete-account.html` as the Google Play account deletion
  link, and `privacy.html` as the privacy policy link in both stores.
