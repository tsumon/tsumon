<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile-dark.svg" />
  <img src="./assets/profile-light.svg" width="100%" alt="tsumon — AI engineering and local-first software" />
</picture>

<p align="center">
  <strong>Build useful systems. Leave clean diffs.</strong><br />
  写一些能跑的东西。
</p>

<p align="center">
  <a href="#selected-work">Projects</a> ·
  <a href="https://tsumon.github.io/code-atlas-skill/">Code Atlas Demo ↗</a> ·
  <a href="https://tsumon.github.io/understanding-lab/">Understanding Lab ↗</a> ·
  <a href="#upstream-contributions">Contributions</a> ·
  <a href="https://tsumon.github.io">Illustrated LLM guide ↗</a>
</p>

I build agent workflows, retrieval tools, and local-first apps. I care about what happens after the demo: explicit controls, reproducible experiments, and changes that can be reviewed.

## Selected work

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/code-atlas-skill">Code Atlas Skill</a></h3>
      <p>Agent Skill (<code>SKILL.md</code>) that turns any codebase into a zero-dependency, single-file interactive source-code &amp; architecture atlas with grounded file/line checks.</p>
      <p><sub>Agent Skill · SVG Atlas · Python<br />Multi-file chains · Port spreading · SVG/Markdown export<br /><a href="https://tsumon.github.io/code-atlas-skill/">Live WeKnora Demo ↗</a> · <a href="https://github.com/tsumon/code-atlas-skill">Repository ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/understanding-lab">Understanding Lab</a></h3>
      <p>A 12-chapter bilingual AI &amp; ML course. Make predictions, run deterministic experiments, and keep learning progress locally in your browser.</p>
      <p><sub>TypeScript · React · bilingual · local-first<br />Zero login · no API key · works offline<br /><a href="https://tsumon.github.io/understanding-lab/">Open Live Course ↗</a> · <a href="https://github.com/tsumon/understanding-lab/releases/tag/v0.2.0">Offline v0.2.0 ↗</a></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/foundry">Foundry</a></h3>
      <p>A local-first software delivery workbench. Approve a plan, verify in an isolated sandbox, and export reviewable patches and reports.</p>
      <p><sub>Go · React · SQLite<br />v0.4.0 · macOS Apple Silicon · Windows x64<br /><a href="https://github.com/tsumon/foundry/releases/tag/v0.4.0">Downloads (v0.4.0) ↗</a> · <a href="https://github.com/tsumon/foundry/blob/main/docs/public/desktop-guide.md">Desktop guide ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/tenant-rag">tenant-rag</a></h3>
      <p>Multi-tenant hybrid retrieval (vector + FTS5) — from a zero-dependency single-file SQLite core to physical-isolation enterprise RAG.</p>
      <p><sub>Python · SQLite FTS5 · React 19<br />v0.6.0 · 0 core runtime deps · logical &amp; physical WAL isolation<br /><a href="https://github.com/tsumon/tenant-rag/releases/tag/v0.6.0">v0.6.0 release ↗</a> · <a href="https://github.com/tsumon/tenant-rag/blob/main/README.zh-CN.md">简体中文 ↗</a></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/skill-mcp">skill-mcp</a></h3>
      <p>A local stdio MCP server that picks at most 3 <code>SKILL.md</code> skills within a token budget and enforces a host contract.</p>
      <p><sub>TypeScript · MCP · local stdio<br />Hard cap of 3 skills · keeps agent context small<br /><a href="https://github.com/tsumon/skill-mcp/releases/tag/v0.2.0">v0.2.0 release ↗</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/tsumon/reminder-app-ios">Reminder · 循环提醒</a></h3>
      <p>Recurring reminders with escalating alerts that only advance to the next cycle after explicit confirmation.</p>
      <p><sub>SwiftUI · Kotlin / Jetpack Compose · local storage<br /><a href="https://github.com/tsumon/reminder-app-ios">iOS source ↗</a> · <a href="https://github.com/tsumon/reminder-app-android">Android source ↗</a></sub></p>
    </td>
  </tr>
</table>

### Smaller tools, deeper notes

- **[Suite](https://github.com/tsumon/suite)** / **[StreamDock](https://github.com/tsumon/StreamDock)** — a Windows tray utility and an Emby reverse-proxy panel.
- **[看得见的大模型](https://tsumon.github.io)** — an illustrated, hands-on guide to LLMs, written in Chinese.

## Upstream contributions

Projects where my contributions have been merged upstream, with merged PRs linked for each project. The full history is preserved below.

| Project | Merged work |
| :--- | :--- |
| **[WeKnora](https://github.com/Tencent/WeKnora)** | Preserve native OpenRouter reasoning settings when legacy defaults are present. [#3807](https://github.com/Tencent/WeKnora/pull/3807) |
| **[CowAgent](https://github.com/zhayujie/CowAgent)** | MCP and skill configuration in web / desktop consoles [#3155](https://github.com/zhayujie/CowAgent/pull/3155); optional Agent Mail Docker Compose profile [#3236](https://github.com/zhayujie/CowAgent/pull/3236). |
| **[MaxKB](https://github.com/1Panel-dev/MaxKB)** | Skip degraded tool records for workflow tools. [#7182](https://github.com/1Panel-dev/MaxKB/pull/7182) |
| **[OpenHands](https://github.com/OpenHands/OpenHands)** | Align the README's Node.js requirement with the package configuration. [#17410](https://github.com/OpenHands/OpenHands/pull/17410) |
| **[Open WebUI](https://github.com/open-webui/open-webui)** | Improve Simplified Chinese translations. [#30043](https://github.com/open-webui/open-webui/pull/30043) |
| **[p5.js](https://github.com/processing/p5.js)** | Parse p5.strands callback parameters and bodies from the AST. [#9188](https://github.com/processing/p5.js/pull/9188) |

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
        <td>fix: skip degraded tool record for workflow tools (#7053)</td>
        <td><a href="https://github.com/1Panel-dev/MaxKB/pull/7182"><img src="https://img.shields.io/badge/merged-7182-2ea44f?style=flat-square" alt="merged 7182"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/infiniflow/ragflow"><span>infiniflow/</span><br><strong>ragflow</strong></a></td>
        <td>fix(engine): pass ef to Infinity MatchDense so HNSW recall is not capped at topN</td>
        <td><a href="https://github.com/infiniflow/ragflow/pull/22215"><img src="https://img.shields.io/badge/merged-22215-2ea44f?style=flat-square" alt="merged 22215"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/OpenHands/OpenHands"><span>OpenHands/</span><br><strong>OpenHands</strong></a></td>
        <td>README Node.js 版本与 engines.node 对齐。</td>
        <td><a href="https://github.com/OpenHands/OpenHands/pull/17410"><img src="https://img.shields.io/badge/merged-17410-2ea44f?style=flat-square" alt="merged 17410"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/open-webui/open-webui"><span>open-webui/</span><br><strong>open-webui</strong></a></td>
        <td>简体中文 i18n 翻译改进。</td>
        <td><a href="https://github.com/open-webui/open-webui/pull/30043"><img src="https://img.shields.io/badge/merged-30043-2ea44f?style=flat-square" alt="merged 30043"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/processing/p5.js"><span>processing/</span><br><strong>p5.js</strong></a></td>
        <td>修复 p5.strands 单参数箭头函数解析，解决 <a href="https://github.com/processing/p5.js/issues/9180">#9180</a>。</td>
        <td><a href="https://github.com/processing/p5.js/pull/9188"><img src="https://img.shields.io/badge/merged-9188-2ea44f?style=flat-square" alt="merged 9188"/></a></td>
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
        <td>fix(skills): explain unfederated skills.sh imports</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/4196"><img src="https://img.shields.io/badge/merged-4196-2ea44f?style=flat-square" alt="merged 4196"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(kb-delete): give wiki cleanup its own longer timeout budget</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/4292"><img src="https://img.shields.io/badge/merged-4292-2ea44f?style=flat-square" alt="merged 4292"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(knowledge): add missing POST /knowledge-bases/:id/rebuild-index route</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/4621"><img src="https://img.shields.io/badge/merged-4621-2ea44f?style=flat-square" alt="merged 4621"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(sourceloc): keep one displaced unit from orphaning later source locators</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/5621"><img src="https://img.shields.io/badge/merged-5621-2ea44f?style=flat-square" alt="merged 5621"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(wiki): get-or-create wiki pages in batch ingest to survive slug races</td>
        <td><a href="https://github.com/Tencent/WeKnora/pull/5660"><img src="https://img.shields.io/badge/merged-5660-2ea44f?style=flat-square" alt="merged 5660"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/Tencent/WeKnora"><span>Tencent/</span><br><strong>WeKnora</strong></a></td>
        <td>fix(gitlab): import newly selected paths when commit is unchanged</td>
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
        <td>feat(docker): add optional Agent Mail compose profile</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3236"><img src="https://img.shields.io/badge/merged-3236-2ea44f?style=flat-square" alt="merged 3236"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/zhayujie/CowAgent"><span>zhayujie/</span><br><strong>CowAgent</strong></a></td>
        <td>fix: keep tool-call breadcrumb through context compaction</td>
        <td><a href="https://github.com/zhayujie/CowAgent/pull/3634"><img src="https://img.shields.io/badge/merged-3634-2ea44f?style=flat-square" alt="merged 3634"/></a></td>
      </tr>
  <tr>
    <td colspan="3" align="center"><strong>IN REVIEW</strong> <sub>awaiting maintainer review</sub></td>
  </tr>
  <tr>
        <td><a href="https://github.com/666ghj/BettaFish"><span>666ghj/</span><br><strong>BettaFish</strong></a></td>
        <td>PDF 导出文件名防路径穿越。</td>
        <td><a href="https://github.com/666ghj/BettaFish/pull/718"><img src="https://img.shields.io/badge/review-718-d4a72c?style=flat-square" alt="review 718"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/anthropic-sdk-python"><span>anthropics/</span><br><strong>anthropic-sdk-python</strong></a></td>
        <td>fix(streaming): keep stop_* when a later message_delta omits them</td>
        <td><a href="https://github.com/anthropics/anthropic-sdk-python/pull/1941"><img src="https://img.shields.io/badge/review-1941-d4a72c?style=flat-square" alt="review 1941"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/sandbox-runtime"><span>anthropics/</span><br><strong>sandbox-runtime</strong></a></td>
        <td>区分 whichSync 超时与二进制不存在。</td>
        <td><a href="https://github.com/anthropics/sandbox-runtime/pull/567"><img src="https://img.shields.io/badge/review-567-d4a72c?style=flat-square" alt="review 567"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/sandbox-runtime"><span>anthropics/</span><br><strong>sandbox-runtime</strong></a></td>
        <td>仅当正文实际变化时才保留 Content-Length 处理。</td>
        <td><a href="https://github.com/anthropics/sandbox-runtime/pull/568"><img src="https://img.shields.io/badge/review-568-d4a72c?style=flat-square" alt="review 568"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/anthropics/sandbox-runtime"><span>anthropics/</span><br><strong>sandbox-runtime</strong></a></td>
        <td>feat: deny unlink/rename inside write-allowed paths</td>
        <td><a href="https://github.com/anthropics/sandbox-runtime/pull/572"><img src="https://img.shields.io/badge/review-572-d4a72c?style=flat-square" alt="review 572"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/infiniflow/ragflow"><span>infiniflow/</span><br><strong>ragflow</strong></a></td>
        <td>fix(chunk): do not let split fallback re-emit chunks a postprocess filter dropped</td>
        <td><a href="https://github.com/infiniflow/ragflow/pull/21632"><img src="https://img.shields.io/badge/review-21632-d4a72c?style=flat-square" alt="review 21632"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/infiniflow/ragflow"><span>infiniflow/</span><br><strong>ragflow</strong></a></td>
        <td>fix(auth): base64-decode RSA-decrypted passwords so SPA login works</td>
        <td><a href="https://github.com/infiniflow/ragflow/pull/22613"><img src="https://img.shields.io/badge/review-22613-d4a72c?style=flat-square" alt="review 22613"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/processing/p5.js"><span>processing/</span><br><strong>p5.js</strong></a></td>
        <td>docs: 将 @tsumon 加入 p5.js 代码贡献者名单。</td>
        <td><a href="https://github.com/processing/p5.js/pull/9196"><img src="https://img.shields.io/badge/review-9196-d4a72c?style=flat-square" alt="review 9196"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/stablyai/orca"><span>stablyai/</span><br><strong>orca</strong></a></td>
        <td>修复 git username 探测超时时静默丢失前缀。</td>
        <td><a href="https://github.com/stablyai/orca/pull/21451"><img src="https://img.shields.io/badge/review-21451-d4a72c?style=flat-square" alt="review 21451"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/VectifyAI/PageIndex"><span>VectifyAI/</span><br><strong>PageIndex</strong></a></td>
        <td>fix: fall back when a node summary hits the output limit</td>
        <td><a href="https://github.com/VectifyAI/PageIndex/pull/731"><img src="https://img.shields.io/badge/review-731-d4a72c?style=flat-square" alt="review 731"/></a></td>
      </tr>
  <tr>
        <td><a href="https://github.com/VectifyAI/PageIndex"><span>VectifyAI/</span><br><strong>PageIndex</strong></a></td>
        <td>fix(examples): migrate Markdown and vision demos off GPT-4.1</td>
        <td><a href="https://github.com/VectifyAI/PageIndex/pull/736"><img src="https://img.shields.io/badge/review-736-d4a72c?style=flat-square" alt="review 736"/></a></td>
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
  · <a href="https://tsumon.github.io">Read the guide</a>
  · <a href="https://github.com/tsumon/tsumon">Profile source</a>
</p>
