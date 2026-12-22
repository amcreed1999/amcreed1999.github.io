"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./CaseStudyArticle.module.css";

export default function AwsDiagram({
  caption,
  chart,
}: {
  caption: string;
  chart: string;
}) {
  const reactId = useId().replace(/:/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function render() {
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        fontFamily: "Archivo, Helvetica Neue, sans-serif",
        flowchart: { curve: "basis", padding: 12, wrappingWidth: 280 },
        themeVariables: {
          primaryColor: "#f7f4ec",
          primaryTextColor: "#1c2430",
          primaryBorderColor: "#6d7c90",
          lineColor: "#3d5a99",
          secondaryColor: "#e7eef6",
          tertiaryColor: "#e7eef6",
          clusterBkg: "#e7eef6",
          clusterBorder: "#6d7c90",
          titleColor: "#1c2430",
          edgeLabelBackground: "#e7eef6",
        },
      });

      try {
        const { svg } = await mermaid.render(`aws${reactId}`, chart);
        if (!cancelled && hostRef.current) {
          hostRef.current.innerHTML = svg;
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    void render();
    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  return (
    <figure className={styles.diagram}>
      <figcaption>{caption}</figcaption>
      <div
        ref={hostRef}
        className={styles.diagramMermaid}
        hidden={failed}
        aria-hidden={failed}
      />
      <pre
        className={failed ? styles.diagramSource : styles.diagramFallback}
        aria-hidden={!failed}
      >
        {chart}
      </pre>
    </figure>
  );
}
