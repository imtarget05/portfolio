'use client';

import { useState, useRef, useEffect, useId } from 'react';
import type { ArchitectureNode, ArchitectureEdge } from './types';
import { NODE_TYPE_STYLES } from './types';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  width?: number;
  height?: number;
  highlightPath?: string[];
  onNodeClick?: (nodeId: string, node: ArchitectureNode) => void;
  className?: string;
  diagramTitle?: string;
}

// Include labels in each node's footprint, then clip connectors to that footprint.
function nodeSize(node: ArchitectureNode) {
  return {
    width: node.width ?? Math.max(160, node.label.length * 6.5 + 24, node.tech.length * 5.2 + 24),
    height: node.height ?? 60,
  };
}

function boundary(node: ArchitectureNode, toward: ArchitectureNode) {
  const dx = toward.x - node.x;
  const dy = toward.y - node.y;
  const size = nodeSize(node);
  const scale = 1 / Math.max(Math.abs(dx) / (size.width / 2), Math.abs(dy) / (size.height / 2), 1);
  return { x: node.x + dx * scale, y: node.y + dy * scale };
}

export function ArchitectureDiagram({ nodes, edges, width = 800, height = 500, highlightPath, onNodeClick, className, diagramTitle = 'Architecture' }: ArchitectureDiagramProps) {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode | null>(null);
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const markerId = `arrow-${useId().replace(/:/g, '')}`;
  const titleId = `${markerId}-title`;
  const padding = 56;
  const minX = nodes.length ? Math.min(...nodes.map((n) => n.x - nodeSize(n).width / 2)) - padding : 0;
  const minY = nodes.length ? Math.min(...nodes.map((n) => n.y - nodeSize(n).height / 2)) - padding : 0;
  const viewWidth = nodes.length ? Math.max(...nodes.map((n) => n.x + nodeSize(n).width / 2)) + padding - minX : width;
  const viewHeight = nodes.length ? Math.max(...nodes.map((n) => n.y + nodeSize(n).height / 2)) + padding - minY : height;
  const cx = minX + viewWidth / 2;
  const cy = minY + viewHeight / 2;

  useEffect(() => {
    const handleChange = () => setExpanded(document.fullscreenElement === containerRef.current);
    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    fullscreenButtonRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [expanded]);

  function reset() { setPan({ x: 0, y: 0 }); setZoom(1); }
  function changeZoom(delta: number) { setZoom((value) => Math.min(6, Math.max(0.5, Math.round((value + delta) * 10) / 10))); }

  async function toggleFullscreen() {
    if (expanded) {
      if (document.fullscreenElement === containerRef.current) await document.exitFullscreen();
      setExpanded(false);
    } else {
      // A fixed overlay also provides an expanded viewer on browsers without Fullscreen API.
      setExpanded(true);
      try { await containerRef.current?.requestFullscreen?.(); } catch { /* Keep the expanded overlay. */ }
    }
    fullscreenButtonRef.current?.focus();
  }

  function downloadSVG() {
    if (!svgRef.current) return;
    const clone = svgRef.current.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(Math.ceil(viewWidth)));
    clone.setAttribute('height', String(Math.ceil(viewHeight)));
    clone.querySelector('[data-viewport]')?.removeAttribute('transform');
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${diagramTitle.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-diagram.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function selectNode(node: ArchitectureNode) {
    setSelectedNode((selected) => selected?.id === node.id ? null : node);
    onNodeClick?.(node.id, node);
  }

  return (
    <div ref={containerRef} role={expanded ? 'dialog' : 'region'} aria-modal={expanded || undefined} aria-label={`${diagramTitle} viewer`}
      className={`${expanded ? 'fixed inset-0 z-[100] rounded-none' : 'relative w-full rounded-xl'} min-w-0 bg-white text-gray-900 border border-border overflow-hidden ${className ?? ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && expanded) { event.preventDefault(); void toggleFullscreen(); }
        if (event.key === 'Tab' && expanded) {
          const controls = containerRef.current?.querySelectorAll<HTMLElement>('button, [tabindex="0"]');
          if (!controls?.length) return;
          const first = controls[0], last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }}>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-3 py-2">
        <span className="text-xs font-medium text-gray-600">Drag to pan · + / − to zoom</span>
        <div className="flex flex-wrap items-center gap-1">
          <button onClick={() => changeZoom(0.1)} aria-label="Zoom in" className="w-9 h-9 rounded hover:bg-gray-100 focus-visible:outline focus-visible:outline-2">+</button>
          <output role="status" aria-label="Diagram zoom" className="w-12 text-center text-xs tabular-nums">{Math.round(zoom * 100)}%</output>
          <button onClick={() => changeZoom(-0.1)} aria-label="Zoom out" className="w-9 h-9 rounded hover:bg-gray-100 focus-visible:outline focus-visible:outline-2">−</button>
          <button onClick={reset} aria-label="Reset view" className="px-2 h-9 rounded text-xs hover:bg-gray-100 focus-visible:outline focus-visible:outline-2">Reset</button>
          <button onClick={downloadSVG} aria-label="Download SVG" className="px-2 h-9 rounded text-xs hover:bg-gray-100 focus-visible:outline focus-visible:outline-2">SVG ↓</button>
          <button ref={fullscreenButtonRef} onClick={() => void toggleFullscreen()} aria-label={expanded ? 'Exit fullscreen' : 'Fullscreen'} className="w-9 h-9 rounded hover:bg-gray-100 focus-visible:outline focus-visible:outline-2">{expanded ? '✕' : '⛶'}</button>
        </div>
      </div>
      <svg ref={svgRef} role="group" aria-label="Architecture diagram" tabIndex={0} viewBox={`${minX} ${minY} ${viewWidth} ${viewHeight}`} preserveAspectRatio="xMidYMid meet"
        width={width} height={height} className={`block w-full ${expanded ? 'h-[calc(100%_-_110px)]' : 'h-[420px] md:h-[500px]'} outline-offset-[-3px]`}
        style={{ touchAction: expanded ? 'none' : 'pan-y', cursor: drag.current ? 'grabbing' : 'grab' }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (['+', '=', '-', '0', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) event.preventDefault();
          if (event.key === '+' || event.key === '=') changeZoom(0.1);
          if (event.key === '-') changeZoom(-0.1);
          if (event.key === '0') reset();
          if (event.key === 'ArrowLeft') setPan((p) => ({ ...p, x: p.x + 30 }));
          if (event.key === 'ArrowRight') setPan((p) => ({ ...p, x: p.x - 30 }));
          if (event.key === 'ArrowUp') setPan((p) => ({ ...p, y: p.y + 30 }));
          if (event.key === 'ArrowDown') setPan((p) => ({ ...p, y: p.y - 30 }));
        }}
        onPointerDown={(event) => {
          if (event.button !== 0 || (event.target as Element).closest('[data-node-id]')) return;
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const box = event.currentTarget.getBoundingClientRect();
          const scale = Math.min(box.width / viewWidth, box.height / viewHeight);
          const dx = (event.clientX - drag.current.x) / scale, dy = (event.clientY - drag.current.y) / scale;
          setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}>
        <title id={titleId}>{diagramTitle}</title>
        <defs><marker id={markerId} markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill="#64748b" /></marker></defs>
        <g data-viewport transform={`translate(${pan.x} ${pan.y}) translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
          {edges.map((edge, index) => {
            const from = nodes.find((n) => n.id === edge.from), to = nodes.find((n) => n.id === edge.to);
            if (!from || !to) return null;
            const start = boundary(from, to), end = boundary(to, from);
            const highlighted = highlightPath?.includes(edge.from) && highlightPath.includes(edge.to);
            return <g key={`${edge.from}-${edge.to}-${index}`}>
              <path d={`M${start.x},${start.y} L${end.x},${end.y}`} stroke={highlighted ? '#a14731' : '#64748b'} strokeWidth={highlighted ? 2.5 : 1.5} fill="none" strokeDasharray={edge.type === 'event' ? '5 3' : undefined} markerEnd={`url(#${markerId})`} />
              {edge.label && <text x={(start.x + end.x) / 2} y={(start.y + end.y) / 2 - 10} fontFamily="Arial, sans-serif" fontSize="10" fill="#475569" stroke="white" strokeWidth="4" paintOrder="stroke" textAnchor="middle">{edge.numbered ? `${edge.numbered}. ` : ''}{edge.label}</text>}
            </g>;
          })}
          {nodes.map((node) => {
            const size = nodeSize(node);
            const selected = selectedNode?.id === node.id;
            const stroke = NODE_TYPE_STYLES[node.type].split(',')[1].replace('stroke:', '').trim();
            return <g key={node.id} data-node-id={node.id} role="button" tabIndex={0} aria-label={`${node.label}: ${node.tech}`} aria-pressed={selected}
              onClick={() => selectNode(node)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectNode(node); } }} style={{ cursor: 'pointer' }}>
              <rect x={node.x - size.width / 2} y={node.y - size.height / 2} width={size.width} height={size.height} rx="8" fill={selected ? '#fff3e8' : '#faf8f4'} stroke={stroke} strokeWidth={selected ? 3 : 1.5} />
              <text x={node.x} y={node.y - 5} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="600" fill="#1b2020">{node.label}</text>
              <text x={node.x} y={node.y + 14} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fill="#475569">{node.tech}</text>
            </g>;
          })}
        </g>
      </svg>
      {selectedNode && <div role="region" aria-label="Selected component" className="absolute bottom-3 left-3 right-3 rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-sm">
        <button aria-label="Close component details" onClick={() => setSelectedNode(null)} className="float-right px-2">✕</button>
        <strong>{selectedNode.label}</strong><p className="text-gray-600">{selectedNode.tech} · {selectedNode.type}</p>
      </div>}
    </div>
  );
}
