"use client";

import { useEffect, useRef, useId } from "react";

interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

export default function MermaidDiagram({ chart, className }: MermaidDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    let cancelled = false;

    async function render() {
      const mermaid = (await import("mermaid")).default;
      const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const ink = dark ? "#ecebe6" : "#1f1e1d";
      const line = dark ? "#85b7eb" : "#185fa5";
      const surface = dark ? "#1c1c1a" : "#ffffff";
      const fill = dark ? "#232321" : "#f1efe8";
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        themeVariables: {
          background: surface,
          primaryColor: fill,
          primaryBorderColor: line,
          primaryTextColor: ink,
          lineColor: line,
          edgeLabelBackground: surface,
          tertiaryColor: fill,
          fontFamily: "monospace",
          fontSize: "13px",
          nodeBorder: line,
          clusterBkg: fill,
          titleColor: ink,
          labelColor: ink,
        },
      });

      if (cancelled || !ref.current) return;

      try {
        const uniqueId = `mermaid-${id}-${Date.now()}`;
        const { svg } = await mermaid.render(uniqueId, chart);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          // Make the SVG responsive
          const svgEl = ref.current.querySelector("svg");
          if (svgEl) {
            svgEl.removeAttribute("height");
            svgEl.style.width = "100%";
            svgEl.style.maxWidth = "100%";
          }
        }
      } catch (err) {
        console.error("Mermaid render error:", err);
      }
    }

    render();
    return () => { cancelled = true; };
  }, [chart, id]);

  return (
    <div
      ref={ref}
      className={className}
      aria-label="Architecture diagram"
    />
  );
}
