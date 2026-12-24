#!/usr/bin/env node
// 心格 XINGE · 一键重建脚本
// 用法：node build.mjs [输出文件路径]
// 默认将上一级目录的 index.html 重新生成。

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseConfig } from "./vendor/mbti-maker/src/core.mjs";
import { renderDocument } from "./vendor/mbti-maker/src/document.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const outputPath = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : path.resolve(here, "..", "index.html");

function sliceBetween(text, startMarker, endMarker, from = 0) {
  const start = text.indexOf(startMarker, from);
  if (start < 0) throw new Error("找不到标记：" + startMarker);
  const contentStart = start + startMarker.length;
  const end = text.indexOf(endMarker, contentStart);
  if (end < 0) throw new Error("找不到结束标记：" + endMarker);
  return { value: text.slice(contentStart, end), next: end + endMarker.length };
}

// 只从官方 MBTI Maker 运行时中提取样式、许可文本与脚本，
// 避免误取 bundle 内部以字符串形式出现的同名标签。
function extractRuntime(html) {
  const css = sliceBetween(html, "<style data-runtime>", "</style>");
  const licenses = sliceBetween(
    html,
    '<script id="project-licenses" type="text/plain">',
    "</script>",
  );
  const js = sliceBetween(
    html,
    "<script data-runtime>",
    "</script></body></html>",
    licenses.next,
  );
  return { js: js.value, css: css.value, licenses: licenses.value };
}

function inlineFont(filename) {
  return readFileSync(path.join(here, "assets", filename)).toString("base64");
}

try {
  const configText = readFileSync(path.join(here, "config.json"), "utf8").replace(/^\uFEFF/, "");
  const config = parseConfig(configText);

  const releaseHtml = readFileSync(
    path.join(here, "vendor", "mbti-maker", "release", "mbti-maker.html"),
    "utf8",
  );
  const runtime = extractRuntime(releaseHtml);
  let html = renderDocument(config, runtime, {
    editable: config.settings.showEditor,
  });

  let themeCss = readFileSync(path.join(here, "theme.css"), "utf8")
    .replace("__FRAUNCES_NORMAL_B64__", inlineFont("fraunces.woff2"))
    .replace("__FRAUNCES_ITALIC_B64__", inlineFont("fraunces-italic.woff2"))
    .replace(/<\/style/gi, "<\\/style");

  // 16 张透明底人格形象（WebP）内嵌进单文件页面，保持 index.html 可离线直接打开。
  const personaCodes = [
    "INTJ", "INTP", "ENTJ", "ENTP",
    "INFJ", "INFP", "ENFJ", "ENFP",
    "ISTJ", "ISFJ", "ESTJ", "ESFJ",
    "ISTP", "ISFP", "ESTP", "ESFP",
  ];
  const personaImages = {};
  for (const code of personaCodes) {
    const personaPath = path.join(here, "assets", "personas", code + ".webp");
    if (!existsSync(personaPath)) {
      throw new Error("找不到人格形象：" + personaPath);
    }
    personaImages[code] =
      "data:image/webp;base64," + readFileSync(personaPath).toString("base64");
  }
  const personaData =
    "window.XINGE_PERSONA_IMAGES=" + JSON.stringify(personaImages) + ";\n";
  const themeJs = (
    personaData +
    readFileSync(path.join(here, "personas.js"), "utf8") +
    "\n" +
    readFileSync(path.join(here, "theme.js"), "utf8")
  ).replace(/<\/script/gi, "<\\/script");

  const frauncesLicense = readFileSync(
    path.join(here, "assets", "fraunces-OFL.txt"),
    "utf8",
  ).replace(/<\/script/gi, "<\\/script");

  // 运行时的导出器中包含字面量形式的 </head> / </body>，因此这里只处理
  // 文档最前面真正的 </head> 和最后一个 </body>。
  const headClose = html.indexOf("</head>");
  if (headClose < 0) throw new Error("未找到页面的 </head>。");
  html =
    html.slice(0, headClose) +
    `<script id="fraunces-font-license" type="text/plain">${frauncesLicense}</script>` +
    `<style data-xinge-theme>${themeCss}</style>` +
    html.slice(headClose);

  const bodyClose = html.lastIndexOf("</body>");
  if (bodyClose < 0) throw new Error("未找到页面的 </body>。");
  html =
    html.slice(0, bodyClose) +
    `<script data-xinge-theme>${themeJs}</script>` +
    html.slice(bodyClose);

  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, html, "utf8");

  console.log("✓ 已生成：" + outputPath);
  console.log(
    `  题目 ${config.questions.length} 道 / 维度 ${config.dimensions.length} 个 / 结果 ${config.profiles.length} 种 / 文件 ${(Buffer.byteLength(html, "utf8") / 1024).toFixed(1)} KB`,
  );
} catch (error) {
  console.error("生成失败：" + (error && error.message ? error.message : error));
  process.exitCode = 1;
}
