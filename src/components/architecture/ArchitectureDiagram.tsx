'use client';

import { useState } from 'react';
import {
  ArchitectureNode,
  ArchitectureEdge,
  NODE_TYPE_STYLES,
  NODE_ICONS,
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
  onNodeClick?: (nodeId: string) => void;
  className?: string;
}

export function ArchitectureDiagram({
  nodes,
  edges,
  width = 800,
  height = 500,
  highlightPath,
  onNodeClick,
  className,
}: ArchitectureDiagramProps) {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const wheelHandler = (e: WheelEvent) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.001;
    const newZoom = Math.min(Math.max(0.5, zoom + delta), 2);
    setZoom(newZoom);
  };

  return (
    <div
      className={`relative w-full h-[500px] bg-white border border-border rounded-xl overflow-hidden ${className ?? ''}`}
      onWheel={wheelHandler}
    >
      <svg
        width={width}
        height={height}
        className="absolute inset-0"
        style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0' }}
      >
        {/* Edges */}
        {edges.map((edge) => {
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
            <g key={edge.id || `${edge.from}-${edge.to}`}>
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

        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#9ca3af" />
          </marker>
        </defs>

        {/* Nodes */}
        {nodes.map((node) => {
          const isHighlighted = highlightPath ? highlightPath.includes(node.id) : false;
          const style = NODE_TYPE_STYLES[node.type];
          const icon = NODE_ICON_COMPONENTS[node.type];

          return (
            <g
              key={node.id}
              onClick={() => onNodeClick?.(node.id)}
              style={{ cursor: onNodeClick ? 'pointer' : 'default' }}
            >
              <rect
                x={node.x - (node.width ?? 100) / 2}
                y={node.y - (node.height ?? 40) / 2}
                width={node.width ?? 100}
                height={node.height ?? 40}
                rx="6"
                fill="#ffffff"
                stroke={isHighlighted ? '#a14731' : style.split(',')[1].replace('stroke:', '').trim()}
                strokeWidth={isHighlighted ? 3 : 2}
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

      {/* Zoom controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1 bg-white p-1 rounded border border-border shadow-sm">
        <button
          onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
          title="Zoom in"
        >
          +
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded"
          title="Zoom out"
        >
          −
        </button>
      </div>
    </div>
  );
}
