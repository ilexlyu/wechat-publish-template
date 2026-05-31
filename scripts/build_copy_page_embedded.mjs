import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [inputArg = "output.wechat.html", outputArg = "copy-to-wechat-embedded.html"] =
  process.argv.slice(2);
const inputPath = path.resolve(inputArg);
const outputPath = path.resolve(outputArg);
const inputDir = path.dirname(inputPath);

const source = await fs.readFile(inputPath, "utf8");
const bodyMatch = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

if (!bodyMatch) {
  throw new Error(`Could not find <body> content in ${inputPath}`);
}

const articleHtml = await inlineLocalImages(bodyMatch[1].trim());

const page = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>复制到微信公众号</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,'PingFang SC','Helvetica Neue',sans-serif;">
<section style="position:sticky;top:0;z-index:10;background:#ffffff;border-bottom:1px solid #e5e5e5;padding:14px 16px;text-align:center;">
  <button id="copyBtn" style="appearance:none;border:none;background:rgb(0,150,136);color:#fff;font-size:15px;font-weight:bold;border-radius:6px;padding:10px 18px;cursor:pointer;">复制到微信公众号编辑器</button>
  <span id="copyStatus" style="display:inline-block;margin-left:10px;color:#666;font-size:13px;"></span>
</section>
<section id="wechatArticle">${articleHtml}</section>
<script>
const plainText = document.getElementById('wechatArticle').innerText || '';
function copyWechatHtml(html, text) {
  let input = document.getElementById('copy-input');
  if (!input) {
    input = document.createElement('input');
    input.id = 'copy-input';
    input.style.position = 'fixed';
    input.style.left = '-1000px';
    input.style.top = '-1000px';
    document.body.appendChild(input);
  }
  input.value = 'x';
  input.focus();
  input.setSelectionRange(0, 1);
  function onCopy(event) {
    event.preventDefault();
    event.clipboardData.setData('text/html', html);
    event.clipboardData.setData('text/plain', text);
    document.removeEventListener('copy', onCopy);
  }
  document.addEventListener('copy', onCopy);
  return document.execCommand('copy');
}
document.getElementById('copyBtn').addEventListener('click', () => {
  const status = document.getElementById('copyStatus');
  try {
    const html = document.getElementById('wechatArticle').innerHTML;
    const ok = copyWechatHtml(html, plainText);
    status.innerText = ok ? '已复制，现在去公众号编辑器粘贴' : '复制可能失败，请重试';
  } catch (err) {
    status.innerText = '复制失败：' + err.message;
  }
});
</script>
</body>
</html>`;

await fs.writeFile(outputPath, page, "utf8");
console.log(outputPath);

async function inlineLocalImages(html) {
  const imgSrcPattern = /(<img\b[^>]*?\bsrc\s*=\s*)(["'])([^"']+)\2/gi;
  let result = "";
  let lastIndex = 0;

  for (const match of html.matchAll(imgSrcPattern)) {
    const [fullMatch, prefix, quote, rawSrc] = match;
    const index = match.index ?? 0;
    result += html.slice(lastIndex, index);

    if (shouldEmbed(rawSrc)) {
      const imagePath = resolveLocalImage(rawSrc);
      const dataUrl = await toDataUrl(imagePath);
      result += `${prefix}${quote}${dataUrl}${quote}`;
    } else {
      result += fullMatch;
    }

    lastIndex = index + fullMatch.length;
  }

  return result + html.slice(lastIndex);
}

function shouldEmbed(src) {
  const normalized = decodeHtmlEntities(src).trim();
  return !/^(https?:|data:|blob:|cid:|\/\/)/i.test(normalized);
}

function resolveLocalImage(src) {
  const cleanSrc = decodeHtmlEntities(src).trim().replace(/[?#].*$/, "");

  if (/^file:/i.test(cleanSrc)) {
    return fileURLToPath(cleanSrc);
  }

  const localPath = decodeUriPath(cleanSrc);
  return path.isAbsolute(localPath) ? localPath : path.resolve(inputDir, localPath);
}

async function toDataUrl(imagePath) {
  const buffer = await fs.readFile(imagePath);
  const mime = mimeTypeFor(imagePath);
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

function mimeTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    ".apng": "image/apng",
    ".avif": "image/avif",
    ".gif": "image/gif",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
  };
  return types[ext] ?? "application/octet-stream";
}

function decodeHtmlEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function decodeUriPath(value) {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}
