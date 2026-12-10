/*
 * MainArea.jsx –> Hauptbereich mit den Diagrammen
 * Lädt die Vega-Lite-Spezifikationen und die passenden Daten vom Backend und zeigt
 */
import { useEffect, useState } from "react";
import { VegaChart } from "./VegaChart";
import { MONATE } from "./konstante"
import { Alert } from "@mui/material";
import { API } from "./konstante.js";

// MainArea-Komponente: bekommt Jahr, Monat, Standortauswahl und setMonat von App.jsx
export const MainArea = ({ jahr = 2024, monat = 1, ausgewaehlteStandorte = [], setMonat }) => {
  const [specBar, setSpecBar] = useState(null);
  const [rowsBar, setRowsBar] = useState(null);
  const [specLine, setSpecLine] = useState(null);
  const [rowsLine, setRowsLine] = useState(null);
  const [fehler, setFehler] = useState(null);

  // Spezifikation des Balkendiagramms einmalig beim Start laden
  useEffect(() => {
    fetch(`${API}/spec/bar`)
      .then((res) => {
        if (!res.ok) throw new Error(`Fehler ${res.status}`);
        return res.json();
      })
      .then((res) => setSpecBar(res))
      .catch((err) => {
        console.error("Spec Bar konnte nicht geladen werden", err);
        setFehler("Die Daten konnten nicht vom Server geladen werden.");
      });
  }, []);

  // Monatsdaten der ausgewählten Standorte laden, sobald sich Jahr oder Auswahl ändern
  useEffect(() => {
    if (ausgewaehlteStandorte.length === 0) {
      setRowsBar([]);
      return;
    }

    const standorteParam = ausgewaehlteStandorte
      .map((name) => `&standorte=${encodeURIComponent(name)}`)
      .join("");

    fetch(`${API}/data/monate?jahr=${jahr}${standorteParam}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Fehler ${res.status}`);
        return res.json();
      })
      .then((res) => {
        setRowsBar(res);
        setFehler(null);
      })
      .catch((err) => {
        console.error("Monate konnten nicht geladen werden:", err);
        setFehler("Die Daten konnten nicht vom Server geladen werden.");
      });
  }, [jahr, ausgewaehlteStandorte]);

// Spezifikation des Liniendiagramms einmalig beim Start laden
  useEffect(() => {
    fetch(`${API}/spec/line`)
      .then((res) => {
        if (!res.ok) throw new Error(`Fehler ${res.status}`);
        return res.json();
      })
      .then((res) => setSpecLine(res))
      .catch((err) => {
        console.error("Spec Line konnte nicht geladen werden", err);
        setFehler("Die Daten konnten nicht vom Server geladen werden.");
      });
  }, []);

  // Tagesdaten laden, sobald sich Jahr oder Monat ändern
  useEffect(() => {
    fetch(`${API}/data/tage?jahr=${jahr}&monat=${monat}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Fehler ${res.status}`);
        return res.json();
      })
      .then((res) => {
        setRowsLine(res);
        setFehler(null);
      })
      .catch((err) => {
        console.error("Tage konnten nicht geladen werden:", err);
        setFehler("Die Daten konnten nicht vom Server geladen werden.");
      });
  }, [jahr, monat]);

  // Daten markieren: gewählter Monat im Balkendiagramm, gewählte Standorte im Liniendiagramm
  const rowsBarMarkiert = rowsBar?.map((zeile) => ({
    ...zeile,
    aktiv: zeile.monat === monat,
  }));

  const rowsLineMarkiert = rowsLine?.map((zeile) => ({
    ...zeile,
    ausgewaehlt: ausgewaehlteStandorte.includes(zeile.location_name),
  }));

  // Tag und Standort mit den meisten Passanten unter den gewählten Standorten bestimmen
  const sichtbareZeilen = rowsLineMarkiert?.filter((zeile) => zeile.ausgewaehlt) ?? [];
  const maxPassanten = Math.max(...sichtbareZeilen.map((zeile) => zeile.passanten));
  const spitze = sichtbareZeilen.find((zeile) => zeile.passanten === maxPassanten);
  const keineAuswahl = ausgewaehlteStandorte.length === 0;

  return (
    <main className="main-area">
      {/* Fehlermeldung oder Hinweis, wenn kein Standort ausgewählt ist */}
      {fehler && <Alert severity="error">{fehler}</Alert>}
      {keineAuswahl && <Alert severity="info">Bitte mindestens einen Standort auswählen.</Alert>}
      
      {/* Fokusfrage und Balkendiagramm, Klick auf einen Balken wählt den Monat */}
      <section>
        <div className="fokusfrage">
          <h2>Fokusfrage:</h2>
          <h3>An welchem Tag und Standort pro Monat ist das Personenaufkommen am höchsten?</h3>
        </div>
        <h2>Anzahl Passanten pro Monat im Jahr {jahr}</h2>
        {specBar && rowsBar && (
          <VegaChart spec={specBar} data={rowsBarMarkiert} name="monate" onClick={(zeile) => setMonat?.(zeile.monat)} />
        )}
      </section>

      {/* Liniendiagramm der Tageswerte mit Antwort auf die Fokusfrage */}
      <section>
        <h2>Anzahl Passanten pro Tag im {MONATE[monat - 1]} {jahr}</h2>
        {specLine && rowsLine && (
          <>
            <VegaChart spec={specLine} data={rowsLineMarkiert} name="tage" />

            {spitze && (
              <p>
                Das höchste Passantenaufkommen im {MONATE[monat - 1]} {jahr} war
                am {spitze.tag}. {MONATE[monat - 1]} am Standort {spitze.location_name} mit {spitze.passanten} Passanten.
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
};
