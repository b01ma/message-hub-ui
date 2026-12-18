import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Inbox,
  ShieldCheck,
  SquarePen,
  LockKeyhole,
  Search,
  ShieldAlert,
  Bot,
  Users,
  MessagesSquare,
} from "lucide-react";
import { channels, historyByContact, type Message } from "./data";
import { Avatar, colors, type Page } from "./navigation";

export function Thread({ m }: { m: Message }) {
  const turns = historyByContact[m.name] ?? [];
  return (
    <details className="thread">
      <summary>
        <MessagesSquare />
        {turns.length + 1} messages · View history <ChevronRight />
      </summary>
      {turns.map((t) => (
        <div key={t.time} className={t.fromMe ? "mine" : "theirs"}>
          <small>
            {t.fromMe ? "You" : m.name} · {t.channel} · {t.time}
          </small>
          <p>{t.text}</p>
        </div>
      ))}
    </details>
  );
}
export type EventItem = {
  title: string;
  detail: string;
  time: string;
  blocked?: boolean;
};
export const initialEvents: EventItem[] = [
  {
    title: "Channel access denied",
    detail: "Codex · PEC is outside its permissions",
    time: "10:35",
    blocked: true,
  },
  {
    title: "Sensitive text hidden",
    detail: "Gmail · A verification code was masked",
    time: "10:22",
    blocked: true,
  },
  {
    title: "Reply requested",
    detail: "Claude · Telegram · Waiting for review",
    time: "10:18",
  },
  { title: "Demo session started", detail: "Alex Morgan · Mac", time: "08:30" },
];
type Props = {
  page: Page;
  messages: Message[];
  change: (p: Page, q?: string, u?: boolean) => void;
  read: (i: number) => void;
  decision: string;
  paused: boolean;
  onPause: () => void;
  events: EventItem[];
};
export function Overview({
  page,
  messages,
  change,
  read,
  decision,
  paused,
  onPause,
  events,
}: Props) {
  const [term, setTerm] = useState("");
  const [onlyBlocked, filter] = useState(false);
  const inbox = messages.filter((m) => !m.archived);
  const unread = inbox.filter((m) => m.unread);
  const drafts = messages.filter((m) => m.draft);
  function person(m: Message, contact = false) {
    const via = [
      ...new Set([
        m.channel,
        ...historyByContact[m.name].map((t) => t.channel),
      ]),
    ];
    return (
      <button
        className="person"
        key={m.name}
        onClick={() => read(messages.indexOf(m))}
      >
        <Avatar m={m} />
        <div>
          <b>{m.name}</b>
          <small>{contact ? via.join(" · ") : m.subject}</small>
        </div>
        {m.unread && <i aria-label="Unread" />}
        {!contact && <time>{m.time}</time>}
        <ChevronRight />
      </button>
    );
  }
  if (page === "Contacts") {
    const people = messages
      .filter((m) =>
        [m.name, m.channel, ...historyByContact[m.name].map((t) => t.channel)]
          .join(" ")
          .toLowerCase()
          .includes(term.trim().toLowerCase()),
      )
      .sort((a, b) => a.name.localeCompare(b.name));
    return (
      <div className="overview directory">
        <div className="search">
          <Search />
          <input
            type="search"
            placeholder="Find a person or channel"
            aria-label="Find contacts"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </div>
        <div className="panel">
          <h2>
            <Users /> {people.length} contacts
          </h2>
          {people.map((m) => person(m, true))}
          {!people.length && <p>No contacts found.</p>}
        </div>
      </div>
    );
  }
  if (page === "Security Centre")
    return (
      <div className="overview directory">
        <div className="panel">
          <h2>
            <Bot />
            Agent access
          </h2>
          <p>
            {paused
              ? "All demo agents are paused."
              : "Claude can read Gmail and Telegram. Codex has no access."}
          </p>
          <div className="actions">
            <button onClick={() => change("Agents")}>Permissions</button>
            <button className="primary" onClick={onPause}>
              {paused ? "Resume agents" : "Pause agents"}
            </button>
          </div>
        </div>
        <div className="panel">
          <h2>Activity log</h2>
          <div className="tabs">
            <button
              className={!onlyBlocked ? "selected" : ""}
              onClick={() => filter(false)}
            >
              All activity
            </button>
            <button
              className={onlyBlocked ? "selected" : ""}
              onClick={() => filter(true)}
            >
              Blocked & masked
            </button>
          </div>
          {events
            .filter((e) => !onlyBlocked || e.blocked)
            .map((e, i) => (
              <div className="event" key={i}>
                {e.blocked ? <ShieldAlert color="#cf8738" /> : <ShieldCheck />}
                <div>
                  <b>{e.title}</b>
                  <small>{e.detail}</small>
                </div>
                <time>{e.time}</time>
              </div>
            ))}
        </div>
      </div>
    );
  let start = 0;
  const gradient = channels
    .map((c) => {
      const a = start;
      start +=
        (inbox.filter((m) => m.channel === c).length /
          Math.max(1, inbox.length)) *
        100;
      return colors[c] + " " + a + "% " + start + "%";
    })
    .join(",");
  return (
    <div className="overview">
      <h1>Welcome back, Alex</h1>
      <div className="stats">
        <button onClick={() => change("Inbox", "", true)}>
          <Inbox />
          Unread<b>{unread.length}</b>
        </button>
        <button onClick={() => change("Drafts")}>
          <SquarePen />
          Drafts<b>{drafts.length}</b>
        </button>
        <button onClick={() => change("Approvals")}>
          <ShieldCheck />
          Pending approvals<b>{decision ? 0 : 1}</b>
        </button>
      </div>
      <div className="dashgrid">
        <div className="panel recent">
          <h2>
            Recent conversations
            <button onClick={() => change("Inbox")}>
              Inbox <ArrowUpRight />
            </button>
          </h2>
          {inbox.slice(0, 6).map((m) => person(m))}
          {!inbox.length && <p>Inbox clear</p>}
        </div>
        <div className="sidepanels">
          <div className="panel">
            <h2>Inbox by channel</h2>
            <div className="distribution">
              <div
                className="donut"
                style={{
                  background: inbox.length
                    ? "conic-gradient(" + gradient + ")"
                    : "var(--line)",
                }}
              >
                <div>
                  {inbox.length}
                  <small>Total</small>
                </div>
              </div>
              <div>
                {channels.map((c) => (
                  <button key={c} onClick={() => change(c)}>
                    <i style={{ background: colors[c] }} />
                    {c}
                    <b>{inbox.filter((m) => m.channel === c).length}</b>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="panel">
            <h2>
              <LockKeyhole />
              Security Centre
            </h2>
            <p>
              {paused ? "Agents paused" : "1 agent with read access"} ·{" "}
              {events.filter((e) => e.blocked).length} protections
            </p>
            <button className="link" onClick={() => change("Security Centre")}>
              Review activity <ArrowUpRight />
            </button>
          </div>
          {!decision && (
            <div className="panel">
              <h2>Awaiting approval</h2>
              <p>Claude · Reply to Marco on Telegram</p>
              <button className="link" onClick={() => change("Approvals")}>
                Review reply <ArrowUpRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
