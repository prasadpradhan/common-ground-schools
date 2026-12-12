# edudesk

School services built on the Common Ground learning platform: visual, self-paced lessons for students,
plus teacher, parent, principal and group-of-schools views.

First prospect: Narayana School, Badlapur (meeting 12 Dec 2026), with a possible rollout to the group's
other schools after a successful pilot.

- `docs/` - the live demo, served by GitHub Pages. Plain HTML, CSS and JavaScript with no build step and no
  server. It also works when opened straight from the folder.
- `docs/data/topic.js` - content edition `math.linear.systems.cbse10.original` 0.6.0 (draft, not yet reviewed),
  copied unchanged from Learning Platform v0.6.0-dev9 and wrapped as `window.TOPIC`.
- `private/` - meeting notes and proposals. Not committed (the repo is public for Pages).

## Run locally

```
python -m http.server 8780 --directory docs
```

Then open http://localhost:8780.

## Rules

- Sample data only. No real student data goes into this demo.
- The lesson content is an original draft. It has not been reviewed by a subject expert, so it is a demo,
  not a product.
- No prices on the site. Quotes come after a call and a pilot.
