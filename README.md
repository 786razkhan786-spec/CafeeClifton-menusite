# Cafee Clifton Website Package

The Authentic Taste of Karachi now in Lahore (Shop No. G-220, Raja Center, Gulberg II, Lahore).

## Included Files
- `index.html` - Complete responsive production website (Desktop Editorial + Clean Mobile layout, Poppins font, live QR Code Scanner, Dine-In Token & Home Delivery flows) using organized local images in `assets/images/`.
- `assets/images/` - All 9 original Cafee Clifton food photos, logo, and counter menu card.
- `standalone-preview.html` - Single-file self-contained version (all images embedded) for instant double-click offline/local preview.
- `mobile-preview.html` - Interactive 390px iPhone frame preview for reviewing the mobile experience on a desktop screen.

## Backend / Kitchen Dashboard Integration Notes
- **Dine-In Form (`#dinein-form`):** Collects the counter-provided `tokenNumber` + `cart` items and total (never asks for table number, never generates a random token). Hook your existing shared database / Kitchen Dashboard `POST` endpoint inside the `#dinein-form` submit handler in `index.html`.
- **Home Delivery Form (`#delivery-form`):** Collects `customerName`, `phone`, `address` + `cart` items and total. Hook your shared database `POST` endpoint inside the `#delivery-form` submit handler. Optional WhatsApp ordering (`#whatsapp-delivery-btn`) opens `https://wa.me/923016376555` with the itemized order.
