# wechat-publish-template

Codex Skill for turning Markdown or draft articles into WeChat-ready publishing pages with inline HTML, a one-click copy helper, and Codex imagegen-based visual planning.

Current version: 0.2.1

The default style is Dongqing's current WeChat article system: direct author-led writing, white editorial layout, teal emphasis, short dark quote/code blocks, section divider images, and AI/tech article illustrations that explain the argument instead of decorating it.

## Install

Install as a Codex Skill:

```bash
git clone https://github.com/ilexlyu/wechat-publish-template ~/.codex/skills/wechat-publish-template
```

Restart Codex after installing or updating the skill.

For Claude Code or other agents, place this folder in that tool's equivalent skills directory and use the same `SKILL.md`. The repository is written for Codex by default.

## Use

Example prompts:

```text
把 ./draft.md 转成公众号排版，并生成一键复制页
```

```text
这篇 AI 类公众号文章帮我重新配图，用氛围图、信息图和梗图来排版
```

```text
接入我本地的即梦 CLI 生成配图，再做成可以复制到微信公众号编辑器的页面
```

## Outputs

- `output.wechat.html`: internal article body preview. It must use inline styles only and must not include `<style>`, `class`, `<script>`, `data-*`, or `file://`.
- `copy-to-wechat.html`: default delivery file when all images use stable HTTPS URLs that WeChat can fetch.
- `copy-to-wechat-embedded.html`: fallback delivery file when local generated images need to be embedded as data URLs for clipboard copying.

The user-facing delivery should normally be only the copy page. Open it in a browser, click the copy button, then paste into the WeChat editor.

## Writing Style

Public-facing copy should remove AI-sounding rhetoric and the authority posture behind it. The skill avoids "代入式权威": it should not presume what the reader thinks, misunderstands, or needs to be corrected on.

Preferred writing states the author's judgment directly, then supports it with observation, cases, or evidence. If contrast is needed, contrast facts, behaviors, choices, or outcomes instead of assigning a mocked inner voice to the reader.

Avoid default AI-copy structures such as `你以为 X，其实 Y`, `很多人觉得...实际上...`, `问题不在 X，而在 Y`, `能不能...? 能。`, and `比你想的简单`.

## Image Strategy

By default, all final publishing images are generated with Codex `imagegen` / GPT Image capabilities. The article body uses three image roles: atmosphere images, infographics, and meme images.

The skill first understands the article, decides where images are useful, then separates images into layout markers and body images:

1. Section dividers: low-height horizontal markers with only the section number and title.
2. Atmosphere images: support the surrounding content and carry emotion.
3. Infographics: turn key information, structure, process, or conclusions into images.
4. Meme images: insert real meme energy to adjust rhythm and give readers a break.

Prompts should use `scene description + shared style keywords`. The shared style keywords are chosen after reading the article so the full set of images feels coherent.

If the user explicitly asks for another image provider, the image generation step may be replaced with another image API or a local Jimeng CLI workflow. This repository does not include those integrations; generated images must still satisfy the same section/body distinction, atmosphere/infographic/meme roles, readable Chinese text, and WeChat-compatible delivery requirements.

## WeChat Image Links

WeChat must be able to fetch remote image URLs. Avoid temporary or download-style hosts such as tmpfiles, transfer.sh, 0x0, and telegra.ph for final pasted content.

Preferred options are WeChat media library uploads, MDNice/files.mdnice.com, Tencent COS, Qiniu, Ali OSS, or another stable object storage/CDN. If no stable image host is available, use the embedded copy page.

## Resources

- `SKILL.md`: trigger rules and main workflow.
- `references/wechat-html-constraints.md`: WeChat editor HTML constraints.
- `references/writing-style.md`: anti-AI authority writing rules.
- `references/visual-strategy.md`: visual planning and image generation strategy.
- `scripts/build_copy_page.mjs`: builds a one-click copy page from `output.wechat.html`.
- `scripts/build_copy_page_embedded.mjs`: builds a one-click copy page and embeds local article images as data URLs.

## License

MIT
