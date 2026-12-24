# Cénac Kiné Pilates

Website of the Cénac Kiné Pilates physiotherapy and Pilates practice in
Cénac-et-Saint-Julien: https://cenackinepilates.com

## How it works

- `site/` holds the whole website: plain HTML pages, `style.css`, two small
  scripts and the photos in `site/images/`. There is no build step.
- It is hosted for free on Netlify, which publishes the site again
  automatically each time this repository changes.
- `netlify.toml` tells Netlify to publish `site/` and sets a few redirects.
- The appointment form (`site/rendez-vous.html`) uses Netlify Forms.
  Requests appear in the Netlify dashboard under **Forms** and are emailed
  to the practice. Form detection must stay enabled in Netlify
  (**Forms → Enable form detection**); if the form is renamed or its fields
  change, Netlify picks it up on the next deploy.
- The domain cenackinepilates.com is registered (and renewed) at Wix. Its
  nameservers point to Netlify DNS, so all its settings are managed in Netlify.

## Changing something

Edit the page in `site/`, then commit. Netlify puts the change live within
a minute. When you add or rename a page, also add it to `site/sitemap.xml`.
