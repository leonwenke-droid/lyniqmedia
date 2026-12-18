import Link from "next/link";
import LyniqLockup from "./LyniqLockup";
import MinimalFooter from "./MinimalFooter";

export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header
        style={{
          position: "relative",
          zIndex: 2,
          padding: "20px 24px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Link href="/" aria-label="LYNIQ — Startseite" style={{ textDecoration: "none" }}>
          <LyniqLockup size={26} />
        </Link>
      </header>
      <main id="main-content" style={{ position: "relative", zIndex: 1 }}>
        {children}
      </main>
      <MinimalFooter />
    </>
  );
}
