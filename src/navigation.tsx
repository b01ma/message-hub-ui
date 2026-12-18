import {
  Server,
  LayoutDashboard,
  Users,
  Shield,
  Inbox,
  Star,
  Archive,
  SquarePen,
  Bot,
  ShieldCheck,
  Mail,
  MessageCircle,
  Send,
  LockKeyhole,
} from "lucide-react";
import type { Message } from "./data";
export const icons = {
  "Hub inbox": Server,
  Dashboard: LayoutDashboard,
  Contacts: Users,
  "Security Centre": Shield,
  Inbox,
  Starred: Star,
  Drafts: SquarePen,
  Archive,
  Agents: Bot,
  Approvals: ShieldCheck,
  Gmail: Mail,
  WhatsApp: MessageCircle,
  Telegram: Send,
  PEC: LockKeyhole,
};
export type Page = keyof typeof icons;
export const colors = {
  Gmail: "#cb5147",
  Telegram: "#288ac3",
  WhatsApp: "#26996a",
  PEC: "#8562c6",
};
export function Avatar({ m }: { m: Message }) {
  const Icon = icons[m.channel];
  return (
    <span className="avatar" style={{ background: m.color }}>
      {m.name
        .split(" ")
        .map((x) => x[0])
        .join("")}
      <i style={{ background: colors[m.channel] }}>
        <Icon size={11} />
      </i>
    </span>
  );
}
