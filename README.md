# Sounds and Gestures 5 audience survey

The public form is built to run on GitHub Pages. The current survey service still collects submissions and syncs them to the private Google Sheet. This repository contains the public frontend and its media assets.

## Build

Run `npm install` and `npm run build`. The Pages output is in `docs/`. The site uses relative asset paths for project Pages URLs.

## Publish

In the intended repository, enable GitHub Pages from the `main` branch and `/docs` directory. The survey backend must also allow the exact Pages origin. Before printing or sharing a QR code, verify that the published page opens and that a labeled test response reaches the existing response store.
