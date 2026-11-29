'use client';

import { useEffect, useState, useRef } from 'react';

interface MermaidDiagramProps {
  diagram: string;
  className?: string;
}

export function MermaidDiagram({ diagram, className }: MermaidDiagramProps) {
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mermaidReady, setMermaidReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    // Load mermaid from CDN to avoid Next.js SWC/ESM build issues
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';
    script.async = true;
    script.onload = () => {
      setMermaidReady(true);
      scriptRef.current = script;
    };
    script.onerror = () => {
      setError('Failed to load mermaid library from CDN');
    };
    document.head.appendChild(script);

    return () => {
      if (scriptRef.current && document.head.contains(scriptRef.current)) {
        document.head.removeChild(scriptRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current || !mermaidReady || !(window as any).mermaid) return;

    const mermaid = (window as any).mermaid;
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        primaryColor: '#bb6044',
        primaryTextColor: '#1b2020',
        primaryBorderColor: '#7a4a3c',
        lineColor: '#5c625b',
        secondaryColor: '#f3eee5',
        tertiaryColor: '#fff',
      },
      securityLevel: 'loose',
      flowchart: {
        curve: 'basis',
        htmlLabels: true,
        nodeSpacing: 50,
        rankSpacing: 70,
      },
    });

    const renderMermaid = async () => {
      try {
        const { svg } = await mermaid.render('mermaid-' + Math.random().toString(36).slice(2), diagram);
        setSvg(svg);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Mermaid render failed');
        setSvg(null);
      }
    };

    renderMermaid();
  }, [diagram, mermaidReady]);

  if (error) {
    return (
      <div className={`bg-secondary border border-border rounded-lg p-4 text-xs text-muted-foreground overflow-auto ${className ?? ''}`}>
        <p>Architecture diagram could not be rendered.</p>
        <pre className="mt-2 text-xs break-all">{error}</pre>
        <details className="mt-3">
          <summary className="cursor-pointer text-primary">View diagram source</summary>
          <pre className="mt-2 text-xs break-all bg-card p-3 rounded border border-border/40">{diagram}</pre>
        </details>
      </div>
    );
  }

  if (!svg) {
    return (
      <div className={`h-48 flex items-center justify-center text-muted-foreground ${className ?? ''}`}>
        <p>Rendering architecture…</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`bg-card border border-border rounded-lg overflow-auto max-h-[600px] ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
