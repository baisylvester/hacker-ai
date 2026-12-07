import { createBlueprintTask } from "./bombai.ts";
import { loadBlueprintArtifacts } from "./bombai-artifacts.ts";
import assert from "node:assert/strict";
import test from "node:test";

process.env.NEXT_PUBLIC_MOCK = "1";
const { api } = await import("./api.ts");

test("launcher, existing task API and workspace review round-trip in the synthetic demo", async () => {
  const task = await api.createTask(
    createBlueprintTask("https://example.test/", "Demo store", "Observe listing pages."),
  );
  assert.match(task.id, /^[1-9]\d*$/);
  assert.equal(task.target_gate, true);
  assert.equal(task.status, "done");
  const listing = await api.tasks();
  assert.ok(listing.tasks.some((item) => item.id === task.id));
  const review = await loadBlueprintArtifacts(api, task.id, "https://example.test/");
  assert.equal(review.errors.length, 0);
  assert.equal(review.artifacts.length, 1);
  assert.equal(review.blueprint.task_id, task.id);
  assert.equal(review.blueprint.target_url, "https://example.test/");
  assert.match(review.blueprint.summary, /DEMO/);
  assert.match(review.blueprint.summary, /No website was visited/);
  assert.equal(review.blueprint.sections.data[0].confidence, "inferred");
  assert.equal(review.blueprint.sections.deployment[0].confidence, "unknown");
});
