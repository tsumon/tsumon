<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile-dark.svg" />
  <img src="./assets/profile-light.svg" width="100%" alt="tsumon — AI Systems, Hybrid Retrieval & Local-First Software" />
</picture>

<p align="center">
  <a href="#selected-work">Projects</a> ·
  <a href="#track-b--interactive-learning-skills--native-tools">Live Demos</a> ·
  <a href="#upstream-contributions">Contributions</a> ·
  <a href="https://tsumon.github.io">看得见的大模型 ↗</a>
</p>

I build agent runtimes, hybrid retrieval systems, and local-first software. I care about what happens after the demo: explicit approval gates, deterministic evals, and changes that can be cleanly reviewed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/pillars-dark.svg" />
  <img src="./assets/pillars-light.svg" width="100%" alt="Three Engineering Pillars: Agent Runtimes & Plugins, Hybrid Retrieval & OSS RAG, Interactive Guides & Native Tools" />
</picture>

## Selected work

### Track A · AI Systems, Agents & Retrieval

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/foundry">Foundry</a></h3>
      <p>Local-first software delivery workbench. Approve a plan, verify in an isolated sandbox, and export reviewable patches and reports.</p>
      <p><sub>Go · React · SQLite · 524 tests<br />v0.4.0 · macOS Apple Silicon · Windows x64<br /><a href="https://github.com/tsumon/foundry/releases/tag/v0.4.0">Downloads (v0.4.0) ↗</a> · <a href="https://github.com/tsumon/foundry/blob/main/docs/public/desktop-guide.md">Desktop guide ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/tenant-rag">tenant-rag</a></h3>
      <p>Multi-tenant hybrid retrieval (vector + FTS5) — from a zero-dependency single-file SQLite core to physical-isolation enterprise RAG.</p>
      <p><sub>Python · SQLite FTS5 · React 19<br />v0.6.0 · 0 core runtime deps · logical &amp; physical WAL isolation<br /><a href="https://github.com/tsumon/tenant-rag/releases/tag/v0.6.0">v0.6.0 release ↗</a> · <a href="https://github.com/tsumon/tenant-rag/blob/main/README.zh-CN.md">简体中文 ↗</a></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/agentloop">agentloop</a></h3>
      <p>Hand-crafted ReAct agent runtime with pluggable LLM backends, explicit tool approval gates, ledger-backed evals, and an SSE web UI — runs end-to-end with zero API key.</p>
      <p><sub>Python · FastAPI · SSE · MIT<br />v0.1.0 · 289 tests · 14/14 mock evals<br /><a href="https://github.com/tsumon/agentloop/releases/tag/v0.1.0">v0.1.0 release ↗</a> · <a href="https://github.com/tsumon/agentloop/blob/main/README.zh-CN.md">简体中文 ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/shortdrama-storyboard-plugin">Short-Drama Storyboard Plugin</a></h3>
      <p>Storyboard management plugin with an agent tool suite, dual-surface workbench panel, approval-gated deletion, and hot-upgrade support.</p>
      <p><sub>TypeScript · React · Agent Tools · Apache-2.0<br />v0.2.0 · approval-gated mutations · hot-upgrade lifecycle<br /><a href="https://github.com/tsumon/shortdrama-storyboard-plugin/releases/tag/v0.2.0">v0.2.0 release ↗</a> · <a href="https://github.com/tsumon/shortdrama-storyboard-plugin">Repository ↗</a></sub></p>
    </td>
  </tr>
</table>

### Track B · Interactive Learning, Skills & Native Tools

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/understanding-lab">Understanding Lab</a></h3>
      <p>A 12-chapter bilingual AI &amp; ML course. Make predictions, run deterministic experiments, and keep learning progress locally in your browser.</p>
      <p><sub>TypeScript · React · bilingual · local-first<br />Zero login · no API key · works offline<br /><a href="https://tsumon.github.io/understanding-lab/">Open Live Course ↗</a> · <a href="https://github.com/tsumon/understanding-lab/releases/tag/v0.2.0">Offline v0.2.0 ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/code-atlas-skill">Code Atlas Skill</a></h3>
      <p>Agent Skill (<code>SKILL.md</code>) that turns any codebase into a zero-dependency, single-file interactive source-code &amp; architecture atlas with grounded file/line checks.</p>
      <p><sub>Agent Skill · SVG Atlas · Python<br />v1.0.0 · multi-file chains · port spreading · SVG/Markdown export<br /><a href="https://tsumon.github.io/code-atlas-skill/">Live WeKnora Demo ↗</a> · <a href="https://github.com/tsumon/code-atlas-skill/releases/tag/v1.0.0">v1.0.0 release ↗</a></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://tsumon.github.io">看得见的大模型</a></h3>
      <p>Interactive, illustrated guide to how LLMs work — from tokenization and attention to reasoning and agents — with engineering, math, and ink-wash editions.</p>
      <p><sub>HTML · SVG / Canvas · zero runtime deps<br />Offline-ready · interactive visualizations · Chinese<br /><a href="https://tsumon.github.io">Read Online ↗</a> · <a href="https://github.com/tsumon/tsumon.github.io">Source ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3>Toolbelt</h3>
      <p>
        <a href="https://github.com/tsumon/skill-mcp"><strong>skill-mcp</strong></a> <sub>v0.2.0</sub> — local stdio MCP server capping active <code>SKILL.md</code> skills within a token budget.<br />
        <a href="https://github.com/tsumon/suite"><strong>Suite</strong></a> <sub>v0.3.0</sub> — Rust native Windows tray utility (screenshot, net speed, theme toggle).<br />
        <a href="https://github.com/tsumon/reminder-app-ios"><strong>Reminder · 循环提醒</strong></a> <sub>v2.11.1</sub> — escalating recurring reminders (<a href="https://github.com/tsumon/reminder-app-ios">iOS ↗</a> · <a href="https://github.com/tsumon/reminder-app-android">Android ↗</a>).<br />
        <a href="https://github.com/tsumon/StreamDock"><strong>StreamDock</strong></a> <sub>v1.5.0</sub> — single-binary Go Emby reverse-proxy panel.
      </p>
    </td>
  </tr>
</table>

## Upstream contributions

External open-source pull requests, automatically aggregated and synced daily from GitHub. Open PRs remain clearly separated in the collapsible log below.

<!-- contribution-summary:start -->
<p>
  <img src="https://img.shields.io/badge/merged-31%20across%2011%20OSS%20repos-1D7A68?style=flat-square" alt="31 merged across 11 OSS repos" />
  <img src="https://img.shields.io/badge/in%20review-38%20PRs-b8862b?style=flat-square" alt="38 in review" />
</p>

<table width="100%">
  <tr>
    <th width="200" align="left">Project</th>
    <th width="80" align="center">Merged</th>
    <th align="left">Merged work &amp; PRs</th>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/Tencent/WeKnora"><strong>WeKnora</strong></a><br><sub>Tencent/WeKnora</sub></td>
    <td align="center" valign="top"><strong>8</strong></td>
    <td valign="top">Import newly selected GitLab paths during incremental sync (<a href="https://github.com/Tencent/WeKnora/pull/5718">#5718</a>) · Survive batch wiki ingest slug races via get-or-create (<a href="https://github.com/Tencent/WeKnora/pull/5660">#5660</a>) · Preserve OpenRouter native reasoning settings over legacy defaults (<a href="https://github.com/Tencent/WeKnora/pull/3807">#3807</a>)<br><sub>All 8 merged PRs: <a href="https://github.com/Tencent/WeKnora/pull/5718">#5718</a> · <a href="https://github.com/Tencent/WeKnora/pull/5660">#5660</a> · <a href="https://github.com/Tencent/WeKnora/pull/5621">#5621</a> · <a href="https://github.com/Tencent/WeKnora/pull/4621">#4621</a> · <a href="https://github.com/Tencent/WeKnora/pull/4292">#4292</a> · <a href="https://github.com/Tencent/WeKnora/pull/4196">#4196</a> · <a href="https://github.com/Tencent/WeKnora/pull/3807">#3807</a> · <a href="https://github.com/Tencent/WeKnora/pull/3618">#3618</a></sub></td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/zhayujie/CowAgent"><strong>CowAgent</strong></a><br><sub>zhayujie/CowAgent</sub></td>
    <td align="center" valign="top"><strong>8</strong></td>
    <td valign="top">fix(web): list legacy single-provider custom models in session picker (<a href="https://github.com/zhayujie/CowAgent/pull/4666">#4666</a>) · Preserve tool-call breadcrumbs through context compaction (<a href="https://github.com/zhayujie/CowAgent/pull/3634">#3634</a>) · Optional Agent Mail Docker Compose profile (<a href="https://github.com/zhayujie/CowAgent/pull/3236">#3236</a>)<br><sub>All 8 merged PRs: <a href="https://github.com/zhayujie/CowAgent/pull/4666">#4666</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3634">#3634</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3236">#3236</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3190">#3190</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3162">#3162</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3161">#3161</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3155">#3155</a> · <a href="https://github.com/zhayujie/CowAgent/pull/3154">#3154</a></sub></td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/stablyai/orca"><strong>Orca</strong></a><br><sub>stablyai/orca</sub></td>
    <td align="center" valign="top"><strong>4</strong></td>
    <td valign="top">fix(usage): count both spellings of an accented macOS folder as one project (<a href="https://github.com/stablyai/orca/pull/87329">#87329</a>) · fix(tasks): keep explicit closed state on draft PR searches (<a href="https://github.com/stablyai/orca/pull/87327">#87327</a>) · fix(browser): advertise tab profile switch when orcad&#39;s sidecar supports it (<a href="https://github.com/stablyai/orca/pull/86963">#86963</a>)<br><sub>All 4 merged PRs: <a href="https://github.com/stablyai/orca/pull/87329">#87329</a> · <a href="https://github.com/stablyai/orca/pull/87327">#87327</a> · <a href="https://github.com/stablyai/orca/pull/86963">#86963</a> · <a href="https://github.com/stablyai/orca/pull/85098">#85098</a></sub></td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/HKUDS/DeepTutor"><strong>DeepTutor</strong></a><br><sub>HKUDS/DeepTutor</sub></td>
    <td align="center" valign="top"><strong>3</strong></td>
    <td valign="top">fix(rag): fall back to physical page when page_label is empty (<a href="https://github.com/HKUDS/DeepTutor/pull/4169">#4169</a>) · fix(config): propagate request context into config test worker (<a href="https://github.com/HKUDS/DeepTutor/pull/4138">#4138</a>) · fix(settings): add SiliconFlow China/Global region selector (<a href="https://github.com/HKUDS/DeepTutor/pull/4091">#4091</a>)<br><sub>All 3 merged PRs: <a href="https://github.com/HKUDS/DeepTutor/pull/4169">#4169</a> · <a href="https://github.com/HKUDS/DeepTutor/pull/4138">#4138</a> · <a href="https://github.com/HKUDS/DeepTutor/pull/4091">#4091</a></sub></td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/bytedance/deer-flow"><strong>deer-flow</strong></a><br><sub>bytedance/deer-flow</sub></td>
    <td align="center" valign="top"><strong>2</strong></td>
    <td valign="top">fix(runtime): report a cancelled child task as a run error, not an interrupt (<a href="https://github.com/bytedance/deer-flow/pull/9941">#9941</a>) · fix(pii): redact API keys written next to CJK text (<a href="https://github.com/bytedance/deer-flow/pull/9838">#9838</a>)<br><sub>All 2 merged PRs: <a href="https://github.com/bytedance/deer-flow/pull/9941">#9941</a> · <a href="https://github.com/bytedance/deer-flow/pull/9838">#9838</a></sub></td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/1Panel-dev/MaxKB"><strong>MaxKB</strong></a><br><sub>1Panel-dev/MaxKB</sub></td>
    <td align="center" valign="top"><strong>1</strong></td>
    <td valign="top">Skip degraded tool records for workflow tools (<a href="https://github.com/1Panel-dev/MaxKB/pull/7182">#7182</a>)</td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/infiniflow/ragflow"><strong>RAGFlow</strong></a><br><sub>infiniflow/ragflow</sub></td>
    <td align="center" valign="top"><strong>1</strong></td>
    <td valign="top">Pass HNSW search breadth (ef) to Infinity MatchDense so dense recall is not capped at topN (<a href="https://github.com/infiniflow/ragflow/pull/22215">#22215</a>)</td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/OpenHands/OpenHands"><strong>OpenHands</strong></a><br><sub>OpenHands/OpenHands</sub></td>
    <td align="center" valign="top"><strong>1</strong></td>
    <td valign="top">Align README Node.js version requirement with engines.node (<a href="https://github.com/OpenHands/OpenHands/pull/17410">#17410</a>)</td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/open-webui/open-webui"><strong>Open WebUI</strong></a><br><sub>open-webui/open-webui</sub></td>
    <td align="center" valign="top"><strong>1</strong></td>
    <td valign="top">Improve Simplified Chinese i18n translations (<a href="https://github.com/open-webui/open-webui/pull/30043">#30043</a>)</td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/processing/p5.js"><strong>p5.js</strong></a><br><sub>processing/p5.js</sub></td>
    <td align="center" valign="top"><strong>1</strong></td>
    <td valign="top">Parse p5.strands callback parameters and bodies from the AST (<a href="https://github.com/processing/p5.js/pull/9188">#9188</a>)</td>
  </tr>
  <tr>
    <td valign="top"><a href="https://github.com/promptfoo/promptfoo"><strong>promptfoo</strong></a><br><sub>promptfoo/promptfoo</sub></td>
    <td align="center" valign="top"><strong>1</strong></td>
    <td valign="top">fix(util): accept uppercase/mixed-case ;base64 indicator in parseDataUrl (<a href="https://github.com/promptfoo/promptfoo/pull/13650">#13650</a>)</td>
  </tr>
</table>
<!-- contribution-summary:end -->

<details>
<summary><strong>Full contribution log</strong> · merged &amp; in review · updated daily</summary>

External PRs, grouped by outcome and repository. Statuses are synced from GitHub; open PRs are not presented as merged contributions.

<table width="100%">
  <tr>
    <th width="260">Repository</th>
    <th width="610" align="center">Contribution</th>
    <th width="180">Status</th>
  </tr>
  <!-- contribution-log:rows:start -->
  <tr>
    <td colspan="3" align="center"><strong>MERGED</strong> <sub>landed upstream</sub></td>
  </tr>
  <tr>
        <td><a href="https://github.com/1Panel-dev/MaxKB"><span>1Panel-dev/</span><br><strong>MaxKB</strong></a></td>
        <td>工作流工具跳过降级工具记录，避免异常工具污染执行链路（修 <a href="https://github.com/1Panel-dev/MaxKB/issues/7053">#7053</a>）。</td>
        <td><a href="https://github.com/1Panel-dev/MaxKB/pull/7182"><img src="https://img.shields.io/badge/merged-7182-2ea44f?style=flat-square" alt="merged 7182"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/bytedance/deer-flow"><span>bytedance/</span><br><strong>deer-flow</strong></a></td>
        <td>fix(pii): redact API keys written next to CJK text</td>
        <td><a href="https://github.com/bytedance/deer-flow/pull/9838"><img src="https://img.shields.io/badge/merged-9838-2ea44f?style=flat-square" alt="merged 9838"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/bytedance/deer-flow"><span>bytedance/</span><br><strong>deer-flow</strong></a></td>
        <td>fix(runtime): report a cancelled child task as a run error, not an interrupt</td>
        <td><a href="https://github.com/bytedance/deer-flow/pull/9941"><img src="https://img.shields.io/badge/merged-9941-2ea44f?style=flat-square" alt="merged 9941"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/HKUDS/DeepTutor"><span>HKUDS/</span><br><strong>DeepTutor</strong></a></td>
        <td>fix(settings): add SiliconFlow China/Global region selector</td>
        <td><a href="https://github.com/HKUDS/DeepTutor/pull/4091"><img src="https://img.shields.io/badge/merged-4091-2ea44f?style=flat-square" alt="merged 4091"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/HKUDS/DeepTutor"><span>HKUDS/</span><br><strong>DeepTutor</strong></a></td>
        <td>fix(config): propagate request context into config test worker</td>
        <td><a href="https://github.com/HKUDS/DeepTutor/pull/4138"><img src="https://img.shields.io/badge/merged-4138-2ea44f?style=flat-square" alt="merged 4138"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/HKUDS/DeepTutor"><span>HKUDS/</span><br><strong>DeepTutor</strong></a></td>
        <td>fix(rag): fall back to physical page when page_label is empty</td>
        <td><a href="https://github.com/HKUDS/DeepTutor/pull/4169"><img src="https://img.shields.io/badge/merged-4169-2ea44f?style=flat-square" alt="merged 4169"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/infiniflow/ragflow"><span>infiniflow/</span><br><strong>ragflow</strong></a></td>
        <td>向 Infinity MatchDense 透传 HNSW 搜索宽度 <code>ef</code>，避免稠密检索召回受限于 <code>topN</code>。</td>
        <td><a href="https://github.com/infiniflow/ragflow/pull/22215"><img src="https://img.shields.io/badge/merged-22215-2ea44f?style=flat-square" alt="merged 22215"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/OpenHands/OpenHands"><span>OpenHands/</span><br><strong>OpenHands</strong></a></td>
        <td>README Node.js 版本要求与 <code>engines.node</code> 对齐。</td>
        <td><a href="https://github.com/OpenHands/OpenHands/pull/17410"><img src="https://img.shields.io/badge/merged-17410-2ea44f?style=flat-square" alt="merged 17410"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/open-webui/open-webui"><span>open-webui/</span><br><strong>open-webui</strong></a></td>
        <td>简体中文 i18n 翻译改进。</td>
        <td><a href="https://github.com/open-webui/open-webui/pull/30043"><img src="https://img.shields.io/badge/merged-30043-2ea44f?style=flat-square" alt="merged 30043"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/processing/p5.js"><span>processing/</span><br><strong>p5.js</strong></a></td>
        <td>从 AST 解析 p5.strands 回调参数与函数体，修复单参数箭头函数（修 <a href="https://github.com/processing/p5.js/issues/9180">#9180</a>）。</td>
        <td><a href="https://github.com/processing/p5.js/pull/9188"><img src="https://img.shields.io/badge/merged-9188-2ea44f?style=flat-square" alt="merged 9188"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/promptfoo/promptfoo"><span>promptfoo/</span><br><strong>promptfoo</strong></a></td>
        <td>fix(util): accept uppercase/mixed-case ;base64 indicator in parseDataUrl</td>
        <td><a href="https://github.com/promptfoo/promptfoo/pull/13650"><img src="https://img.shields.io/badge/merged-13650-2ea44f?style=flat-square" alt="merged 13650"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/stablyai/orca"><span>stablyai/</span><br><strong>orca</strong></a></td>
        <td>fix(repos): clear the base branch on a paired server when choosing &quot;Use primary&quot;</td>
        <td><a href="https://github.com/stablyai/orca/pull/85098"><img src="https://img.shields.io/badge/merged-85098-2ea44f?style=flat-square" alt="merged 85098"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/stablyai/orca"><span>stablyai/</span><br><strong>orca</strong></a></td>
        <td>fix(browser): advertise tab profile switch when orcad&#39;s sidecar supports it</td>
        <td><a href="https://github.com/stablyai/orca/pull/86963"><img src="https://img.shields.io/badge/merged-86963-2ea44f?style=flat-square" alt="merged 86963"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/stablyai/orca"><span>stablyai/</span><br><strong>orca</strong></a></td>
        <td>fix(tasks): keep explicit closed state on draft PR searches</td>
        <td><a href="https://github.com/stablyai/orca/pull/87327"><img src="https://img.shields.io/badge/merged-87327-2ea44f?style=flat-square" alt="merged 87327"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/stablyai/orca"><span>stablyai/</span><br><strong>orca</strong></a></td>
        <td>fix(usage): count both spellings of an accented macOS folder as one project</td>
        <td><a href="https://github.com/stablyai/orca/pull/87329"><img src="https://img.shields.io/badge/merged-87329-2ea44f?style=flat-square" alt="merged 87329"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>修复 Lite 启动时未加载 .env 配置，并保留 ENV_FILE 与进程变量优先级。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/3618"><img src="https://img.shields.io/badge/merged-3618-2ea44f?style=flat-square" alt="merged 3618"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>OpenRouter 旧版默认 thinking_control 不再覆盖原生 reasoning 设置。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/3807"><img src="https://img.shields.io/badge/merged-3807-2ea44f?style=flat-square" alt="merged 3807"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>导入非联合 skills.sh 技能时补充明确错误提示，避免静默失败。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/4196"><img src="https://img.shields.io/badge/merged-4196-2ea44f?style=flat-square" alt="merged 4196"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>知识库删除时为 Wiki 清理分配独立长超时预算，避免误超时中断。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/4292"><img src="https://img.shields.io/badge/merged-4292-2ea44f?style=flat-square" alt="merged 4292"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>补齐缺失的 <code>POST /knowledge-bases/:id/rebuild-index</code> 路由。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/4621"><img src="https://img.shields.io/badge/merged-4621-2ea44f?style=flat-square" alt="merged 4621"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>修复单个位移单元导致后续 source locator 全部失配的问题。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/5621"><img src="https://img.shields.io/badge/merged-5621-2ea44f?style=flat-square" alt="merged 5621"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>批量写入 Wiki 时改为 get-or-create，避免并发 slug 竞态失败。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/5660"><img src="https://img.shields.io/badge/merged-5660-2ea44f?style=flat-square" alt="merged 5660"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>GitLab 增量同步在 commit 未变时，也能导入新勾选的路径。</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/5718"><img src="https://img.shields.io/badge/merged-5718-2ea44f?style=flat-square" alt="merged 5718"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>控制台侧栏版本号一键源码更新，修 <a href="https://github.com/zhayujie/CowAgent/issues/3148">#3148</a>。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3154"><img src="https://img.shields.io/badge/merged-3154-2ea44f?style=flat-square" alt="merged 3154"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>Web / 桌面配置 MCP 和 skills，修 <a href="https://github.com/zhayujie/CowAgent/issues/3114">#3114</a>。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3155"><img src="https://img.shields.io/badge/merged-3155-2ea44f?style=flat-square" alt="merged 3155"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>钉钉收文件，交给 agent。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3161"><img src="https://img.shields.io/badge/merged-3161-2ea44f?style=flat-square" alt="merged 3161"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>钉钉流式 markdown 卡片。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3162"><img src="https://img.shields.io/badge/merged-3162-2ea44f?style=flat-square" alt="merged 3162"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>LLM 流式输出期间探测 steer inbox。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3190"><img src="https://img.shields.io/badge/merged-3190-2ea44f?style=flat-square" alt="merged 3190"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>新增可选的 Agent Mail Docker Compose profile，按需启用邮件协同服务。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3236"><img src="https://img.shields.io/badge/merged-3236-2ea44f?style=flat-square" alt="merged 3236"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>上下文压缩期间保留 tool-call breadcrumb，避免多步调用轨迹丢失。</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3634"><img src="https://img.shields.io/badge/merged-3634-2ea44f?style=flat-square" alt="merged 3634"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>fix(web): list legacy single-provider custom models in session picker</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/4666"><img src="https://img.shields.io/badge/merged-4666-2ea44f?style=flat-square" alt="merged 4666"/></a></td>
      </tr>
  <tr>
    <td colspan="3" align="center"><strong>IN REVIEW</strong> <sub>awaiting maintainer review</sub></td>
  </tr>
  <tr>
        <td><a href="https://github.com/agentscope-ai/agentscope"><span>agentscope-ai/</span><br><strong>agentscope</strong></a></td>
        <td>fix(storage): claim Redis skill/MCP names atomically so concurrent creations cannot both win</td>
        <td><a href="https://github.com/agentscope-ai/agentscope/pull/5135"><img src="https://img.shields.io/badge/review-5135-d4a72c?style=flat-square" alt="review 5135"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/agentscope-ai/agentscope"><span>agentscope-ai/</span><br><strong>agentscope</strong></a></td>
        <td>fix(rag): stop truncating MilvusLiteStore.list_chunks at 16384 rows</td>
        <td><a href="https://github.com/agentscope-ai/agentscope/pull/5342"><img src="https://img.shields.io/badge/review-5342-d4a72c?style=flat-square" alt="review 5342"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/agentscope-ai/QwenPaw"><span>agentscope-ai/</span><br><strong>QwenPaw</strong></a></td>
        <td>fix(console): stop single ~ from rendering as strikethrough in chat markdown</td>
        <td><a href="https://github.com/agentscope-ai/QwenPaw/pull/9495"><img src="https://img.shields.io/badge/review-9495-d4a72c?style=flat-square" alt="review 9495"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/agentscope-ai/QwenPaw"><span>agentscope-ai/</span><br><strong>QwenPaw</strong></a></td>
        <td>fix(agents): honor supports_audio=false and recognize the input_audio rejection</td>
        <td><a href="https://github.com/agentscope-ai/QwenPaw/pull/9538"><img src="https://img.shields.io/badge/review-9538-d4a72c?style=flat-square" alt="review 9538"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/agentscope-ai/QwenPaw"><span>agentscope-ai/</span><br><strong>QwenPaw</strong></a></td>
        <td>fix(sandbox): enforce deny_paths under system read-only paths</td>
        <td><a href="https://github.com/agentscope-ai/QwenPaw/pull/9539"><img src="https://img.shields.io/badge/review-9539-d4a72c?style=flat-square" alt="review 9539"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/anthropic-sdk-python"><span>anthropics/</span><br><strong>anthropic-sdk-python</strong></a></td>
        <td>流式后续 <code>message_delta</code> 省略 <code>stop_*</code> 字段时保留已收到的终止状态。</td>
        <td><a href="https://github.com/anthropics/anthropic-sdk-python/pull/1941"><img src="https://img.shields.io/badge/review-1941-d4a72c?style=flat-square" alt="review 1941"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/sandbox-runtime"><span>anthropics/</span><br><strong>sandbox-runtime</strong></a></td>
        <td>区分 <code>whichSync</code> 超时与二进制不存在。</td>
        <td><a href="https://github.com/anthropics/sandbox-runtime/pull/567"><img src="https://img.shields.io/badge/review-567-d4a72c?style=flat-square" alt="review 567"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/sandbox-runtime"><span>anthropics/</span><br><strong>sandbox-runtime</strong></a></td>
        <td>仅当正文实际变化时才保留 <code>Content-Length</code> 处理。</td>
        <td><a href="https://github.com/anthropics/sandbox-runtime/pull/568"><img src="https://img.shields.io/badge/review-568-d4a72c?style=flat-square" alt="review 568"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/sandbox-runtime"><span>anthropics/</span><br><strong>sandbox-runtime</strong></a></td>
        <td>在允许写入路径内拦截 <code>unlink</code> / <code>rename</code>，防止绕过沙箱删除。</td>
        <td><a href="https://github.com/anthropics/sandbox-runtime/pull/572"><img src="https://img.shields.io/badge/review-572-d4a72c?style=flat-square" alt="review 572"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/assafelovic/gpt-researcher"><span>assafelovic/</span><br><strong>gpt-researcher</strong></a></td>
        <td>fix(markdown): keep HTML line breaks in extracted section text</td>
        <td><a href="https://github.com/assafelovic/gpt-researcher/pull/2689"><img src="https://img.shields.io/badge/review-2689-d4a72c?style=flat-square" alt="review 2689"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/BerriAI/litellm"><span>BerriAI/</span><br><strong>litellm</strong></a></td>
        <td>fix(anthropic): emit one tool_result shape for string and list tool content</td>
        <td><a href="https://github.com/BerriAI/litellm/pull/62028"><img src="https://img.shields.io/badge/review-62028-d4a72c?style=flat-square" alt="review 62028"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/bytedance/deer-flow"><span>bytedance/</span><br><strong>deer-flow</strong></a></td>
        <td>fix(skills): ignore directory mtime drift in shared projection views</td>
        <td><a href="https://github.com/bytedance/deer-flow/pull/9968"><img src="https://img.shields.io/badge/review-9968-d4a72c?style=flat-square" alt="review 9968"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/bytedance/deer-flow"><span>bytedance/</span><br><strong>deer-flow</strong></a></td>
        <td>fix(uploads): do not let synthetic hint shadow current upload</td>
        <td><a href="https://github.com/bytedance/deer-flow/pull/10160"><img src="https://img.shields.io/badge/review-10160-d4a72c?style=flat-square" alt="review 10160"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/crewAIInc/crewAI"><span>crewAIInc/</span><br><strong>crewAI</strong></a></td>
        <td>fix(a2a): do not report a still-pending task as completed when the stream ends</td>
        <td><a href="https://github.com/crewAIInc/crewAI/pull/11796"><img src="https://img.shields.io/badge/review-11796-d4a72c?style=flat-square" alt="review 11796"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/deepset-ai/haystack"><span>deepset-ai/</span><br><strong>haystack</strong></a></td>
        <td>fix: make set metadata values hashable for deduplication</td>
        <td><a href="https://github.com/deepset-ai/haystack/pull/14536"><img src="https://img.shields.io/badge/review-14536-d4a72c?style=flat-square" alt="review 14536"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/getzep/graphiti"><span>getzep/</span><br><strong>graphiti</strong></a></td>
        <td>fix(edges): contradiction wins when a fact is both duplicate and contradicted</td>
        <td><a href="https://github.com/getzep/graphiti/pull/2398"><img src="https://img.shields.io/badge/review-2398-d4a72c?style=flat-square" alt="review 2398"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/google-gemini/gemini-cli"><span>google-gemini/</span><br><strong>gemini-cli</strong></a></td>
        <td>fix(cli): keep settings.json symlink intact on save by writing through to its target</td>
        <td><a href="https://github.com/google-gemini/gemini-cli/pull/31089"><img src="https://img.shields.io/badge/review-31089-d4a72c?style=flat-square" alt="review 31089"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/google-gemini/gemini-cli"><span>google-gemini/</span><br><strong>gemini-cli</strong></a></td>
        <td>fix(cli): return -32002 for unknown ACP session/load id</td>
        <td><a href="https://github.com/google-gemini/gemini-cli/pull/31188"><img src="https://img.shields.io/badge/review-31188-d4a72c?style=flat-square" alt="review 31188"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/google-gemini/gemini-cli"><span>google-gemini/</span><br><strong>gemini-cli</strong></a></td>
        <td>fix(core): do not run queued batches after the active batch is cancelled</td>
        <td><a href="https://github.com/google-gemini/gemini-cli/pull/31205"><img src="https://img.shields.io/badge/review-31205-d4a72c?style=flat-square" alt="review 31205"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/langgenius/dify"><span>langgenius/</span><br><strong>dify</strong></a></td>
        <td>fix(api): follow drive pagination cursor after an empty page</td>
        <td><a href="https://github.com/langgenius/dify/pull/49574"><img src="https://img.shields.io/badge/review-49574-d4a72c?style=flat-square" alt="review 49574"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/langgenius/dify"><span>langgenius/</span><br><strong>dify</strong></a></td>
        <td>fix(web): remove stale precompressed files when rerunning precompression</td>
        <td><a href="https://github.com/langgenius/dify/pull/49625"><img src="https://img.shields.io/badge/review-49625-d4a72c?style=flat-square" alt="review 49625"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/langgenius/dify"><span>langgenius/</span><br><strong>dify</strong></a></td>
        <td>fix(docker): mask sensitive values in env sync report</td>
        <td><a href="https://github.com/langgenius/dify/pull/49950"><img src="https://img.shields.io/badge/review-49950-d4a72c?style=flat-square" alt="review 49950"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/LibreChat-AI/LibreChat"><span>LibreChat-AI/</span><br><strong>LibreChat</strong></a></td>
        <td>🩹 fix: Report Each PII Audit Finding Once per Request</td>
        <td><a href="https://github.com/LibreChat-AI/LibreChat/pull/22354"><img src="https://img.shields.io/badge/review-22354-d4a72c?style=flat-square" alt="review 22354"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/promptfoo/promptfoo"><span>promptfoo/</span><br><strong>promptfoo</strong></a></td>
        <td>fix(google): inline local $ref schemas in sanitizeSchemaForGemini</td>
        <td><a href="https://github.com/promptfoo/promptfoo/pull/13584"><img src="https://img.shields.io/badge/review-13584-d4a72c?style=flat-square" alt="review 13584"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/raphaelmansuy/edgequake"><span>raphaelmansuy/</span><br><strong>edgequake</strong></a></td>
        <td>fix(query): render command-free escaped display math</td>
        <td><a href="https://github.com/raphaelmansuy/edgequake/pull/584"><img src="https://img.shields.io/badge/review-584-d4a72c?style=flat-square" alt="review 584"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/stablyai/orca"><span>stablyai/</span><br><strong>orca</strong></a></td>
        <td>fix(agent-cli-update): do not treat the native installer&#39;s autoUpdates pair as an opt-out</td>
        <td><a href="https://github.com/stablyai/orca/pull/93544"><img src="https://img.shields.io/badge/review-93544-d4a72c?style=flat-square" alt="review 93544"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(docreader): keep the full page for straight scans instead of content-cropping</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/7296"><img src="https://img.shields.io/badge/review-7296-d4a72c?style=flat-square" alt="review 7296"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(feishu): replace card with static final content at EndStream</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/7346"><img src="https://img.shields.io/badge/review-7346-d4a72c?style=flat-square" alt="review 7346"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(im): persist explicit enabled=false when creating an IM channel</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/7435"><img src="https://img.shields.io/badge/review-7435-d4a72c?style=flat-square" alt="review 7435"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(frontend): keep cross-tenant shared agents read-only in selector and deep links</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/7436"><img src="https://img.shields.io/badge/review-7436-d4a72c?style=flat-square" alt="review 7436"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/topoteretes/cognee"><span>topoteretes/</span><br><strong>cognee</strong></a></td>
        <td>fix(storage): reject file:// URIs with a non-local host on Unix</td>
        <td><a href="https://github.com/topoteretes/cognee/pull/7482"><img src="https://img.shields.io/badge/review-7482-d4a72c?style=flat-square" alt="review 7482"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/topoteretes/cognee"><span>topoteretes/</span><br><strong>cognee</strong></a></td>
        <td>fix(cache): handle open-ended and empty trace session ranges</td>
        <td><a href="https://github.com/topoteretes/cognee/pull/7509"><img src="https://img.shields.io/badge/review-7509-d4a72c?style=flat-square" alt="review 7509"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/topoteretes/cognee"><span>topoteretes/</span><br><strong>cognee</strong></a></td>
        <td>fix(pipelines): scope background runs to each resolved dataset</td>
        <td><a href="https://github.com/topoteretes/cognee/pull/7511"><img src="https://img.shields.io/badge/review-7511-d4a72c?style=flat-square" alt="review 7511"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/topoteretes/cognee"><span>topoteretes/</span><br><strong>cognee</strong></a></td>
        <td>fix(relational): make get_data list filters work and validate identifiers</td>
        <td><a href="https://github.com/topoteretes/cognee/pull/7512"><img src="https://img.shields.io/badge/review-7512-d4a72c?style=flat-square" alt="review 7512"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/VectifyAI/PageIndex"><span>VectifyAI/</span><br><strong>PageIndex</strong></a></td>
        <td>节点摘要触发输出长度上限时自动降级回退，避免整次索引中断。</td>
        <td><a href="https://github.com/VectifyAI/PageIndex/pull/731"><img src="https://img.shields.io/badge/review-731-d4a72c?style=flat-square" alt="review 731"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/VectifyAI/PageIndex"><span>VectifyAI/</span><br><strong>PageIndex</strong></a></td>
        <td>将 Markdown 与视觉示例从 GPT-4.1 迁移至当前可用模型。</td>
        <td><a href="https://github.com/VectifyAI/PageIndex/pull/736"><img src="https://img.shields.io/badge/review-736-d4a72c?style=flat-square" alt="review 736"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/vibrantlabsai/ragas"><span>vibrantlabsai/</span><br><strong>ragas</strong></a></td>
        <td>fix(cost): return zero totals from CostCallbackHandler before any LLM call</td>
        <td><a href="https://github.com/vibrantlabsai/ragas/pull/3384"><img src="https://img.shields.io/badge/review-3384-d4a72c?style=flat-square" alt="review 3384"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/vibrantlabsai/ragas"><span>vibrantlabsai/</span><br><strong>ragas</strong></a></td>
        <td>fix(llms): honor bypass_temperature in synchronous generate_text wrappers</td>
        <td><a href="https://github.com/vibrantlabsai/ragas/pull/3431"><img src="https://img.shields.io/badge/review-3431-d4a72c?style=flat-square" alt="review 3431"/></a></td>
      </tr>
  <!-- contribution-log:rows:end -->
</table>

</details>

---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tsumon/tsumon/output/github-contribution-grid-snake-dark.svg" />
  <img src="https://raw.githubusercontent.com/tsumon/tsumon/output/github-contribution-grid-snake.svg" width="100%" alt="A snake tracing my GitHub contribution grid" />
</picture>

<p align="center">
  <a href="https://github.com/tsumon?tab=repositories">All repositories</a>
  · <a href="https://tsumon.github.io">看得见的大模型</a>
  · <a href="https://tsumon.github.io/understanding-lab/">Understanding Lab</a>
  · <a href="https://github.com/tsumon/tsumon">Profile source</a>
</p>
