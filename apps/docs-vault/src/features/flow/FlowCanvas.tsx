import { useMemo, useState } from "react";
import { GitBranch } from "lucide-react";
import { nodeTypes } from "../../constants";
import type { FlowNode, FlowNodeType, Usecase } from "../../types";

export type Orientation = "horizontal" | "vertical";

export const NODE_W = 140;
export const NODE_H = 56;
export const COL_GAP = 82;
export const ROW_GAP = 78;
export const PAD = 42;

export function layoutNodes(nodes: FlowNode[], orientation: Orientation = "horizontal") {
  if (!nodes.length)
    return {
      positions: {} as Record<string, { cx: number; cy: number }>,
      canvasW: 420,
      canvasH: 220,
    };
  const horizontal = orientation !== "vertical";
  // 縦向きでは flow の進行軸(node.x)を縦に、枝分かれ(node.y)を横に割り当てる
  const colOf = (node: FlowNode) => (horizontal ? node.x : node.y);
  const rowOf = (node: FlowNode) => (horizontal ? node.y : node.x);
  const maxCol = Math.max(...nodes.map(colOf));
  const maxRow = Math.max(...nodes.map(rowOf));
  return {
    positions: Object.fromEntries(
      nodes.map((node) => [
        node.id,
        {
          cx: PAD + colOf(node) * (NODE_W + COL_GAP) + NODE_W / 2,
          cy: PAD + rowOf(node) * (NODE_H + ROW_GAP) + NODE_H / 2,
        },
      ]),
    ) as Record<string, { cx: number; cy: number }>,
    canvasW: Math.max((maxCol + 1) * (NODE_W + COL_GAP) + PAD * 2 - COL_GAP, 520),
    canvasH: Math.max((maxRow + 1) * (NODE_H + ROW_GAP) + PAD * 2 - ROW_GAP, 260),
  };
}

function edgePath(x1: number, y1: number, x2: number, y2: number, horizontal: boolean) {
  if (horizontal) {
    const c = Math.max(Math.abs(x2 - x1) * 0.5, 38);
    return `M${x1},${y1} C${x1 + c},${y1} ${x2 - c},${y2} ${x2},${y2}`;
  }
  const c = Math.max(Math.abs(y2 - y1) * 0.5, 38);
  return `M${x1},${y1} C${x1},${y1 + c} ${x2},${y2 - c} ${x2},${y2}`;
}

function nodeColors(type: FlowNodeType, selected: boolean) {
  const byType: Record<FlowNodeType, { bg: string; border: string; text: string }> = {
    start: {
      bg: "color-mix(in srgb, var(--node-start) 22%, transparent)",
      border: "var(--node-start)",
      text: "var(--node-start)",
    },
    end: {
      bg: "color-mix(in srgb, var(--node-end) 22%, transparent)",
      border: "var(--node-end)",
      text: "var(--node-end)",
    },
    error: {
      bg: "color-mix(in srgb, var(--node-error) 18%, transparent)",
      border: "var(--node-error)",
      text: "var(--node-error)",
    },
    screen: {
      bg: "var(--bg-card)",
      border: selected ? "var(--accent)" : "var(--border)",
      text: "var(--text)",
    },
    decision: { bg: "var(--accent-soft)", border: "var(--accent)", text: "var(--accent-text)" },
  };
  return byType[type];
}

// 画面ノードに表示する URL。ノード個別の url を優先し、無ければ Specification の url を使う
function screenUrl(node: FlowNode, specificationUrl?: string) {
  if (node.type !== "screen") return undefined;
  return node.url ?? specificationUrl;
}

// ノード幅(140px)・等幅フォントに収まるよう URL を切り詰める
function truncateUrl(url: string, max = 20) {
  return url.length > max ? `${url.slice(0, max - 1)}…` : url;
}

export function FlowCanvas({
  usecase,
  specificationUrl,
  selectedNodeId,
  editMode,
  orientation = "horizontal",
  onSelectNode,
  onAddEdge,
  onDeleteNode,
  onDeleteEdge,
}: {
  usecase: Usecase;
  specificationUrl?: string;
  selectedNodeId: string | null;
  editMode: boolean;
  orientation?: Orientation;
  onSelectNode: (id: string | null) => void;
  onAddEdge: (from: string, to: string) => void;
  onDeleteNode: (id: string) => void;
  onDeleteEdge: (id: string) => void;
}) {
  const horizontal = orientation !== "vertical";
  const [pendingFrom, setPendingFrom] = useState<string | null>(null);
  const { positions, canvasW, canvasH } = useMemo(
    () => layoutNodes(usecase.nodes, orientation),
    [usecase.nodes, orientation],
  );

  const handleNodeClick = (id: string) => {
    if (editMode && pendingFrom) {
      if (pendingFrom !== id) onAddEdge(pendingFrom, id);
      setPendingFrom(null);
      return;
    }
    onSelectNode(selectedNodeId === id ? null : id);
  };

  return (
    <div className="relative flex-1 overflow-auto bg-transparent">
      {pendingFrom && (
        <div className="glass sticky left-0 top-0 z-10 flex items-center gap-2 border-b border-app-border px-4 py-2 font-mono text-[0.68rem] text-app-dim">
          <GitBranch size={14} />
          <span className="text-app-accent-text">
            接続元: {usecase.nodes.find((node) => node.id === pendingFrom)?.label}
          </span>
        </div>
      )}
      <svg
        width={canvasW}
        height={canvasH}
        className="block min-w-full"
        onClick={() => onSelectNode(null)}
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3z" fill="var(--text-dim)" />
          </marker>
          <marker
            id="arrow-active"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L8,3z" fill="var(--accent)" />
          </marker>
        </defs>
        {usecase.edges.map((edge) => {
          const from = positions[edge.from];
          const to = positions[edge.to];
          if (!from || !to) return null;
          const x1 = horizontal ? from.cx + NODE_W / 2 : from.cx;
          const y1 = horizontal ? from.cy : from.cy + NODE_H / 2;
          const x2 = horizontal ? to.cx - NODE_W / 2 : to.cx;
          const y2 = horizontal ? to.cy : to.cy - NODE_H / 2;
          const hi = selectedNodeId === edge.from || selectedNodeId === edge.to;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={edge.id}>
              <path
                d={edgePath(x1, y1, x2, y2, horizontal)}
                fill="none"
                stroke={hi ? "var(--accent)" : "var(--text-dim)"}
                strokeWidth={hi ? 2 : 1.4}
                opacity={hi ? 1 : 0.45}
                markerEnd={hi ? "url(#arrow-active)" : "url(#arrow)"}
              />
              {edge.label && (
                <g>
                  <rect
                    x={mx - edge.label.length * 4 - 8}
                    y={my - 10}
                    width={edge.label.length * 8 + 16}
                    height={20}
                    rx={5}
                    fill="var(--bg-surface)"
                    stroke={hi ? "var(--accent)" : "var(--border)"}
                  />
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fill={hi ? "var(--accent-text)" : "var(--text-muted)"}
                    fontFamily="var(--font-mono)"
                  >
                    {edge.label}
                  </text>
                </g>
              )}
              {editMode && (
                <g
                  onClick={(event) => {
                    event.stopPropagation();
                    onDeleteEdge(edge.id);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={mx}
                    cy={my - 18}
                    r="9"
                    fill="color-mix(in srgb, var(--node-error) 18%, transparent)"
                    stroke="var(--node-error)"
                  />
                  <text
                    x={mx}
                    y={my - 14}
                    textAnchor="middle"
                    fontSize="9"
                    fill="var(--node-error)"
                    pointerEvents="none"
                  >
                    x
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {usecase.nodes.map((node) => {
          const pos = positions[node.id];
          if (!pos) return null;
          const selected = selectedNodeId === node.id;
          const colors = nodeColors(node.type, selected);
          const x = pos.cx - NODE_W / 2;
          const y = pos.cy - NODE_H / 2;
          const label = node.label.length > 12 ? `${node.label.slice(0, 12)}...` : node.label;
          const url = screenUrl(node, specificationUrl);
          return (
            <g
              key={node.id}
              onClick={(event) => {
                event.stopPropagation();
                handleNodeClick(node.id);
              }}
              className="cursor-pointer"
            >
              {selected && (
                <rect
                  x={x - 5}
                  y={y - 5}
                  width={NODE_W + 10}
                  height={NODE_H + 10}
                  rx="14"
                  fill="color-mix(in srgb, var(--accent) 12%, transparent)"
                />
              )}
              {node.type === "decision" ? (
                <polygon
                  points={`${pos.cx},${y} ${x + NODE_W},${pos.cy} ${pos.cx},${y + NODE_H} ${x},${pos.cy}`}
                  fill={colors.bg}
                  stroke={colors.border}
                  strokeWidth={selected ? 2 : 1.5}
                />
              ) : (
                <rect
                  x={x}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={node.type === "start" || node.type === "end" ? 28 : 8}
                  fill={colors.bg}
                  stroke={colors.border}
                  strokeWidth={selected ? 2 : 1.5}
                />
              )}
              <text
                x={pos.cx}
                y={y + 15}
                textAnchor="middle"
                fontSize="8"
                fill={colors.text}
                opacity="0.72"
                fontFamily="var(--font-mono)"
              >
                {nodeTypes[node.type].label}
              </text>
              <text
                x={pos.cx}
                y={url ? pos.cy - 1 : pos.cy + 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={colors.text}
                fontFamily="var(--font-display)"
              >
                {label}
              </text>
              {url && (
                <text
                  x={pos.cx}
                  y={pos.cy + 14}
                  textAnchor="middle"
                  fontSize="8.5"
                  fill="var(--text-muted)"
                  fontFamily="var(--font-mono)"
                >
                  {truncateUrl(url)}
                </text>
              )}
              {editMode && (
                <>
                  <g
                    onClick={(event) => {
                      event.stopPropagation();
                      setPendingFrom(node.id);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x + NODE_W - 11}
                      cy={y + NODE_H - 11}
                      r="10"
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                    />
                    <text
                      x={x + NODE_W - 11}
                      y={y + NODE_H - 7}
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--accent-text)"
                      pointerEvents="none"
                    >
                      →
                    </text>
                  </g>
                  <g
                    onClick={(event) => {
                      event.stopPropagation();
                      onDeleteNode(node.id);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x + 11}
                      cy={y + 11}
                      r="9"
                      fill="color-mix(in srgb, var(--node-error) 18%, transparent)"
                      stroke="var(--node-error)"
                    />
                    <text
                      x={x + 11}
                      y={y + 15}
                      textAnchor="middle"
                      fontSize="9"
                      fill="var(--node-error)"
                      pointerEvents="none"
                    >
                      x
                    </text>
                  </g>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
