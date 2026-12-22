/* 心格 XINGE — progressive visual + navigation enhancements. Scoring stays inside the MBTI Maker runtime. */
(function () {
  "use strict";

  var player = document.querySelector(".player");
  if (!player) return;

  var frame = 0;
  var initialHashChecked = false;
  var reduceMotion = !!(
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  var GROUP_META = {
    NT: { label: "分析家" },
    NF: { label: "外交家" },
    SJ: { label: "守护者" },
    SP: { label: "探险家" },
  };

  var LETTER_LABELS = {
    E: "外倾",
    I: "内倾",
    S: "实感",
    N: "直觉",
    T: "思考",
    F: "情感",
    J: "判断",
    P: "知觉",
  };

  // Order follows the four classic temperament groups. Names are also read from the embedded quiz config.
  var TYPE_META = [
    { code: "INTJ", name: "远见建筑师", formal: "建筑师", formalEn: "Architect", group: "NT", summary: "先在脑海里搭好全局，再用理性与耐心，把远处的蓝图变成现实。" },
    { code: "INTP", name: "奇思探索者", formal: "逻辑学家", formalEn: "Logician", group: "NT", summary: "对世界始终保持“为什么”，热爱拆解概念与逻辑，在思考里发现新的角度。" },
    { code: "ENTJ", name: "目标领航员", formal: "指挥官", formalEn: "Commander", group: "NT", summary: "习惯从全局看问题，敢于拍板与承担，把远大目标拆成可抵达的路线图。" },
    { code: "ENTP", name: "观点冲浪者", formal: "辩论家", formalEn: "Debater", group: "NT", summary: "享受从另一面看问题，反应敏捷、脑洞开阔，总能为讨论带来新的空气。" },
    { code: "INFJ", name: "深海提灯人", formal: "提倡者", formalEn: "Advocate", group: "NF", summary: "越过表面看见暗流，既能读懂人心，也愿意为认定的理想长期点灯。" },
    { code: "INFP", name: "月光理想家", formal: "调停者", formalEn: "Mediator", group: "NF", summary: "内心有一片丰沛的原野，细腻、真诚，愿意守护那些尚未被世界看见的可能。" },
    { code: "ENFJ", name: "人群引路人", formal: "主人公", formalEn: "Protagonist", group: "NF", summary: "很会看见别人的潜力，也愿意把不同的人聚到一起，朝共同的方向成长。" },
    { code: "ENFP", name: "灵感点火者", formal: "竞选者", formalEn: "Campaigner", group: "NF", summary: "脑袋里像住着烟花，对人的可能性充满好奇，也擅长点亮别人眼里的光。" },
    { code: "ISTJ", name: "秩序守望者", formal: "物流师", formalEn: "Logistician", group: "SJ", summary: "把承诺放进时间里，用可靠与秩序，默默守住重要的人和事。" },
    { code: "ISFJ", name: "温柔守护者", formal: "守卫者", formalEn: "Defender", group: "SJ", summary: "记得别人的小习惯，也接得住细微的情绪，温柔里藏着坚定的责任感。" },
    { code: "ESTJ", name: "高效掌舵手", formal: "总经理", formalEn: "Executive", group: "SJ", summary: "目标清楚、执行果断，擅长把混乱变成步骤，带着团队把事情真正做成。" },
    { code: "ESFJ", name: "暖心组织者", formal: "执政官", formalEn: "Consul", group: "SJ", summary: "把关心做进细节里，重视和谐与归属，让每个走进圈子的人都感到被在乎。" },
    { code: "ISTP", name: "冷静拆解师", formal: "鉴赏家", formalEn: "Virtuoso", group: "SP", summary: "相信亲手试过的东西，擅长在混乱里迅速拆解问题，找到最利落的解法。" },
    { code: "ISFP", name: "自由调色师", formal: "探险家", formalEn: "Adventurer", group: "SP", summary: "对当下的色彩与感受格外敏锐，用不张扬的方式，活出自己真正珍视的价值。" },
    { code: "ESTP", name: "现场行动派", formal: "企业家", formalEn: "Entrepreneur", group: "SP", summary: "反应快、敢试错，擅长在真实现场抓住机会，用行动把局面打开。" },
    { code: "ESFP", name: "快乐聚光体", formal: "表演者", formalEn: "Entertainer", group: "SP", summary: "能把普通时刻变得鲜活有趣，用热情与真诚，让身边的人也跟着放松下来。" },
  ];

  var TYPE_BY_CODE = {};
  TYPE_META.forEach(function (item) {
    TYPE_BY_CODE[item.code] = item;
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[character];
    });
  }

  var config = null;
  try {
    var configNode = document.getElementById("project-config");
    if (configNode) config = JSON.parse(configNode.textContent);
  } catch (error) {
    config = null;
  }

  var namesByCode = {};
  if (config && Array.isArray(config.profiles) && Array.isArray(config.dimensions)) {
    config.profiles.forEach(function (profile) {
      var code = config.dimensions
        .map(function (dimension) {
          var pole = dimension.poles.find(function (entry) {
            return entry.id === profile.match[dimension.id];
          });
          return pole ? pole.code : "";
        })
        .join("");
      if (code) namesByCode[code] = profile.name;
    });
  }

  var archiveMarkup = "";

  function buildArchiveMarkup() {
    var filters = [
      '<button type="button" class="xinge-filter is-active" data-filter="all" aria-pressed="true">全部<span>16</span></button>',
    ];
    ["NT", "NF", "SJ", "SP"].forEach(function (group) {
      var count = TYPE_META.filter(function (item) {
        return item.group === group;
      }).length;
      filters.push(
        '<button type="button" class="xinge-filter" data-filter="' +
          group +
          '" aria-pressed="false">' +
          GROUP_META[group].label +
          " · " +
          group +
          "<span>" +
          count +
          "</span></button>",
      );
    });

    var cards = TYPE_META.map(function (item, index) {
      var name = escapeHtml(namesByCode[item.code] || item.name);
      var letters = item.code
        .split("")
        .map(function (letter) {
          return "<span><b>" + letter + "</b>" + LETTER_LABELS[letter] + "</span>";
        })
        .join("");
      var letterLabel = item.code
        .split("")
        .map(function (letter) {
          return letter + " " + LETTER_LABELS[letter];
        })
        .join("、");
      return (
        '<article class="xinge-type" data-code="' +
        item.code +
        '" data-group="' +
        item.group +
        '" style="--i:' +
        index +
        '">' +
        '<div class="xinge-type__top">' +
        '<span class="xinge-type__code">' +
        item.code +
        "</span>" +
        '<span class="xinge-type__group">' +
        item.group +
        " · " +
        GROUP_META[item.group].label +
        "</span>" +
        "</div>" +
        "<h3>" +
        name +
        '<span aria-hidden="true">✦</span></h3>' +
        '<div class="xinge-type__formal"><span>通用中文名</span><strong>' +
        escapeHtml(item.formal) +
        "</strong><small>" +
        escapeHtml(item.formalEn) +
        "</small></div>" +
        "<p>" +
        escapeHtml(item.summary) +
        "</p>" +
        '<div class="xinge-type__letters" aria-label="' +
        escapeHtml(letterLabel) +
        '">' +
        letters +
        "</div>" +
        "</article>"
      );
    }).join("");

    return (
      '<section class="xinge-archive" id="xinge-personalities" aria-labelledby="xinge-archive-title" hidden>' +
      '<div class="xinge-archive__shell">' +
      '<header class="xinge-archive__header">' +
      '<div class="xinge-archive__heading">' +
      '<span class="xinge-archive__eyebrow"><span class="xinge-archive__dot"></span>MBTI ATLAS · 16 型人格图鉴</span>' +
      '<h2 id="xinge-archive-title">十六种人格，<br><span>每一种都有光。</span></h2>' +
      "</div>" +
      '<div class="xinge-archive__intro">' +
      "<p>四个维度两两组合，得到 16 种性格偏好。它不是把人分进 16 个盒子，而是提供 16 面镜子——找到最像你的那面，也看看其他面向的可能。</p>" +
      '<span class="xinge-archive__hint"><span aria-hidden="true">↳</span> 点击分组，快速找到感兴趣的类型</span>' +
      "</div>" +
      "</header>" +
      '<div class="xinge-archive__toolbar">' +
      '<div class="xinge-filters" role="group" aria-label="按人格类型筛选">' +
      filters.join("") +
      "</div>" +
      '<span class="xinge-archive__count" role="status" aria-live="polite">共 16 种人格</span>' +
      "</div>" +
      '<div class="xinge-types">' +
      cards +
      "</div>" +
      '<p class="xinge-archive__footnote"><span aria-hidden="true">✦</span> 没有哪一种更好，只有不同的拿手戏。类型是理解的起点，不是给自己的界限。</p>' +
      "</div>" +
      "</section>"
    );
  }

  var ABOUT_LINK_HTML =
    '<a class="button secondary xinge-about-link" href="#xinge-personalities" aria-controls="xinge-personalities">' +
    '<span class="xinge-about-link__icon" aria-hidden="true">✦</span>' +
    "<span>了解 MBTI 人格</span>" +
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>' +
    "</a>";

  function ensureAboutLink() {
    var actions = player.querySelector(".hero-actions");
    if (!actions) return;
    if (actions.querySelector(".xinge-about-link")) return;
    actions.insertAdjacentHTML("beforeend", ABOUT_LINK_HTML);
  }

  function ensureArchive() {
    var archive = document.getElementById("xinge-personalities");
    var main = player.querySelector(".site-main");
    if (!main) return archive;
    if (!archive) {
      if (!archiveMarkup) archiveMarkup = buildArchiveMarkup();
      var holder = document.createElement("div");
      holder.innerHTML = archiveMarkup;
      archive = holder.firstElementChild;
      if (!archive) return null;
      archive.addEventListener("click", handleArchiveClick);
    }
    if (archive.previousElementSibling !== main) {
      main.insertAdjacentElement("afterend", archive);
    }
    return archive;
  }

  function handleArchiveClick(event) {
    var archive = event.currentTarget;
    var button = event.target.closest ? event.target.closest(".xinge-filter") : null;
    if (!button || !archive.contains(button)) return;

    var filter = button.getAttribute("data-filter") || "all";
    archive.querySelectorAll(".xinge-filter").forEach(function (item) {
      var active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Filtering shortens the page. If the browser would clamp the scroll position upward,
    // hold the atlas in place with a little temporary breathing room below it.
    archive.style.paddingBottom = "";
    var scrollBefore = window.scrollY;
    var cards = archive.querySelectorAll(".xinge-type");
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-group") === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });

    var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    var missingHeight =
      scrollBefore + viewportHeight - document.documentElement.scrollHeight + 4;
    if (missingHeight > 0) {
      archive.style.paddingBottom = Math.ceil(missingHeight + 12) + "px";
      try {
        window.scrollTo({ top: scrollBefore, left: 0, behavior: "instant" });
      } catch (error) {
        window.scrollTo(0, scrollBefore);
      }
    }

    var count = archive.querySelector(".xinge-archive__count");
    if (count) {
      count.textContent =
        filter === "all"
          ? "共 " + shown + " 种人格"
          : "显示 " + shown + " 种 · " + filter + " · " + GROUP_META[filter].label;
    }
  }

  function scrollToArchive(behavior) {
    var archive = document.getElementById("xinge-personalities");
    if (!archive) return;
    archive.hidden = false;
    archive.scrollIntoView({ behavior: behavior || "smooth", block: "start" });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest(".xinge-about-link") : null;
    if (!link) return;
    event.preventDefault();
    scrollToArchive(reduceMotion ? "auto" : "smooth");
    try {
      history.replaceState(null, "", "#xinge-personalities");
    } catch (error) {
      // Some local file contexts disallow history updates.
      try {
        window.location.hash = "xinge-personalities";
      } catch (hashError) {
        // Scrolling still works even when the URL cannot be changed.
      }
    }
  });

  function ensureResultAvatar(sheet, code) {
    if (!sheet || !window.XINGE_PERSONAS || typeof window.XINGE_PERSONAS.build !== "function") return;
    var existing = sheet.querySelector(".xinge-avatar");
    if (existing && existing.getAttribute("data-code") === code) {
      sheet.classList.add("has-avatar");
      return;
    }
    var art = window.XINGE_PERSONAS.build(code);
    if (!art) return;
    var nameNode = sheet.querySelector("h2");
    var displayName = nameNode ? nameNode.textContent.replace("✦", "").trim() : "";
    var holder = document.createElement("div");
    holder.innerHTML =
      '<figure class="xinge-avatar" data-code="' +
      code +
      '" aria-label="' +
      escapeHtml(code + (displayName ? " · " + displayName : "") + " 人格形象") +
      '">' +
      '<div class="xinge-avatar__art">' +
      art +
      "</div>" +
      '<figcaption class="xinge-avatar__caption"><span>你的专属人格形象</span><span>PERSONA CARD</span></figcaption>' +
      "</figure>";
    var node = holder.firstElementChild;
    if (!node) return;
    if (existing) {
      existing.parentNode.replaceChild(node, existing);
    } else {
      var heading = sheet.querySelector(".result-heading");
      if (heading) {
        sheet.insertBefore(node, heading.nextElementSibling);
      } else {
        sheet.insertBefore(node, sheet.firstChild);
      }
    }
    sheet.classList.add("has-avatar");
  }

  function ensureResultFormalName(sheet, code) {
    var meta = TYPE_BY_CODE[code];
    if (!sheet || !meta) return;
    var node = sheet.querySelector(".xinge-formal-name");
    if (!node) {
      node = document.createElement("div");
      node.className = "xinge-formal-name";
      var title = sheet.querySelector("h2");
      if (title) {
        title.insertAdjacentElement("afterend", node);
      } else {
        sheet.insertBefore(node, sheet.firstChild);
      }
    }
    if (node.getAttribute("data-code") !== code) {
      node.setAttribute("data-code", code);
      node.innerHTML =
        '<span class="xinge-formal-name__label">通用中文名</span>' +
        "<strong>" +
        escapeHtml(meta.formal) +
        "</strong>" +
        '<span class="xinge-formal-name__en">' +
        escapeHtml(meta.formalEn) +
        "</span>";
    }
    var titleNode = sheet.querySelector("h2");
    if (titleNode && titleNode.nextElementSibling !== node) {
      titleNode.insertAdjacentElement("afterend", node);
    }
    sheet.classList.add("has-formal-name");
  }

  function applyEnhancements() {
    var sheet = player.querySelector(".result-sheet");
    var codeNode = player.querySelector(".result-code");
    var quiz = player.querySelector(".quiz-page");
    var view = "home";

    if (sheet && codeNode) {
      var code = Array.prototype.map
        .call(codeNode.querySelectorAll("button"), function (button) {
          return button.textContent.trim();
        })
        .join("");
      if (/^[EI][SN][TF][JP]$/.test(code)) {
        var group =
          code.charAt(1) === "N"
            ? code.charAt(2) === "T"
              ? "NT"
              : "NF"
            : code.charAt(3) === "J"
              ? "SJ"
              : "SP";
        sheet.dataset.code = code;
        sheet.dataset.group = group;
        player.dataset.group = group;
        ensureResultAvatar(sheet, code);
        ensureResultFormalName(sheet, code);
      }
      view = "result";
    } else if (quiz) {
      view = "quiz";
      delete player.dataset.group;
    } else {
      delete player.dataset.group;
    }
    player.dataset.view = view;

    var existingArchive = document.getElementById("xinge-personalities");
    if (view === "home") {
      ensureAboutLink();
      var archive = ensureArchive();
      if (archive) archive.hidden = false;
      if (!initialHashChecked) {
        initialHashChecked = true;
        if (window.location.hash === "#xinge-personalities") {
          window.setTimeout(function () {
            scrollToArchive("auto");
          }, reduceMotion ? 0 : 360);
        }
      }
    } else if (existingArchive) {
      existingArchive.hidden = true;
    }
  }

  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(function () {
      frame = 0;
      applyEnhancements();
    });
  }

  var root = document.getElementById("root");
  if (root) {
    new MutationObserver(schedule).observe(root, {
      childList: true,
      subtree: true,
    });
  }
  schedule();

  // Gentle pointer-responsive depth on the hero card stack. No effect on touch or reduced-motion.
  if (!reduceMotion) {
    var activeArt = null;
    document.addEventListener(
      "pointermove",
      function (event) {
        if (event.pointerType === "touch") return;
        var art = event.target.closest ? event.target.closest(".hero-art") : null;
        if (!art) {
          if (activeArt) {
            activeArt.style.removeProperty("--px");
            activeArt.style.removeProperty("--py");
            activeArt = null;
          }
          return;
        }
        activeArt = art;
        var rect = art.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
        var py = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
        art.style.setProperty("--px", px.toFixed(3));
        art.style.setProperty("--py", py.toFixed(3));
      },
      { passive: true },
    );
  }

  // A quiet keyboard shortcut for returning to the top on long pages.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Home" && (event.ctrlKey || event.metaKey)) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  });
})();
