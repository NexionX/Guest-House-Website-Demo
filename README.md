# The Ridgeview Haven

A polished, responsive website demo for a boutique hotel, guest house, or vacation rental. The project uses plain HTML, CSS, and JavaScript, so it can be hosted as a static site with no build tools or backend.

> **Demo only:** Property information, rates, phone numbers, location, guest ratings, and reviews are sample content. Replace them with verified details before publishing for a real property.

## Features

- Responsive layouts for desktop, tablet, and mobile, with mobile navigation and a sticky booking bar.
- Room cards with category filters, image sliders, availability labels, seasonal rates, and room detail dialogs.
- Owner Preview Mode for changing room availability and switching between peak and off-peak rates.
- Date and guest search that filters rooms, plus direct-booking discounts and a sample promo code.
- Amenities, dining highlights, a categorized photo gallery, and a keyboard-accessible lightbox.
- Nearby attractions, local recommendations, sample guest reviews, house rules, and an FAQ accordion.
- A four-step booking demo with optional add-ons, estimated tax, a generated reference, and a calendar download.
- WhatsApp links with prefilled booking or event messages.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and content sections |
| `config.js` | Central property, theme, contact, location, photo, room, and rate settings |
| `styles.css` | Visual design and responsive layouts |
| `app.js` | Filters, owner controls, booking flow, gallery, and other interactions |
| `README.md` | Project setup and deployment guide |

## Run locally

1. Download or clone this repository.
2. Keep `index.html`, `config.js`, `styles.css`, and `app.js` together in the same folder.
3. Open `index.html` in a modern browser. You can also use a local preview extension such as Live Server in Visual Studio Code.

No package installation or build command is required.

## Customize for a property

Edit `config.js` first. It holds the property-specific content and settings in one place.

- **Brand and copy:** `brand` and `copy`
- **Colors:** `theme`
- **Phone, WhatsApp, email, and social links:** `contact`
- **Address, map coordinates, nearby places, and local recommendations:** `location`
- **Currency, discount, taxes, promo code, and booking defaults:** `booking`
- **Peak and off-peak rates, rooms, photos, and availability:** `seasonalRates` and `rooms`
- **Amenities, dining, gallery, reviews, add-ons, event form, policies, and FAQs:** their matching config sections

Use an international format for phone links. For WhatsApp, set `whatsappNumber` to the country code and phone number using digits only, without `+`, spaces, or punctuation. Replace the sample contact details and confirm the domain, photos, policies, prices, and any claims before publishing.

The demo photos are remote Unsplash URLs stored in `config.js`, so visitors need an internet connection to see them. Replace them with your own licensed image URLs or add image files to the repository and use relative paths.

## Publish with GitHub Pages

1. Put the website files (`index.html`, `config.js`, `styles.css`, and `app.js`) in the repository root.
2. Push or upload the files to the `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and the `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The live address will appear in the Pages settings.

GitHub Pages hosts the front end only. It does not provide a booking database or process payments.

## Demo limitations

- Submitting the booking form displays a demo receipt only; it does not reserve a room or store guest information.
- Payment options are illustrative. No payment is collected.
- The event form opens WhatsApp with a prepared message; the visitor must send it.
- The newsletter form is a visual demo and does not save email addresses.
- Availability is controlled by the Owner Preview Mode toggle; no live calendar or booking engine is connected.
- Replace the example ratings and testimonials with genuine guest feedback before presenting the site as a real property.
