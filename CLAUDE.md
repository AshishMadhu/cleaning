# Homeward Care landing page

- Fieldwork is the selected design. Its homepage is `index.html`, and the old `fieldwork.html` URL redirects there. The comparison gallery now lives at `designs.html`. The pages work directly from the filesystem.
- Shared styles and interactions live in `assets/base.css` and `assets/site.js`. Concept styles live in `assets/designs.css`. Update the matching thumbnail in `assets/previews/` after meaningful changes to a concept's hero.
- Homeward Care is a working name. The quote form prepares a copyable draft on the device. Add confirmed business details and an approved destination before turning it into a live enquiry form.
- Fieldwork service cards describe work customers can request. Confirm coverage, catch-up work, haul-away, and the scope of recurring visits in the quote. Keep each card’s `data-quote` value matched to its option and quote guidance in `assets/site.js`.
- Verify the homepage navigation, FAQ, mobile layout, and service-specific quote draft flow in a browser. The archived HomeLink concept also has an inline form that pre-fills the draft dialog.
