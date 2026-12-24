/* 心格 XINGE — 16 张低多边形人格形象。
   图片素材位于 assets/personas/<CODE>.webp，构建时由 build.mjs 内嵌进 index.html。 */
(function () {
  "use strict";

  var LABELS = {
    INTJ: "远见建筑师",
    INTP: "奇思探索者",
    ENTJ: "目标领航员",
    ENTP: "观点冲浪者",
    INFJ: "深海提灯人",
    INFP: "月光理想家",
    ENFJ: "人群引路人",
    ENFP: "灵感点火者",
    ISTJ: "秩序守望者",
    ISFJ: "温柔守护者",
    ESTJ: "高效掌舵手",
    ESFJ: "暖心组织者",
    ISTP: "冷静拆解师",
    ISFP: "自由调色师",
    ESTP: "现场行动派",
    ESFP: "快乐聚光体",
  };

  function escapeAttr(value) {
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

  window.XINGE_PERSONAS = {
    codes: [
      "INTJ", "INTP", "ENTJ", "ENTP",
      "INFJ", "INFP", "ENFJ", "ENFP",
      "ISTJ", "ISFJ", "ESTJ", "ESFJ",
      "ISTP", "ISFP", "ESTP", "ESFP",
    ],
    build: function (code) {
      var images = window.XINGE_PERSONA_IMAGES || {};
      var src = images[code];
      if (!src) return "";
      var label = LABELS[code] || code;
      return (
        '<img class="xinge-persona-img" src="' +
        src +
        '" data-persona-code="' +
        code +
        '" width="1100" height="1280" alt="' +
        escapeAttr(code + " " + label + " 人格形象") +
        '" decoding="async" draggable="false">'
      );
    },
  };
})();
