# Message Hub UI

Local React + TypeScript prototype for Mac and iPhone. All people, conversations and permissions are fictional. Reloading restores the demo. No provider login, persistence, backend requests or sending.

Use Node 22.14+ and run `npm ci`, then `npm run dev`. Open the localhost URL printed by Vite. Use a narrow browser window for the phone layout. Run `npm run build` to type-check and bundle.

Try searching for Varenna, opening the itinerary, saving a draft, filtering unread conversations and pausing agents before reviewing an approval. On iPhone use the menu for folders and the back arrow to return to the list.

[Roadmap](ROADMAP.md)

## Browser checks

With Google Chrome installed, run `npm run dev -- --port 5182 --strictPort` and then `npm test` in another terminal. Screenshots are written to test-results/.
