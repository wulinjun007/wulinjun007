# 自动化工作台：网站截图目录维护研究

**统一样题**：输入公开网站地址 `https://wulinjun007.github.io/game-ux-lab/`；产物为 1280×800 真实页面 PNG、一条有效站点链接、执行日志与待审核状态。通过条件：图片非空、页面与链接相符、可复验；未通过或超时保留原图与错误日志。进阶验证：同一份脱敏输入依次完成本地模型、远程模型、代理交接、人工退回和超时恢复。

**检索**：2026-12-13（Asia/Shanghai），GitHub REST `search/repositories`，`sort=stars&order=desc`；中英文关键词 `website screenshot automation workflow`、`网页 截图 自动化`、`multi agent workflow local llm`、`website monitoring screenshot`、`github profile readme screenshot`。另以已知项目名称在 GitHub API 核对。合并同仓库，优先直接产出截图/监测，其余作为模型、编排、浏览器或执行基础设施入选。跨类人工候选集，不宣称是全 GitHub 排名；Stars 为检索时快照，不等于质量。

**评分**：每项 0–10，业务适配 40%、本地与远程协同 30%、追踪与恢复 20%、维护与许可 10%；总分＝4×业务＋3×协同＋2×追踪＋维护。此为基于公开文档和机制适用性的初筛，未实测部分为研究判断，不代表实际可用性、成熟度或审计结论；同分按 Stars 降序。支持不同模型不等于自动路由，不等于多代理协作。下表版本为 API 读取的默认分支当时最新提交；阅读的 README 为同期默认分支，时间上可能有微小漂移。

| 排名 | 项目 | 业务 | 协同 | 追踪 | 维护 | 总分 | Stars |
|---:|---|---:|---:|---:|---:|---:|---:|
| 1 | [n8n-io/n8n](https://github.com/n8n-io/n8n) | 9 | 7 | 7 | 6 | 77 | 214004 |
| 2 | [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 8 | 8 | 7 | 7 | 77 | 95452 |
| 3 | [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 7 | 8 | 8 | 8 | 76 | 46257 |
| 4 | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 7 | 8 | 7 | 8 | 74 | 61814 |
| 5 | [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | 8 | 8 | 6 | 6 | 74 | 11978 |
| 6 | [langgenius/dify](https://github.com/langgenius/dify) | 7 | 8 | 7 | 6 | 72 | 162954 |
| 7 | [dgtlmoon/changedetection.io](https://github.com/dgtlmoon/changedetection.io) | 8 | 6 | 6 | 8 | 70 | 36369 |
| 8 | [browser-use/browser-use](https://github.com/browser-use/browser-use) | 7 | 7 | 6 | 8 | 69 | 123344 |
| 9 | [activepieces/activepieces](https://github.com/activepieces/activepieces) | 7 | 7 | 7 | 6 | 69 | 26051 |
| 10 | [guibranco/github-screenshot-action](https://github.com/guibranco/github-screenshot-action) | 10 | 2 | 8 | 7 | 69 | 1 |
| 11 | [microsoft/playwright](https://github.com/microsoft/playwright) | 10 | 1 | 8 | 9 | 68 | 102412 |
| 12 | [langflow-ai/langflow](https://github.com/langflow-ai/langflow) | 6 | 8 | 6 | 7 | 67 | 157246 |
| 13 | [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | 7 | 6 | 7 | 7 | 67 | 23662 |
| 14 | [microsoft/autogen](https://github.com/microsoft/autogen) | 6 | 8 | 6 | 6 | 66 | 61996 |
| 15 | [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) | 6 | 7 | 6 | 6 | 63 | 55614 |
| 16 | [browserbase/stagehand](https://github.com/browserbase/stagehand) | 7 | 5 | 5 | 8 | 61 | 26308 |
| 17 | [open-webui/open-webui](https://github.com/open-webui/open-webui) | 5 | 8 | 5 | 6 | 60 | 160938 |
| 18 | [Programming-Sai/SnapMock](https://github.com/Programming-Sai/SnapMock) | 9 | 1 | 5 | 7 | 56 | 8 |
| 19 | [actions/runner](https://github.com/actions/runner) | 6 | 3 | 6 | 8 | 53 | 6458 |
| 20 | [louislam/uptime-kuma](https://github.com/louislam/uptime-kuma) | 6 | 0 | 6 | 8 | 44 | 95492 |

## 逐项机制图解

每图均为根据 README 重绘的**机制示意**，不是项目真实运行截图；方框中“人工审核”为本样题建议环节，只有对应说明明确写支持时才能视为该产品已有功能。以下检视了 README 和 API 元数据，除 Playwright 基本截图及 LangGraph 内存中断基线外均未安装或试跑。

### 1. [n8n-io/n8n](https://github.com/n8n-io/n8n/tree/62f9362faa80d5e1bc160641f6c78eebc75050ef)

**核验版本**：`62f9362f`；Stars：214004。**机制 / 可借用**：可视化流程、触发器和第三方节点，调用截图脚本并组织审核。

```mermaid
flowchart LR
  A[URL 清单] --> B[可视流程和节点] --> C[调用截图工具] --> D[候选结果]
```

**运行边界**：本地 Docker 服务与浏览器；模型可由外部服务承担，具体接法待核验；执行记录和数据的配置需另查。

**证据状态**：Docker 守护进程不可连接，未启动；截图节点、模型路由和恢复未测。一手证据：[固定版本仓库](https://github.com/n8n-io/n8n/tree/62f9362faa80d5e1bc160641f6c78eebc75050ef)，以及 [项目 README](https://github.com/n8n-io/n8n#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
docker volume create n8n_data && docker run -it --rm -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

**样题下一步**：在 `http://localhost:5678` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 2. [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands/tree/720355c9b4bab9f5b9ffad5f133d886819f193c8)

**核验版本**：`720355c9`；Stars：95452。**机制 / 可借用**：Agent Canvas 统一启动与组织编码智能体；可委派实现截图和校验。

```mermaid
flowchart LR
  A[用户任务] --> B[Agent Canvas] --> C[Agent Server 执行代码] --> D[候选代码与截图]
```

**运行边界**：本机或远程服务；可连接多个 Agent Server。推理端点、交接机制及工件位置依实际配置；非自动路由证明。

**证据状态**：本机 Node 22，官方无沙箱模式需 Node 24 和 uv；未安装未执行。一手证据：[固定版本仓库](https://github.com/OpenHands/OpenHands/tree/720355c9b4bab9f5b9ffad5f133d886819f193c8)，以及 [项目 README](https://github.com/OpenHands/OpenHands#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
npm install -g @openhands/agent-canvas && agent-canvas
```

**样题下一步**：在 `http://localhost:8000` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 3. [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph/tree/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db)

**核验版本**：`288f4046`；Stars：46257。**机制 / 可借用**：图节点、状态、检查点与人工中断；适合退回后续跑。

```mermaid
flowchart LR
  A[URL 和图片] --> B[状态图检查节点] --> C[中断并人工审核] --> D[接受或退回状态]
```

**运行边界**：代码库运行在所选 Python 环境；模型本地或远程取决于节点；状态存储取决于 checkpointer；不是完整桌面工作台。

**证据状态**：部分实测通过：安装的 Python 包 LangGraph 1.3.3 使用内存检查点对截图状态进行暂停、接受及拒绝；无模型调用，未测进程重启。此测试包版本与下列仓库提交并未核对映射。一手证据：[固定版本仓库](https://github.com/langchain-ai/langgraph/tree/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db)，以及 [项目 README](https://github.com/langchain-ai/langgraph#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
python3 -m pip install -U langgraph && python3 -c "import langgraph; print(langgraph.__path__)"
```

**样题下一步**：在 `Python` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 4. [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI/tree/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150)

**核验版本**：`a3bed5ba`；Stars：61814。**机制 / 可借用**：Crews 和 Flows 支持角色分工、人工输入、检查点；可用来封装截图、审核和回归。

```mermaid
flowchart LR
  A[统一样题] --> B[角色与 Crew] --> C[Flow 编排] --> D[工件与检查点]
```

**运行边界**：Python 代码客户端；推理可用本地或远程供应商；默认 OpenAI；工件、检查点具体存储依配置。

**证据状态**：Python 3.14 不符合 README 要求的 <3.14，未运行。一手证据：[固定版本仓库](https://github.com/crewAIInc/crewAI/tree/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150)，以及 [项目 README](https://github.com/crewAIInc/crewAI#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
uv tool install crewai && crewai --version
```

**样题下一步**：在 `CLI` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 5. [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio/tree/e173e2137bd76e636bd5bfb58c8fd0f837091d2c)

**核验版本**：`e173e213`；Stars：11978。**机制 / 可借用**：本地优先桌面/网页工作台，Agent 管理和可视化工作流。

```mermaid
flowchart LR
  A[统一样题] --> B[桌面或网页工作台] --> C[Agent 与工作流节点] --> D[任务结果]
```

**运行边界**：桌面或本地服务端；可配置不同模型/代理；README 称数据位于 ~/.hermes-web-ui，模型数据传输依提供商配置。

**证据状态**：本机 Node 22，而官方 npm 版本要求 Node 23+；未安装未执行。一手证据：[固定版本仓库](https://github.com/EKKOLearnAI/ekko-studio/tree/e173e2137bd76e636bd5bfb58c8fd0f837091d2c)，以及 [项目 README](https://github.com/EKKOLearnAI/ekko-studio#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
npm install -g ekko-studio && ekko-studio-web start
```

**样题下一步**：在 `http://localhost:8648` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 6. [langgenius/dify](https://github.com/langgenius/dify/tree/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5)

**核验版本**：`1e17da8b`；Stars：162954。**机制 / 可借用**：Agent 和工作流可视编排；可把截图工具封装后做提取和校验。

```mermaid
flowchart LR
  A[统一样题] --> B[可视化流程] --> C[Agent 节点与模型] --> D[输出结果]
```

**运行边界**：浏览器＋自托管后端；本地/远端模型取决于连接；存储和任务恢复需依据部署配置验证。

**证据状态**：Docker 不可连接，未运行。一手证据：[固定版本仓库](https://github.com/langgenius/dify/tree/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5)，以及 [项目 README](https://github.com/langgenius/dify#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
git clone https://github.com/langgenius/dify.git && cd dify/docker && cp .env.example .env && docker compose up -d
```

**样题下一步**：在 `http://localhost` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 7. [dgtlmoon/changedetection.io](https://github.com/dgtlmoon/changedetection.io/tree/52bf24f4830d384077e4affefa761829ce394a53)

**核验版本**：`52bf24f4`；Stars：36369。**机制 / 可借用**：网页变化检测、对比图，以及本地或远程 LLM 过滤变化。

```mermaid
flowchart LR
  A[监测网址] --> B[页面监测与比较] --> C[变化数据与截图] --> D[模型或规则筛选]
```

**运行边界**：自托管 Web 服务；README 明确支持 Ollama 和远程模型；存储位置和重试状态依部署。

**证据状态**：源码/文档可见，未运行。一手证据：[固定版本仓库](https://github.com/dgtlmoon/changedetection.io/tree/52bf24f4830d384077e4affefa761829ce394a53)，以及 [项目 README](https://github.com/dgtlmoon/changedetection.io#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
git clone https://github.com/dgtlmoon/changedetection.io.git && cd changedetection.io && docker compose up -d
```

**样题下一步**：在 `容器服务` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 8. [browser-use/browser-use](https://github.com/browser-use/browser-use/tree/b9e14693e63f32154d30ba1959d7f83ac35800ab)

**核验版本**：`b9e14693`；Stars：123344。**机制 / 可借用**：浏览器 Agent 自动操作页面；可使用本地兼容接口和云模型。

```mermaid
flowchart LR
  A[网站与任务] --> B[浏览器 Agent] --> C[Chromium 交互] --> D[页面信息与截图]
```

**运行边界**：可用本地 Chromium 或云浏览器；本地 Ollama 与远程推理可配置；截图和 trace 数据去向依运行配置。

**证据状态**：文档可见，未运行。一手证据：[固定版本仓库](https://github.com/browser-use/browser-use/tree/b9e14693e63f32154d30ba1959d7f83ac35800ab)，以及 [项目 README](https://github.com/browser-use/browser-use#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
python3 -m pip install browser-use && python3 -c "import browser_use; print(browser_use.__file__)"
```

**样题下一步**：在 `Python` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 9. [activepieces/activepieces](https://github.com/activepieces/activepieces/tree/33e195969a6b7176762880d9706a4a51d302a4d0)

**核验版本**：`33e19596`；Stars：26051。**机制 / 可借用**：流程 Piece 扩展及人工审批环节，可编排截图和状态通知。

```mermaid
flowchart LR
  A[统一样题] --> B[触发器与 Pieces] --> C[人工审批节点] --> D[执行结果]
```

**运行边界**：浏览器访问自托管服务；模型、执行日志及数据存储依部署；多代理协作待具体配置验证。

**证据状态**：未启动；Docker 不可连接。一手证据：[固定版本仓库](https://github.com/activepieces/activepieces/tree/33e195969a6b7176762880d9706a4a51d302a4d0)，以及 [项目 README](https://github.com/activepieces/activepieces#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
git clone https://github.com/activepieces/activepieces.git && cd activepieces && ls
```

**样题下一步**：在 `仓库部署文档` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 10. [guibranco/github-screenshot-action](https://github.com/guibranco/github-screenshot-action/tree/c9dd2ef5ae0ad88a03a84a0dd2002173f769b7dc)

**核验版本**：`c9dd2ef5`；Stars：1。**机制 / 可借用**：JSON 网站清单、批量截图、重试、分支和可选 PR；直接承接目录刷新。

```mermaid
flowchart LR
  A[网站 JSON] --> B[Action 并发截图] --> C[重试与专用分支] --> D[可选 PR]
```

**运行边界**：在 GitHub Actions runner 或容器中执行，截图提交到目标分支；不提供模型路由或智能体。

**证据状态**：README 可见；GitHub Actions 未试跑。一手证据：[固定版本仓库](https://github.com/guibranco/github-screenshot-action/tree/c9dd2ef5ae0ad88a03a84a0dd2002173f769b7dc)，以及 [项目 README](https://github.com/guibranco/github-screenshot-action#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
gh repo clone guibranco/github-screenshot-action && cd github-screenshot-action && npm install && npm run build
```

**样题下一步**：在 `sites.json 与 workflow` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 11. [microsoft/playwright](https://github.com/microsoft/playwright/tree/dcbcc870499b8c4f05da35d9a52cc9c930cc5b7a)

**核验版本**：`dcbcc870`；Stars：102412。**机制 / 可借用**：浏览器截图、测试和 Trace Viewer，可验证页面和链接。

```mermaid
flowchart LR
  A[网站 URL] --> B[Chromium 截屏] --> C[PNG 输出] --> D[Trace 或测试检查]
```

**运行边界**：浏览器进程本地或 runner；没有内置模型推理或智能体；截图与 trace 存用户指定路径。

**证据状态**：本机 1.62.1 已对统一样题截图成功；模型交接恢复不适用。一手证据：[固定版本仓库](https://github.com/microsoft/playwright/tree/dcbcc870499b8c4f05da35d9a52cc9c930cc5b7a)，以及 [项目 README](https://github.com/microsoft/playwright#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
npx playwright screenshot --viewport-size "1280,800" --wait-for-timeout 1500 https://wulinjun007.github.io/game-ux-lab/ sample.png
```

**样题下一步**：在 `sample.png` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 12. [langflow-ai/langflow](https://github.com/langflow-ai/langflow/tree/cd11f71272941a78ba40f7139026988d90a47eaf)

**核验版本**：`cd11f712`；Stars：157246。**机制 / 可借用**：可视化搭建 AI 代理与工作流；截图步骤需另外接入。

```mermaid
flowchart LR
  A[样题输入] --> B[可视化节点] --> C[模型与外接工具] --> D[流程输出]
```

**运行边界**：桌面或本地服务；模型按连接配置；交接、检查点及数据存储需单独验证。

**证据状态**：文档可见，未运行；须设置管理员密码。一手证据：[固定版本仓库](https://github.com/langflow-ai/langflow/tree/cd11f71272941a78ba40f7139026988d90a47eaf)，以及 [项目 README](https://github.com/langflow-ai/langflow#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
uv pip install langflow -U && uv run langflow run
```

**样题下一步**：在 `http://127.0.0.1:7860` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 13. [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern/tree/eb8fcedc8e548c7d836e58d218f3e2fcc0776f61)

**核验版本**：`eb8fcedc`；Stars：23662。**机制 / 可借用**：基于视觉与浏览器的任务自动化；可执行抓取及截图。

```mermaid
flowchart LR
  A[网页任务] --> B[视觉代理] --> C[浏览器执行] --> D[结果与日志]
```

**运行边界**：本地服务和浏览器或云端；本地 quickstart 默认 SQLite，模型端点与工件保存按部署设置。

**证据状态**：文档可见，未运行。一手证据：[固定版本仓库](https://github.com/Skyvern-AI/skyvern/tree/eb8fcedc8e548c7d836e58d218f3e2fcc0776f61)，以及 [项目 README](https://github.com/Skyvern-AI/skyvern#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
python3 -m pip install "skyvern[server]" && skyvern quickstart
```

**样题下一步**：在 `本地服务` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 14. [microsoft/autogen](https://github.com/microsoft/autogen/tree/8390985108cb1e3881f5f7297765758d8ad2540c)

**核验版本**：`83909851`；Stars：61996。**机制 / 可借用**：AgentChat / AutoGen Studio 组织多代理，可研究消息交接。

```mermaid
flowchart LR
  A[样题输入] --> B[AutoGen Studio] --> C[多代理消息] --> D[任务输出]
```

**运行边界**：本地 Python 与浏览器 UI；模型端点按配置；日志和检查点以具体实现为准。

**证据状态**：文档可见，未运行；许可证以实际子目录为准。一手证据：[固定版本仓库](https://github.com/microsoft/autogen/tree/8390985108cb1e3881f5f7297765758d8ad2540c)，以及 [项目 README](https://github.com/microsoft/autogen#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
python3 -m pip install -U autogenstudio && autogenstudio ui --port 8080 --appdir ./my-app
```

**样题下一步**：在 `http://localhost:8080` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 15. [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise/tree/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb)

**核验版本**：`9291856d`；Stars：55614。**机制 / 可借用**：可视化构建代理流程；接入浏览器截图组件后可用于样题。

```mermaid
flowchart LR
  A[样题输入] --> B[拖拽式代理图] --> C[模型与工具] --> D[流程输出]
```

**运行边界**：Node 或 Docker 服务；模型及存储依部署；自动路由和恢复不视作已证实。

**证据状态**：文档可见，未运行。一手证据：[固定版本仓库](https://github.com/FlowiseAI/Flowise/tree/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb)，以及 [项目 README](https://github.com/FlowiseAI/Flowise#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
npm install -g flowise && npx flowise start
```

**样题下一步**：在 `本机服务` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 16. [browserbase/stagehand](https://github.com/browserbase/stagehand/tree/51350c7584017628b3d17f92b9698c73066c8b5e)

**核验版本**：`51350c75`；Stars：26308。**机制 / 可借用**：浏览器交互 SDK；可将网站动作与截图作为代理工具。

```mermaid
flowchart LR
  A[网站 URL] --> B[浏览器 SDK] --> C[页面交互与截图] --> D[任务输出]
```

**运行边界**：本地 Chrome 或 Browserbase；推理依配置，可外发页面信息；持久化和重试需自行实现。

**证据状态**：文档可见，未运行。一手证据：[固定版本仓库](https://github.com/browserbase/stagehand/tree/51350c7584017628b3d17f92b9698c73066c8b5e)，以及 [项目 README](https://github.com/browserbase/stagehand#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
python3 -m pip install stagehand && python3 -c "import stagehand; print(stagehand.__file__)"
```

**样题下一步**：在 `Python SDK` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 17. [open-webui/open-webui](https://github.com/open-webui/open-webui/tree/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28)

**核验版本**：`f8e9e6ce`；Stars：160938。**机制 / 可借用**：自托管模型界面，连接 Ollama 或兼容 API；截图与任务流需插件。

```mermaid
flowchart LR
  A[用户输入] --> B[Open WebUI] --> C[本地或远程模型] --> D[会话输出]
```

**运行边界**：本地服务；推理可本地 Ollama 或远程 API；数据默认落服务端，具体持久化看卷配置。

**证据状态**：文档可见，未运行。一手证据：[固定版本仓库](https://github.com/open-webui/open-webui/tree/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28)，以及 [项目 README](https://github.com/open-webui/open-webui#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
docker run -d -p 3000:8080 -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main
```

**样题下一步**：在 `http://localhost:3000` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 18. [Programming-Sai/SnapMock](https://github.com/Programming-Sai/SnapMock/tree/d69d230b5d2d64ccf027141a050ef9a635e13a81)

**核验版本**：`d69d230b`；Stars：8。**机制 / 可借用**：GitHub Action 生成响应式设备截图，更新 README 图像。

```mermaid
flowchart LR
  A[目标网页] --> B[GitHub Action] --> C[设备框架截图] --> D[结果分支]
```

**运行边界**：运行于 GitHub Actions；结果可提交至分支；没有模型管理或代理交接。

**证据状态**：仅文档可见；README 示例中出现重复 run，直接照抄可能失败。一手证据：[固定版本仓库](https://github.com/Programming-Sai/SnapMock/tree/d69d230b5d2d64ccf027141a050ef9a635e13a81)，以及 [项目 README](https://github.com/Programming-Sai/SnapMock#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
gh repo clone Programming-Sai/SnapMock && cd SnapMock && ls
```

**样题下一步**：在 `Action workflow` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 19. [actions/runner](https://github.com/actions/runner/tree/75697f7df6b1104a47f8109b276e38f700fd921f)

**核验版本**：`75697f7d`；Stars：6458。**机制 / 可借用**：自托管 GitHub Actions 执行器，承接截图和测试任务。

```mermaid
flowchart LR
  A[GitHub 任务] --> B[本机 Runner] --> C[执行截图命令] --> D[Actions 工件]
```

**运行边界**：运行在自行提供的机器；不提供模型路由；日志由 GitHub Actions 管理，产物保存需配置。

**证据状态**：源码/文档可见，未注册 runner。一手证据：[固定版本仓库](https://github.com/actions/runner/tree/75697f7df6b1104a47f8109b276e38f700fd921f)，以及 [项目 README](https://github.com/actions/runner#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
gh repo clone actions/runner && cd runner && ls
```

**样题下一步**：在 `GitHub 设置中的 Runner` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

### 20. [louislam/uptime-kuma](https://github.com/louislam/uptime-kuma/tree/345293f809d2baa6dfb7f9368fa40b4327c69d94)

**核验版本**：`345293f8`；Stars：95492。**机制 / 可借用**：监测网站在线状态，补充截图目录的可访问性检查。

```mermaid
flowchart LR
  A[网站 URL] --> B[本机监控器] --> C[定期可用性检查] --> D[状态与通知]
```

**运行边界**：本地容器服务；无模型推理或代理交接；官方命令使用容器卷持久化。

**证据状态**：文档可见，未运行。一手证据：[固定版本仓库](https://github.com/louislam/uptime-kuma/tree/345293f809d2baa6dfb7f9368fa40b4327c69d94)，以及 [项目 README](https://github.com/louislam/uptime-kuma#readme)。

**试跑命令**（需先核对依赖和最新官方文档，未标记实测的命令本次未执行；`ls` 是检查源码和入口，不构成完整运行）：

```bash
docker run -d -p 3001:3001 -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:2
```

**样题下一步**：在 `http://localhost:3001` 中接入上方公开 URL；能打开指定界面或生成 PNG 仅是启动成功，仍须再检查对应页面、日志、失败恢复和目标产物。

## 官方界面截图入口

- [Ekko 工作流页面的官方截图](https://github.com/EKKOLearnAI/ekko-studio/blob/e173e2137bd76e636bd5bfb58c8fd0f837091d2c/docs/screenshots/overview/workflow.png)：官方 README 中标注 outlining、drafting、reviewing 三个节点；截图为仓库版本的文档素材，本次没有启动 UI。
- [n8n 官方 README 截图](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/assets/n8n-screenshot-readme.png)：展示流程编辑界面；本次没有启动 UI。
- [AutoGen Studio 官方 README 截图](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/python/packages/autogen-studio/docs/ags_screen.png)：项目内 UI 截图；不能由此证明本机可用。
- [网页变化比较官方截图](https://github.com/dgtlmoon/changedetection.io/blob/52bf24f4830d384077e4affefa761829ce394a53/docs/screenshot-diff.png)：展示变更比较示例；不能由此证明重试恢复。

## 三条分支：建议实施架构，不代表上列工具已自动实现

```mermaid
flowchart TD
 A[输入 URL 与验收规则] --> B[截图与页面检查]
 B --> C{截图和链接通过?}
 C -->|通过| D[保存候选图片和执行日志]
 D --> E[本地或远程模型辅助描述]
 E --> F{人工审核}
 F -->|接受| G[更新目录并留存版本]
 F -->|退回| H[保存原因与候选图片]
 H --> B
 C -->|超时| I[记录失败并保留旧图]
 I --> J{达到重试上限?}
 J -->|否| B
 J -->|是| K[人工处理，禁止覆盖旧图]
```

可移植的首要机制：为每个网站设稳定任务 ID 和独立产物，失败不覆盖已通过的图片；人工确认后再更新目录。以 URL、视口和页面版本组合成执行键，重试先检查已完成步骤。这个策略是建议，幂等、持久化和恢复尚需写实现和测试。

## 试跑记录与下一步

- 本机 Node 22.12.0、Python 3.14.7、Playwright 1.62.1。Playwright 本地执行 `npx --no-install playwright screenshot --viewport-size '1280,800' --wait-for-timeout 1500 https://wulinjun007.github.io/game-ux-lab/ work/automation-sample.png`，命令成功退出且生成 1280×800 PNG。未计量耗时；没有调用模型，也没有进行人工修改、代理交接、超时或恢复测试。
- 排名前三的 n8n、OpenHands、LangGraph：Docker CLI 存在但 daemon 无法连接，n8n 未启动；Node 22.12.0 低于 OpenHands README 无沙箱模式的 Node 24 要求，OpenHands 未启动。LangGraph 在隔离虚拟环境安装包 1.3.3，运行 `work/langgraph-venv/bin/python work/langgraph_baseline.py`，检查样题 PNG、在人工审核中断后分别接受和拒绝，验证步骤计数都为 1，拒绝时原图仍存在；耗时未计量，未调用模型、未跨进程恢复，也不代表网页图像的内容质量已通过审核。
- 采用公开站点进行截屏；后续如果使用私人登录态、密钥或外部模型，应分别确认截图内容和上传范围。
- 模型协同：本次没有可证实的本地或远程模型调用结果；内存中断的拒绝与保留只做了受控样例，不证明进程重启后的幂等恢复。不可将文档支持、架构示意或 CLI 安装等同于端到端实测。

## 可追溯的一手资料

- [Playwright screenshots 官方文档](https://playwright.dev/docs/screenshots)；[Trace Viewer](https://playwright.dev/docs/trace-viewer)。
- [GitHub Actions 自托管 runner 官方文档](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners)。
- [LangGraph 人工中断与恢复文档](https://docs.langchain.com/oss/python/langgraph/interrupts)。
- [n8n Docker 安装文档](https://docs.n8n.io/hosting/installation/docker/)。
