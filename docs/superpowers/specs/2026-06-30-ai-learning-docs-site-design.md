# AI Learning Docs Site Design

Date: 2026-06-30
Status: Approved direction, awaiting written spec review

## Goal

Build a GitHub-hosted documentation site for recording AI learning notes. The site should feel visually close to `https://krystal1110.github.io/Argo/`: warm paper background, thick dark outlines, soft rounded surfaces, tactile shadows, playful accent colors, and a strong first screen. The content model should remain maintainable as a long-term learning archive.

## Audience

The primary user is the repository owner, who needs a pleasant place to write and revisit AI learning material. A secondary audience is public readers who may browse the site through GitHub Pages and follow the learning path.

## Recommended Approach

Use VitePress as the site foundation.

Reasons:

- Markdown-first authoring fits learning notes and future expansion.
- Static output is easy to deploy on GitHub Pages.
- The default doc search, sidebar, and routing reduce custom code.
- Theme customization can reproduce the Argo-inspired visual language without building a full app framework.

Alternatives considered:

- Pure hand-written static HTML would maximize visual control but make long-term document navigation and authoring harder.
- A portfolio-style React site would make the homepage more expressive but would distract from the core goal of maintaining learning documents.

## Information Architecture

The first version will include a homepage plus structured documentation sections:

```text
/
  index.md
docs/
  start-here/
  llm/
  prompt/
  agents/
  rag/
  papers/
  tools/
  logs/
```

Section intent:

- `start-here`: learning route, glossary, and recommended reading order.
- `llm`: model basics, transformer concepts, inference, fine-tuning, and evaluation.
- `prompt`: prompting patterns, reusable prompt templates, and examples.
- `agents`: agent concepts, Codex/Cursor workflows, tool use, memory, and planning.
- `rag`: retrieval, chunking, embeddings, reranking, and evaluation notes.
- `papers`: paper reading notes with problem, method, result, and takeaway.
- `tools`: AI development tools, CLI notes, IDE workflows, and automation experiments.
- `logs`: chronological learning journal entries.

## Homepage Design

The homepage should be the first-viewport signal for the project, not a generic landing page.

Hero content:

- Site title: `AI Learning Lab`.
- Short Chinese value statement: a personal map for learning LLMs, agents, RAG, prompts, papers, and AI tooling.
- Primary action: `开始学习`, linking to `docs/start-here/`.
- Secondary action: `查看日志`, linking to `docs/logs/`.
- A right-side learning board made from tactile cards:
  - Current focus.
  - Recent note.
  - Tool experiment.
  - Paper queue.

Below the hero:

- Topic grid for the major documentation sections.
- Recent logs list with dates.
- A small "how notes are written" section that explains the note template through content examples, not instructional UI text.

## Visual Language

The site should borrow the character of Argo without copying exact content.

Design tokens:

- Background: warm cream paper.
- Surface: near-white paper.
- Text: dark brown-black.
- Muted text: warm gray-brown.
- Accent colors: red, mint, blue, yellow, and soft purple.
- Borders: thick dark outlines, typically 2px to 3px.
- Shadows: hard offset shadows using the same dark outline color.
- Border radius: rounded and friendly, but not fully pill-shaped except for labels and buttons.

Interaction style:

- Buttons and cards may lift slightly on hover with a stronger offset shadow.
- Navigation should stay simple and readable.
- The site should avoid decorative gradient orbs, stock imagery, and marketing-heavy composition.

Typography:

- Prefer rounded system fonts where available.
- Keep letter spacing at 0.
- Avoid viewport-scaled type. Use fixed responsive steps so text remains readable and stable.

## Components

VitePress theme customization should define:

- Custom homepage layout using Markdown plus Vue components only if needed.
- Topic card component or CSS class for section links.
- Learning board card styles.
- Recent log list style.
- Global theme CSS variables for Argo-inspired colors, borders, radii, and shadows.
- Sidebar and navigation labels for the documentation sections.

Keep custom components small. Most content should remain Markdown.

## Data and Content Flow

Content is written as Markdown files in the repo. VitePress reads those files at build time and generates a static site. Navigation metadata lives in `.vitepress/config.ts`.

No runtime database, CMS, comments, authentication, or client-side persistence is required for the first version.

## Error Handling

The site should rely on VitePress defaults for missing routes and build errors. The implementation should add:

- A small helpful 404 page that links back to the learning route and homepage.
- Valid internal links for every homepage and sidebar entry.
- Build verification that catches broken Markdown or config errors.

## Deployment

The site should be ready for GitHub Pages.

Expected deliverables:

- `package.json` scripts for local development and production build.
- VitePress project structure.
- GitHub Pages workflow under `.github/workflows/`.
- README with local development and publishing notes.

Use `/AAAAAAAAAI/` as the production VitePress `base` path because this repository is intended to publish as a GitHub Pages project site. Local development still runs at `/`.

## Testing and Verification

Implementation should be verified with:

- Dependency installation.
- Production build command.
- Local preview or dev server.
- Browser screenshot check for desktop and mobile homepages.
- Link and layout sanity checks for major documentation sections.

Visual verification should confirm:

- The homepage resembles the Argo-inspired tactile style.
- The first screen clearly communicates the AI learning docs purpose.
- Text does not overflow cards, buttons, or navigation on mobile.
- The documentation pages remain readable and easy to maintain.

## Non-Goals

The first version will not include:

- User accounts.
- Comments.
- Search beyond what VitePress can provide by default or through simple configuration.
- A custom CMS.
- Analytics.
- A complex blog engine separate from documentation.

## Implementation Defaults

These defaults should be used for the first implementation and can be revised later if the project direction changes:

- Homepage title: `AI Learning Lab`.
- Homepage summary: `记录我学习 LLM、Agent、RAG、Prompt、论文和 AI 工具链的路线、笔记与实验。`
- Production base path: `/AAAAAAAAAI/`.
- The first sample notes should be concise starter notes that establish writing format, then grow over time.
