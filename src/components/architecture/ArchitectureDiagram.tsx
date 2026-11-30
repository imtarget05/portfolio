'use client';

import { useState, useRef, useCallback } from 'react';
import {
  ArchitectureNode,
  ArchitectureEdge,
  NODE_TYPE_STYLES,
} from './types';

const NODE_ICON_COMPONENTS: Record<string, React.ReactNode> = {
  client: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  service: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  store: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s4-8 10-8 10 8 10 8"/><path d="M2 12v4s4 8 10 8 10-8 10-8V12"/></svg>,
  bus: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="12" x2="2" y2="12"/><path d="M4.5 12.5l1.5 1.5"/><path d="M19.5 12.5l-1.5 1.5"/></svg>,
  infra: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="2"/><line x1="15" y1="22" x2="15" y2="2"/></svg>,
  cloud: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3.49 15.89A7 7 0 0 1 8.45 12.5c.52-.94 1.7-1.43 2.67-1.13.97.3 1.56 1.18 1.56 2.08 0 .93-.63 1.74-1.56 2.08-.97.3-2.15-.19-2.67-1.13zm10.02-3.39A7 7 0 0 1 19.55 12.5c-.52-.94-1.7-1.43-2.67-1.13-.97.3-1.56 1.18-1.56 2.08 0 .93.63 1.74 1.56 2.08.97.3 2.15-.19 2.67-1.13z"/></svg>,
  tool: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  monitor: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21V19c0-2-2-4-4-4H8c-2 0-4 2-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
};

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

export function ArchitectureDiagram({
  nodes,
  edges,
  width = 800,
  height = 500,
  highlightPath,
  onNodeClick,
  className,
  diagramTitle,
}: ArchitectureDiagramProps) {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const [lastPoint, setLastPoint] = useState({ x: 0, y: 0 });

  const wheelHandler = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.001;
    const newZoom = Math.min(Math.max(0.5, zoom + delta), 2);
    setZoom(newZoom);
  }, [zoom]);

  const mouseDownHandler = useCallback((e: React.MouseEvent) => {
    if (e.button !== 1) return; // middle click to pan
    setIsPanning(true);
    setLastPoint({ x: e.clientX, y: e.clientY });
  }, []);

  const mouseMoveHandler = useCallback((e: React.MouseEvent) => {
    if (!isPanning) return;
    const dx = e.clientX - lastPoint.x;
    const dy = e.clientY - lastPoint.y;
    setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
    setLastPoint({ x: e.clientX, y: e.clientY });
  }, [isPanning, lastPoint]);

  const mouseUpHandler = useCallback(() => {
    setIsPanning(false);
  }, []);

  const downloadSVG = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const svgData = svg.outerHTML;
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${diagramTitle || 'architecture'}-diagram.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [diagramTitle]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  return (
    <div
      className={`relative w-full bg-white border border-border rounded-xl overflow-hidden ${className ?? ''}`}
      onMouseDown={mouseDownHandler}
      onMouseMove={mouseMoveHandler}
      onMouseUp={mouseUpHandler}
      onMouseLeave={mouseUpHandler}
      onWheel={wheelHandler}
    >
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="absolute inset-0"
        style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0', cursor: isPanning ? 'grabbing' : 'default' }}
      >
        {/* Edge marker definitions */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#9ca3af" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map((edge, idx) => {
          const fromNode = nodes.find((n) => n.id === edge.from);
          const toNode = nodes.find((n) => n.id === edge.to);
          if (!fromNode || !toNode) return null;

          const isHighlighted = highlightPath
            ? highlightPath.includes(edge.from) && highlightPath.includes(edge.to)
            : false;

          const stroke = isHighlighted ? '#a14731' : '#9ca3af';
          const strokeWidth = isHighlighted ? 3 : 1.5;
          const opacity = isHighlighted ? 1 : 0.5;

          const midX = (fromNode.x + toNode.x) / 2;
          const midY = (fromNode.y + toNode.y) / 2;

          return (
            <g key={`edge-${idx}`}>
              <path
                d={`M${fromNode.x},${fromNode.y} L${toNode.x},${toNode.y}`}
                stroke={stroke}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={isHighlighted ? '' : '4,2'}
                marker-end="url(#arrowhead)"
                opacity={opacity}
              />
              {edge.label && edge.numbered && (
                <text
                  x={midX}
                  y={midY - 8}
                  fontSize="11"
                  fill={isHighlighted ? '#a14731' : '#6b7280'}
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {edge.numbered}
                </text>
              )}
              {edge.label && !edge.numbered && (
                <text
                  x={midX}
                  y={midY - 8}
                  fontSize="10"
                  fill="#6b7280"
                  textAnchor="middle"
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isHighlighted = highlightPath ? highlightPath.includes(node.id) : false;
          const isSelected = selectedNode?.id === node.id;
          const style = NODE_TYPE_STYLES[node.type];
          const icon = NODE_ICON_COMPONENTS[node.type];
          const strokeColor = style.split(',')[1].replace('stroke:', '').trim();

          return (
            <g
              key={node.id}
              onClick={() => {
                setSelectedNode(isSelected ? null : node);
                onNodeClick?.(node.id, node);
              }}
              style={{ cursor: onNodeClick ? 'pointer' : 'default' }}
            >
              <rect
                x={node.x - (node.width ?? 100) / 2}
                y={node.y - (node.height ?? 40) / 2}
                width={node.width ?? 100}
                height={node.height ?? 40}
                rx="6"
                fill="#ffffff"
                stroke={isSelected ? '#a14731' : isHighlighted ? '#a14731' : strokeColor}
                strokeWidth={isSelected || isHighlighted ? 3 : 2}
              />
              <text
                x={node.x}
                y={node.y - 8}
                fontSize="11"
                fontWeight="600"
                fill="#1b2020"
                textAnchor="middle"
              >
                {node.label}
              </text>
              <text
                x={node.x}
                y={node.y + 8}
                fontSize="9"
                fill="#6b7280"
                textAnchor="middle"
              >
                {node.tech}
              </text>
              {icon && (
                <g transform={`translate(${node.x - 7}, ${node.y + 14})`}>{icon}</g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Controls overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <div className="flex gap-1 bg-white p-1 rounded-lg border border-border shadow-sm">
          <button
            onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
            title="Zoom in"
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
            title="Zoom out"
            aria-label="Zoom out"
          >
            −
          </button>
          <button
            onClick={downloadSVG}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
            title="Download SVG"
            aria-label="Download SVG"
          >
            ↓
          </button>
          <button
            onClick={toggleFullscreen}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
            title={document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen'}
            aria-label={document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen'}
          >
            ⛶
          </button>
        </div>

        {selectedNode && (
          <div className="bg-card border border-border rounded-lg p-4 shadow-lg w-64">
            <h4 className="text-sm font-bold text-foreground mb-1">{selectedNode.label}</h4>
            <p className="text-xs text-muted-foreground mb-2">{selectedNode.tech}</p>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded border border-border/60 bg-background">
              {selectedNode.type}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
