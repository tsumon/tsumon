import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  buildContributionEntries,
  fetchAuthoredPulls,
  groupMergedByRepository,
  renderContributionRows,
  renderContributionSummary,
  syncReadme,
} from "./update-project-status.mjs";

const metadata = {
  entries: {
    "alpha/project#10": {
      repositoryName: "Alpha Project",
      description: "修复 Alpha 问题。",
      summary: "Fix Alpha edge case",
    },
  },
  exclude: ["ignored/project#9"],
};

test("new external pull requests are included and ignored pull requests stay excluded", () => {
  const entries = buildContributionEntries(
    [
      {
        owner: "zeta",
        repo: "project",
        number: 3,
        title: "add zeta support",
        state: "open",
        merged_at: null,
        html_url: "https://github.com/zeta/project/pull/3",
      },
      {
        owner: "alpha",
        repo: "project",
        number: 10,
        title: "fallback title should not replace metadata",
        state: "closed",
        merged_at: "2026-09-18T00:00:00Z",
        html_url: "https://github.com/alpha/project/pull/10",
      },
      {
        owner: "ignored",
        repo: "project",
        number: 9,
        title: "obsolete duplicate",
        state: "closed",
        merged_at: null,
        html_url: "https://github.com/ignored/project/pull/9",
      },
      {
        owner: "closed",
        repo: "project",
        number: 8,
        title: "closed contribution should not appear",
        state: "closed",
        merged_at: null,
        html_url: "https://github.com/closed/project/pull/8",
      },
    ],
    metadata,
  );

  assert.deepEqual(
    entries.map(({ repositoryName, number, status }) => ({ repositoryName, number, status })),
    [
      { repositoryName: "Alpha Project", number: 10, status: "merged" },
      { repositoryName: "zeta/project", number: 3, status: "review" },
    ],
  );
  assert.equal(entries[0].description, "修复 Alpha 问题。");
  assert.equal(entries[0].summary, "Fix Alpha edge case");
  assert.equal(entries[1].description, "add zeta support");
  assert.equal(entries.some(({ owner }) => owner === "closed"), false);
});

test("manual contribution entries are included even when GitHub search cannot discover them", () => {
  const entries = buildContributionEntries([], {
    manual: {
      "processing/p5.js#9196": {
        title: "docs: add tsumon as a contributor for code",
        html_url: "https://github.com/processing/p5.js/pull/9196",
      },
    },
    entries: {
      "processing/p5.js#9196": {
        description: "加入贡献者名单。",
      },
    },
  });

  assert.deepEqual(
    entries.map(({ owner, repo, number, status, description }) => ({ owner, repo, number, status, description })),
    [{ owner: "processing", repo: "p5.js", number: 9196, status: "review", description: "加入贡献者名单。" }],
  );
});

test("rows are grouped by outcome and sorted by repository name", () => {
  const html = renderContributionRows([
    {
      owner: "zeta",
      repo: "project",
      number: 3,
      repositoryName: "Zeta",
      description: "zeta",
      status: "review",
      html_url: "https://github.com/zeta/project/pull/3",
    },
    {
      owner: "alpha",
      repo: "project",
      number: 10,
      repositoryName: "Alpha",
      description: "alpha",
      status: "review",
      html_url: "https://github.com/alpha/project/pull/10",
    },
    {
      owner: "beta",
      repo: "project",
      number: 2,
      repositoryName: "Beta",
      description: "beta",
      status: "merged",
      html_url: "https://github.com/beta/project/pull/2",
    },
  ]);

  assert.ok(html.indexOf("MERGED") < html.indexOf("IN REVIEW"));
  assert.match(html, /<td colspan="3" align="center"><strong>MERGED<\/strong>/);
  assert.match(html, /<td><a href="https:\/\/github\.com\/beta\/project"><span>beta\/<\/span><br><strong>project<\/strong><\/a><\/td>/);
  assert.ok(html.indexOf('href="https://github.com/beta/project"') < html.indexOf('href="https://github.com/alpha/project"'));
  assert.ok(html.indexOf('href="https://github.com/alpha/project"') < html.indexOf('href="https://github.com/zeta/project"'));
  assert.doesNotMatch(html, /CLOSED|not merged/);
});

test("summary groups merged PRs by repository sorted by count desc then repo name, and renders live badge strip", () => {
  const entries = buildContributionEntries(
    [
      {
        owner: "Tencent",
        repo: "WeKnora",
        number: 3807,
        title: "fix(models): honor OpenRouter native thinking",
        state: "closed",
        merged_at: "2026-10-01T00:00:00Z",
        html_url: "https://github.com/Tencent/WeKnora/pull/3807",
      },
      {
        owner: "Tencent",
        repo: "WeKnora",
        number: 5718,
        title: "fix(gitlab): import newly selected paths",
        state: "closed",
        merged_at: "2026-11-24T00:00:00Z",
        html_url: "https://github.com/Tencent/WeKnora/pull/5718",
      },
      {
        owner: "Tencent",
        repo: "WeKnora",
        number: 5660,
        title: "fix(wiki): survive slug races",
        state: "closed",
        merged_at: "2026-11-20T00:00:00Z",
        html_url: "https://github.com/Tencent/WeKnora/pull/5660",
      },
      {
        owner: "Tencent",
        repo: "WeKnora",
        number: 3618,
        title: "fix(lite): load dotenv",
        state: "closed",
        merged_at: "2026-09-29T00:00:00Z",
        html_url: "https://github.com/Tencent/WeKnora/pull/3618",
      },
      {
        owner: "infiniflow",
        repo: "ragflow",
        number: 22215,
        title: "fix(engine): pass ef to Infinity MatchDense",
        state: "closed",
        merged_at: "2026-11-22T00:00:00Z",
        html_url: "https://github.com/infiniflow/ragflow/pull/22215",
      },
      {
        owner: "1Panel-dev",
        repo: "MaxKB",
        number: 7182,
        title: "fix: skip degraded tool record",
        state: "closed",
        merged_at: "2026-10-10T00:00:00Z",
        html_url: "https://github.com/1Panel-dev/MaxKB/pull/7182",
      },
      {
        owner: "run-llama",
        repo: "liteparse",
        number: 720,
        title: "fix(extract): paint-over boxes",
        state: "open",
        merged_at: null,
        html_url: "https://github.com/run-llama/liteparse/pull/720",
      },
    ],
    {
      repositories: {
        "Tencent/WeKnora": { displayName: "WeKnora" },
        "infiniflow/ragflow": { displayName: "RAGFlow" },
        "1Panel-dev/MaxKB": { displayName: "MaxKB" },
      },
      entries: {
        "Tencent/WeKnora#3807": { summary: "Preserve OpenRouter native reasoning", highlight: true },
        "Tencent/WeKnora#5718": { summary: "Import newly selected GitLab paths", highlight: true },
        "Tencent/WeKnora#5660": { summary: "Survive batch wiki slug races", highlight: true },
        "infiniflow/ragflow#22215": { summary: "Pass HNSW ef to Infinity MatchDense" },
      },
    },
  );

  const groups = groupMergedByRepository(entries);
  assert.deepEqual(
    groups.map((g) => ({ slug: g.slug, count: g.pulls.length })),
    [
      { slug: "Tencent/WeKnora", count: 4 },
      { slug: "1Panel-dev/MaxKB", count: 1 },
      { slug: "infiniflow/ragflow", count: 1 },
    ],
  );

  const html = renderContributionSummary(entries);
  assert.match(html, /alt="6 merged across 3 OSS repos"/);
  assert.match(html, /alt="1 in review"/);
  assert.ok(html.indexOf("WeKnora") < html.indexOf("MaxKB"));
  assert.ok(html.indexOf("MaxKB") < html.indexOf("RAGFlow"));
  assert.match(html, /All 4 merged PRs:/);
  assert.match(html, /#5718.*#5660.*#3807.*#3618/);
  assert.match(html, /Pass HNSW ef to Infinity MatchDense.*#22215/);
  assert.doesNotMatch(html, /liteparse/);
});

test("pull discovery searches authored PRs and skips PRs in the profile owner's repositories", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (url.includes("/search/issues")) {
      return {
        ok: true,
        json: async () => ({
          total_count: 2,
          items: [
            { html_url: "https://github.com/anthropics/sandbox-runtime/pull/567" },
            { html_url: "https://github.com/tsumon/own-repo/pull/1" },
          ],
        }),
      };
    }

    return {
      ok: true,
      json: async () => ({ merged_at: null, state: "open", title: "timeout fix" }),
    };
  };

  const pulls = await fetchAuthoredPulls({ token: "test-token", fetchImpl });

  assert.deepEqual(pulls, [
    {
      owner: "anthropics",
      repo: "sandbox-runtime",
      number: 567,
      html_url: "https://github.com/anthropics/sandbox-runtime/pull/567",
      merged_at: null,
      state: "open",
      title: "timeout fix",
    },
  ]);
  assert.equal(calls.filter((url) => url.includes("/pull/1")).length, 0);
});

test("syncReadme updates both contribution summary and full log blocks idempotently", async () => {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "tsumon-sync-test-"));
  const readmePath = path.join(tempDir, "README.md");
  const metadataPath = path.join(tempDir, "metadata.json");

  await fs.writeFile(
    readmePath,
    [
      "# Profile",
      "<!-- contribution-summary:start -->",
      "stale summary",
      "<!-- contribution-summary:end -->",
      "<details>",
      "<table>",
      "  <!-- contribution-log:rows:start -->",
      "  stale rows",
      "  <!-- contribution-log:rows:end -->",
      "</table>",
      "</details>",
    ].join("\n"),
  );
  await fs.writeFile(
    metadataPath,
    JSON.stringify({
      repositories: { "infiniflow/ragflow": { displayName: "RAGFlow" } },
      entries: {
        "infiniflow/ragflow#22215": {
          description: "透传 HNSW ef。",
          summary: "Pass HNSW ef to Infinity MatchDense",
        },
      },
    }),
  );

  const fetchImpl = async (url) => {
    if (url.includes("/search/issues")) {
      return {
        ok: true,
        json: async () => ({
          total_count: 1,
          items: [{ html_url: "https://github.com/infiniflow/ragflow/pull/22215" }],
        }),
      };
    }
    return {
      ok: true,
      json: async () => ({
        merged_at: "2026-11-22T00:00:00Z",
        state: "closed",
        title: "fix(engine): pass ef",
      }),
    };
  };

  try {
    const first = await syncReadme({ readmePath, metadataPath, token: "test-token", fetchImpl });
    assert.equal(first.changed, true);
    assert.equal(first.count, 1);

    const updated = await fs.readFile(readmePath, "utf8");
    assert.match(updated, /alt="1 merged across 1 OSS repo"/);
    assert.match(updated, /<strong>RAGFlow<\/strong>/);
    assert.match(updated, /透传 HNSW ef。/);

    const second = await syncReadme({ readmePath, metadataPath, token: "test-token", fetchImpl });
    assert.equal(second.changed, false);
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
});

test("contribution-metadata.json has valid schema and PR keys", async () => {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const raw = await fs.readFile(path.join(dir, "contribution-metadata.json"), "utf8");
  const data = JSON.parse(raw);

  assert.ok(Array.isArray(data.exclude));
  assert.equal(typeof data.manual, "object");
  assert.equal(typeof data.entries, "object");

  const keyPattern = /^[^/\s]+\/[^#\s]+#\d+$/;
  for (const key of [...data.exclude, ...Object.keys(data.manual ?? {}), ...Object.keys(data.entries ?? {})]) {
    assert.match(key, keyPattern, `Invalid PR key: ${key}`);
  }
});
