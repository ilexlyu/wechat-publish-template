---
name: wechat-publish-template
description: 将 Markdown/草稿文章做成冬青公众号风格的一键发布 HTML：反 AI 权威腔文案、白底正文、青绿色强调、代码式金句块、AI/科技公众号配图策略、信息图生成，以及可直接复制到微信公众号编辑器的 copy-to-wechat.html。用户说"转成公众号"、"公众号排版"、"一键复制到公众号"、"重新配图"、"AI 类公众号配图"、"套我的公众号模板"时触发。
---

## DBS Methodology, User Voice

Use DBS only as a content diagnosis methodology. Do not copy the original author's private voice, slogans, aggression, metaphors, or worldview into the user's content.

- Borrow the method: diagnose topic value, target reader, core judgment, evidence, expression efficiency, cognitive gap, platform fit, and first action before writing or polishing.
- Lock the topic first: selected topic, target reader, core judgment, proof material, best format, and next concrete action must be clear before titles, hooks, layout, or platform adaptation.
- Keep the user's voice first: use the user's draft, `.agents/social-media-context-sms.md`, `.agents/product-marketing.md`, and supplied examples as the voice source. If the voice profile is incomplete, infer conservatively from the user's own words.
- Treat DBS phrases as non-portable: do not reuse the original author's catchphrases, harsh diagnostic persona, favorite analogies, or value judgments unless the user explicitly adopts them.
- Do not treat "去 AI 味" as camouflage. Clarify the user's real judgment, material, and wording preference, then rewrite in the user's likely spoken language.
- Avoid default AI authority structures in diagnosis and public copy: `你以为 X，其实 Y`, `很多人觉得...实际上...`, `问题不在 X，而在 Y`, `不是 X，而是 Y`, `真正的关键不是...而是...`, `能不能...? 能。`, and any claim about what readers think, misunderstand, or need corrected.
- If the topic is raw, vague, or weak, run a neutral DBS-style diagnosis or consult `content-growth-orchestrator/references/dbs-methodology-for-content.md`; use `dbs-content`, `dbs-hook`, and `dbs-ai-check` as method libraries, not as tone or personality sources.
- After the topic is locked, use this skill only for its specialist job: strategy, draft, edit, title, hook, platform derivative, visual package, Feishu delivery, SEO, or publishing handoff.


# wechat-publish-template

## 文案写法

所有对外发布文案都要去掉 AI 腔，更要去掉 AI 常见的"代入式权威"。排版前如果需要整理标题、导语、小标题、金句或段落衔接，先按这组规则处理：

- 不使用"代入式权威"：不要替读者假设想法、误解、无知或需要被纠正。
- 避免默认句式：`你以为 X，其实 Y`、`很多人觉得...实际上...`、`问题不在 X，而在 Y`、`能不能...? 能。`、`比你想的简单`。
- 直接说判断：先说结论，再给观察、案例或证据。
- 从作者位置出发：可以写"我看到的是..."、"我的判断是..."、"这个案例里..."，让读者自己对照经验。
- 如果必须做对比，对比事实、行为、选择或结果，不嘲讽一个被虚构出来的读者内心。
- 详细规则见 `references/writing-style.md`。


把文章草稿变成可发布的微信公众号内容。默认风格是冬青当前公众号风格：作者判断明确、干净白底、正文流排版、青绿色强调、少量深色金句块，以及 AI 理解文章后选择的三类正文配图：氛围图、信息图、梗图。

## 触发范围

使用本 skill：
- 用户给 Markdown 文件或直接贴文章，并要求转成公众号、做排版、套模板。
- 用户要求做成能复制粘贴到微信公众号编辑器的 HTML。
- 用户要求为 AI/科技类公众号重新配图，或使用氛围图、信息图、梗图来辅助排版。
- 用户说使用自己的公众号模板或当前这套公众号一键排版。

不要使用本 skill：
- 只讨论选题、标题、涨粉、写作策略，且不要求排版/发布产物。
- 只要求普通网页、博客、落地页，不涉及微信公众号复制粘贴。

## 默认产物

每次内部可以生成两份文件，但**最终只需要交付复制页链接**：

1. `output.wechat.html`
   - 中间文件，只包含公众号正文预览。
   - 正文内必须全 inline style。
   - 正文内禁止 `<style>`、`class`、`<script>`、`data-*`。
   - 不需要主动提供给用户，除非用户明确要看正文预览或调试 HTML。

2. `copy-to-wechat.html` 或 `copy-to-wechat-embedded.html`
   - 本地辅助复制页。
   - 顶部有"复制到微信公众号编辑器"按钮。
   - 允许有本地 JS，因为它不会被复制进公众号正文。
   - JS 通过剪贴板写入 `text/html`，比浏览器全选复制更稳定，参考 MDNice 的复制方式。
   - 这是默认交付给用户的唯一链接。

优先使用 `scripts/build_copy_page.mjs` 从 `output.wechat.html` 生成复制页。没有稳定图片 URL、正文图片仍是本地路径时，使用 `scripts/build_copy_page_embedded.mjs` 生成内嵌图片复制页。

## 视觉风格

正文：
- 外层宽度：`max-width:677px;margin:0 auto;padding:0 10px;`
- 字体：`Optima,'Microsoft YaHei',PingFangSC-regular,serif`
- 正文：`font-size:16px;line-height:1.8em;color:rgb(0,0,0);`
- 强调色：`rgb(0,150,136)`
- 一级/二级标题：左侧青绿色竖线，不做大卡片。
- 图片：居中、裸图、无边框、`max-width:100%;height:auto;`
- 金句/关键转折：深色 `<pre><code>` 块，适合短句，不放长段。
- 避免卡片堆叠。页面应像公众号正文，不像仪表盘或落地页。

配图：
- **冬青账号硬性偏好（最高优先级）**：所有公众号发布版图片内容默认使用 **GPT Image 2 / imagegen** 生成，包括章节配图、氛围图、信息图和梗图。不要用 Pillow、HTML/CSS、Playwright、SVG、canvas 或脚本渲染来生成最终图片内容；这些工具只能用于复制页、HTML 验证、图片嵌入、尺寸检查等非创作环节。
- **完全相信 GPT Image 2 的中文生图能力**：图片中可以直接放中文标题、短句、标签、编号和核心结论。给 prompt 时直接说要什么中文文字，不要因为担心中文准确性而改成本地渲染。最关键的原则：**说清楚要什么画面、传递什么情绪，不要 micromanage 风格**。具体的风格和构图让模型自己决定。
- **配图前必须先定风格词**：读完文章后，根据文章的内容调性和情绪基调，提炼 3-5 个明确的风格关键词（例如"温暖纪实风格、自然光、真实工作场景感"）。所有图片的 prompt 末尾统一带上这组风格词，确保风格一致。风格词要具体，不要用"干净""简约""高级"这类空泛词；要从文章本身的场景、情绪、阅读体验出发来提炼。常见的风格词方向：纪实/插画/平面设计感/手绘线稿/胶片色/冷调/暖调/柔和光/强对比/留白多/信息密度高……根据文章气质选择。
- AI/科技类文章的正文配图只从三类中选择：**氛围图、信息图、梗图**。先理解文章，再决定每张图承担"辅助内容、强化内容、调节节奏"中的哪一个任务。
- 原文图片不自动保留。先判断它是否真的服务观点；不合适就重配。
- 先区分"章节图"和"正文配图"，再谈数量。章节图是阅读路标，不属于三类正文配图；正文配图才承担观点解释、情绪转折、信息结构和节奏调节。
- 配图数量不能固定成"几张章节图 + 几张内容图"。必须先通读全文，判断文章的说服链路、信息密度和情绪节奏，再决定需要多少张正文配图。章节图数量只跟章节数一致。
- 判断配图数量时优先问：
  - 读者在哪些地方需要被拉住注意力？
  - 哪些段落只需要氛围图辅助信息和情绪？
  - 哪些重点判断需要做成信息图，强化理解和转发价值？
  - 哪些段落连续输出观点过久，需要真实 meme/梗图换气？
- 一篇 1200-2500 字的观点文，通常可以有 3-6 张正文配图，再加章节配图；但这只是参考，不是定额。短文也可以少图，复杂长文可以更多。
- 必须先区分章节图和正文配图，再在正文配图中选择三类：
  1. **章节图 / Section divider**：它不是正文配图，只是章节路标。只表达"编号 + 章节标题"，例如 `02 好的 Skill 是长出来的`。做成低高度横条，推荐比例约 1600x220~1600x300，不要做成 16:9。不放人物、电脑、流程等复杂画面；不承担解释观点。
  2. **氛围图 / Atmosphere image**：辅助内容和情绪传递，不替代论证。适合开篇、过渡、案例场景、情绪铺垫。画面要有具体场景，不只是抽象背景。
  3. **信息图 / Infographic**：强化内容，把重点信息、结构、流程、对比、方法或结论做成图。适合核心观点、抽象概念、行动清单和可截图传播的结论。
  4. **梗图 / Meme image**：用于真实 meme 感的节奏调节，插在反差、转折、自嘲、行为对比处。优先使用用户提供或明确可用的 meme 素材；来源不确定时，生成 meme 风格图片或匿名化重建，不冒充真实原图。
- 不要把章节图和正文配图混用：章节图负责阅读节奏和目录感；正文配图负责帮助理解观点。章节图如果开始解释概念、出现流程/场景/人物，就已经越界。
- 正文配图要有画面感，不能只是把文字排成卡片。每张图先标注类型和作用，再写 prompt。prompt 结构：**一句话画面描述 + 统一风格词**。画面描述说清谁在做什么、传达什么感受；风格词使用之前根据文章内容确定的 3-5 个关键词，所有图片统一。需要中文文字就直接写进 prompt。
- 生成正文配图时，给出概念、方向和情绪，不要 micromanage 构图。示例："一个人坐在电脑前，屏幕上是各种排版器窗口叠在一起，桌上放着一杯冷咖啡，传达文章写完了还要跟格式较劲的疲惫感。温暖纪实风格，自然光，真实工作场景感。"
- 如果用户提供参考图或账号视觉方向，正文配图应优先服从参考风格。
- **梗图**的作用不是搞笑本身，而是帮助读者从连续观点输出里"换气"。适合放在反差、转折、行为对比、轻微自嘲处，例如"装得越多，收藏夹越满，真正用起来的越少"。梗图要克制、聪明、贴合文章语气，不做夸张表情包，不破坏专业感。

## 工作流

1. 读输入
   - 文件路径：读取 `.md`。
   - 直接粘贴：把用户文本当作源稿。
   - 需要时读取 `references/wechat-html-constraints.md`。
   - 需要整理文案时读取 `references/writing-style.md`。
   - 做配图时读取 `references/visual-strategy.md`。

2. 整理文案和文章结构
   - 保留标题、段落、引用、列表、代码块、图片位。
   - 若需要改写，只做发布表达层面的整理，不改变用户原意、事实和核心判断。
   - 去掉代入式权威和 AI 腔套话，优先使用作者观察、判断、案例和证据推动文章。
   - 自动拆出 3-6 个章节，并为每个章节生成编号标题，例如 `01. ...`、`02. ...`。
   - 找出关键视觉节点：开篇情绪、重点判断、案例、技术解释、风险边界、反差转折、梗图换气点、结尾行动。
   - 将视觉节点拆成"章节图"和"正文配图"两类：章节图用窄条标题图；正文配图只从氛围图、信息图、梗图三类中选择。
   - 正文配图数量由文章需要决定，并写出内部视觉理由，例如"这里需要氛围图辅助情绪""这里需要信息图强化重点""这里观点密集，需要梗图换气"。
   - 对用户已有图片逐张判断：保留、替换为氛围图、替换为信息图、替换为梗图。

3. 生成/准备图片
   - 真实截图：能合法使用且不涉隐私才保留。
   - 氛围图：使用 GPT Image 2 / imagegen 生成；生成后复制到项目 `assets/`。
   - 信息图：用 GPT Image 2 / imagegen 生成视觉化重建图；可以直接要求中文标题、标签、步骤和结论，不要用本地脚本渲染作为最终图片。
   - 梗图：优先使用用户提供或明确可用的真实 meme 素材；来源不确定时，用 GPT Image 2 / imagegen 生成 meme 风格图或匿名化重建图。
   - 如果用户明确要求或本地已配置，也可以把图片生成步骤替换为其他图片 API 或即梦 CLI；生成结果仍必须满足章节图/正文配图区分、中文可读、稳定图床或内嵌复制页要求。
   - 公众号可粘贴图片如果使用远程链接，必须是微信后端能抓取的 HTTPS 图片 URL。
   - 不要把 tmpfiles、transfer.sh、0x0、telegra.ph 等临时/下载型图床当作最终粘贴链接；它们常在浏览器里能显示，但微信编辑器数秒后会提示"拉取图片失败"。
   - 最终优先使用公众号素材库、MDNice/files.mdnice.com、腾讯 COS、七牛、阿里 OSS 等稳定对象存储/CDN。
   - 如果暂时没有稳定图床，就生成内嵌图片复制页 `copy-to-wechat-embedded.html`，把本地 PNG 以 data URL 嵌入剪贴板内容；这个文件会更大，但不依赖外链抓取。

4. 拼正文 HTML
   - 写入 `output.wechat.html`。
   - 正文 HTML 只用 inline style，不用 class/style/script。
   - 常规正文图片使用稳定 HTTPS URL，不用本地路径、`file://`。
   - 只有在生成 `copy-to-wechat-embedded.html` 时，允许复制页内部使用 base64/data URL；它是发布辅助页，不是最终公众号正文源码。

5. 生成复制页
   - 有稳定图片 URL 时运行：
     ```bash
     node path/to/wechat-publish-template/scripts/build_copy_page.mjs output.wechat.html copy-to-wechat.html
     ```
   - 没有稳定图片 URL 时运行：
     ```bash
     node path/to/wechat-publish-template/scripts/build_copy_page_embedded.mjs output.wechat.html copy-to-wechat-embedded.html
     ```
   - 内嵌复制页会把正文里的本地图片转为 `data:image/...;base64,...`，再通过复制按钮把 `wechatArticle.innerHTML` 写入剪贴板。
   - 复制页可以有按钮和 JS；被复制的正文不能有 JS。

6. 验证
   - 检查正文：
     ```bash
     rg -n "<style|class=|data-|<script|file://" output.wechat.html || true
     ```
   - 用 Playwright 打开最终复制页，确认所有 `<img>` `naturalWidth > 0`。
   - 如果有图片坏链，先修复再交付。

## 块映射

- `# 标题`：青绿色竖线标题。
- `##/### 标题`：青绿色竖线小标题。
- 普通段落：16px、1.8 行高。
- `**重点**`：青绿色 strong。
- `*语气句*`：灰色 italic。
- `>`：浅灰引用块，左青线。
- 三反引号：深色金句块，适合短句。
- 无序列表：左青线分组，不使用默认项目符号。
- 图片：`figure + img`，居中裸图。
- 分割线：细黑线，少用。

## 交付说明

最终回复用户时只说关键结果：
- 只提供最终复制页路径：`copy-to-wechat.html` 或 `copy-to-wechat-embedded.html`。
- 说明用顶部按钮复制到公众号编辑器。
- 图片数量、是否全部加载通过。
- 不主动提供 `output.wechat.html`，除非用户明确需要正文预览或 HTML 调试。
- 如果使用内嵌图片复制页，说明文件会更大，复制可能稍慢。

## 资源

- `references/wechat-html-constraints.md`：公众号 HTML 限制。
- `references/writing-style.md`：反 AI 权威腔文案写法。
- `references/visual-strategy.md`：AI/科技公众号配图策略。
- `scripts/build_copy_page.mjs`：从正文 HTML 生成一键复制页。
- `scripts/build_copy_page_embedded.mjs`：从含本地图片的正文 HTML 生成内嵌图片复制页。
