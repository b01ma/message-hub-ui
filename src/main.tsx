import { Hub } from "./Hub";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  Inbox,
  Star,
  Archive,
  Search,
  ChevronLeft,
  ChevronRight,
  Mail,
  MailOpen,
  Paperclip,
  Reply,
  Bot,
  Layers,
  Menu,
  X,
  FileText,
  Check,
  ChevronDown,
} from "lucide-react";
import { seed, channels, itinerary, type Message } from "./data";
import { Lake } from "./Lake";
import "./style.css";
import "./phase2.css";
import { Overview, Thread, initialEvents } from "./Overview";
import { historyByContact } from "./data";

import { icons, Avatar, colors, type Page } from "./navigation";
function App() {
  const [messages, set] = useState(seed);
  const [page, go] = useState<Page>(
    location.hash === "#hub" ? "Hub inbox" : "Dashboard",
  );
  const [events, log] = useState(initialEvents);
  const [dark, setDark] = useState(
    () => localStorage.getItem("hub-theme") === "dark",
  );
  const [from, setFrom] = useState<Page | null>(null);
  function record(title: string, detail: string) {
    log((list) => [
      {
        title,
        detail,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      ...list,
    ]);
  }
  function togglePause() {
    record(
      paused ? "Agents resumed" : "Agents paused",
      "Owner · Demo workspace",
    );
    pause(!paused);
  }
  function review(value: string) {
    record(value || "Review reset", "Claude · Telegram proposal");
    decide(value);
  }
  function read(i: number) {
    change(messages[i].archived ? "Archive" : "Inbox");
    setFrom(page);
    open(i);
  }
  const [query, search] = useState("");
  const [filter, unread] = useState(false);
  const [id, select] = useState(0);
  const [drawer, menu] = useState(false);
  const [detail, show] = useState(false);
  const [reply, edit] = useState(false);
  const [preview, expand] = useState(false);
  const [decision, decide] = useState("");
  const [paused, pause] = useState(false);
  const [draft, write] = useState("");
  const m = messages[id];
  function match(x: Message, p: Page) {
    if (p === "Archive") return x.archived;
    if (p === "Starred") return x.starred;
    if (p === "Drafts") return x.draft;
    return !x.archived && (p === "Inbox" || x.channel === p);
  }
  function visible(x: Message, p = page, q = query, u = filter) {
    return (
      match(x, p) &&
      (!u || x.unread) &&
      [
        x.name,
        x.subject,
        x.body,
        x.channel,
        x.draft,
        ...historyByContact[x.name].flatMap((t) => [t.text, t.channel]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase())
    );
  }
  const rows = messages.map((_, i) => i).filter((i) => visible(messages[i]));
  const idx = rows.indexOf(id);
  function change(p: Page, q = "", u = false) {
    setFrom(null);
    go(p);
    search(q);
    unread(u);
    show(false);
    menu(false);
    edit(false);
    expand(false);
    select(messages.findIndex((x) => visible(x, p, q, u)));
  }
  function update(patch: Partial<Message>) {
    const next = messages.map((x, i) => (i === id ? { ...x, ...patch } : x));
    set(next);
    if (!visible(next[id])) {
      select(rows.find((i) => i !== id) ?? -1);
      show(false);
      edit(false);
      expand(false);
    }
  }
  function open(i: number) {
    select(i);
    show(true);
    edit(false);
    expand(false);
    if (!filter)
      set((old) => old.map((x, j) => (i === j ? { ...x, unread: false } : x)));
  }
  function nav(p: Page) {
    const Icon = icons[p];
    const count =
      p === "Approvals"
        ? Number(!decision)
        : p === "Drafts"
          ? messages.filter((x) => x.draft).length
          : messages.filter((x) => match(x, p) && x.unread).length;
    return (
      <button
        key={p}
        className={page === p ? "active" : ""}
        onClick={() => change(p)}
      >
        <Icon color={colors[p as Message["channel"]]} />
        {p}
        {!!count && <small>{count}</small>}
      </button>
    );
  }
  const toggle = (
    <button className="mobile" aria-label="Menu" onClick={() => menu(true)}>
      <Menu />
    </button>
  );
  return (
    <main className={(detail ? "opened " : "") + (dark ? "dark" : "")}>
      {drawer && (
        <button
          className="veil"
          aria-label="Close menu"
          onClick={() => menu(false)}
        />
      )}
      <aside className={drawer ? "drawer" : ""}>
        <header>
          <b className="logo">
            <Layers />
          </b>
          Message Hub
          <button
            className="mobile"
            aria-label="Close"
            onClick={() => menu(false)}
          >
            <X />
          </button>
        </header>
        <nav>
          {nav("Hub inbox")}
          <h4>Simulation</h4>
          {nav("Dashboard")}
          {nav("Inbox")}
          {nav("Contacts")}
          {nav("Starred")}
          {nav("Drafts")}
          {nav("Archive")}
          <h4>Channels</h4>
          {channels.map(nav)}
          <h4>Workspace</h4>
          {nav("Agents")}
          {nav("Approvals")}
          {nav("Security Centre")}
        </nav>
        <button
          className="theme"
          onClick={() => {
            localStorage.setItem("hub-theme", dark ? "light" : "dark");
            setDark(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
          {dark ? "Light mode" : "Dark mode"}
        </button>
        <footer>
          <b>AM</b>
          <div>
            Alex Morgan<small>Demo workspace</small>
          </div>
        </footer>
      </aside>
      {page === "Hub inbox" ? (
        <Hub menu={toggle} />
      ) : page === "Dashboard" ||
        page === "Contacts" ||
        page === "Security Centre" ? (
        <section className="workspace hubview" key={page}>
          <header>
            {toggle}
            {page}
            <span className="demo">Demo</span>
          </header>
          <Overview
            page={page}
            messages={messages}
            change={change}
            read={read}
            decision={decision}
            paused={paused}
            onPause={togglePause}
            events={events}
          />
        </section>
      ) : page === "Agents" || page === "Approvals" ? (
        <section className="workspace">
          <header>
            {toggle}
            {page}
          </header>
          <article>
            <label>Simulation only</label>
            {page === "Agents" ? (
              <>
                <h1>Agent access</h1>
                <p>Simulated permissions for this session.</p>
                {["Claude · Gmail and Telegram", "Codex · No channels"].map(
                  (x, i) => (
                    <div className="box" key={x}>
                      <Bot />
                      {x}
                      <strong>{paused || i ? "Blocked" : "Read only"}</strong>
                    </div>
                  ),
                )}
                <button className="primary" onClick={togglePause}>
                  {paused ? "Resume demo agents" : "Pause demo agents"}
                </button>
              </>
            ) : (
              <>
                <h1>Review proposed reply</h1>
                <p>Claude · Telegram · Marco Bianchi</p>
                <div className="box">
                  3 PM works for me. Please bring the revised floor plans.
                </div>
                <p>
                  No messages will be sent. Real approvals will require
                  independent authentication.
                </p>
                {decision ? (
                  <p>
                    {decision} in simulation.{" "}
                    <button onClick={() => review("")}>Reset</button>
                  </p>
                ) : (
                  <div className="actions">
                    <button onClick={() => review("Rejected")}>Reject</button>
                    <button
                      disabled={paused}
                      className="primary"
                      onClick={() => review("Approved")}
                    >
                      {paused ? "Agents paused" : "Simulate approval"}
                    </button>
                  </div>
                )}
              </>
            )}
          </article>
        </section>
      ) : (
        <>
          <section className="list">
            <header>
              {toggle}
              {page}
              <span className="demo">Demo</span>
            </header>
            <div className="tools">
              <div className="search">
                <Search />
                <input
                  type="search"
                  aria-label="Search messages"
                  value={query}
                  placeholder="Search messages"
                  onChange={(e) => change(page, e.target.value, filter)}
                />
              </div>
              <div className="tabs">
                {["All", "Unread"].map((x, i) => (
                  <button
                    key={x}
                    onClick={() => change(page, query, !!i)}
                    className={filter === !!i ? "selected" : ""}
                  >
                    {x}
                  </button>
                ))}
                <small>{rows.length} messages</small>
              </div>
            </div>
            <div className="rows">
              {rows.map((i) => {
                const x = messages[i];
                return (
                  <button
                    key={i}
                    className={
                      "row " +
                      (id === i ? "current " : "") +
                      (x.unread ? "bold" : "")
                    }
                    onClick={() => open(i)}
                  >
                    <Avatar m={x} />
                    <div>
                      <div className="line">
                        {x.name}
                        <time>{x.time}</time>
                      </div>
                      <div className="subject">{x.subject}</div>
                      <div className="snippet">{x.draft || x.body}</div>
                      <div className="meta">
                        {x.channel}
                        {x.attachment && <Paperclip />}
                        {x.starred && <Star className="gold" />}
                      </div>
                    </div>
                  </button>
                );
              })}
              {!rows.length && <p className="empty">No matching messages</p>}
            </div>
          </section>
          <section className="reader">
            {m ? (
              <>
                <div className="bar">
                  <button
                    className="mobile"
                    aria-label="Back"
                    onClick={() => (from ? change(from) : show(false))}
                  >
                    <ChevronLeft />
                    {from || page}
                  </button>
                  <button
                    title={m.archived ? "Restore to inbox" : "Archive message"}
                    onClick={() => update({ archived: !m.archived })}
                  >
                    {m.archived ? <Inbox /> : <Archive />}
                  </button>
                  <button
                    title={m.unread ? "Mark read" : "Mark unread"}
                    onClick={() => update({ unread: !m.unread })}
                  >
                    {m.unread ? <MailOpen /> : <Mail />}
                  </button>
                  <button
                    title="Toggle star"
                    onClick={() => update({ starred: !m.starred })}
                  >
                    <Star className={m.starred ? "gold" : ""} />
                  </button>
                  <span>
                    {idx + 1} of {rows.length}
                  </span>
                  <button
                    title="Previous"
                    disabled={idx <= 0}
                    onClick={() => open(rows[idx - 1])}
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    title="Next"
                    disabled={idx === rows.length - 1}
                    onClick={() => open(rows[idx + 1])}
                  >
                    <ChevronRight />
                  </button>
                </div>
                <div className="scroll" key={id}>
                  <article>
                    {from && (
                      <button className="origin" onClick={() => change(from)}>
                        <ChevronLeft />
                        {from}
                      </button>
                    )}
                    <h1>{m.subject}</h1>
                    <Thread m={m} />
                    <div className="from">
                      <Avatar m={m} />
                      <div>
                        {m.name}
                        <small>To me · {m.channel}</small>
                      </div>
                      <time>{m.time}</time>
                    </div>
                    <p>{m.body}</p>
                    {m.attachment && (
                      <>
                        <button
                          className="lake"
                          onClick={() => expand(!preview)}
                          aria-expanded={preview}
                        >
                          <Lake />
                          <span>
                            <FileText />
                            {m.attachment}
                            <ChevronDown />
                          </span>
                        </button>
                        {preview && (
                          <div className="plan">
                            {itinerary.map((x) => (
                              <p key={x}>{x}</p>
                            ))}
                          </div>
                        )}
                        <p>
                          Thanks,
                          <br />
                          Elena
                        </p>
                      </>
                    )}
                    {reply ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          update({ draft: draft.trim() });
                          edit(false);
                        }}
                      >
                        <textarea
                          autoFocus
                          aria-label="Reply"
                          placeholder="Write a local draft…"
                          value={draft}
                          onChange={(e) => write(e.target.value)}
                        />
                        <div className="actions">
                          <button type="button" onClick={() => edit(false)}>
                            Cancel
                          </button>
                          <button className="primary">
                            <Check />
                            Save draft
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <button
                          className="primary"
                          onClick={() => {
                            write(m.draft || "");
                            edit(true);
                          }}
                        >
                          <Reply />
                          {m.draft ? "Edit draft" : "Reply"}
                        </button>
                        {m.draft && <p>Draft · {m.draft}</p>}
                      </>
                    )}
                  </article>
                </div>
              </>
            ) : (
              <p className="empty">Select a message to read</p>
            )}
          </section>
        </>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
