/*
 * VegaChart.jsx –> wiederverwendbare Diagramm-Komponente
 * Zeichnet ein Vega-Lite-Diagramm aus einer Spezifikation und einem Datensatz.
 */
import { useEffect, useRef } from "react";
import embed from "vega-embed";

export const VegaChart = ({ spec, data, name, onClick}) => {
  // Refs: Container, Vega-View sowie aktuelle Daten und Klick-Funktion, ohne neu zu rendern
  const container = useRef(null);
  const view = useRef(null);
  const latest = useRef(data);
  latest.current = data;

  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  // Diagramm mit den aktuellen Daten aufbauen und Klick-Handler registrieren, beim Abbauen aufräumen
  useEffect(() => {
    if (!spec) return;

    let result;

    const startSpec = {
      ...spec,
      datasets: { ...spec.datasets, [name]: latest.current ?? [] },
    };

    embed(container.current, startSpec, { actions: false })
      .then((res) => {
        result = res;
        view.current = res.view;

        res.view.addEventListener("click", (event, item) => {
          if (item && item.datum && onClickRef.current) {
            onClickRef.current(item.datum);
          }
        });
      });

    // Diagramm entfernen, wenn sich die Spec ändert oder die Komponente verschwindet
    return () => {
      result?.finalize();
      view.current = null;
    };
  }, [spec, name]);

  // Bei neuen Daten nur den Datensatz im bestehenden Diagramm austauschen statt alles neu zu zeichnen
  useEffect(() => {
    if (view.current && data) {
      view.current
        .data(name, data)
        .runAsync();
    }
  }, [data, name]);

  // Container, in den vega-embed das Diagramm zeichnet
  return <div ref={container} style={{ width: "100%" }} />;
};
