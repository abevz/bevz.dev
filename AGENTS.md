# bevz.dev contributor guide

## Instruction Files

- `AGENTS.md` is tracked in git and should live on `main` so new worktrees
  inherit it.
- Keep other instruction files as pointers to `AGENTS.md`.

## Git Workflow

- This repository should use a bare repo plus git worktrees.
- In the standard layout, each feature worktree has the bare repository at
  `../.bare/` and the main worktree at `../main/`.
- Treat `main` as read, update, and status only after the worktree layout is in
  place.
- Keep repository-wide instruction files in `main` so every new worktree starts
  with the same baseline.
- Make changes on feature branches in sibling worktrees alongside `main/`.
- One task means one branch, one sibling worktree, and one PR.
- Create new worktrees from `main`, then do task changes inside that sibling
  worktree.
- Do not push directly to `main`.
- Remove completed worktrees with `git worktree remove`, not raw directory
  deletion.

## Project Goal

- Build a personal portfolio site for `bevz.dev`.
- Optimize for hiring signal, not novelty for its own sake.
- The site should quickly show real platform/infrastructure work, project
  evidence, and a clean contact path.

## Source Of Truth

- Follow the project goals and constraints in this guide when making product
  decisions. Use `src/pages/` and `src/data/` to verify current routes and claims.
- Keep `README.md` and the planning docs in `docs/` aligned with the site.

## Product Constraints

- First release should stay static and cheap to host on Cloudflare Pages.
- Avoid backend work unless explicitly requested.
- Prefer content-first implementation with minimal JavaScript.
- Keep `/projects`, `/cv` and `/notes` easy to extend.

## Design Constraints

- Preserve the dark Ayu-inspired palette, warm accents and soft cyan links.
- Avoid generic white startup pages, purple defaults, and neon hacker tropes.
- Keep the tone professional, warm, technical, and readable.
- Mobile layout must be first-class, not a desktop afterthought.

## Implementation Guidance

- Prefer Astro for page structure and content rendering.
- Keep data for projects and profile content separate from presentation
  components where practical.
- Use semantic HTML, accessible contrast, visible focus states, and reduced
  motion support when adding animation.
- Start with a strong content skeleton before spending time on decorative polish.

## Content Guidance

- Emphasize concrete infrastructure projects over broad skill lists.
- Keep claims evidence-based and interview-useful.
- Distinguish between active projects, in-progress work, and future ideas.

## Attribution Rules

- Use human identities only for commit authors and committers.
- Omit tool credits from commit messages, trailers, PR descriptions and
  repository documentation.
