"use client";

import { useState } from "react";
import Link from "next/link";
import { epochs } from "@/data/recorded-run";

export function RunFigure() {
  const [revealed, setRevealed] = useState(false);
  const measures = [
    { field: "trainAccuracy", label: "Training" },
    ...(revealed ? [{ field: "validationAccuracy", label: "Validation" } as const] : []),
  ] as const;

  return <figure className="run-figure">
    <figcaption className="figure-source">ML Training Inspector · Synthetic CPU run</figcaption>
    <h2>Training reached 100%.<br />What happened on validation?</h2>
    <svg viewBox="0 0 420 172" role="img" aria-label={revealed
      ? "Training accuracy rose from 63.75% to 100%. Validation accuracy fell from 20% to 10%."
      : "Training accuracy rose from 63.75% to 100% over two epochs."}>
      {[0, 50, 100].map(value => <g key={value}><line x1="45" x2="306" y1={134-value} y2={134-value} className="plot-grid" /><text x="2" y={138-value}>{value}%</text></g>)}
      {measures.map(({field,label}) => {
        const start = 134 - epochs[0][field];
        const end = 134 - epochs[1][field];
        return <g key={field} className={field === "trainAccuracy" ? "train-trace" : "validation-trace"}>
          <line x1="56" x2="284" y1={start} y2={end} strokeDasharray={field === "validationAccuracy" ? "5 4" : undefined} />
          <circle cx="56" cy={start} r="4" /><circle cx="284" cy={end} r="4" />
          <text x="298" y={end+4}>{label} {epochs[1][field]}%</text>
        </g>;
      })}
      <text x="40" y="160">Epoch 1</text><text x="260" y="160">Epoch 2</text>
    </svg>
    <button type="button" className="r-button reveal-button" aria-expanded={revealed} aria-controls="run-finding" onClick={() => setRevealed(!revealed)}>{revealed ? "Hide validation" : "Reveal validation"}</button>
    <p id="run-finding" hidden={!revealed}>Validation fell to 10%. I used these two recorded epochs to check that the dashboard reported both measurements accurately.</p>
    <Link className="figure-link" href="/projects/ml-training-inspector#training-playground">Inspect the recorded run ↗</Link>
  </figure>;
}
