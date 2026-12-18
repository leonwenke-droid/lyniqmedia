import Image from "next/image";

/** Mark + Wortmarke als HTML, damit Sora greift und der Lockup sauber zentriert. */
export default function LyniqLockup({
  size = 40,
  priority = false,
}: {
  size?: number;
  priority?: boolean;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.32,
      }}
    >
      <Image
        src="/brand/lyniq-mark.svg"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        priority={priority}
      />
      <span
        style={{
          fontFamily: "var(--font-sora), Sora, sans-serif",
          fontWeight: 800,
          fontSize: size * 0.82,
          letterSpacing: "0.04em",
          color: "#f5f9ff",
          lineHeight: 1,
        }}
      >
        LYNIQ
      </span>
    </span>
  );
}
