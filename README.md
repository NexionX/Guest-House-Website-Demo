# The Ridgeview Haven

A responsive boutique-hospitality website demo built with plain HTML, CSS and JavaScript. It has no build step or server dependency.

## Customize this demo

Start with [`config.js`](config.js). It contains the property name and copy, colors, contact details, location, seasonal rates, room inventory, photography URLs, amenities, dining highlights, guest-review examples, add-ons, event options, policies and FAQs. The page reads those values and renders the relevant sections automatically.

To adapt it for a client:

1. Replace the sample phone, WhatsApp number, email, address and map coordinates.
2. Update the room list, room photos, capacities, seasonal rates and availability.
3. Replace the sample reviews, ratings, amenity claims, dining details and policies with approved property information.
4. Replace the image URLs with licensed property photography. The current image URLs are remote Unsplash demo photos, so an internet connection is needed to display them.
5. Update the theme colors in `config.js` and preview the page at desktop and mobile widths.

## Run locally

Open `index.html` in a browser. The project uses `config.js`, `styles.css` and `app.js` from the same folder.

## Interactions included

- Owner Preview Mode shows room inventory controls and peak/off-peak rate switching.
- Date and guest search filters room cards. Room cards have image sliders, details dialogs, direct rates and select-room actions.
- The gallery has category filters and an accessible lightbox with previous/next controls.
- Guest review carousel, house-rule content, FAQ accordion, contact links and mobile navigation are included.
- The booking drawer calculates nights, discounted rates, optional extras and estimated tax; it creates a demo reference and downloadable calendar file.
- WhatsApp buttons prepare messages with the chosen room, dates, guest count and estimate. Group-event inquiries also open a prepared WhatsApp message.

## Demo limitations

This front end does not connect to a booking engine, database, payment processor, email service or newsletter platform. A submitted booking only creates an on-screen demo receipt; it does not reserve inventory. The event form opens WhatsApp for the user to send the message. Guest reviews, scores, property location, pricing, policies and contact details are sample content and must be verified and replaced before a public launch.

## Publish with GitHub Pages

Upload the contents of this folder to the root of a GitHub repository, then enable GitHub Pages for the repository's `main` branch and `/ (root)` folder. Because this is a static demo, no backend setup is needed for the demo interactions.
