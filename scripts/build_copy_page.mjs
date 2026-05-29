import fs from "node:fs/promises";
import path from "node:path";

const [inputArg = "output.wechat.html", outputArg = "copy-to-wechat.html"] = process.argv.slice(2);
const inputPath = path.resolve(inputArg);
const outputPath = path.resolve(outputArg);

const source = await fs.readFile(inputPath, "utf8");
const bodyMatch = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

if (!bodyMatch) {
  throw new Error(`Could not find <body> content in ${inputPath}`);
}

const articleHtml = bodyMatch[1].trim();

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
const articleHtml = ${JSON.stringify(articleHtml)};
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
    const ok = copyWechatHtml(articleHtml, plainText);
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
