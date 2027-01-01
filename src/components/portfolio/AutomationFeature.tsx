"use client";

import { useRef, useState } from "react";
import { trackGaEvent } from "@/lib/analytics";
import styles from "./portfolio.module.css";

const CAPABILITIES = [
  "Daten prüfen und Dubletten abfangen",
  "Anliegen per KI einordnen",
  "Anfragen passend weiterleiten",
  "Freie Termine im Kalender prüfen",
  "Persönliche Antwort entwerfen",
  "Freigabe durch einen Menschen",
];

function AutomationVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const tracked = useRef({ play: false, complete: false });
  const [started, setStarted] = useState(false);

  // Sendet nur nach Einwilligung, siehe trackGaEvent. Je Seitenaufruf höchstens einmal.
  const trackOnce = (key: "play" | "complete") => {
    if (tracked.current[key]) return;
    tracked.current[key] = true;
    trackGaEvent(`automation_video_${key}`);
  };

  const start = () => {
    setStarted(true);
    video.current?.focus({ preventScroll: true });
    // Schlägt der Start fehl, bleiben die nativen Bedienelemente nutzbar.
    video.current?.play().catch(() => {});
  };

  return (
    <figure className={styles.featureVideo}>
      <div className={styles.player}>
        <video
          ref={video}
          controls={started}
          playsInline
          preload="none"
          width={1080}
          height={1920}
          tabIndex={started ? 0 : -1}
          poster="/portfolio/automation/lead-automation-poster.webp"
          aria-label="Demo der Lead-Automatisierung in n8n, englisch mit Untertiteln"
          onPlay={() => trackOnce("play")}
          onEnded={() => trackOnce("complete")}
        >
          <source src="/portfolio/automation/lead-automation.mp4" type="video/mp4" />
        </video>
        {!started && (
          <button type="button" className={styles.playButton} onClick={start}>
            <span className={styles.playIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M8 5.2v13.6a.8.8 0 0 0 1.22.68l10.9-6.8a.8.8 0 0 0 0-1.36L9.22 4.52A.8.8 0 0 0 8 5.2Z" />
              </svg>
            </span>
            <span>Demo abspielen</span>
          </button>
        )}
      </div>
      <figcaption>50 Sekunden, Englisch mit Untertiteln</figcaption>
    </figure>
  );
}

export default function AutomationFeature({ email }: { email: string }) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent("Projektanfrage Automatisierung")}`;
  const trackContact = () => trackGaEvent("automation_contact_click");

  return (
    <section id="automation" aria-labelledby="automation-title" className={styles.feature}>
      <div className={styles.featureIntro}>
        <p className={styles.eyebrow}>Ausgewähltes Automatisierungsprojekt</p>
        <h2 id="automation-title">KI-gestützte Lead-Automatisierung</h2>
        <p>
          Ein funktionierender n8n-Prototyp, der eingehende Anfragen prüft, doppelte Verarbeitung verhindert, das
          Anliegen erkennt und eine persönliche Antwort per <span style={{ whiteSpace: "nowrap" }}>E-Mail</span> vorbereitet. Ein Mensch prüft sie, bevor sie
          rausgeht.
        </p>
      </div>

      <AutomationVideo />

      <div className={styles.featureDetails}>
        <ul aria-label="Funktionen">
          {CAPABILITIES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <dl className={styles.facts}>
          <dt>Stand</dt>
          <dd>Funktionierender Prototyp, gezeigt mit Testdaten</dd>
          <dt>Technik</dt>
          <dd>n8n, OpenAI, Supabase, Google Calendar, Gmail, Docker</dd>
        </dl>
        <div className={styles.featureContact}>
          <a href={mailto} onClick={trackContact} className={styles.cta}>Ähnliches Projekt besprechen</a>
          <a href={mailto} onClick={trackContact}>{email}</a>
        </div>
      </div>
    </section>
  );
}
