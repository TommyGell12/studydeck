# StudyDeck learning log

## Halfway check-in — December 4, 2026

**What I built (M1–M3):**
I created a plan to create the study deck, then built the backend with /health and /api/cards callouts that are in swagger, and then built a frontend UI with React that calls the backend.

**What tripped me up:**
The biggest thing that tripped me up was having all the terminals open doing different things. Remembering that my backend needs to run for my frontend to be able to access it to display properly.

**What I understand now that I didn't before:**
I now understand what CORS is and how it works in the backend. CORS is enforced by the browser. The backend only sends the `access-control-allow-origin` header saying which sites may read its responses, and it doesn't stop curl or scripts.

**Next:**
M4 — containerize the API and UI with Docker.