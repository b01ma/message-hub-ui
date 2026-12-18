import { useEffect, useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Search,
  Paperclip,
} from "lucide-react";
import "./hub.css";

type Summary = {
  id: string;
  channel: string;
  subject: string;
  snippet: string;
  date: string;
  sender: { name: string; address: string };
  unread: boolean;
};
type Detail = Summary & {
  body: string;
  attachments: string[];
  truncated: boolean;
};
type Channels = { demo: boolean; channels: { id: string; kind: string }[] };
type Page = { messages: Summary[]; next: number | null; unavailable: string[] };
const size = 20;
async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  const res = await fetch("/api/v1/" + path, {
    mode: "same-origin",
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    headers: { "X-Hub-UI": "1" },
    signal,
  });
  if (!res.ok || !res.headers.get("content-type")?.includes("application/json"))
    throw Error();
  return res.json();
}
function sender(m: Summary) {
  return m.sender.name || m.sender.address || "Unknown sender";
}
export function Hub({ menu }: { menu: ReactNode }) {
  const [info, setInfo] = useState<Channels>();
  const [page, setPage] = useState<Page>();
  const [offset, setOffset] = useState(0);
  const [channel, setChannel] = useState("");
  const [query, search] = useState("");
  const [id, select] = useState("");
  const [message, show] = useState<Detail>();
  const [retry, refresh] = useState(0);
  const [offline, fail] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    let active = true;
    setPage(undefined);
    fail(false);
    setInfo(undefined);
    select("");
    async function load() {
      const data = await get<Channels>("channels", controller.signal);
      const params = new URLSearchParams({
        offset: String(offset),
        limit: String(size),
      });
      if (channel) params.set("channel", channel);
      const result = await get<Page>("messages?" + params, controller.signal);
      if (active) {
        setInfo(data);
        setPage(result);
      }
    }
    load()
      .catch(() => {
        if (active) fail(true);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [offset, channel, retry]);
  useEffect(() => {
    setError(false);
    show(undefined);
    if (!id) return;
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    get<Detail>("message?id=" + encodeURIComponent(id), controller.signal)
      .then((m) => {
        if (m.id !== id) throw Error();
        if (active) show(m);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [id]);
  const rows = page?.messages.filter((m) =>
    [sender(m), m.subject, m.snippet]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  function reset() {
    setOffset(0);
    setChannel("");
    search("");
    refresh((v) => v + 1);
  }
  return (
    <section className={"workspace hubview live " + (id ? "reading" : "")}>
      <header>
        {menu}Hub inbox{" "}
        <span className="demo">{info?.demo ? "Demo API" : "Read only"}</span>
        <button aria-label="Refresh inbox" onClick={reset}>
          <RefreshCw />
        </button>
      </header>
      {offline ? (
        <div className="empty" role="alert">
          Hub unavailable. Check your connection or access.
          <button className="primary" onClick={reset}>
            Retry
          </button>
        </div>
      ) : !page || !info ? (
        <p className="empty">Connecting to Message Hub…</p>
      ) : (
        <div className="connected">
          <section className="list">
            <div className="controls">
              <div>
                <ShieldCheck />
                {info.demo
                  ? "Simulated data · Read only"
                  : "Owner API · Read only"}
              </div>
              <select
                aria-label="Channel"
                value={channel}
                onChange={(e) => {
                  setChannel(e.target.value);
                  setOffset(0);
                  search("");
                }}
              >
                <option value="">All channels</option>
                {info.channels.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id}
                  </option>
                ))}
              </select>
              <div className="search">
                <Search />
                <input
                  type="search"
                  aria-label="Filter this page"
                  placeholder="Filter this page"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
              </div>
              {page.unavailable.length > 0 && (
                <p role="alert">Unavailable: {page.unavailable.join(", ")}</p>
              )}
            </div>
            <div className="rows">
              {rows?.map((m) => (
                <button
                  className={
                    "row " +
                    (id === m.id ? "current " : "") +
                    (m.unread ? "bold" : "")
                  }
                  key={m.id}
                  onClick={() => select(m.id)}
                >
                  <div>
                    <div className="line">
                      <b>{sender(m)}</b>
                      <time>{new Date(m.date).toLocaleDateString()}</time>
                    </div>
                    <div className="subject">{m.subject || "No subject"}</div>
                    <div className="snippet">{m.snippet}</div>
                    <div className="meta">{m.channel}</div>
                  </div>
                </button>
              ))}
              {!rows?.length && <p className="empty">No matching messages</p>}
            </div>
            <div className="paging">
              <button
                aria-label="Previous page"
                disabled={!offset}
                onClick={() => {
                  search("");
                  setOffset(offset - size);
                }}
              >
                <ChevronLeft />
              </button>
              Page {1 + offset / size}
              <button
                aria-label="Next page"
                disabled={page.next === null}
                onClick={() => {
                  search("");
                  setOffset(page.next!);
                }}
              >
                <ChevronRight />
              </button>
            </div>
          </section>
          <section className="reader">
            <div className="scroll" key={id}>
              <article>
                {id && (
                  <button className="return" onClick={() => select("")}>
                    <ChevronLeft />
                    Back to messages
                  </button>
                )}
                {!id ? (
                  <p>Select a message to read</p>
                ) : error ? (
                  <p role="alert">
                    Message unavailable. Go back and try again.
                  </p>
                ) : message?.id === id ? (
                  <>
                    <h1>{message.subject || "No subject"}</h1>
                    <b>{sender(message)}</b>
                    <p>
                      {message.channel} ·{" "}
                      {new Date(message.date).toLocaleString()}
                    </p>
                    <p dir="auto">{message.body}</p>
                    {message.truncated && (
                      <small>Message shortened by the hub</small>
                    )}
                    {message.attachments.map((file, i) => (
                      <div className="box" key={i}>
                        <Paperclip />
                        {file}
                      </div>
                    ))}
                  </>
                ) : (
                  <p>Loading message…</p>
                )}
              </article>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
