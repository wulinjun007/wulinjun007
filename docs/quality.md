# 网站图集：项目说明与验收记录

采集日期：2026-12-13（中国时间）。2026-12-18 完成全量归档同步，当前图集共 211 个公开可访问站点（2026-12-26 新增 Weko 个人博客、ORBIT 轨道日志、Astra 个人博客；2026-12-27 新增 ProtoPie 中文官网复刻、Texture Atlas 500、摹客官网首页 1:1 复刻、Koyoi · 今宵 1:1 复刻、Framer 注册完成页 1:1 复刻、AI ATLAS · 全球 AI 精品图鉴、Stitch 官网首页 1:1 复刻、Axure RP 官网首页 1:1 复刻、Bolt.new 官网首页 1:1 复刻、Pockyt Shop 登录页 1:1 复刻、Cameron's World 1:1 复刻、Apple 官网首页 1:1 复刻、Nothing US 官网首页 1:1 复刻；另同步 chat-13、chat-14 适老化改版；另同步闲鱼细分市场验证台改版、chat-22 真实电商利润台改版、chat-21 消费者未满足需求墙改版），项目数以 `site-data.json` 和生成后的 README 为准；下方 75 项与验收数字为 2026-12-13 基线快照，增量站点未重跑全量历史审计。目标是让访客通过真实网站画面快速识别、查找并访问公开项目；采用 Apple 官方人机界面指南中的清晰布局、信息层级和可读性原则，适配 GitHub README 与独立网页，并非 Apple 官方认证或原生界面实现。

## 范围与素材

本次盘点 GitHub 公开仓库的 Pages 设置和已填写的外部主页：75 个 Pages 仓库加 4 个不同的外部主页，共 79 个入口，其中 77 个返回 200；两个同名项目各有双域名入口，去重后为 **75 个项目**，均配置真实首页截图、站点链接与源码链接。`ai-workflow-fieldguide`、`merach-design-system` 的 Pages 入口返回 404，未放入可访问站点画廊。另检查未登记主页的仓库 README 时，`life-stage-fears` 和 `love-practice` 所列旧 Pages 也返回 404，未列入。未登记的其他部署仍可能存在。

截图和 HTTP 检查是当时的快照：页面可能更新、失效或在不同地区有不同结果；HTTP 200 和首屏截图不能证明全部功能可用。极氪展厅是重型 3D 页面，截图显示实际开场和部分车身，非完整交互验收。模拟站、复刻站和研究项目的性质以各项目原文为准，不据此声称官方认证、商业效果或个人独立完成全部内容。公开素材的再展示权利未逐项独立核实。

## 要求与验收

| 要求 | 检查方法 | 结果 |
| --- | --- | --- |
| 每个可用网站有首页截图及可点击入口 | 根据 API 清单逐项对应 75 个项目；浏览器访问截图原页，核对图像路径、站点与源码链接字段 | 通过：75 个页面截图；75 个项目包含截图、站点、仓库字段；实际内容和功能不是全面审计 |
| 搜索、分类、空结果及重置 | 本地浏览器操作对应控件 | 通过：搜索 Game UX Lab，HMI 分类显示 7 项，空结果及重置正常 |
| 图片可用 | 本地浏览器逐一请求 75 张 WebP | 通过：75/75 响应成功 |
| 小屏显示 | Chromium 390×844 视口检查页面宽度 | 通过：文档宽与视口均为 390px；不是实机测试 |
| 桌面首屏 | Chromium 1440×900 截图检查 | 通过：标题、文字、图片、入口可见 |
| GitHub 资料页和 Pages 的在线渲染 | Chromium 访问资料页与 Pages；检查图像数量、搜索筛选及资源响应 | 通过：资料页实际渲染 75 张图片；Pages 返回 200，75 项、搜索、筛选、空结果、重置及 75/75 图片请求通过 |
| 深色模式与辅助技术 | 需真实 GitHub 主题和读屏器检查 | 未验证；README 保留图片替代文字和文字链接 |
| 真实访客能否找到作品 | 招聘方、同行或自用者任务观察 | 未验证；不将页面完成等同于求职或商业效果 |
| 费用与 Token | 本次新增付费；平台可测 Token | 新增付费 0 元；Token 用量未知 |

五条硬线：拿得到、看得懂、查得到、接得上、验过了，以上以已执行的文件、自动和浏览器检查为界；真实访客反馈、截图素材权利及各项目内部流程仍待验证。

## 可复查材料

- 2026-12-16 新增 Beyond the Grid：独立子站首页返回 200；隔离浏览器确认标题、14 张案例卡与主图解码无脚本错误，并采集 960×600 WebP 首页截图。同步更新 `site-data.json`、`site-inventory.json`、`capture-log.json`、README 与 `sites.js`。这次是入口与截图验收，不替代子站自身的功能检查。

- [站点盘点](site-inventory.json)：原始 URL、GitHub 仓库、响应和采集时间。
- [截图检查记录](capture-log.json)：每个入口的浏览器响应、标题与最终地址。
- [GitHub 前 20 对标和 Apple 一手资料](benchmark.md)：检索口径、仓库链接、适用性与局限。Star 是热度，不等于质量。
- [需求深化、第一性原理、AI 与风险](strategy.md)。
- [性能分析](performance.md)：基于实际代码与本机测量，解释性能瓶颈、潜在改进和“100 倍”主张的证据边界。
- [自动化工作台研究](automation-research.md)：候选、文档证据和试跑边界。
- 2026-12-16 增量（含「老年文娱」首页 200、960×600 WebP 截图）：图集新增多个站点，共 81 项；本次复核「方案现场」首页 200、960×600 WebP 截图与图集生成，其余增量条目随仓库数据收录。另新增「照护流水线」（care-workbench-atlas）：首页 200、960×600 WebP 截图，已写入 site-data.json、site-inventory.json、capture-log.json，并重新生成 README 与 sites.js。

- 2026-12-16 复核「关于死亡的三件事」（death-education）：首页 200，替换为最新版 960×600 WebP 截图（含工具箱导航与首页照片），简介更新为含工具箱与 51 条来源；已写入 site-data.json、site-inventory.json，并重新生成 README 与 sites.js。

- 2026-12-16 新增「练习爱」（lianxiai）：首页 200，根地址自动跳转到 `/lianxiai/prototype/`，960×600 WebP 截图；已写入 site-data.json、site-inventory.json、capture-log.json，并重新生成 README 与 sites.js。本次只核对首页可访问、抽查 19 个文件返回 200、375–1440 像素七种屏宽无横向溢出，不构成功能全面验收；课程的教学效果尚未验证。

- 2026-12-16 新增「生活解法库」（life-skills-atlas）：独立 GitHub Pages 首页返回 200，实测中文搜索、打开详情和切换邪修解法通过。截图为正式页面实拍，960×600 WebP。项目已加入「生活与知识探索」。


## 2026-12-18 全量归档同步

- 通过 GitHub API 盘点账号全部仓库：共 227 个，其中公开 219 个、私有 8 个；私有仓库按要求未纳入。
- 公开仓库中 191 个启用了 GitHub Pages；排除 2 个首页返回 404 的仓库（`merach-design-system`、`merach-design-system-replica`），并移除画廊中原有的 `merach-design-system-replica` 失效条目。排除图集自身（`wulinjun007`）后，加上账号主页站点 `wulinjun007.github.io`，共 188 个公开可访问的顶级 Pages 站点；连同原有 5 个子路径站点与 2 个独立外部部署，图集当前共 **195 项**。
- 本次新增 93 个站点：每个均补充 960×600 WebP 首页截图、标题、简介、分类、站点链接与仓库链接，并同步更新 `site-data.json`、`sites.js`、README、`docs/site-inventory.json`、`docs/capture-log.json`。
- 最终逐项 HTTP 检查（2026-12-17 UTC）：195/195 返回 200，195 张截图文件齐全。`sidebiz-04-figma-ai-workflow` 与 `sidebiz-05-automotive-hmi-knowledge-base` 线上页面存在 `\</script>` 转义问题导致浏览器无法渲染正文，截图时仅修正脚本闭合标签以采集首屏画面。
- 公开范围、页面功能与截图素材权利仍以本文前述声明为限。

## 2026-12-18 图集改版与价值分级

- 信息架构改为六大类型分区 + S/A/B/C 四级价值分层（S 旗舰 41、A 精选 100、B 实用 49、C 实验 5）；新增「本期旗舰」6 项、首屏 Bento 截图索引、固定类型导航与滚动高亮、搜索、分级筛选、空结果与重置、大图预览（上一个 / 下一个 / 方向键 / Esc）、浅色 / 深色主题切换与本地记忆。
- 设计参考 Apple Human Interface Guidelines 的布局与动效原则、appleslides.com 的深色侧栏与截图 Bento 语言，以及 GitHub 上 Primer、Radix、shadcn/ui、Carbon、Material 3、Fluent UI、React Aria 等设计系统的公开规范；完整记录见 [设计说明](design-notes.html)。
- 本地 Chromium 验证（桌面 1440×900、平板 1024×800、移动 390×844）：195 个站点、6 个分类、分级筛选（S = 41）、搜索、空结果与重置、灯箱与键盘关闭、主题切换与刷新持久化、移动端类型导航、`prefers-reduced-motion` 减弱动态效果全部通过；无横向溢出、无控制台错误与失败请求；完整滚动后 206 张截图（Bento 5 + 旗舰 6 + 目录 195）全部加载成功。
- `tools/sync-gallery.py` 同步升级：README 按类型与 S→A→B→C 分级排序生成，并标注等级；`sites.js`、README 与脚本缓存哈希保持一致。
- 2026-12-18 可读性调整：针对默认深色背景过黑、截图辨识度不足，默认外观改为浅色（`#f5f5f7` 背景、白色卡片、轻投影），深色模式改为带冷色环境光的深灰渐变（`#3a3e47 → #33373e → #2d3138`，页面底色约 `#30343b`，卡片 `#424751 → #383c45`）；桌面 1440×900 浅色与深色两套主题均复核 195 张卡片、6 个分类与无横向溢出，截图四周留白与对比度明显提升。
- 2026-12-18 背景升级：深色模式改为参考 SIYANG SUO 的近黑暖炭 + 香槟金空间背景——固定底层地形 Canvas + 上层金尘光斑 Canvas 贯穿整个页面、460px 鼠标柔光球、点击涟漪；移除按类型区域灰色蒙层，卡片改为不透明深炭表面以消除线条干扰，背景网格精简为 30×11 稀疏波线并移除竖线与节点；浅色模式不受影响；验证深色 / 浅色切换、滚动到目录中段背景动效仍可见、指针跟随、涟漪生成、`prefers-reduced-motion` 静态降级、移动端 390px 无横向溢出且无控制台错误。

## 2026-12-26 增量：Weko 个人博客

- 新增「Weko · 把好奇心做成作品」（`weko-blog`，AI 与工作流 · A 精选）：https://wulinjun007.github.io/weko-blog/ ，源码仓库 https://github.com/wulinjun007/weko-blog 。图集当前共 **196 项**（A 精选 101 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/weko-blog.webp`；Chromium 1440×900 实测字体加载、12 篇文章索引、阅读器展开与关闭、`⌘K` 搜索、RSS / llms.txt / sitemap / robots 均可访问，无控制台错误与失败请求。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 195 → 196。

## 2026-12-26 增量：ORBIT 轨道日志

- 新增「ORBIT 轨道日志」（`orbit-blog`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/orbit-blog/ ，源码仓库 https://github.com/wulinjun007/orbit-blog 。图集当前共 **197 项**（A 精选 102 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/orbit-blog.webp`；Chromium 1440×900 实测 Canvas 粒子星球首屏、10 篇文章归档与阅读器展开 / 关闭、`⌘K` 搜索、专题筛选、订阅表单校验均通过，无控制台错误与失败请求。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 196 → 197。

## 2026-12-26 增量：Astra 个人博客

- 新增「Astra 个人博客」（`astra-blog`，设计与创意工具 · B 实用）：https://wulinjun007.github.io/astra-blog/ ，源码仓库 https://github.com/wulinjun007/astra-blog 。图集当前共 **198 项**（B 实用 50 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/astra-blog.webp`；线上 Chromium 在 960×600 与 1440×900 实测渲染正常、无控制台错误；本地已实测 12 篇文章阅读页与目录、⌘K 搜索、分类筛选、深浅色切换、390px 移动端与 `prefers-reduced-motion`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 197 → 198。

## 2026-12-26 同步：chat-13 适老化预约服务改版

- 「养老机构适老化预约服务」（`chat-13-eldercare-service-flow`，生活与知识探索 · B 实用）视觉改版为苹果发布会 Keynote 式分镜与便当格，并新增全球适老标准对照、设计仓库 Top 50、借鉴落地三节；地址与仓库不变：https://wulinjun007.github.io/chat-13-eldercare-service-flow/ ，源码仓库 https://github.com/wulinjun007/chat-13-eldercare-service-flow 。图集仍为 **198 项**（未新增条目）。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-13-eldercare-service-flow.webp`；线上 Chromium 实测 1440px 与 390px 无横向溢出、控制台无报错，axe-core 4.14.1 桌面与手机均 0 违规，原版交互断言 18/18 与改版断言 27/27 通过；首页 md5 与本地一致（`bc2d7697…`）。
- 已更新 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json` 的该条目标题与描述，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 更新：二手数码价签台改版

- 「二手数码价签台」（`chat-16-used-gadget-prices`，商业与职业研究 · B 实用）整站改版为发布会式 bento 版面：首屏改用构造示例算出的深色价签（价格 × 成色散点、四分位带），新增全球参考、GitHub 相关项目与设计参考 Top 50 版块。站点数仍为 **198 项**（B 实用 50 项），分类与分级不变。
- 线上首页 HTTP 200（标题「二手数码价签台」），重新采集 960×600 WebP 首屏截图 `assets/chat-16-used-gadget-prices.webp`（替换改版前旧图）；线上 Chromium 1440×900 实测无控制台错误、无失败请求、无横向溢出。
- 已更新 `site-data.json` 与 `docs/site-inventory.json` 的简介与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并刷新 `index.html` 的脚本缓存参数。

## 2026-12-26 更新：养老采购案例库改版

- 已有站点改版同步（不是新增，图集仍 **198 项**）：「养老采购案例检索台」（`chat-12-eldercare-procurement-db`，生活与知识探索 · B 实用）改版为苹果产品页风格，标题更新为「养老采购案例库」，简介更新为「苹果产品页风格的养老采购案例库：15 条案例（来自对话，未独立核验）配四张数据图，可筛选、估算预算、生成验收清单，另附开源工具链与全球参考。」：https://wulinjun007.github.io/chat-12-eldercare-procurement-db/ ，源码仓库 https://github.com/wulinjun007/chat-12-eldercare-procurement-db 。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-12-eldercare-procurement-db.webp`；线上 Chromium 实测 1440 / 834 / 390 三个宽度无横向滚动、交互测试 51/51 通过、无控制台错误，`prefers-reduced-motion` 下图表与动效关闭。
- 已更新 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；站点总数不变（198）。

## 2026-12-26 同步：chat-14 适老服务体验检查表改版

- 「适老服务体验检查表」（`chat-14-elder-ux-checklist`，生活与知识探索 · A 精选）整体改版为发布会幻灯片式格子版式，新增 GitHub 设计系统前 50 名、25 条已核验的各地规范对照与右上角「长辈版」开关，去掉 AI 生成照片改用代码图表；地址与仓库不变：https://wulinjun007.github.io/chat-14-elder-ux-checklist/ ，源码仓库 https://github.com/wulinjun007/chat-14-elder-ux-checklist 。分级由 B 实用调整为 A 精选，图集仍为 **198 项**（A 精选 103、B 实用 49）。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-14-elder-ux-checklist.webp`（深色首屏）；线上 Chromium 实测 1440px 与 390px 无控制台错误、无横向溢出；站点自身验证：axe-core 9 种状态 0 违规、Lighthouse 无障碍 / 最佳实践 / SEO 均 100、IBM equal-access 3 种状态 0 违规、交互测试 46/46；首页 md5 与本地一致（`30483919…`）。
- 已更新 `site-data.json`（简介、分级 B → A）、`docs/site-inventory.json`、`docs/capture-log.json` 的 chat-14 条目，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 同步：闲鱼细分市场验证台改版

- 「闲鱼细分市场验证台」（`chat-17-xianyu-niche-validator`，商业与职业研究）完成第 6 轮改版，由 B 实用调整为 A 精选：视觉改为 Apple 发布会便当格风格（纯黑首屏 + 白 / 米白 / 黑交替色块、单一交互蓝、1px 发丝线），新增证据阶梯楼梯图、共享对数刻度价格条、四道阈值圆环与价格散点带；补充闲鱼生态 14 个仓库、全球参照 6 条、GitHub 星标前 50 的设计系统与动效细节。地址与仓库不变：https://wulinjun007.github.io/chat-17-xianyu-niche-validator/ ，源码仓库 https://github.com/wulinjun007/chat-17-xianyu-niche-validator 。图集仍为 **198 项**（A 精选 103 项、B 实用 49 项）。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-17-xianyu-niche-validator.webp`；线上复跑 t1 59/59、t5 axe WCAG 2.1 / 2.2 AA 0 违规且 390–1440 八个宽度无横向溢出、t6 9/9（对比度最低 4.59、外链 97/97 可达）、全部 46 个文件返回 200。
- 已更新 `site-data.json`、`docs/site-inventory.json` 的该条目描述与分级，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 同步：二手显示器争议卷宗改版

- 「二手显示器争议卷宗」（`chat-20-monitor-dispute-kit`，生活与知识探索 · B 实用）改版为苹果发布会 Keynote 式便当格与黑舞台：首屏纯色测试示意（五种纯色切换，一颗常亮的红色子像素）、六类争议板随披露表实时联动，新增全球参照（厂商坏点政策、平台成色分级、消费者法律原文并逐条标注核对状态）、GitHub 设计系统与组件库 star 前 50、15 条来源的动效依据对照与去 AI 味规则；地址与仓库不变：https://wulinjun007.github.io/chat-20-monitor-dispute-kit/ ，源码仓库 https://github.com/wulinjun007/chat-20-monitor-dispute-kit 。图集仍为 **198 项**（未新增条目），分类与分级不变。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-20-monitor-dispute-kit.webp`（全白测试画面）；线上 Chromium 1440×900 实测渲染正常、无控制台错误、无横向溢出；线上界面测试 37/37 通过，axe-core 4.14.1 WCAG A/AA 0 违规；首页 md5 与本地一致（`dc877f89…`）。
- 已更新 `site-data.json`、`docs/site-inventory.json` 的简介与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 更新：方向 24 逻辑型 PPT 模板改版

- 「方向 24｜晋升答辩 / 复盘 / 立项汇报 PPT 模板」（`sidebiz-24-review-deck-kit`，设计与创意工具 · B 实用）整站改为 Apple Keynote 式深色舞台与 bento 画廊：30 张预览全部由真实 `.pptx` 渲染，新增六段故事线标签页、样例灯箱、仓库筛选与可展开实测记录，移除 AI 插图。站点数仍为 **198 项**（B 实用 50 项），分类与分级不变。
- 线上首页 HTTP 200（标题「方向 24｜晋升答辩 / 复盘 / 立项汇报：逻辑型 PPT 模板」），重新采集 960×600 WebP 首屏截图 `assets/sidebiz-24-review-deck-kit.webp`（新封面包含右侧 bento 样例墙，替换旧图）；线上 Chromium 实测无控制台错误、无横向溢出，t6 复测 51/51，axe critical 0 / serious 0，对外请求 0 个。
- 已更新 `site-data.json` 与 `docs/site-inventory.json` 的简介与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并刷新 `index.html` 的脚本缓存参数。

## 2026-12-26 同步：Sidebiz 15 改版

- 「Sidebiz 15 · 产品演示视频模板」（`sidebiz-15-product-demo-video-templates`，设计与创意工具）完成 Apple 发布页 + appleslides 式 bento 改版：深色首屏放真实 16:9 / 9:16 样片循环预览，浅色 Studio 区保留分镜生成器，新增模板 bento、20 个开源项目实测排名、9 个全球参照与 50 个设计参考仓库、7 页研究档案。地址与仓库不变：https://wulinjun007.github.io/sidebiz-15-product-demo-video-templates/ 。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/sidebiz-15-product-demo-video-templates.webp`（真实样片演示帧）；线上 Chromium 复核首屏与 12.6 秒样片加载、20 行项目排名、9 张全球参照卡片与生成器 16:9 / 9:16 切换正常，无页面脚本错误与失败请求。
- 更新 `site-data.json` 的描述与等级（B 实用 → A 精选；A 精选 105 项、B 实用 47 项），并同步 `docs/site-inventory.json`、`docs/capture-log.json` 的标题、描述与核对时间；重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，`index.html` 仅更新脚本缓存版本号，站点总数仍为 **198 项**（未新增条目）。

## 2026-12-26 同步：五百站 SiteAtlas 改版

- 「五百站 SiteAtlas」（`similar-sites-top500`，生活与知识探索 · A 精选）整体换版为深色画廊版式：首屏 6 张 S 级站点首页拼图、左侧带封面的品类栏、三列卡片网格与快速预览弹层（键盘 ← → 切换、Esc 关闭）；地址与仓库不变：https://wulinjun007.github.io/similar-sites-top500/ ，源码仓库 https://github.com/wulinjun007/similar-sites-top500 。图集仍为 **198 项**（未新增条目）。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/similar-sites-top500.webp`；线上 Chromium 实测 1440px 与 390px 无横向溢出、控制台无报错，500 张卡片与 6 张拼图渲染正常，资源请求无失败。
- 已更新 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json` 的该条目描述、标题与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 同步：chat-29 宠物纪念卡工作台改版

- 「宠物纪念卡工作台」（`chat-29-pet-memorial-kit`，生活与知识探索 · A 精选）视觉改版为 Apple 风纯黑 bento 版面（参考 appleslides.com），新增「全球怎么做」（12 条逐条打开原页面核对：热线 3 条、用词指引 4+3 条、纪念地与纪念日 3 条、行业标准 2 条、彩虹桥、APPA、Exif）、「同题仓库」（8 个，最高 12★，6 个未声明许可证）与「这次改版参考了什么」（从设计系统源文件取的动效 / 圆角 / 暗色阶数值与星数前 50 清单）。站点数仍为 **198 项**，分类与分级不变：https://wulinjun007.github.io/chat-29-pet-memorial-kit/ ，源码仓库 https://github.com/wulinjun007/chat-29-pet-memorial-kit 。
- 线上首页 HTTP 200（标题「宠物纪念卡工作台」），重新采集 960×600 WebP 首屏截图 `assets/chat-29-pet-memorial-kit.webp`；线上 Chromium 在 960×600、1440×900、390×844 三档实测无控制台错误、无失败请求、无横向溢出，axe-core 4.10.3 在 1440×900 为 0 违规，线上页面断言 32/32 通过。
- 已更新 `site-data.json` 与 `docs/site-inventory.json` 的简介与核验时间（2026-12-26T12:06:32Z），重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并刷新 `index.html` 的脚本缓存参数。

## 2026-12-26 同步：System UI Kit 改版

- 已有站点改版同步（不是新增，图集仍 **198 项**）：「System UI Kit — 独立游戏系统 UI 与交互规范」（`sidebiz-14-indie-game-system-ui-kit`，游戏交互与作品集 · A 精选）整站改版为 appleslides.com 风格的深色画廊壳、左侧章节栏、Bento 首屏与浅色线框幻灯片；11 个界面全部改为 SVG / CSS 自绘线框，下线 AI 配图，新增可筛选的界面库与规则详情弹层、50 个开源设计参考与 8 个全球规范来源、可操作 Demo 与文档生成器；地址与仓库不变：https://wulinjun007.github.io/sidebiz-14-indie-game-system-ui-kit/ ，源码仓库 https://github.com/wulinjun007/sidebiz-14-indie-game-system-ui-kit 。分类与分级不变。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/sidebiz-14-indie-game-system-ui-kit.webp`；线上 Chromium 实测 1440×900 与 390×844 无横向溢出、无控制台错误；axe-core 4.14.1 在桌面端与移动端全部视图、详情弹层与伪本地化 Demo 状态 0 违规；界面筛选、详情键盘切换、返回栈焦点恢复、模拟存档失败拦截与溢出计数均已实测。
- 已更新 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json` 的标题、简介与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新脚本缓存版本号，站点总数不变。

## 2026-12-26 同步：回响纪元改版

- 「回响纪元 · 原创 IP 设定库与矛盾检查台」（`chat-01-echo-era-ip-bible`，设计与创意工具 · A 精选）由暗房档案风改版为 Apple 发布会 Keynote 式曜黑便当格：新增 `#atlas` 世界图谱（100 个事件的分段放大时间线、11 条泳道与主线筛选、17 节点 12 条边的人物关系网、20 张角色卡、30 张场景卡，全部由 `data/seed.js` 实时渲染）与 `#global` 全球坐标（10 部记忆题材作品、7 个世界观与写作工具对照），检查台新增 8 格实时规则状态网格并支持方向键切换页签；地址与仓库不变：https://wulinjun007.github.io/chat-01-echo-era-ip-bible/ ，源码仓库 https://github.com/wulinjun007/chat-01-echo-era-ip-bible 。图集仍为 **198 项**（未新增条目），分类与分级不变。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-01-echo-era-ip-bible.webp`（含完整首屏与六格关键数字）；线上 Chromium 1440×900 实测无控制台错误、无横向溢出；线上 UI 测试 26/26 通过（含 axe WCAG A/AA 0 违规、390px 无页面级横向溢出、`prefers-reduced-motion` 检查），核心单测 15/15；首页 md5 与本地一致（`104673e5…`）。
- 已更新 `site-data.json`、`docs/site-inventory.json` 的简介与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 同步：展签 25 提案母版改版

- 「展签 25｜高留白极简提案母版」（`sidebiz-25-minimal-proposal-master`，设计与创意工具）完成 Apple 编辑风改版：首屏改为深色展台与 5 张矢量版式叠放，新增 7 版式 × 3 比例 bento 画廊、可交互网格解剖、版式详情弹层、GitHub 20 个候选仓库筛选与实测证据、50 个设计参照仓库与 8 条规则、小生意验证与 6 组完整档案；工具页改为 Live Studio 并嵌入首页。全站无外部请求、无 AI 生成图，21 张版式示意与 3 张场景插画均由代码生成。地址与仓库不变：https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/ ，源码仓库 https://github.com/wulinjun007/sidebiz-25-minimal-proposal-master 。分级由 B 实用调整为 A 精选，图集仍为 **198 项**（A 精选 106 项、B 实用 46 项）。
- 首页 HTTP 200（md5 `aedc8191…`），重新采集 960×600 WebP 首屏截图 `assets/sidebiz-25-minimal-proposal-master.webp`（深色展台首屏，与线上一致）；线上 Chromium 在 1440 / 960 / 390 三个宽度实测无横向溢出、无控制台错误、无失败请求；站点实测 t1 31/31、t5 本地 23/23 与线上 22/22、首页 33/33、axe WCAG 2 A/AA 0 违规、线上逐文件字节比对 39/39。
- 已更新 `site-data.json`、`docs/site-inventory.json` 的简介、分级与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并刷新 `index.html` 的脚本缓存参数。

## 2026-12-26 同步：Pattern 13 交互模式库改版

- 「Pattern 13 · AI 产品与 B 端交互模式库」（`sidebiz-13-ai-b2b-pattern-library`，设计与创意工具 · A 精选）改版为 Apple Slides 式深色画廊与 Bento 首屏：20 张自绘界面缩略图替代纸张档案卡，新增四个异常状态视觉区、详情抽屉（标准解法 / 4 个异常状态 / 反例 / 可访问性 / 座舱迁移 / 检查项 / 依据）、两张并排对照、缺口清单 Markdown / CSV 下载、GitHub 20 项目评分榜、19 条全球规范参考（8 张来源卡）、6 个可运行线框入口与 10 节研究档案页；地址与仓库不变：https://wulinjun007.github.io/sidebiz-13-ai-b2b-pattern-library/ ，源码仓库 https://github.com/wulinjun007/sidebiz-13-ai-b2b-pattern-library 。图集仍为 **198 项**（未新增条目），分类与分级不变。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/sidebiz-13-ai-b2b-pattern-library.webp`（深色画廊首屏与 3 张 Bento 模式预览）；线上 Chromium 960×600 / 1440×900 / 390×844 实测渲染正常、无控制台错误、390px 无横向溢出；站点自动检查 `trials/shot13.mjs` 54/54 通过，axe-core（WCAG 2.0/2.1/2.2 A/AA + best-practice）首页、详情、对照、缺口抽屉、研究档案与线框页均 0 违规，线框 APG 键盘与行为检查 17/17。
- 已更新 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json` 的该条目标题、简介、替代文字与核验时间，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-26 同步：chat-22 真实电商利润台改版（Apple 发布会 bento · 一百格头版）

- 「真实电商利润台」（`chat-22-ecom-true-profit`，商业与职业研究 · A 精选）视觉改版为 Apple 发布会式黑底 bento：头版是一张「一百格」去向图（每格 1 元，走完只剩 8 格绿色），共 13 节，新增「全球对照」（6 个平台美国站官方费率 + 4 个基准，带来源）与「设计依据」（Top 50 设计体系、7 套动效令牌原文、8 条规则），仓库清单增加 12 个补充候选；地址与仓库不变：https://wulinjun007.github.io/chat-22-ecom-true-profit/ ，源码仓库 https://github.com/wulinjun007/chat-22-ecom-true-profit 。图集仍为 **198 项**（未新增条目），分类与分级不变。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-22-ecom-true-profit.webp`；线上 Chromium 实测 1440px 与 390px 无横向溢出、控制台无报错，axe-core 0 违规，核心 22/22、图表 21/21、界面 56/56 通过；首页 md5 与本地一致（`07879eb2…`）。
- 已更新 `site-data.json`、`docs/site-inventory.json` 的简介与图注，并同步 `docs/capture-log.json` 的标题；重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README。

## 2026-12-27 增量：Texture Atlas 500

- 新增「Texture Atlas 500」（`texture-atlas`，设计与创意工具 · S 旗舰）：https://wulinjun007.github.io/texture-atlas/ ，源码仓库 https://github.com/wulinjun007/texture-atlas 。500 个参考条目（204 个直达网站 + 296 个风格检索入口），按材质、印刷、光学、数字、构成、字体、界面、艺术、空间 9 个视觉族与 77 种程序化纹理配方组织；点击任意条目可打开实时 Canvas 纹理速览、视觉配方、5 色色板与 CSS 速写，支持搜索、筛选、随机漫游与 `#ref=023` 深链分享。图集当前共 **200 项**（S 旗舰 42 项、A 精选 107 项、B 实用 46 项、C 实验 5 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/texture-atlas.webp`；线上 Chromium 在 1440×900 与 390×844 实测首屏、实时纹理循环、速览弹层、搜索筛选与复制交互正常，无控制台错误、无失败请求、390px 无横向溢出。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 199 → 200。

## 2026-12-27 增量：ProtoPie 中文官网复刻

- 新增「ProtoPie 中文官网复刻」（`protopie-clone`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/protopie-clone/ ，源码仓库 https://github.com/wulinjun007/protopie-clone 。图集当前共 **199 项**（A 精选 107 项、B 实用 46 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/protopie-clone.webp`；线上 Chromium 1440×900 验证首屏、字体、编辑器演示与导航正常。演示视频由 47MB 压缩至 3.3MB 后重新部署，线上资源全部返回 200；另在本地 1440×900 与 390×844 实测 5 步编辑器演示、硬件场景切换、客户案例切换与视频弹窗、功能手风琴、聊天浮窗与移动端抽屉，无横向溢出。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 198 → 199（同时将重复的 4 个 `sites.js` 引用合并为 1 个）。

## 2026-12-27 同步：chat-21 消费者未满足需求墙改版

- 「消费者未满足需求墙」（`chat-21-unmet-needs-wall`，商业与职业研究 · A 精选）视觉改版为 Apple 发布会 Keynote 黑场 + 六色便签：六类问题各一色，22 张便签按类别 / 品类筛选，首屏阈值条形图直接标出哪几类被 ≥3 个品牌点名（耐用性 7 家，功能缺失、兼容性、售后各 4 家；操作复杂与价格「判断不了」），点矩阵格或迷你便签即可在墙上只留对应卡片；新增 24 个已核实仓库（未试跑）、24 条全球资料与 GitHub 星标前 50 设计系统对照；地址与仓库不变：https://wulinjun007.github.io/chat-21-unmet-needs-wall/ ，源码仓库 https://github.com/wulinjun007/chat-21-unmet-needs-wall 。图集仍为 **199 项**（未新增条目），分类与分级不变。
- 首页 HTTP 200，重新采集 960×600 WebP 首屏截图 `assets/chat-21-unmet-needs-wall.webp`；线上 Chromium 实测 1440×900 与 390×844 无横向溢出、控制台无报错，axe-core WCAG A/AA 0 违规，核心测试 22/22、界面测试 50/50（本地与线上）通过，文字对比度全部 ≥ 4.5:1；首页 md5 与本地一致（`ec7956d3…`）。
- 已更新 `site-data.json`、`docs/site-inventory.json` 的标题、简介、图注与核验时间，并同步 `docs/capture-log.json` 的标题；重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README；`index.html` 仅更新 `sites.js` 缓存版本号，站点总数不变。

## 2026-12-27 增量：摹客官网首页 1:1 复刻

- 新增「摹客官网首页 1:1 复刻」（`mockplus-homepage-replica`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/mockplus-homepage-replica/ ，源码仓库 https://github.com/wulinjun007/mockplus-homepage-replica 。图集当前共 **201 项**（S 旗舰 42 项、A 精选 108 项、B 实用 46 项、C 实验 5 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/mockplus-homepage-replica.webp`；线上 Chromium 1440×900 验证首屏、字体、导航、产品切换、评价轮播与视频弹窗正常；本地 1440×900 与 390×844 共 25 项自动化验收全部通过，桌面整页与原站逐像素对比平均差异 0.0%，无控制台错误、无失败请求、无外部请求；5 个演示视频由 1080p 压缩为 1280×720，仓库体积约 35 MB。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 200 → 201。

## 2026-12-27 增量：Koyoi · 今宵 1:1 复刻

- 新增「Koyoi · 今宵 1:1 复刻」（`koyoi-replica`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/koyoi-replica/ ，源码仓库 https://github.com/wulinjun007/koyoi-replica 。图集当前共 **202 项**（S 旗舰 42 项、A 精选 109 项、B 实用 46 项、C 实验 5 项）。
- 复刻自 https://koyoi.fun/（上游公开仓库 ashstarry/echoing-green 的快照 `koyoi2-cp74-b0b446353607`，提交 `b58b288`，已获原作者授权）：仓库 4168 个文件、约 262 MB；仅移除原站 `CNAME` 以适配 GitHub Pages 子路径 `/koyoi-replica/`，并更新 README 的复刻说明与署名；线上 `index.html` 与原站逐字节一致（sha1 `833c9cf52600`）。
- 首页 HTTP 200（GitHub Pages），抽查首页、字体、`town.glb`（15.4 MB）、开场影片、背景音乐与 `action-list.html` 均返回 200；无头 Chromium 1440×900 实测 WebGL 可用、页面含 5 个 canvas，播放开场影片后完成与实时小镇的交接，401 个资源响应无 4xx/5xx、无页面脚本错误；输入「Let it snow」后小镇以本地倾听规则回应「Paper snow settles on the roofs. (guessing)」并落下纸雪；采集 960×600 WebP 首屏截图 `assets/koyoi-replica.webp`。
- 说明：原站语义心愿网关只允许 `https://koyoi.fun` 跨域，本站域名下 `/api/health` 与 `/api/decision` 被 CORS 拒绝（控制台 2 条 CORS 报错），页面按设计回退到内置的中英文关键词倾听规则、快捷心愿与手记动作；本次只验证了开场、交接、一次文字心愿与关键资源，未重跑原站全部动作用例。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 201 → 202。

## 2026-12-27 增量：Framer 注册完成页 1:1 复刻

- 新增「Framer 注册完成页 1:1 复刻」（`framer-login-replica`，设计与创意工具 · C 实验）：https://wulinjun007.github.io/framer-login-replica/ ，源码仓库 https://github.com/wulinjun007/framer-login-replica 。图集当前共 **203 项**（S 旗舰 42 项、A 精选 109 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 Framer 注册完成页链接 `https://framer.com/login/complete-sign-up/df6982c5-fd23-4b14-9451-cdcc8026cf2a/`；采集时链接已过期，页面展示「Cannot log you in / This link has expired」，本次复刻的是该过期状态，未包含有效注册表单。纯 HTML/CSS/JS，自托管原站 Inter Variable UI 字体，使用原站 Framer 标志 SVG、favicon 与 PWA 元数据，无构建步骤、无外部运行时依赖；「Back to login」按钮跳转 https://framer.com/login 。
- 首页 HTTP 200（GitHub Pages），线上 Chromium 实测字体与全部本地资源 200、桌面 1280×720 坐标与原站一致；本地 1280×720 截图与原站逐像素对比 0 像素差异，390×844 移动端最大色值差 1/255；按钮悬停与跳转已实测；采集 960×600 WebP 首屏截图 `assets/framer-login-replica.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 202 → 203。

## 2026-12-27 增量：AI ATLAS · 全球 AI 精品图鉴

- 新增「AI ATLAS · 全球 AI 精品图鉴」（`ai-atlas`，AI 与工作流 · S 旗舰）：https://wulinjun007.github.io/ai-atlas/ ，源码仓库 https://github.com/wulinjun007/ai-atlas 。302 个全球 AI 坐标，8 大星区（导航与发现、模型与实验室、AI Skill、自动化工作流、MCP 生态、CLI 与编程智能体、排行榜与基准、隐藏宝藏）、47 个子类；285 张首页实拍截图 / GitHub 官方卡片 / 官网社交预览图加 17 张原创 SVG 封面；支持 ⌘K 搜索、按星区 / 子类 / 类型 / 价格 / 地区筛选、网格与列表视图、收藏与深浅主题。图集当前共 **204 项**（S 旗舰 43 项、A 精选 109 项、B 实用 46 项、C 实验 6 项）。
- 首页 HTTP 200，采集 960×600 WebP 首屏截图 `assets/ai-atlas.webp`；线上 Chromium 在 1440×900 与 390×844 实测首屏星野画布、星区卡片、路线与编辑精选渲染正常，0 控制台错误、0 失败请求、无横向溢出；另逐项检查 302 个详情页标题与大图加载成功，搜索、收藏、筛选深链、404 与深浅主题正常。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 203 → 204。

## 2026-12-27 增量：Stitch 官网首页 1:1 复刻

- 新增「Stitch 官网首页 1:1 复刻」（`stitch-homepage-replica`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/stitch-homepage-replica/ ，源码仓库 https://github.com/wulinjun007/stitch-homepage-replica 。图集当前共 **205 项**（S 旗舰 43 项、A 精选 110 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://stitch.google.com/ ：纯 HTML/CSS/JS，无构建步骤、无外部运行时依赖；Google Sans / Display / Flex / Symbols 字体、极光素材、7 张模板与 2 张功能配图、演示视频均已本地化；原站登录与 AI 生成依赖 Google 后端，以演示登录弹窗代替，不发送数据；页脚 Google Labs 上方留白与原站线上表现一致（原站第三方动效未渲染）。
- 首页 HTTP 200（GitHub Pages），线上 Chromium 1440×900 与 390×844 实测无横向溢出、控制台无报错，本地资源全部 200，字体加载、双极光画布与演示视频（readyState 4）正常；本地 1280×720 关键区块与原站截图对比平均像素差 0–0.41（Hero 0.41、CTA 0.03、FAQ 0.00、页脚 0.00，整页高度 5521 px 一致）；模型菜单、附件、模板轮播、Intro 视频弹窗、FAQ 与登录演示均已实测；采集 960×600 WebP 首屏截图 `assets/stitch-homepage-replica.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 204 → 205。

## 2026-12-27 增量：Axure RP 官网首页 1:1 复刻

- 新增「Axure RP 官网首页 1:1 复刻」（`axure-homepage-replica`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/axure-homepage-replica/ ，源码仓库 https://github.com/wulinjun007/axure-homepage-replica 。图集当前共 **206 项**（S 旗舰 43 项、A 精选 111 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://axure.userxper.com/ ：Vite + 原生 HTML/CSS/JS 静态站，自托管原站 Noto Sans / Plus Jakarta Sans 字体、9 张产品与功能图片和 favicon，无外部运行时依赖；固定导航滚动由 120px 缩至 80px，下拉菜单、手机全屏滑出菜单、进场动画与回到顶部按钮均已还原，内页链接指向原站。
- 首页 HTTP 200（GitHub Pages），线上 Chromium 1440×900 与 390×844 实测无横向溢出、控制台无报错，字体与全部本地资源 200；桌面整页高度 5900px 与原站一致，关键元素误差在 1px 内（1440 整页对比平均绝对差 0.96/255），并在 1024 / 768 / 390 视口核对尺寸与交互；采集 960×600 WebP 首屏截图 `assets/axure-homepage-replica.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 205 → 206。

## 2026-12-27 增量：Bolt.new 官网首页 1:1 复刻

- 新增「Bolt.new 官网首页 1:1 复刻」（`bolt-new-homepage-replica`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/bolt-new-homepage-replica/ ，源码仓库 https://github.com/wulinjun007/bolt-new-homepage-replica 。图集当前共 **207 项**（S 旗舰 43 项、A 精选 112 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://bolt.new/ ：捕获原始首页 DOM 与线上样式、字体和图片素材并全部本地化；用 Vite + 原生 JS 重建可编辑 Prompt（打字机占位、Plan / Generate plan、附件与 Enhance 菜单、听写降级）、Solutions / Resources 大菜单、移动端抽屉、登录 / 注册弹窗与本地演示会话、Standard / Max 模型轮播、设计系统轮播、Logo 墙拖拽、首屏颗粒与页脚流光；站内其他页面在新标签页打开 bolt.new 对应页面，不模拟 AI 生成后端。
- 首页 HTTP 200（GitHub Pages，子路径 `/bolt-new-homepage-replica/`），Chromium 在 1440×900 与 390×844 实测：全部资源 200、字体加载、无横向溢出；逐项验证大菜单展开 / 切换 / Esc、移动端抽屉钻取、Prompt 输入 / Plan / 加号菜单 / 增强、登录闭环、类型单选、模型与设计系统轮播、Logo 拖拽与子路径资源解析；采集 960×600 WebP 首屏截图 `assets/bolt-new-homepage-replica.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 206 → 207。

## 2026-12-27 增量：Cameron's World 1:1 复刻

- 新增「Cameron's World 1:1 复刻」（`camerons-world-clone`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/camerons-world-clone/ ，源码仓库 https://github.com/wulinjun007/camerons-world-clone 。图集当前共 **209 项**（S 旗舰 43 项、A 精选 114 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://www.cameronsworld.net/ ：完整镜像 33 个分区、1206 个图形元素的 GeoCities 主题拼贴，原版 CSS 与 JS 校验和与线上一致，全部字体、GIF、雪碧图与 35 个音频文件本地化；保留滚动懒加载、背景音乐切换与机器人 / 虎啸音效、计算器彩蛋、链接随机排序，以及 Catscape Navigator 2.0 复古浏览器弹窗（Wayback Machine / OoCities 归档页 iframe、What is Catscape / Upgrades 对话框、Meow 随机猫咪主页）与 Press、Disclaimer、原声带下载页；已移除 Google Tag Manager、Facebook Pixel、Bugsnag、Cloudflare 统计脚本，站内归档链接保持原样。
- 首页与三个子页面在 GitHub Pages 子路径 `/camerons-world-clone/` 实测 HTTP 200、全部本地资源 200、0 控制台错误、0 外部请求；Press / Disclaimer / Music 三页在 1440×900 与原站截图像素级一致，主页 1440×900 文档高度 17322px、2471 个元素的标签 / 文本 / 坐标 / 关键样式除动画瞬时位置与音频初始化状态外全部一致；音频、计算器、Catscape 弹窗打开 / 对话 / 关闭恢复音乐、Meow 与子页面往返导航均已实测；采集 960×600 WebP 首屏截图 `assets/camerons-world-clone.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 207 → 209（含同期新增的 Pockyt Shop 登录页复刻）。

## 2026-12-27 增量：Apple 官网首页 1:1 复刻

- 新增「Apple 官网首页 1:1 复刻」（`apple-homepage-replica`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/apple-homepage-replica/ ，源码仓库 https://github.com/wulinjun007/apple-homepage-replica 。图集当前共 **210 项**（S 旗舰 43 项、A 精选 115 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://www.apple.com/ ：镜像 2026 年 12 月美国区首页的 HTML、响应式 CSS、SF Pro 字体、产品图片、轮播素材与 3 段动画视频（共 388 个本地资源、约 65 MB）；保留 Apple One 横幅、iPhone 18 Pro、Apple HomeView、Apple Watch Series 12、Apple Health、AirPods Pro 3、iPad、MacBook Neo、Apple Upgrade、Apple Card、两组「Endless entertainment.」轮播、完整脚注与页脚；导航大菜单、移动端二级菜单、搜索默认链接与 `iphone` 联想、空购物袋、娱乐轮播与动画播放控制均可用，站内目标链接与搜索回车在新标签页打开真实 apple.com。已移除分析 / 埋点脚本，并以本地 `api-shim.js` 为搜索与购物袋接口提供静态数据。
- 首页 HTTP 200（GitHub Pages，子路径 `/apple-homepage-replica/`），线上 Chromium 在 1440×900 与 390×844 实测：字体加载、0 失败请求、0 破图、无横向溢出；文档高度 6026px，与原站同断点布局一致；Mac 大菜单、搜索 `iphone` 联想、空购物袋面板、HomeView 动画加载与娱乐轮播图片全部通过；采集 960×600 WebP 首屏截图 `assets/apple-homepage-replica.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 209 → 210。

## 2026-12-27 增量：Nothing US 官网首页 1:1 复刻

- 新增「Nothing US 官网首页 1:1 复刻」（`nothing-homepage-clone`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/nothing-homepage-clone/ ，源码仓库 https://github.com/wulinjun007/nothing-homepage-clone 。图集当前共 **211 项**（S 旗舰 43 项、A 精选 116 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://us.nothing.tech/ ：纯 HTML / CSS / 原生 JS 静态站，完整还原 11 个首页区块、固定点阵叠层、毛玻璃顶栏与原站 12 列栅格；自托管 NType82 / Ndot / Geist / Geist Mono / LatteraMono 字体、20 张图片与 3 段本地 MP4 影片，零外部运行时请求。
- 交互含 4 秒公告条轮播、下滚隐藏 / 上滚恢复顶栏、Audio / Phones 悬浮大菜单与商品图、空购物车抽屉、移动端二级菜单、Charli xcx 视频悬停控件、订阅表单校验，以及页脚 Ship to / Language / Consent 弹层；首页商品与系列链接指向官方对应页面，Logo 返回本地首页。
- 首页 HTTP 200（GitHub Pages 子路径 `/nothing-homepage-clone/`），Chromium 1440×1000 与 390×844 实测：整页高度 8467px / 7498px 与原站一致，11 个区块位置误差 ≤1px，静态截图像素平均绝对差 ≤0.7/255；全部本地资源 200、0 控制台错误、0 外部请求，320–1920px 无横向溢出；采集 960×600 WebP 首屏截图 `assets/nothing-homepage-clone.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 210 → 211（含同期新增的 Apple 官网首页复刻）。

## 2026-12-27 增量：Pockyt Shop 商城全站 1:1 复刻

- 新增「Pockyt Shop 商城全站 1:1 复刻」（`pockyt-shop-clone`，设计与创意工具 · A 精选）：https://wulinjun007.github.io/pockyt-shop-clone/ ，源码仓库 https://github.com/wulinjun007/pockyt-shop-clone 。图集当前共 **212 项**（S 旗舰 43 项、A 精选 117 项、B 实用 46 项、C 实验 6 项）。
- 复刻自 https://shop.pockyt.io/brands/all#/pages/index/index ：沿用原站 Taro rem 适配与两套页面结构，使用 Vite + 原生 JS 重建桌面端（吸顶头部、搜索、分类导航、地区选择、防诈骗滚动横幅、4 列品牌网格与分页）与移动端（渐变头部、公告 Banner、横向分类条、2 列无限加载与底部 Tabbar）；补齐即时搜索、移动端分组搜索与历史记录、品牌详情（面额 / 区间面额、金额校验、渠道折扣、支付方式展开）、收藏、登录注册、帮助中心、条款 / 隐私页、多类弹窗与中英文切换；283 个可购品牌（美 / 加 / 港）、290+ 品牌图、文案与样式全部本地化，15 个热门品牌使用原站真实面额与详情，其余采用同结构兜底数据，登录 / 支付为本地演示。
- 1280 桌面端与 390 移动端首页均与原站截图逐像素对比，平均通道差分别为 0.79/255 与 0.68/255；线上 Chromium 在 GitHub Pages 子路径 `/pockyt-shop-clone/` 实测：字体、图片与脚本全部加载，0 破图，分类 / 分页 / 地区切换、中英文切换、搜索、详情面额与渠道折扣计算、登录注册拦截、收藏与个人中心链路均已验证；采集 960×600 WebP 首屏截图 `assets/pockyt-shop-clone.webp`。
- 已写入 `site-data.json`、`docs/site-inventory.json`、`docs/capture-log.json`，重新运行 `tools/sync-gallery.py` 生成 `sites.js` 与 README，并同步 `index.html` 的站点总数 211 → 212。

## 维护

项目资料以 `site-data.json` 为准，截图在 `assets/`。网址或页面更新后，重新核验对应网站、替换截图并更新数据，然后在仓库根目录运行 `python3 tools/sync-gallery.py`，同步生成 `sites.js` 和 README；检查结果后再发布。当前没有设置自动刷新或定期巡检；这是一份采集时快照。


## Folio Index 增量同步 · 2026-12-16

追加作品集索引独立子站，目录从99条到100条。README与sites.js由site-data.json生成，已有项目数据保持。此条预览为本站原创机制图，单独imageAlt明确非首页截图；默认截图说明仍用于原有条目。HTTP与部署验证见本次同步记录。
