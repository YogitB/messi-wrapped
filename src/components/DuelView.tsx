import { motion, useReducedMotion } from "framer-motion";
import {
  categoryWinner,
  messiIntlTitles,
  ronaldoIntlTitles,
  type Duel,
} from "../data/stats";
import { CountUp } from "./CountUp";

export function DuelView({ duel }: { duel: Duel }) {
  const reduce = useReducedMotion();
  const winner = categoryWinner(duel.messi.value, duel.ronaldo.value);
  const max = Math.max(duel.messi.value, duel.ronaldo.value, 1);
  const stamp = winner === "messi" ? "Messi" : winner === "ronaldo" ? "Ronaldo" : "Level";

  return (
    <div className="stack">
      <p className="kicker">Messi vs Ronaldo</p>
      <h2 className="display">{duel.label}</h2>
      <div className="bars">
        <Bar name="Messi" value={duel.messi.value} max={max} lead={winner === "messi"} reduce={!!reduce} />
        <Bar name="Ronaldo" value={duel.ronaldo.value} max={max} lead={winner === "ronaldo"} reduce={!!reduce} />
      </div>
      <p className={`stamp stamp-${winner}`}>{stamp}</p>
      <p className="lede">{duel.line}</p>
      {duel.id === "h2h-international" && (
        <div className="split-lists">
          <ul>
            {messiIntlTitles.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
          <ul>
            {ronaldoIntlTitles.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
        </div>
      )}
      {duel.caveat && <p className="note">{duel.caveat}</p>}
    </div>
  );
}

function Bar({
  name,
  value,
  max,
  lead,
  reduce,
}: {
  name: string;
  value: number;
  max: number;
  lead: boolean;
  reduce: boolean;
}) {
  const width = `${Math.max(value === 0 ? 0 : 6, (value / max) * 100)}%`;
  return (
    <div className={`bar-row ${lead ? "is-lead" : ""}`}>
      <div className="bar-label">
        <span>{name}</span>
        <strong>
          <CountUp value={value} />
        </strong>
      </div>
      <div className="bar-track">
        <motion.span
          className="bar-fill"
          initial={reduce ? false : { width: 0 }}
          animate={{ width }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
