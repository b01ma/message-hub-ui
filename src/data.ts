export const channels = ["Gmail", "Telegram", "WhatsApp", "PEC"] as const;
export type Channel = (typeof channels)[number];
export type Message = {
  name: string;
  channel: Channel;
  time: string;
  subject: string;
  body: string;
  color: string;
  unread?: boolean;
  starred?: boolean;
  archived?: boolean;
  attachment?: string;
  draft?: string;
};
export const seed: Message[] = [
  {
    name: "Elena Rossi",
    channel: "Gmail",
    time: "10:42",
    color: "#f7d7bf",
    subject: "Lake Como retreat · Final itinerary",
    body: "Hi Alex,\n\nThe final itinerary for our team retreat at Lake Como is ready. We’ve booked the villa in Varenna and confirmed the boat transfer for Friday afternoon.\n\nCould you check the arrival times and let me know if the schedule works for you by Thursday?",
    attachment: "Lake Como · Weekend plan",
    starred: true,
  },
  {
    name: "Marco Bianchi",
    channel: "Telegram",
    time: "10:18",
    color: "#c5e2fa",
    subject: "Design review",
    body: "Can we move the design review to 3 PM? I’d like to show the revised floor plans before we meet with the client.",
    unread: true,
  },
  {
    name: "Sofia Moretti",
    channel: "WhatsApp",
    time: "09:55",
    color: "#d6e8c8",
    subject: "Dinner tonight",
    body: "I booked a table for six at Osteria Verde. See you at 8 by the terrace entrance!",
    unread: true,
  },
  {
    name: "Studio Ferri",
    channel: "PEC",
    time: "09:12",
    color: "#dfd6f8",
    subject: "Signed agreement received",
    body: "We confirm receipt of the signed agreement. The original will be available for collection on Monday.",
    unread: true,
  },
  {
    name: "James Wilson",
    channel: "Gmail",
    time: "08:40",
    color: "#cce8e5",
    subject: "Quarterly planning notes",
    body: "Here are the priorities for next quarter. Let’s focus on customer interviews and the new onboarding flow.",
    starred: true,
  },
  {
    name: "Luca Conti",
    channel: "WhatsApp",
    time: "Yesterday",
    color: "#f8e3b6",
    subject: "Cycling group",
    body: "The lakeside road is open again. Meet at the station at 9 on Sunday?",
    unread: true,
  },
  {
    name: "Maya Chen",
    channel: "Telegram",
    time: "Yesterday",
    color: "#f4d3df",
    subject: "Launch checklist",
    body: "Everything is ready for the preview. I’ll share the final checklist after lunch.",
  },
  {
    name: "Olivia Grant",
    channel: "Gmail",
    time: "Mon",
    color: "#c4e1f7",
    subject: "Studio visit",
    body: "Thank you for visiting our studio last week. We look forward to working together.",
    archived: true,
  },
];
export const itinerary = [
  "Friday · 15:30 — Boat from Bellagio",
  "Friday · 16:00 — Villa check-in",
  "Saturday · 10:00 — Team workshop",
  "Sunday · 11:00 — Departure",
];
