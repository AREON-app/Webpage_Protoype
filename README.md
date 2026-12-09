# AREON website

Shared health records for horses. Made in Bern.

A static site: plain HTML, CSS and JavaScript, no build step.

## Pages

- `index.html`: homepage (hero, what Areon does, Meet Lucky film, how it works, who it's for, questions, early-access signup)
- `about.html`: about us
- `journey.html`: our journey (Lucky walks along the timeline)
- `legal.html`: privacy policy and Impressum
- `404.html`: page not found

## Files

- `styles.css`: all styles. Shared pieces first, then the homepage sections in page order, then the inner pages, then tablet/phone rules and the no-motion fallback.
- `app.js`: signup form, video, scroll animations (what Areon does, the care dome with the rolling horseshoe, card entrance, hay bales).
- `walker.js`: the walking outline horse on the journey page.
- `assets/`: illustrations, icons, fonts (Genoid for headings, Montserrat for text), the Meet Lucky film, and GSAP 3.12.5 in `assets/vendor/`.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Signup form

The form is set up for Netlify Forms (`data-netlify="true"`). Hosted anywhere else, it shows a "preview only" note instead of saving signups.

## Notes

- Scroll animations respect the "reduce motion" setting: with it on, all content is shown without pinning.
- GSAP is used under its standard no-charge license (https://gsap.com/standard-license).
- `AREON.html` is the earlier single-file prototype.
