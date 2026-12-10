# iPasada landing page

The public landing page for iPasada: tricycle queues, rides and safety for Philippine towns.
It is aimed at TODA presidents and town halls, and its one action is "Bring iPasada to your town".

Plain HTML, CSS and JavaScript. No build step.

| File | What |
| --- | --- |
| `index.html` | The landing page |
| `styles.css` | All styles (Manrope, Phosphor icons) |
| `main.js` | Mobile menu, scroll reveals, tagline reveal, contact form |
| `privacy.html`, `terms.html` | Short legal pages |
| `404.html` | Branded not found page |
| `assets/screens/` | Real screens cropped from the recorded app and portal walkthroughs |

## Run it locally

```powershell
python -m http.server 5180
```

Then open http://localhost:5180.

## Before going live

Fill in these placeholders:

- `CONTACT_EMAIL` in `main.js`, and `{{contact_email}}` in `terms.html`.
- `{{dpo_email}}` in `privacy.html`.
- Optional: set `FORM_ENDPOINT` in `main.js` to a form service that accepts a JSON POST.
  Without it, the form opens the visitor's email app with the message filled in.
- `404.html` uses absolute links under `/ipasada-landing-page/`, the GitHub Pages path
  (https://xerman09.github.io/ipasada-landing-page/). Change them if the site moves to its own domain.
- Replace the privacy and terms pages with the published versions from the portal's
  Terms/Privacy editor.
