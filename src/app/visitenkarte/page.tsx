import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BookingChooser from "@/components/visitenkarte/BookingChooser";
import SaveContactButton from "@/components/visitenkarte/SaveContactButton";
import {
  EMAIL,
  LOCATION,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/components/visitenkarte/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Leon Wenke — LYNIQ",
  description:
    "Leon Wenke, Gründer von LYNIQ — im Austausch mit Unternehmen aus Ostfriesland.",
  path: "/visitenkarte",
  absoluteTitle: true,
  robots: { index: false, follow: false },
});

const PROFILE_IMAGE_SRC = "/images/leon-wenke.jpg";

const FONT = "var(--font-body), DM Sans, system-ui, sans-serif";

const colors = {
  card: "#0B1220",
  name: "#FFFFFF",
  body: "#C7CEDB",
  muted: "#6B7690",
  secondary: "#8A96AC",
  accent: "#B7C9A8",
  divider: "rgba(255,255,255,0.12)",
} as const;

const contacts = [
  {
    icon: Mail,
    text: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
  {
    icon: Phone,
    text: PHONE_DISPLAY,
    href: PHONE_HREF,
    external: false,
  },
  {
    icon: MessageCircle,
    text: "WhatsApp",
    href: WHATSAPP_HREF,
    external: true,
  },
  {
    icon: MapPin,
    text: LOCATION,
    href: null,
    external: false,
  },
] as const;

function ProfilePhoto() {
  return (
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.12)",
        overflow: "hidden",
        marginBottom: "1.1rem",
        background:
          "linear-gradient(145deg, rgba(183,201,168,0.15), rgba(255,255,255,0.06))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
        <Image
          src={PROFILE_IMAGE_SRC}
          alt="Leon Wenke"
          width={128}
          height={128}
          priority
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
    </div>
  );
}

function ContactRow({
  icon: Icon,
  text,
  href,
  external,
}: (typeof contacts)[number]) {
  const inner = (
    <>
      <Icon
        size={17}
        strokeWidth={1.6}
        color={colors.muted}
        aria-hidden
        style={{ flexShrink: 0 }}
      />
      <span>{text}</span>
    </>
  );

  const rowStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: colors.body,
    fontSize: 14,
    textDecoration: "none",
    transition: "color 0.2s ease",
  };

  if (href) {
    return (
      <a
        className="vcard-link"
        href={href}
        style={rowStyle}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return <div style={rowStyle}>{inner}</div>;
}

function Divider({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        borderTop: `0.5px solid ${colors.divider}`,
        paddingTop: "1.25rem",
        marginBottom: children ? "1.25rem" : 0,
      }}
    >
      {children}
    </div>
  );
}

export default function VisitenkartePage() {
  return (
    <main
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        background: "#060d18",
      }}
    >
      <article
        style={{
          width: "100%",
          maxWidth: 420,
          background: colors.card,
          borderRadius: 16,
          padding: "2.25rem 1.75rem",
          color: "#E7ECF3",
          fontFamily: FONT,
        }}
      >
        <header>
          <ProfilePhoto />
          <h1
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: colors.name,
              margin: "0 0 4px",
              letterSpacing: "-0.01em",
            }}
          >
            Leon Wenke
          </h1>
          <p
            style={{
              fontSize: 13,
              color: colors.secondary,
              margin: "0 0 1.25rem",
              letterSpacing: "0.02em",
            }}
          >
            {"// Gründer · LYNIQ"}
          </p>
          <p
            style={{
              fontSize: 17,
              fontWeight: 500,
              color: colors.accent,
              lineHeight: 1.5,
              margin: "0 0 1.5rem",
            }}
          >
            Wir hören zu, bevor wir bauen
          </p>
        </header>

        <Divider>
          <h2
            style={{
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: colors.muted,
              margin: "0 0 10px",
            }}
          >
            {"// Woran ich gerade arbeite"}
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              color: colors.body,
              margin: "0 0 12px",
            }}
          >
            LYNIQ ist ein AI Venture Studio aus Ostfriesland. Statt eine Idee zu
            entwickeln und dann einen Markt dafür zu suchen, drehen wir die
            Reihenfolge um: erst verstehen, wo Betriebe im Alltag wirklich Zeit
            oder Geld verlieren — erst danach, ob und was wir bauen.
          </p>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              color: colors.body,
              margin: "0 0 12px",
            }}
          >
            Aktuell im Austausch mit Handwerksbetrieben, Pflegediensten und
            Speditionen in Ostfriesland — je nach Branche mit leicht
            unterschiedlichem Fokus.
          </p>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              color: colors.accent,
              margin: 0,
            }}
          >
            Kein Angebot, kein Verkauf — nur das Gespräch.
          </p>
        </Divider>

        <BookingChooser />

        <Divider>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {contacts.map((item) => (
              <li key={item.text}>
                <ContactRow {...item} />
              </li>
            ))}
          </ul>
        </Divider>

        <SaveContactButton />
      </article>
    </main>
  );
}
