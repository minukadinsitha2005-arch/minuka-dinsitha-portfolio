import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { GithubIcon } from "@/components/ui/github-icon";
import type { ContactChannel } from "@/types/contact";

function PlatformMark({ platform }: Pick<ContactChannel, "platform">) {
  if (platform === "email") return <Mail size={22} strokeWidth={1.4} />;
  if (platform === "whatsapp") return <MessageCircle size={22} strokeWidth={1.4} />;
  if (platform === "github") return <GithubIcon size={22} strokeWidth={1.4} />;
  // Lucide no longer includes these brand glyphs; simple text marks avoid a new dependency.
  return <span className="contact-brand-mark">{{ linkedin: "in", instagram: "IG", facebook: "f" }[platform]}</span>;
}

export function ContactCard({ channel }: { channel: ContactChannel }) {
  const external = channel.platform !== "email";
  return (
    <a
      className="contact-card"
      href={channel.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={`${channel.name}: ${channel.detail}${external ? " (opens in a new tab)" : " (opens your email app)"}`}
    >
      <div className="contact-card-top">
        <span className="contact-platform-mark" aria-hidden="true"><PlatformMark platform={channel.platform} /></span>
        <ArrowUpRight className="contact-card-arrow" aria-hidden="true" size={19} strokeWidth={1.4} />
      </div>
      <h3>{channel.name}</h3>
      <p>{channel.detail}</p>
    </a>
  );
}
