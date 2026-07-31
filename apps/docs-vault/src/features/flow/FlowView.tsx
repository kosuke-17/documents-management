import { useEffect, useState } from "react";
import { MoveHorizontal, MoveVertical, Pencil, Plus } from "lucide-react";
import { nodeTypes } from "../../constants";
import type { FlowNode, FlowNodeType, Specification, Usecase } from "../../types";
import { cx } from "../../utils/theme";
import { usePersistedState } from "../../hooks/usePersistedState";
import { FlowCanvas, type Orientation } from "./FlowCanvas";
import { NodePanel } from "./NodePanel";

export function FlowView({
  specification,
  updateSpecification,
}: {
  specification: Specification;
  updateSpecification: (specification: Specification) => void;
}) {
  const [activeUcId, setActiveUcId] = useState(specification.usecases[0]?.id ?? null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [orientation, setOrientation] = usePersistedState<Orientation>(
    "specification-vault:flowOrientation",
    "horizontal",
  );
  const [addLabel, setAddLabel] = useState("");
  const [addType, setAddType] = useState<FlowNodeType>("screen");
  const activeUc = specification.usecases.find((uc) => uc.id === activeUcId) ?? null;
  const selectedNode = activeUc?.nodes.find((node) => node.id === selectedNodeId) ?? null;

  useEffect(() => {
    setActiveUcId(specification.usecases[0]?.id ?? null);
    setSelectedNodeId(null);
  }, [specification.documentId]);

  const updateUsecase = (ucId: string, fn: (usecase: Usecase) => Usecase) => {
    updateSpecification({
      ...specification,
      usecases: specification.usecases.map((uc) => (uc.id === ucId ? fn(uc) : uc)),
    });
  };

  const addNode = () => {
    if (!activeUc || !addLabel.trim()) return;
    const maxX = activeUc.nodes.length ? Math.max(...activeUc.nodes.map((node) => node.x)) + 1 : 0;
    const node: FlowNode = {
      id: `n-${Date.now()}`,
      type: addType,
      label: addLabel.trim(),
      x: maxX,
      y: 0,
      description: "",
    };
    updateUsecase(activeUc.id, (uc) => ({ ...uc, nodes: [...uc.nodes, node] }));
    setAddLabel("");
  };

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
      <div className="glass flex min-h-12 items-center gap-2 overflow-x-auto border-b border-app-border px-3 py-2">
        {specification.usecases.map((uc) => (
          <button
            key={uc.id}
            className={cx(
              "whitespace-nowrap rounded-app-sm border px-3 py-1.5 text-sm",
              activeUcId === uc.id
                ? "border-app-accent/50 bg-app-accent-soft text-app-accent-text"
                : "border-transparent text-app-muted",
            )}
            onClick={() => {
              setActiveUcId(uc.id);
              setSelectedNodeId(null);
            }}
          >
            {uc.title}
          </button>
        ))}
        <button
          className="ml-auto inline-flex items-center gap-1 rounded-app-sm border border-app-border px-3 py-1.5 font-mono text-xs text-app-muted"
          onClick={() =>
            setOrientation((prev) => (prev === "horizontal" ? "vertical" : "horizontal"))
          }
          title={orientation === "horizontal" ? "縦向きに切り替え" : "横向きに切り替え"}
          aria-label={orientation === "horizontal" ? "縦向きに切り替え" : "横向きに切り替え"}
        >
          {orientation === "horizontal" ? (
            <>
              <MoveHorizontal size={13} />横
            </>
          ) : (
            <>
              <MoveVertical size={13} />縦
            </>
          )}
        </button>
        <button
          className={cx(
            "inline-flex items-center gap-1 rounded-app-sm border px-3 py-1.5 font-mono text-xs",
            editMode
              ? "border-app-accent/50 bg-app-accent-soft text-app-accent-text"
              : "border-app-border text-app-muted",
          )}
          onClick={() => setEditMode(!editMode)}
        >
          <Pencil size={13} />
          {editMode ? "編集中" : "編集"}
        </button>
      </div>
      {editMode && activeUc && (
        <div className="flex flex-wrap items-center gap-2 border-b border-app-border bg-app-accent-soft px-3 py-2">
          <span className="font-mono text-[0.68rem] text-app-muted">ノード追加</span>
          <select
            className="rounded-app-sm border border-app-border bg-app-bg px-2 py-1 text-xs text-app-text outline-none"
            value={addType}
            onChange={(event) => setAddType(event.target.value as FlowNodeType)}
          >
            {Object.entries(nodeTypes).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
          <input
            className="w-36 rounded-app-sm border border-app-border bg-app-bg px-2 py-1 text-xs text-app-text outline-none"
            value={addLabel}
            onChange={(event) => setAddLabel(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && addNode()}
            placeholder="ノード名"
          />
          <button
            className="inline-flex items-center gap-1 rounded-app-sm border border-app-accent/50 bg-app-surface px-2 py-1 text-xs text-app-accent-text"
            onClick={addNode}
          >
            <Plus size={13} />
            追加
          </button>
        </div>
      )}
      <div className="flex min-h-0 flex-1">
        {activeUc ? (
          <>
            <FlowCanvas
              usecase={activeUc}
              specificationUrl={specification.url}
              selectedNodeId={selectedNodeId}
              editMode={editMode}
              orientation={orientation}
              onSelectNode={setSelectedNodeId}
              onAddEdge={(from, to) =>
                updateUsecase(activeUc.id, (uc) => ({
                  ...uc,
                  edges: [...uc.edges, { id: `e-${Date.now()}`, from, to, label: "" }],
                }))
              }
              onDeleteNode={(id) => {
                updateUsecase(activeUc.id, (uc) => ({
                  ...uc,
                  nodes: uc.nodes.filter((node) => node.id !== id),
                  edges: uc.edges.filter((edge) => edge.from !== id && edge.to !== id),
                }));
                setSelectedNodeId(null);
              }}
              onDeleteEdge={(id) =>
                updateUsecase(activeUc.id, (uc) => ({
                  ...uc,
                  edges: uc.edges.filter((edge) => edge.id !== id),
                }))
              }
            />
            {selectedNode && (
              <NodePanel
                node={selectedNode}
                specificationUrl={specification.url}
                editMode={editMode}
                onUpdate={(node) =>
                  updateUsecase(activeUc.id, (uc) => ({
                    ...uc,
                    nodes: uc.nodes.map((item) => (item.id === node.id ? node : item)),
                  }))
                }
              />
            )}
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-sm text-app-dim">
            ユースケースがありません
          </div>
        )}
      </div>
    </div>
  );
}
