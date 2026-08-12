"use client";

import { useState } from "react";
import {
  parseNaturalLanguage,
  getCategoryLabel,
  type CarbonResult,
} from "@/lib/carbon-calculator";
import styles from "./page.module.css";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CarbonResult | null>(null);

  function handleCalculate() {
    const query = input.trim();
    if (!query) return;
    setResult(parseNaturalLanguage(query));
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>EcoTrack</h1>
      <p className={styles.subtitle}>
        Escribe lo que hiciste hoy y la app calcula tu huella de carbono.
      </p>

      <div className={styles.box}>
        <label htmlFor="activity-input" className={styles.label}>
          Describe tu día:
        </label>
        <textarea
          id="activity-input"
          className={styles.textarea}
          placeholder="Ejemplo: Hoy comí carne y viajé 20km en bus"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
        />
        <button className={styles.button} onClick={handleCalculate}>
          Calcular
        </button>
      </div>

      {result && (
        <div className={styles.box}>
          <h2 className={styles.resultTitle}>Resultado</h2>
          <p className={styles.total}>
            Total: <strong>{result.totalCo2Kg} kg de CO₂</strong>
          </p>
          <p className={styles.summary}>{result.summary}</p>

          {result.activities.length > 0 && (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Actividad</th>
                  <th>Categoría</th>
                  <th>Cantidad</th>
                  <th>CO₂ (kg)</th>
                </tr>
              </thead>
              <tbody>
                {result.activities.map((activity, i) => (
                  <tr key={i}>
                    <td>{activity.description}</td>
                    <td>{getCategoryLabel(activity.category)}</td>
                    <td>
                      {activity.amount} {activity.unit}
                    </td>
                    <td>{activity.co2Kg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <footer className={styles.footer}>
        Proyecto Integrador — Vibe Coding · Universidad
      </footer>
    </main>
  );
}
