export const meta = {
  name: "extract-spec",
  description: "Extract SpecificationVault spec data from project codebase screens",
  phases: [
    { title: "Project", detail: "Generate project metadata entry" },
    { title: "Extract", detail: "Read each screen and generate Specification objects" },
    { title: "Assemble", detail: "Merge all specs into final data.ts patch" },
  ],
};

// args shape:
// {
//   targetPath: string,
//   projectId: string,
//   screens: Array<{ id, name, filePaths, category, estimatedComplexity, keyInteractions, notes }>,
//   projectSuggestion: { id, name, description, icon },
//   isNewProject: boolean
// }

const SPEC_SCHEMA = {
  type: "object",
  properties: {
    id: { type: "string" },
    projectId: { type: "string" },
    title: { type: "string" },
    category: { type: "string" },
    tags: { type: "array", items: { type: "string" } },
    updatedAt: { type: "string" },
    status: { type: "string", enum: ["approved", "review", "draft"] },
    content: { type: "string" },
    url: { type: "string" },
    queryParams: {
      type: "array",
      items: {
        type: "object",
        properties: {
          key: { type: "string" },
          value: { type: "string" },
          description: { type: "string" },
        },
        required: ["key"],
      },
    },
    usecases: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          description: { type: "string" },
          nodes: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                type: {
                  type: "string",
                  enum: ["start", "screen", "decision", "end", "error"],
                },
                label: { type: "string" },
                x: { type: "number" },
                y: { type: "number" },
                description: { type: "string" },
              },
              required: ["id", "type", "label", "x", "y", "description"],
            },
          },
          edges: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                from: { type: "string" },
                to: { type: "string" },
                label: { type: "string" },
              },
              required: ["id", "from", "to", "label"],
            },
          },
        },
        required: ["id", "title", "description", "nodes", "edges"],
      },
    },
  },
  required: [
    "id",
    "projectId",
    "title",
    "category",
    "tags",
    "updatedAt",
    "status",
    "content",
    "usecases",
  ],
};

const PROJECT_SCHEMA = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    description: { type: "string" },
    icon: { type: "string" },
    tokens: {
      type: "object",
      properties: {
        bg: { type: "string" },
        bgSurface: { type: "string" },
        bgCard: { type: "string" },
        border: { type: "string" },
        accent: { type: "string" },
        accentSoft: { type: "string" },
        accentText: { type: "string" },
        text: { type: "string" },
        textMuted: { type: "string" },
        textDim: { type: "string" },
        radius: { type: "string" },
        radiusSm: { type: "string" },
        fontDisplay: { type: "string" },
        fontMono: { type: "string" },
        tagBg: { type: "string" },
        tagText: { type: "string" },
        shadow: { type: "string" },
        nodeStart: { type: "string" },
        nodeEnd: { type: "string" },
        nodeError: { type: "string" },
      },
      required: [
        "bg",
        "bgSurface",
        "bgCard",
        "border",
        "accent",
        "accentSoft",
        "accentText",
        "text",
        "textMuted",
        "textDim",
        "radius",
        "radiusSm",
        "fontDisplay",
        "fontMono",
        "tagBg",
        "tagText",
        "shadow",
        "nodeStart",
        "nodeEnd",
        "nodeError",
      ],
    },
  },
  required: ["id", "name", "description", "icon", "tokens"],
};

const { targetPath, projectId, screens, projectSuggestion, isNewProject } = args;

// Phase 1: Generate Project entry (only if new)
phase("Project");

let projectEntry = null;
if (isNewProject) {
  projectEntry = await agent(
    `You are generating a SpecificationVault Project entry for a new project.

Project suggestion from codebase discovery:
${JSON.stringify(projectSuggestion, null, 2)}

Target codebase: ${targetPath}

Generate a complete Project object with:
- id: "${projectId}" (use exactly this)
- name: display name (from suggestion or improve it)
- description: one-line Japanese description of what this project is
- icon: a single Unicode symbol that fits the project's character (◆ ◈ ⬡ ✦ ◉ ⊕ ▸ etc.)
- tokens: a complete color theme. Design the tokens to feel distinct from the existing projects:
  * Aurora: dark purple (#A78BFA accent, dark background)
  * Forge: dark green terminal (#3FB950 accent)
  * Lumis: light enterprise blue (#0F62FE accent, white background)
  Choose a different personality. All token values must be valid CSS color strings or CSS values.
  accentSoft must be accent color + "22" (e.g., "#FF6B6B22")

Return the complete Project object as structured output.`,
    { label: "project-meta", schema: PROJECT_SCHEMA },
  );
  log(`Project entry generated: ${projectEntry?.name}`);
}

// Phase 2: Extract specs for each screen in parallel
phase("Extract");

const specResults = await pipeline(screens, async (screen) => {
  const filePathsStr = screen.filePaths.join(", ");
  const spec = await agent(
    `You are extracting a SpecificationVault Specification object from a real project screen.

## Target Screen
- Screen ID: ${screen.id}
- Screen Name: ${screen.name}
- Category: ${screen.category}
- Files: ${filePathsStr}
- Key interactions: ${(screen.keyInteractions || []).join(", ")}
- Notes: ${screen.notes || "none"}
- Complexity: ${screen.estimatedComplexity}
- URL (route, from inventory): ${screen.url || "(unknown — infer from route definitions / file path)"}
- Query params (from inventory): ${JSON.stringify(screen.queryParams || [])}

## Your Task
1. Read the screen files at ${targetPath} (use Read tool on each file path)
2. Analyze the component code to understand:
   - What the screen displays
   - What user actions are possible
   - What API calls or state changes occur
   - Navigation flows to/from this screen
   - The route path this screen maps to, and any query parameters it reads
     (useSearchParams / URLSearchParams / router.query / $_GET / <cfparam name="url.*"> etc.)
3. Generate a Specification object following the SpecificationVault format

## Specification Rules
- id: "${projectId}-${screen.id}"
- projectId: "${projectId}"
- title: Japanese screen name (e.g., "ログイン画面設計書")
- category: Japanese category (e.g., "認証・セキュリティ", "ダッシュボード", "設定", "一覧・検索")
- tags: 2-4 relevant English or Japanese tags
- updatedAt: "2026-06-27"
- status: "draft"
- content: Markdown string describing the screen spec. Include:
  * ## 概要 (overview)
  * ## 画面構成 (UI elements)
  * ## ユーザーアクション (user actions)
  * ## 受け入れ条件 with a gherkin block if meaningful
  Write in Japanese. Use real details from the code.
- url: the route path this screen maps to (e.g. "/", "/career/mandala", "/blog/:id").
  Keep dynamic segments as ":id". Prefer the inventory value above; otherwise infer from
  route definitions or the file path. Omit if it genuinely cannot be determined.
- queryParams: array of { key, value, description } for query params this screen reads.
  * key = param name, value = default or representative example, description = Japanese explanation of its purpose.
  * Read from useSearchParams / URLSearchParams / router.query / $_GET / <cfparam name="url.*"> etc.
  * Use the inventory value if present. Omit (or use []) when the screen reads no query params.
  * Do NOT restate the URL inside the content Markdown as a technical list — url/queryParams are structured fields.
- usecases: array of 1 usecase maximum for low/medium complexity, up to 2 for high
  Each usecase has:
  * nodes: FlowNode array. x/y are grid coords (col/row, 0-indexed integers). Max 8 nodes.
    - node types: "start", "screen", "decision", "end", "error"
    - label: max 10 chars (will be truncated at 12)
  * edges: connect nodes. label is the condition (e.g., "成功", "失敗", "キャンセル")
  IMPORTANT: Keep the flow a DAG (no back-edges/loops). Layout x=column, y=row.

Return the complete Specification object as structured output.`,
    { label: `extract:${screen.id}`, schema: SPEC_SCHEMA },
  );
  return spec;
});

const validSpecs = specResults.filter(Boolean);
log(`Extracted ${validSpecs.length}/${screens.length} specs`);

// Phase 3: Assemble final output
phase("Assemble");

const result = await agent(
  `You are assembling the final SpecificationVault data patch.

${
  isNewProject && projectEntry
    ? `## New Project Entry
${JSON.stringify(projectEntry, null, 2)}`
    : "## No new project (already exists in data.ts)"
}

## New Specs (${validSpecs.length} total)
${JSON.stringify(validSpecs, null, 2)}

## Your Task
Produce three TypeScript code snippets ready to paste into the SpecificationVault codebase:

1. **projectPatch** (empty string if no new project):
   The project object literal to add inside the \`projects\` record in data.ts.
   Format: \`  ${projectId}: { id: "${projectId}", name: "...", ... },\`

2. **specificationsPatch**:
   The Specification object literals to append to \`initialSpecifications\` array in data.ts.
   Each spec's content field must be written as a template literal string.
   IMPORTANT: If content contains backticks, escape them as \\\`.
   If a spec has \`url\` and/or \`queryParams\`, include them as object fields
   (omit them entirely when absent — they are optional):
     url: "/career/mandala",
     queryParams: [{ key: "area", value: "3", description: "詳細を開く領域番号" }],

3. **typesPatch** (empty string if project already exists):
   The updated ProjectId union type line for types.ts.
   Current line is: export type ProjectId = "aurora" | "forge" | "lumis";
   ${isNewProject ? `New line must add "${projectId}": export type ProjectId = "aurora" | "forge" | "lumis" | "${projectId}";` : "No change needed (project already exists)."}

Return a JSON object with keys "projectPatch", "specificationsPatch", and "typesPatch" (all strings of TypeScript code).`,
  {
    label: "assemble",
    schema: {
      type: "object",
      properties: {
        projectPatch: { type: "string" },
        specificationsPatch: { type: "string" },
        typesPatch: { type: "string" },
      },
      required: ["projectPatch", "specificationsPatch", "typesPatch"],
    },
  },
);

return {
  projectEntry,
  specs: validSpecs,
  patch: result,
  summary: {
    projectId,
    isNewProject,
    screensProcessed: validSpecs.length,
    screensFailed: screens.length - validSpecs.length,
    requiresTypesPatch: isNewProject && !!result?.typesPatch,
  },
};
