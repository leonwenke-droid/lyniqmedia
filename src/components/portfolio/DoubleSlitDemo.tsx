"use client";

import { useMemo, useState } from "react";
import styles from "./portfolio.module.css";

// Doppelspalt-Simulation aus der Physik-Lernplattform (WaveInterference.tsx).
// Formeln und Farbberechnung sind übernommen, gezeichnet wird mit SVG statt p5.js.
const WIDTH = 680;
const HEIGHT = 300;
const Y_MIN = -10;
const Y_MAX = 110;

/** Bruton-Algorithmus: Wellenlänge in nm und relative Intensität zu RGB. */
function wavelengthToRgb(l: number, intensity: number): string {
  let r = 0;
  let g = 0;
  let b = 0;
  if (l < 440) [r, b] = [(440 - l) / 60, 1];
  else if (l < 490) [g, b] = [(l - 440) / 50, 1];
  else if (l < 510) [g, b] = [1, (510 - l) / 20];
  else if (l < 580) [r, g] = [(l - 510) / 70, 1];
  else if (l < 645) [r, g] = [1, (645 - l) / 65];
  else r = 1;
  let f = 1;
  if (l < 420) f = 0.3 + (0.7 * (l - 380)) / 40;
  else if (l >= 700) f = 0.3 + (0.7 * (780 - l)) / 80;
  const channel = (value: number) =>
    Math.floor(255 * Math.max(0, Math.min(1, intensity * Math.pow(f * value, 0.8))));
  return `rgb(${channel(r)},${channel(g)},${channel(b)})`;
}

function intensities(lambda: number, d: number, b: number) {
  return Array.from({ length: WIDTH / 2 + 1 }, (_, i) => {
    const x = i * 2;
    const alpha = ((-90 + (x * 180) / WIDTH) * Math.PI) / 180;
    const k0 = Math.sin(alpha) / lambda;
    const k1 = Math.PI * b * k0;
    const k2 = Math.abs(k1) < 1e-10 ? 1 : Math.sin(k1) / k1;
    const envelope = 100 * k2 * k2;
    const k3 = Math.cos(Math.PI * d * k0);
    return { x, envelope, total: k3 * k3 * envelope };
  });
}

const toY = (value: number) => (HEIGHT - ((value - Y_MIN) * HEIGHT) / (Y_MAX - Y_MIN)).toFixed(1);

export default function DoubleSlitDemo() {
  const [lambda, setLambda] = useState(580);
  const [d, setD] = useState(3000);
  const [b, setB] = useState(500);

  const samples = useMemo(() => intensities(lambda, d, b), [lambda, d, b]);
  const total = samples.map((s) => `${s.x},${toY(s.total)}`).join(" ");
  const envelope = samples.map((s) => `${s.x},${toY(s.envelope)}`).join(" ");

  const sliders = [
    { id: "slit-d", label: "Spaltabstand", symbol: "d", value: d, set: setD, min: 1000, max: 5000, step: 100 },
    { id: "slit-b", label: "Spaltbreite", symbol: "b", value: b, set: setB, min: 10, max: 1000, step: 10 },
    { id: "slit-l", label: "Wellenlänge", symbol: "λ", value: lambda, set: setLambda, min: 380, max: 780, step: 1 },
  ];

  return (
    <div className={styles.slit}>
      <div className={styles.slitControls}>
        {sliders.map((s) => (
          <div key={s.id}>
            <label htmlFor={s.id}>
              {s.label}
              <output htmlFor={s.id}>
                {s.symbol} = {s.value} nm
              </output>
            </label>
            <input
              id={s.id}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.value}
              aria-valuetext={`${s.value} Nanometer`}
              onChange={(event) => s.set(Number(event.target.value))}
            />
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT + 110}`}
        role="img"
        aria-label="Interferenzmuster am Doppelspalt: oben der Schirm, darunter die Intensität über dem Winkel"
      >
        <g shapeRendering="crispEdges">
          {samples.map((s) => (
            <rect key={s.x} x={s.x} y={0} width={2} height={70} fill={wavelengthToRgb(lambda, Math.cbrt(s.total / 100))} />
          ))}
        </g>
        <g transform="translate(0 84)">
          <rect width={WIDTH} height={HEIGHT} fill="#18181f" />
          {[-60, -30, 0, 30, 60].map((angle) => {
            const x = ((angle + 90) * WIDTH) / 180;
            return (
              <g key={angle}>
                <line x1={x} x2={x} y1={0} y2={HEIGHT} stroke="#2a2a38" />
                <text x={x} y={HEIGHT + 20} textAnchor="middle" fontSize={14} fill="#a9a9c4">
                  {angle}°
                </text>
              </g>
            );
          })}
          <line x1={0} x2={WIDTH} y1={toY(0)} y2={toY(0)} stroke="#6a6a86" />
          <polyline points={envelope} fill="none" stroke="#ff7a5c" strokeWidth={2} />
          <polyline points={total} fill="none" stroke="#f0f0f8" strokeWidth={2} />
        </g>
      </svg>
      <p className={styles.slitKey}>
        <span>Weiß: Intensität am Schirm</span>
        <span>Orange: Einhüllende des Einzelspalts</span>
      </p>
    </div>
  );
}
