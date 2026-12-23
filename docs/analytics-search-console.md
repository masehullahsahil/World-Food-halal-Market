# Analytics and Search Console

Every page loads GA4 (`G-ZPPYXEC9VF`) and carries the Search Console
verification tag.

`assets/js/main.js` also sends one event per tap:

| Event | When |
|---|---|
| `call_click` | a phone link is tapped |
| `directions_click` | a Google Maps directions link is tapped |
| `whatsapp_click` | a "Join on WhatsApp" button is tapped |

GA4 adds the page to each event by itself. To count them as results, open
GA4 > Admin > Events once they have started arriving and mark each one as a key
event. A tap on a phone link is not proof that a call was made.
