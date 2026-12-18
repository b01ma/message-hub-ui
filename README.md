# Message Hub UI

Local React + TypeScript prototype for Mac and iPhone. All people, conversations and permissions are fictional. Reloading resets the demo except for the light or dark preference in local storage. No provider login, message persistence, backend requests or sending.

Use Node 22.14+ and run `npm ci`, then `npm run dev`. Open the localhost URL printed by Vite. Use a narrow browser window for the phone layout. Run `npm run build` to type-check and bundle.

Start on Dashboard. Open Contacts to find a person and expand View history in their conversation. Security Centre tracks simulated agent pauses and approval decisions. The appearance switch lives below the navigation.

Try searching for Varenna, opening the itinerary, saving a draft, filtering unread conversations and pausing agents before reviewing an approval. On iPhone use the menu for folders and the back arrow to return to the list.

[Roadmap](ROADMAP.md)

## Browser checks

With Google Chrome installed, run `npm run dev -- --port 5182 --strictPort` and then `npm test` in another terminal. Screenshots are written to test-results/.

## Phase 3 · Backend inbox

Build with `npm run build`. From the backend source checkout run
`uv run python -m message_hub.owner_api --demo --dist ../message-hub-ui/dist`.
Open http://127.0.0.1:8787/#hub on the Mac. Run `node hub-smoke.mjs` here while the demo runs.
This uses the Python backend's fictional messages. Vite on port 5182 alone has no API.
The Hub inbox fetches only from its own origin. All other screens remain simulations.
The local filter searches the current page. No browser storage is used for messages.
A phone cannot reach the Mac through this loopback address. Private pairing is pending.
