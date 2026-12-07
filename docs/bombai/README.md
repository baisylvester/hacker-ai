# BombAI

BombAI is an ARTEX-derived product for turning authorized website observations
into evidence-backed architecture and independent implementation specifications.

## Use

### Generate a prompt without a backend

Open **Blueprints**, enter a website URL and optional project name/rebuild
requirements, then select **Generate prompt**. Copy the result into your coding
agent or download it as a text file. This action runs locally, needs no task,
model profile or execution backend, and never contacts the target. It produces
instructions rather than pretending to have analyzed the website.

The prompt covers public-page observation, evidence-backed architecture mapping,
an independent implementation, and visual/functional validation. It separates
observed facts from inferred or unknown internals. Restricted areas still require
explicit authorization. Editing any input invalidates the generated text until
you regenerate it, so a previous target's prompt cannot be exported accidentally.

### Collect blueprint evidence with observation tasks

1. Deploy with the existing ARTEX installation instructions. Configure an LLM
   profile and the required runner/worker/egress sandbox. Configure browser tools
   if browser-based observation is needed. BombAI introduces no extra service.
2. Open **Blueprints** (`/function/blueprints`). Enter a clean HTTP(S) URL, project
   name and observation brief. Confirm your authority to document the target.
3. Expand **Run an observation task** and start observation. The existing task API creates a normal task with the
   `BOMBAI_BLUEPRINT_V1` contract, an exact-host allow rule, target gate enabled,
   coverage enabled, a one-hour deadline and a seed worker intent. The current
   model profile and normal task admission/sandbox checks apply.
4. Open the task for progress, scope approvals, test-account credentials, operator
   questions, pause/resume and failed-work recovery. The brief does not confer
   scope authority. Additional hosts require their own approval.
5. Workers write `tasks/<task-id>/<main|i<intent-id>>/bombai-blueprint.json` through
   their existing confined file tools. The review screen loads only these known
   locations through the authenticated workspace API and polls active tasks.
6. Review every reported evidence reference, confidence label, missing section and
   open question. Confirm review to enable JSON, Markdown, Mermaid and independent
   implementation-brief downloads. Refreshing invalidates that confirmation.

## What ships

- Product branding, logo and a dedicated task launcher/review screen.
- A versioned structured artifact format and worker collection skill.
- Eight architecture sections: pages, components, workflows, API, data,
  authentication, integrations and deployment.
- Observed/inferred/unknown labels, evidence references, dependency diagrams,
  acceptance checks, open questions and ordered reconstruction steps.
- Task/target validation, bounded artifact reads and deterministic fragment merging.
- Namespaced worker IDs preserve independent or conflicting observations rather
  than letting the last worker silently overwrite an earlier assertion.
- Invalid existing artifacts block exports and show their exact source location;
  missing artifacts remain visible as collection gaps.

## Trust and limits

This release produces a blueprint and implementation handoff. It does **not**
generate replacement application source, run visual comparisons, recover private
server code or determine an unseen database/deployment topology. Inferred designs
are proposals. Evidence references are agent-reported; schema validation checks
structure and reference consistency, not whether a screenshot or traffic record
actually proves a claim. The operator reviews that evidence in the existing task,
traffic and workspace interfaces.

Collection is instructed to be observational. This is task guidance layered on
the existing controls, **not a new read-only execution sandbox**. Existing command
approvals, target gates, network policies and operator monitoring remain important.
Do not put secrets in the brief. Use approved test accounts and synthetic data;
credentials belong in the existing encrypted task-credential controls. Exports
are local downloads and must be reviewed for sensitive data before sharing.

The review screen bounds each file to 1 MB and each task to 200 run directories.
It also bounds combined artifact text to 5 MB and aggregate claims/evidence to
2,000 each. Active-task exports include collection status and missing-run counts.
It does not recursively search arbitrary directories, follow paths from an
artifact, execute model-provided code or render model-supplied HTML. Large tasks
can be reviewed through the normal workspace interface. Artifacts persist and
archive with the task's existing workspace files; no database migration is needed.

## Compatibility and attribution

ARTEX's Go module, API routes, environment variables, authentication username,
storage keys and deployment/service names remain compatible. Visible product
branding is BombAI; the inherited engine and its operational documentation retain
ARTEX attribution. The upstream AGPL-3.0 license and notices are preserved.

## Validation

From `web/`:

```sh
npm ci
npm run test:bombai
npm run test:i18n
npx tsc --noEmit
npm run build:static
```

No target website is contacted by these checks. Automated unit/integration tests
use synthetic workspace artifacts and task inputs. An actual model/runner/browser
engagement requires a configured deployment and an authorized target.

For a synthetic UI demo, run `NEXT_PUBLIC_MOCK=1 npm run dev` (set the environment
variable using your shell's syntax). New blueprint tasks then finish with clearly
labeled demo artifacts; they never contact the entered website. Some new explanatory
copy uses English fallback in the existing translated interfaces.
