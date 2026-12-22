/* 心格 XINGE — 16 hand-built vector personalities. One inline SVG per result type, no external assets. */
(function () {
  "use strict";

  var INK = "#2b233e";

  function dot(x, y, r, color, opacity) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '" opacity="' + (opacity == null ? 1 : opacity) + '"/>';
  }

  function spark(x, y, s, color, opacity, rot) {
    var k = s * 0.16;
    return (
      '<path d="M0 ' + -s + " Q " + k + " " + -k + " " + s + " 0 Q " + k + " " + k + " 0 " + s +
      " Q " + -k + " " + k + " " + -s + " 0 Q " + -k + " " + -k + " 0 " + -s + ' Z" fill="' + color +
      '" opacity="' + (opacity == null ? 1 : opacity) + '" transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ')"/>'
    );
  }

  function star(x, y, r, color, opacity, rot) {
    var points = [];
    for (var i = 0; i < 10; i += 1) {
      var angle = -Math.PI / 2 + (i * Math.PI) / 5;
      var radius = i % 2 ? r * 0.46 : r;
      points.push((Math.cos(angle) * radius).toFixed(1) + "," + (Math.sin(angle) * radius).toFixed(1));
    }
    return (
      '<polygon points="' + points.join(" ") + '" fill="' + color + '" opacity="' +
      (opacity == null ? 1 : opacity) + '" transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ')"/>'
    );
  }

  function heart(x, y, scale, color, opacity, rot) {
    return (
      '<path d="M0 5 C-2 1 -9 -1 -9 4 C-9 9 -4 12 0 15 C4 12 9 9 9 4 C9 -1 2 1 0 5 Z" fill="' + color +
      '" opacity="' + (opacity == null ? 1 : opacity) + '" transform="translate(' + x + " " + y + ") scale(" + scale +
      ") rotate(" + (rot || 0) + ')"/>'
    );
  }

  function leaf(x, y, scale, color, rot) {
    return (
      '<path d="M0 0 C8 -13 25 -14 31 -6 C22 5 8 8 0 0 Z" fill="' + color +
      '" transform="translate(' + x + " " + y + ") scale(" + scale + ") rotate(" + (rot || 0) +
      ')"/><path d="M2 0 C10 -5 17 -7 26 -7" fill="none" stroke="#ffffff" stroke-width="1.3" opacity=".45" stroke-linecap="round" transform="translate(' + x + " " + y + ") scale(" + scale + ") rotate(" + (rot || 0) + ')"/>'
    );
  }

  function cloud(x, y, scale, color, opacity) {
    return (
      '<path d="M-24 8 Q-30 0 -20 -3 Q-18 -15 -5 -13 Q3 -22 15 -13 Q27 -14 27 -2 Q35 2 26 8 Z" fill="' + color +
      '" opacity="' + (opacity == null ? 1 : opacity) + '" transform="translate(' + x + " " + y + ") scale(" + scale + ')"/>'
    );
  }

  function gear(x, y, r, fill, opacity, rot) {
    var teeth = "";
    for (var i = 0; i < 8; i += 1) {
      teeth += '<rect x="-3" y="' + (-r - 5) + '" width="6" height="10" rx="2" fill="' + fill + '" transform="rotate(' + i * 45 + ')"/>';
    }
    return (
      '<g opacity="' + (opacity == null ? 1 : opacity) + '" transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ')">' + teeth +
      '<circle r="' + r + '" fill="' + fill + '"/><circle r="' + (r * 0.42) + '" fill="#fffaf0" opacity=".78"/></g>'
    );
  }

  function speech(x, y, w, h, fill, tail) {
    return (
      '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(16, h / 2) +
      '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.3"/>' +
      '<path d="' + tail + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<rect x="' + (x + 3) + '" y="' + (y + h - 3) + '" width="' + (w - 6) + '" height="5" fill="' + fill + '"/></g>'
    );
  }

  function neck(p) {
    return '<path d="M119 141 H141 V162 Q130 170 119 162 Z" fill="' + p.skinShade + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  }

  function head(p) {
    return (
      '<circle cx="85" cy="113" r="8.5" fill="' + p.skin + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="175" cy="113" r="8.5" fill="' + p.skin + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<ellipse cx="130" cy="106" rx="44" ry="46.5" fill="' + p.skin + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M163 110 Q163 137 140 150 Q159 143 165 121 Z" fill="' + p.skinShade + '" opacity=".52"/>'
    );
  }

  function torso(p, path, fill) {
    return '<path d="' + (path || "M91 165 Q130 149 169 165 L184 284 Q130 301 76 284 Z") + '" fill="' + (fill || p.top) +
      '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  }

  function arm(p, d, color, width) {
    var w = width || 18;
    return (
      '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 5) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  }

  function hand(x, y, p, r) {
    var rr = r || 8.5;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + p.skin + '" stroke="' + INK + '" stroke-width="2.4"/>';
  }

  function openEye(cx, cy, big, color) {
    return (
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (big ? 4.4 : 3.9) + '" ry="' + (big ? 5.3 : 4.7) + '" fill="' + (color || INK) + '"/>' +
      '<circle cx="' + (cx - 1.4) + '" cy="' + (cy - 1.7) + '" r="1.35" fill="#fff"/>'
    );
  }

  function happyEye(cx, cy) {
    return '<path d="M' + (cx - 8) + " " + (cy + 1) + " Q" + cx + " " + (cy - 8) + " " + (cx + 8) + " " + (cy + 1) +
      '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
  }

  function face(p, opts) {
    var o = opts || {};
    var eyes = o.eyes || "open";
    var mouth = o.mouth || "smile";
    var eyeY = 113;
    var out = "";
    var blush = p.blush || "#ff8f96";

    out += '<ellipse cx="101" cy="128" rx="8.5" ry="4.2" fill="' + blush + '" opacity=".4"/>';
    out += '<ellipse cx="159" cy="128" rx="8.5" ry="4.2" fill="' + blush + '" opacity=".4"/>';
    out += '<path d="M130 122 q-2.2 3 0 4.8" fill="none" stroke="' + p.skinShade + '" stroke-width="2" stroke-linecap="round"/>';

    if (eyes === "closed" || eyes === "happy") {
      out += happyEye(110, eyeY) + happyEye(150, eyeY);
    } else if (eyes === "wink") {
      out += openEye(110, eyeY, false, p.eye) + happyEye(150, eyeY);
    } else {
      out += openEye(110, eyeY, eyes === "wide", p.eye) + openEye(150, eyeY, eyes === "wide", p.eye);
    }

    if (o.brows !== false) {
      var browColor = p.hair2 || INK;
      if (o.brow === "raised") {
        out += '<path d="M101 96 Q109 88 118 92" fill="none" stroke="' + browColor + '" stroke-width="2.4" stroke-linecap="round"/>';
        out += '<path d="M143 96 Q151 93 159 97" fill="none" stroke="' + browColor + '" stroke-width="2.4" stroke-linecap="round"/>';
      } else if (o.brow === "gentle") {
        out += '<path d="M102 97 Q110 93 118 96" fill="none" stroke="' + browColor + '" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>';
        out += '<path d="M142 96 Q150 93 158 97" fill="none" stroke="' + browColor + '" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>';
      } else {
        out += '<path d="M102 96 Q110 92 118 96" fill="none" stroke="' + browColor + '" stroke-width="2.4" stroke-linecap="round"/>';
        out += '<path d="M142 96 Q150 92 158 96" fill="none" stroke="' + browColor + '" stroke-width="2.4" stroke-linecap="round"/>';
      }
    }

    if (mouth === "grin") {
      out += '<path d="M119 133 Q130 147 141 133 Q130 138 119 133 Z" fill="#aa455b" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
      out += '<path d="M122 135 Q130 138 138 135" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" opacity=".85"/>';
    } else if (mouth === "smirk") {
      out += '<path d="M122 135 Q131 143 139 133" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    } else if (mouth === "soft") {
      out += '<path d="M125 136 Q130 140 135 136" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (mouth === "cat") {
      out += '<path d="M122 135 Q126 140 130 136 Q134 140 138 135" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (mouth === "o") {
      out += '<ellipse cx="130" cy="137" rx="4" ry="5" fill="#aa455b" stroke="' + INK + '" stroke-width="2"/>';
    } else {
      out += '<path d="M122 135 Q130 142 138 135" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    }
    return out;
  }

  function svgWrap(code, p, scene, character, extraDefs) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 300" role="img" aria-label="' + p.label + '">' +
      "<title>" + p.label + "</title><defs>" +
      '<linearGradient id="bg-' + code + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + p.from + '"/><stop offset=".55" stop-color="' + p.to + '"/><stop offset="1" stop-color="' + p.glow + '"/></linearGradient>' +
      '<radialGradient id="halo-' + code + '" cx="50%" cy="43%" r="62%"><stop offset="0" stop-color="#ffffff" stop-opacity=".78"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
      '<pattern id="dots-' + code + '" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="' + (p.dotColor || p.accent) + '" opacity=".55"/></pattern>' +
      (extraDefs || "") +
      "</defs>" +
      '<rect width="260" height="300" fill="url(#bg-' + code + ')"/>' +
      '<circle cx="130" cy="120" r="98" fill="url(#halo-' + code + ')"/>' +
      '<rect width="260" height="300" fill="url(#dots-' + code + ')" opacity=".5"/>' +
      scene +
      '<ellipse cx="130" cy="287" rx="79" ry="12" fill="' + (p.shadow || "#3f3568") + '" opacity=".18"/>' +
      character +
      "</svg>"
    );
  }

  var builders = {};

  /* ───────────── NT · 分析家 ───────────── */
  builders.INTJ = function () {
    var p = { label: "INTJ 远见建筑师", from: "#dcd8ff", to: "#d9f0eb", glow: "#f8edff", hair: "#2e2b5d", hair2: "#1d1b42", skin: "#ffdac4", skinShade: "#edb69f", top: "#303664", top2: "#47508c", bottom: "#202548", accent: "#f4c657", accent2: "#75d8c8", blush: "#ff8d93", label2: "INTJ" };
    var scene =
      '<path d="M188 42 A68 68 0 0 1 219 112" fill="none" stroke="' + p.accent + '" stroke-width="2" stroke-dasharray="3 6" opacity=".85"/>' +
      '<path d="M195 57 A51 51 0 0 1 213 110" fill="none" stroke="' + p.top2 + '" stroke-width="1.4" opacity=".36"/>' +
      '<rect x="185" y="68" width="34" height="34" rx="6" fill="none" stroke="' + p.accent + '" stroke-width="1.8" opacity=".75" transform="rotate(12 202 85)"/>' +
      '<path d="M188 140 H224 M206 122 V158" stroke="' + p.top2 + '" stroke-width="1.3" opacity=".3"/>' +
      spark(45, 60, 12, p.accent, 0.95, 10) + spark(223, 184, 7, "#ffffff", 0.9, 0) + spark(39, 164, 6, "#ffffff", 0.75, 12) +
      dot(38, 100, 3, p.top2, 0.4) + dot(225, 142, 2.5, p.accent, 0.7);
    var blueprint =
      '<g transform="rotate(-8 62 228)">' +
      '<rect x="27" y="188" width="78" height="84" rx="7" fill="#f1f8ff" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M36 204 H96 M36 218 H96 M52 204 V262 M72 204 V262" stroke="#7fa8c8" stroke-width="1.2" opacity=".65"/>' +
      '<path d="M40 253 L54 240 L64 248 L76 224 L91 236" fill="none" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      dot(76, 224, 3.2, p.accent) +
      '<rect x="36" y="195" width="24" height="3.5" rx="1.7" fill="' + p.top2 + '" opacity=".7"/>' +
      "</g>";
    var character =
      '<path d="M82 102 C76 66 100 40 132 40 C164 40 184 65 180 102 L185 157 C172 172 148 171 141 158 L119 158 C110 171 89 169 76 156 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p) +
      '<path d="M111 161 L130 204 L149 161 Z" fill="#f8f4ff" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M93 165 L111 160 L130 204 L116 235 L96 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M167 165 L149 160 L130 204 L144 235 L164 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M118 181 L130 204 L122 217 L112 190 Z" fill="' + p.accent + '" opacity=".88"/>' +
      dot(130, 229, 3.2, p.accent) + dot(130, 246, 3.2, p.accent) +
      '<path d="M146 171 L157 166 L153 180 Z" fill="' + p.accent2 + '" opacity=".86"/>' +
      arm(p, "M95 176 Q74 195 66 215", p.top, 18) +
      arm(p, "M165 176 Q189 190 185 214", p.top, 18) +
      hand(66, 220, p, 8.3) + hand(186, 219, p, 8.3) +
      blueprint +
      head(p) + face(p, { mouth: "smile", brow: "soft" }) +
      '<path d="M86 101 C85 65 107 46 133 46 C158 46 175 64 175 94 C164 85 151 76 141 61 C131 79 111 93 86 101 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M95 84 C99 68 109 57 121 52" fill="none" stroke="' + p.top2 + '" stroke-width="4" stroke-linecap="round" opacity=".45"/>' +
      '<path d="M164 103 Q170 117 166 136" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round" opacity=".5"/>' +
      '<circle cx="176" cy="121" r="3.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.3"/>' +
      spark(200, 74, 5, "#ffffff", 0.85, 0);
    return svgWrap("INTJ", p, scene, character);
  };

  builders.INTP = function () {
    var p = { label: "INTP 奇思探索者", from: "#e1dfff", to: "#d3f0ed", glow: "#f5e9ff", hair: "#b9b2da", hair2: "#817aa8", skin: "#ffe0cc", skinShade: "#ecb8a2", top: "#f5ede0", top2: "#e1d2bc", bottom: "#484b77", accent: "#f4c657", accent2: "#5f55d8", blush: "#ff9499" };
    var scene =
      '<g transform="translate(45 66) rotate(-14)"><ellipse rx="27" ry="11" fill="none" stroke="' + p.accent2 + '" stroke-width="1.8" opacity=".8"/><ellipse rx="27" ry="11" fill="none" stroke="' + p.accent + '" stroke-width="1.8" opacity=".8" transform="rotate(60)"/><ellipse rx="27" ry="11" fill="none" stroke="' + p.accent2 + '" stroke-width="1.8" opacity=".8" transform="rotate(-60)"/><circle r="4.5" fill="' + p.accent2 + '"/>' + dot(21, -3, 2.5, p.accent) + dot(-19, 8, 2.5, p.accent) + "</g>" +
      '<g transform="translate(215 65)">' +
      '<path d="M0 -20 C13 -20 21 -10 21 2 C21 10 17 14 13 18 L11 26 H-11 L-13 18 C-17 14 -21 10 -21 2 C-21 -10 -13 -20 0 -20 Z" fill="#fff8df" stroke="' + INK + '" stroke-width="2.3"/>' +
      '<path d="M-8 29 H8 M-5 34 H5" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M-9 2 Q0 -8 9 2 M0 -8 V12" fill="none" stroke="' + p.accent + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M-29 -7 L-23 -2 M28 -6 L22 -1 M0 -36 V-29 M-23 -22 L-18 -18 M23 -22 L18 -18" stroke="' + p.accent + '" stroke-width="2" stroke-linecap="round"/></g>' +
      spark(67, 126, 8, "#ffffff", 0.9, 8) + spark(193, 143, 6, p.accent, 0.85, 0) + spark(228, 188, 7, "#ffffff", 0.8, 0) +
      dot(36, 160, 2.4, p.accent2, 0.45) + dot(235, 140, 2.4, p.accent2, 0.4);
    var note =
      '<g transform="rotate(7 66 230)">' +
      '<rect x="31" y="206" width="68" height="48" rx="5" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.3"/>' +
      '<path d="M65 206 V254" stroke="' + p.top2 + '" stroke-width="1.6"/>' +
      '<path d="M39 218 H57 M39 226 H57 M39 234 H52 M73 218 H91 M73 226 H91 M73 234 H86" stroke="' + p.accent2 + '" stroke-width="1.7" stroke-linecap="round" opacity=".68"/>' +
      '<circle cx="86" cy="244" r="3" fill="' + p.accent + '"/>' +
      "</g>";
    var character =
      '<path d="M83 102 C78 70 92 47 115 41 L111 31 L127 40 L139 28 L145 42 C166 47 181 70 176 101 L171 124 C159 133 147 128 142 118 L117 118 C112 129 98 133 88 124 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M123 41 C112 28 128 18 139 26 C132 31 130 35 131 41" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round"/>' +
      neck(p) +
      torso(p, "M92 165 Q130 148 168 165 L184 285 Q130 302 76 285 Z") +
      '<path d="M110 162 L130 208 L150 162 Z" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M96 167 L109 160 L130 208 L121 243 L95 193 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M164 167 L151 160 L130 208 L139 243 L165 193 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      dot(141, 224, 3, p.accent) + dot(139, 243, 3, p.accent) +
      '<path d="M106 213 H121 V231 H106 Z" fill="none" stroke="' + p.top2 + '" stroke-width="1.8" rx="3" opacity=".8"/>' +
      arm(p, "M95 176 Q76 195 69 218", p.top, 19) +
      arm(p, "M166 176 Q191 165 190 141", p.top, 19) +
      hand(68, 222, p, 8.3) + hand(191, 137, p, 8.5) +
      note +
      '<path d="M199 145 L217 96" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M199 145 L217 96" stroke="' + p.accent + '" stroke-width="4.5" stroke-linecap="round"/><path d="M215 99 L222 88 L220 100 Z" fill="#f5dcc2" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      hand(191, 137, p, 8.5) +
      head(p) + face(p, { mouth: "smile", brow: "raised" }) +
      '<path d="M86 99 C86 68 101 50 127 46 C153 46 172 64 175 93 L160 84 L152 100 L139 82 L128 100 L116 83 L105 101 L96 89 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M105 71 Q115 57 128 53" fill="none" stroke="#e8e3ff" stroke-width="4" stroke-linecap="round" opacity=".65"/>' +
      '<g fill="rgba(255,255,255,.2)" stroke="' + INK + '" stroke-width="2.4"><circle cx="110" cy="114" r="13.5"/><circle cx="150" cy="114" r="13.5"/><path d="M123 113 Q130 108 137 113" fill="none"/><path d="M96 112 L87 109 M164 112 L173 109" fill="none"/></g>' +
      '<path d="M101 110 Q109 107 118 111" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".6"/>' +
      spark(44, 185, 6, p.accent2, 0.8, 0);
    return svgWrap("INTP", p, scene, character);
  };

  builders.ENTJ = function () {
    var p = { label: "ENTJ 目标领航员", from: "#dcd1f8", to: "#d0ebe9", glow: "#d8f2e9", hair: "#2c2838", hair2: "#1b1927", skin: "#f5c6a0", skinShade: "#dc9f7c", top: "#203a67", top2: "#30568d", bottom: "#15294b", accent: "#f5c657", accent2: "#ff8c6c", blush: "#f58d84" };
    var scene =
      '<g transform="translate(44 70)" fill="none" stroke="' + p.top2 + '" opacity=".5"><circle r="26" stroke-width="1.8"/><circle r="16" stroke-width="1.8"/><circle r="6" fill="' + p.accent + '" stroke="none"/></g>' +
      '<path d="M22 70 H66 M44 48 V92" stroke="' + p.top2 + '" stroke-width="1.2" opacity=".3"/>' +
      '<g opacity=".9"><path d="M188 242 V206 H202 V192 H216 V178 H230 V242 Z" fill="' + p.top2 + '" opacity=".32"/>' +
      '<path d="M190 198 L207 180 L218 187 L241 154" fill="none" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M231 155 L242 153 L240 164" fill="none" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      spark(54, 170, 7, p.accent, 0.9, 12) + spark(211, 110, 6, "#ffffff", 0.85, 0) + dot(36, 122, 2.5, p.top2, 0.4);
    var flag =
      '<path d="M198 137 L208 54" stroke="' + INK + '" stroke-width="5.5" stroke-linecap="round"/><path d="M198 137 L208 54" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M207 57 L247 66 L206 86 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      star(223, 70, 7, "#fff8e5", 0.95, 8);
    var character =
      '<path d="M86 100 C84 64 104 42 132 40 C160 40 178 64 175 101 L171 116 C162 128 149 119 148 110 L112 110 C109 122 97 128 88 117 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M89 164 Q130 147 171 164 L186 285 Q130 303 74 285 Z") +
      '<path d="M111 161 L130 201 L149 161 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M130 176 L136 187 L130 198 L124 187 Z" fill="' + p.accent2 + '"/>' +
      '<path d="M92 165 L111 159 L130 201 L117 234 L95 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M168 165 L149 159 L130 201 L143 234 L165 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M100 168 L116 172 M160 168 L144 172" stroke="' + p.accent + '" stroke-width="1.8" stroke-linecap="round"/>' +
      dot(130, 222, 3.2, p.accent) + dot(130, 240, 3.2, p.accent) +
      '<path d="M149 185 L159 182 L154 193 Z" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' +
      arm(p, "M94 176 Q69 195 82 221", p.top, 18) +
      arm(p, "M167 176 Q193 162 200 138", p.top, 18) +
      hand(84, 223, p, 8.3) + hand(200, 134, p, 8.4) +
      flag +
      head(p) + face(p, { mouth: "smile", brow: "raised" }) +
      '<path d="M87 96 C88 66 107 46 134 44 C158 44 175 62 175 86 C163 74 148 66 134 63 C121 77 104 88 87 96 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M107 72 Q124 56 147 56" fill="none" stroke="#6d6a8f" stroke-width="4" stroke-linecap="round" opacity=".5"/>' +
      '<path d="M88 99 Q84 108 89 116" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="176" cy="117" r="3.3" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.4"/>';
    return svgWrap("ENTJ", p, scene, character);
  };

  builders.ENTP = function () {
    var p = { label: "ENTP 观点冲浪者", from: "#e1d2fa", to: "#d2efe8", glow: "#e7f5e7", hair: "#d7603e", hair2: "#a84229", skin: "#ffd9c2", skinShade: "#eab39b", top: "#4b3b9b", top2: "#6958c2", bottom: "#28385d", accent: "#ffcc58", accent2: "#6bd8c8", blush: "#ff8b8f" };
    var scene =
      '<path d="M36 42 L55 78 L44 80 L62 112 L30 84 L43 82 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" transform="rotate(-12 46 78)"/>' +
      spark(95, 54, 8, "#ffffff", 0.9, 15) + spark(202, 178, 7, "#ffffff", 0.8, 12) + spark(236, 132, 6, p.accent, 0.9, 0) +
      dot(24, 182, 3, p.top2, 0.4) + dot(229, 222, 2.5, p.accent2, 0.6);
    var bubbleOne =
      speech(170, 42, 64, 44, "#fffaf0", "M214 86 L216 101 L200 86") +
      '<path d="M197 52 L188 67 L199 67 L193 80 L211 61 L199 61 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    var bubbleTwo =
      speech(24, 132, 50, 38, "#fffaf0", "M40 170 L48 182 L56 170") +
      '<path d="M50 141 V156" stroke="' + p.top2 + '" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="163" r="2.7" fill="' + p.top2 + '"/>';
    var character =
      '<path d="M83 103 C80 69 96 44 124 40 L118 30 L134 39 L148 27 L150 43 C170 49 183 72 176 103 L168 124 L151 116 L109 116 L92 124 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M91 165 Q130 148 169 165 L185 285 Q130 302 75 285 Z") +
      '<path d="M111 162 L130 200 L149 162 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M94 166 L111 158 L130 200 L122 240 L94 190 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M166 166 L149 158 L130 200 L138 240 L166 190 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M130 174 V236" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M121 172 L110 190 M139 172 L150 190" stroke="#f9e9c9" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="110" cy="192" r="3.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.5"/><circle cx="150" cy="192" r="3.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M100 213 H118 V232 H100 Z" fill="none" stroke="' + p.accent2 + '" stroke-width="1.8" opacity=".85"/>' +
      arm(p, "M94 176 Q66 172 53 148", p.top, 18) +
      arm(p, "M167 176 Q194 185 198 210", p.top, 18) +
      hand(52, 144, p, 8.5) + hand(198, 214, p, 8.5) +
      bubbleOne + bubbleTwo +
      head(p) + face(p, { mouth: "smirk", brow: "raised" }) +
      '<path d="M86 99 C87 67 104 48 130 46 C154 46 173 65 175 92 L163 82 L155 98 L142 80 L131 98 L119 80 L108 98 L98 86 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M108 69 Q120 55 140 53" fill="none" stroke="#ffb18e" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M122 43 L115 28 M137 42 L140 26 M152 45 L160 32" stroke="' + p.hair + '" stroke-width="5" stroke-linecap="round"/>' +
      spark(101, 166, 5, p.accent, 0.9, 0);
    return svgWrap("ENTP", p, scene, character);
  };

  /* ───────────── NF · 外交家 ───────────── */
  builders.INFJ = function () {
    var p = { label: "INFJ 深海提灯人", from: "#dcd4f7", to: "#c8e6e8", glow: "#d4f1e9", hair: "#252148", hair2: "#171532", skin: "#ffdcc6", skinShade: "#ecb7a1", top: "#35517c", top2: "#5279a1", bottom: "#24385c", accent: "#ffd77a", accent2: "#8fe2d4", blush: "#ff9697" };
    var extraDefs =
      '<radialGradient id="lantern-INFJ" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>';
    var scene =
      '<path d="M46 40 C30 58 36 85 58 88 C45 73 49 56 62 46 C57 41 52 39 46 40 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      spark(78, 56, 8, "#ffffff", 0.9, 0) + spark(205, 58, 10, p.accent, 0.95, 10) + spark(222, 112, 5, "#ffffff", 0.8, 0) +
      spark(38, 136, 6, "#ffffff", 0.75, 0) + spark(194, 150, 5, p.accent2, 0.8, 0) +
      '<path d="M0 262 Q18 248 36 262 T72 262 V300 H0 Z" fill="' + p.top2 + '" opacity=".5"/>' +
      '<path d="M188 270 Q206 256 224 270 T260 270 V300 H188 Z" fill="' + p.top2 + '" opacity=".46"/>' +
      '<path d="M8 278 Q24 268 40 278 T72 278 M194 286 Q211 276 227 286 T258 286" fill="none" stroke="#ffffff" stroke-width="1.8" opacity=".55" stroke-linecap="round"/>';
    var character =
      '<path d="M84 102 C80 66 101 42 131 42 C163 42 181 68 177 102 C182 126 184 150 190 171 C182 182 171 178 168 169 C171 189 180 203 188 213 C172 222 154 210 148 192 L112 192 C106 212 86 222 72 213 C82 202 88 189 90 169 C86 179 76 183 68 171 C76 150 78 126 84 102 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M87 165 Q130 148 173 165 L194 286 Q130 303 66 286 Z") +
      '<path d="M87 165 Q130 148 173 165 L178 183 Q130 170 82 183 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M113 170 Q130 192 147 170" fill="#f3ecff" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      star(130, 186, 8, p.accent, 0.95, 0) +
      '<path d="M110 211 Q93 242 83 280 M150 211 Q169 242 181 280" fill="none" stroke="' + p.top2 + '" stroke-width="2.2" opacity=".7"/>' +
      dot(100, 262, 2.2, p.accent, 0.8) + dot(164, 252, 2, "#ffffff", 0.7) +
      '<circle cx="130" cy="257" r="55" fill="url(#lantern-INFJ)"/>' +
      arm(p, "M92 177 Q84 214 111 231", p.top, 18) +
      arm(p, "M168 177 Q176 214 149 231", p.top, 18) +
      hand(112, 234, p, 8.4) + hand(148, 234, p, 8.4) +
      '<path d="M130 226 Q115 231 115 245" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="113" y="242" width="34" height="39" rx="8" fill="#ffe18a" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M109 242 H151 M112 281 H148" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M116 248 Q130 240 144 248 V263 Q130 279 116 263 Z" fill="#fff5d6" opacity=".65"/>' +
      star(130, 261, 8, "#fffaf0", 0.95, 0) +
      '<path d="M130 238 V246" stroke="' + INK + '" stroke-width="2.2"/>' +
      head(p) + face(p, { eyes: "closed", mouth: "soft", brow: "gentle" }) +
      '<path d="M129 45 C103 48 88 69 87 98 C98 90 110 83 116 70 C120 82 125 96 129 110 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M131 45 C157 48 173 69 174 98 C163 90 151 83 145 70 C141 82 136 96 131 110 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M98 86 Q104 65 119 55 M162 86 Q156 65 141 55" fill="none" stroke="' + p.top2 + '" stroke-width="3.5" stroke-linecap="round" opacity=".48"/>' +
      '<circle cx="131" cy="46" r="3.2" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.4"/>' +
      spark(72, 164, 5, p.accent, 0.9, 0) + spark(191, 168, 5, "#ffffff", 0.85, 0);
    return svgWrap("INFJ", p, scene, character, extraDefs);
  };

  builders.INFP = function () {
    var p = { label: "INFP 月光理想家", from: "#e8dbff", to: "#ffe2eb", glow: "#fff0d8", hair: "#c8a2e8", hair2: "#a47acf", skin: "#ffe1ce", skinShade: "#efbda7", top: "#faecdf", top2: "#ac8fda", bottom: "#7c5ab2", accent: "#ffd06a", accent2: "#ff91ad", blush: "#ff8f9c" };
    var scene =
      '<path d="M210 32 C187 43 186 75 210 90 C194 88 180 76 180 61 C180 45 193 33 210 32 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      spark(63, 50, 10, "#ffffff", 0.92, 0) + spark(92, 79, 5, p.accent, 0.9, 12) + spark(228, 122, 6, "#ffffff", 0.85, 0) + spark(38, 119, 7, p.accent2, 0.7, 12) +
      cloud(45, 166, 0.62, "#ffffff", 0.5) + cloud(220, 206, 0.55, "#ffffff", 0.45) +
      '<path d="M18 214 C25 204 38 204 45 214 C41 205 42 198 49 192 C38 194 28 198 18 214 Z" fill="' + p.accent2 + '" opacity=".7"/>' +
      dot(78, 242, 3, p.accent, 0.7) + dot(205, 176, 2.5, p.accent2, 0.7);
    var flower =
      '<g transform="translate(130 213)">' +
      '<path d="M0 26 Q-3 11 0 -6" fill="none" stroke="#4b9b80" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M0 17 Q-14 7 -12 1 Q-2 4 0 17 Z" fill="#75c8ad" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M1 22 Q12 11 16 12 Q14 21 1 22 Z" fill="#75c8ad" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<g fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.8"><ellipse cx="0" cy="-14" rx="6" ry="9"/><ellipse cx="0" cy="-14" rx="6" ry="9" transform="rotate(72 0 -6)"/><ellipse cx="0" cy="-14" rx="6" ry="9" transform="rotate(144 0 -6)"/><ellipse cx="0" cy="-14" rx="6" ry="9" transform="rotate(216 0 -6)"/><ellipse cx="0" cy="-14" rx="6" ry="9" transform="rotate(288 0 -6)"/></g>' +
      '<circle cx="0" cy="-6" r="5.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.8"/>' +
      "</g>";
    var book =
      '<g>' +
      '<path d="M104 228 Q120 218 130 230 L130 270 Q119 259 101 265 Z" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M156 228 Q140 218 130 230 L130 270 Q141 259 159 265 Z" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M130 230 V270" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M110 236 Q119 233 124 236 M110 244 Q119 241 124 244 M136 236 Q143 233 150 236 M136 244 Q143 241 150 244" fill="none" stroke="' + p.hair2 + '" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>' +
      "</g>";
    var character =
      '<path d="M84 100 C80 64 101 42 131 42 C162 42 180 67 177 102 C184 124 180 143 186 159 C176 172 162 168 158 158 C166 178 175 190 184 198 C168 209 150 201 144 184 L116 184 C110 200 92 209 76 198 C84 190 94 178 102 158 C98 168 84 172 74 159 C80 143 78 124 84 100 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p) +
      '<path d="M100 165 Q130 154 160 165 L168 292 Q130 303 92 292 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M110 162 H101 V183 H119 Z M150 162 H159 V183 H141 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      dot(112, 171, 3, p.accent) + dot(148, 171, 3, p.accent) +
      '<path d="M101 252 Q130 264 159 252" fill="none" stroke="' + p.accent + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M130 259 Q121 266 130 265 Q139 266 130 259 Z" fill="#fffaf0" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<circle cx="83" cy="182" r="19" fill="' + p.top + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="179" cy="182" r="19" fill="' + p.top + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      arm(p, "M80 194 Q80 217 105 235", p.skinShade, 13) +
      arm(p, "M181 194 Q181 217 155 235", p.skinShade, 13) +
      flower + book +
      hand(102, 238, p, 8.2) + hand(158, 238, p, 8.2) +
      head(p) + face(p, { mouth: "soft", brow: "gentle" }) +
      '<path d="M86 99 C86 68 104 47 131 46 C155 46 172 64 175 92 C163 84 151 77 142 67 C133 81 111 94 86 99 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M95 84 Q102 65 119 54" fill="none" stroke="#f2ddff" stroke-width="4" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M174 100 Q182 120 176 141 Q174 160 160 174" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round" opacity=".45"/>' +
      '<g transform="translate(91 86) rotate(-24)"><ellipse rx="4.5" ry="7" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.5"/><ellipse rx="4.5" ry="7" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.5" transform="rotate(72)"/><ellipse rx="4.5" ry="7" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.5" transform="rotate(144)"/><ellipse rx="4.5" ry="7" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.5" transform="rotate(216)"/><ellipse rx="4.5" ry="7" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.5" transform="rotate(288)"/><circle r="4.3" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.5"/></g>' +
      spark(70, 128, 5, "#ffffff", 0.95, 0) + spark(191, 198, 5, p.accent, 0.9, 0);
    return svgWrap("INFP", p, scene, character);
  };

  builders.ENFJ = function () {
    var p = { label: "ENFJ 人群引路人", from: "#f2d7e5", to: "#ffe4d2", glow: "#f5efe1", hair: "#6d4338", hair2: "#4e2d25", skin: "#f5c7a4", skinShade: "#dd9f7e", top: "#b14770", top2: "#d76b8e", bottom: "#792d52", accent: "#ffd061", accent2: "#74d7c7", blush: "#f58e8d" };
    var scene =
      '<path d="M10 58 Q75 86 142 54 T252 44" fill="none" stroke="' + p.accent + '" stroke-width="1.8" opacity=".8"/>' +
      star(36, 66, 8, p.accent, 0.95, -12) + star(78, 74, 5, "#ffffff", 0.9, 10) + star(166, 63, 6, p.accent, 0.9, 8) + star(232, 54, 9, p.accent, 0.95, 14) +
      spark(44, 166, 8, "#ffffff", 0.85, 0) + spark(232, 166, 8, "#ffffff", 0.85, 12) + spark(208, 102, 7, p.accent, 0.95, 0) +
      dot(38, 208, 3, p.top2, 0.42) + dot(222, 198, 2.7, p.accent, 0.7);
    var wand =
      '<path d="M201 128 L209 60" stroke="' + INK + '" stroke-width="5.5" stroke-linecap="round"/><path d="M201 128 L209 60" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round"/>' +
      star(210, 51, 17, p.accent, 1, 12) + star(210, 51, 9, "#fffaf0", 0.95, 12) +
      '<path d="M190 48 Q182 34 189 28 M230 50 Q240 36 232 28 M229 70 Q244 74 248 82" fill="none" stroke="' + p.accent + '" stroke-width="2.2" stroke-linecap="round"/>';
    var character =
      '<path d="M84 102 C80 65 102 42 132 42 C164 42 180 68 177 104 C183 128 181 150 187 166 C176 178 160 174 155 162 L105 162 C100 174 84 178 73 166 C79 150 77 128 84 102 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M92 165 Q130 148 168 165 L184 285 Q130 302 76 285 Z") +
      '<path d="M112 161 L130 197 L148 161 Z" fill="#fff3df" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M93 165 L112 159 L130 197 L117 232 L95 187 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M167 165 L148 159 L130 197 L143 232 L165 187 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      dot(130, 224, 3.2, p.accent) + dot(130, 241, 3.2, p.accent) +
      star(155, 179, 5, p.accent, 1, 10) +
      arm(p, "M93 176 Q67 193 62 218", p.top, 18) +
      arm(p, "M166 176 Q193 163 202 134", p.top, 18) +
      hand(61, 221, p, 8.4) + hand(202, 130, p, 8.4) +
      wand +
      spark(51, 205, 5, p.accent, 0.95, 0) +
      head(p) + face(p, { mouth: "smile", brow: "gentle" }) +
      '<path d="M86 100 C85 67 105 46 133 45 C159 45 175 66 174 94 C162 86 148 77 139 64 C129 82 108 94 86 100 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M96 84 Q107 64 128 54" fill="none" stroke="#a7715e" stroke-width="4.2" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M174 102 Q182 124 177 146" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round" opacity=".45"/>' +
      '<circle cx="86" cy="127" r="4.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.5"/><circle cx="174" cy="127" r="4.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      star(96, 82, 5, p.accent, 0.95, -10) +
      spark(70, 154, 5, "#ffffff", 0.9, 0);
    return svgWrap("ENFJ", p, scene, character);
  };

  builders.ENFP = function () {
    var p = { label: "ENFP 灵感点火者", from: "#ffd9dd", to: "#ffe6bf", glow: "#d6efe7", hair: "#ff9b73", hair2: "#de7653", skin: "#ffe1cb", skinShade: "#eebaa3", top: "#fcf0dd", top2: "#2c918a", bottom: "#216e6b", accent: "#ffcf54", accent2: "#ff6f8e", blush: "#ff8a92" };
    var scene =
      '<g transform="translate(37 65)">' +
      '<path d="M0 0 V-24 M0 0 L18 -12 M0 0 L21 5 M0 0 L8 21 M0 0 L-9 20 M0 0 L-21 7 M0 0 L-18 -12 M0 0 L-8 -22" stroke="' + p.accent2 + '" stroke-width="2.4" stroke-linecap="round"/>' +
      dot(0, -29, 3, p.accent) + dot(26, -17, 2.6, p.accent2) + dot(29, 7, 3, p.accent) + dot(12, 29, 2.6, p.accent2) + dot(-15, 28, 3, p.accent) + dot(-29, 9, 2.6, p.accent2) + dot(-25, -17, 3, p.accent) + "</g>" +
      '<g transform="translate(221 183)">' +
      '<path d="M0 0 V-22 M0 0 L16 -11 M0 0 L19 4 M0 0 L7 19 M0 0 L-8 18 M0 0 L-19 6 M0 0 L-16 -11 M0 0 L-7 -20" stroke="' + p.accent + '" stroke-width="2.2" stroke-linecap="round"/>' +
      dot(0, -27, 2.8, "#ffffff") + dot(23, -14, 2.5, "#ffffff") + dot(-23, -15, 2.5, "#ffffff") + "</g>" +
      spark(198, 62, 10, "#ffffff", 0.9, 10) + spark(79, 42, 7, "#ffffff", 0.9, 0) + spark(232, 118, 6, p.accent2, 0.9, 0) +
      star(54, 126, 6, p.accent, 0.95, 10) + dot(180, 150, 2.7, p.top2, 0.5);
    var sparkler =
      '<path d="M203 121 L211 82" stroke="' + INK + '" stroke-width="4.8" stroke-linecap="round"/><path d="M203 121 L211 82" stroke="#b99d8a" stroke-width="2.2" stroke-linecap="round"/>' +
      '<g transform="translate(214 72)">' +
      '<path d="M0 0 V-19 M0 0 L14 -13 M0 0 L19 -3 M0 0 L15 12 M0 0 L2 20 M0 0 L-12 15 M0 0 L-18 2 M0 0 L-14 -12" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round"/>' +
      dot(0, -25, 3, "#ffffff") + dot(20, -17, 2.7, "#ffffff") + dot(24, 17, 3, "#ffffff") + dot(-17, 19, 2.6, "#ffffff") + dot(-23, -16, 3, "#ffffff") + dot(-4, 27, 2.4, p.accent2) + "</g>";
    var character =
      '<circle cx="86" cy="56" r="15" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="174" cy="56" r="15" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M84 103 C80 68 102 44 132 44 C164 44 180 70 177 104 L177 127 C170 143 148 147 140 132 L120 132 C112 147 90 143 83 127 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M75 69 Q86 50 101 63" fill="none" stroke="' + p.accent2 + '" stroke-width="4.4" stroke-linecap="round"/><path d="M159 63 Q174 50 185 69" fill="none" stroke="' + p.accent2 + '" stroke-width="4.4" stroke-linecap="round"/>' +
      neck(p) +
      torso(p) +
      '<path d="M99 190 Q130 180 161 190 L170 290 Q130 302 90 290 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M109 162 H100 V184 H118 Z M150 162 H159 V184 H141 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      dot(111, 172, 3, p.accent) + dot(149, 172, 3, p.accent) +
      '<path d="M112 204 H148 V227 Q130 235 112 227 Z" fill="none" stroke="#8bd6cf" stroke-width="1.9" opacity=".85"/>' +
      '<path d="M154 239 L158 249 L168 250 L160 257 L162 268 L154 262 L145 268 L148 257 L140 250 L150 249 Z" fill="' + p.accent + '" opacity=".92"/>' +
      '<path d="M108 165 H104 V178 H115 V165 M116 170 H132 M116 175 H128" fill="none" stroke="' + p.accent2 + '" stroke-width="2" opacity=".65"/>' +
      '<circle cx="87" cy="184" r="19" fill="' + p.top + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="175" cy="184" r="19" fill="' + p.top + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      arm(p, "M81 197 Q63 192 49 175", p.skinShade, 13) +
      arm(p, "M181 197 Q193 169 198 137", p.skinShade, 13) +
      hand(46, 171, p, 8.5) + hand(198, 132, p, 8.4) +
      sparkler +
      '<path d="M34 161 Q30 154 36 149 M42 158 Q40 150 46 145" fill="none" stroke="' + p.accent2 + '" stroke-width="2.2" stroke-linecap="round"/>' +
      head(p) + face(p, { mouth: "grin", brow: "raised" }) +
      '<path d="M86 100 C86 68 104 48 131 46 C154 46 172 64 175 92 C164 82 151 76 142 67 C128 83 108 95 86 100 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M97 82 Q108 62 129 52" fill="none" stroke="#ffd0ae" stroke-width="4" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M176 102 Q183 124 177 147" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round" opacity=".45"/>' +
      star(93, 80, 6, p.accent, 1, -15) +
      spark(190, 120, 5, p.accent, 0.95, 0);
    return svgWrap("ENFP", p, scene, character);
  };

  /* ───────────── SJ · 守护者 ───────────── */
  builders.ISTJ = function () {
    var p = { label: "ISTJ 秩序守望者", from: "#dbe5f4", to: "#d8ede7", glow: "#edf5ea", hair: "#3b3d58", hair2: "#292b44", skin: "#ffdbc5", skinShade: "#ecb7a0", top: "#385d85", top2: "#537ba5", bottom: "#233b5b", accent: "#f4c657", accent2: "#7bcab5", blush: "#ff8d94" };
    var scene =
      '<g transform="translate(42 66)"><circle r="21" fill="#fffaf0" stroke="' + p.top2 + '" stroke-width="2" opacity=".9"/><path d="M-8 1 L-2 8 L10 -6" fill="none" stroke="' + p.accent2 + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g transform="translate(218 62)"><circle r="23" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.3"/><path d="M0 -14 V0 L9 7" fill="none" stroke="' + p.top2 + '" stroke-width="2.8" stroke-linecap="round"/><circle cx="0" cy="0" r="2.4" fill="' + p.accent + '"/><path d="M-6 -29 H6 M-22 0 H-27 M22 0 H27 M0 22 V27" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/></g>' +
      '<path d="M22 164 H76 M22 178 H62 M22 192 H58 M198 176 H240 M206 190 H238" stroke="' + p.top2 + '" stroke-width="1.4" opacity=".38" stroke-linecap="round"/>' +
      spark(224, 126, 6, p.accent, 0.9, 0) + dot(32, 122, 2.6, p.top2, 0.42);
    var ledger =
      '<g transform="rotate(-5 68 242)">' +
      '<rect x="32" y="204" width="68" height="80" rx="7" fill="#fbf6e9" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<rect x="32" y="204" width="14" height="80" rx="5" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M55 220 H91 M55 233 H88 M55 246 H91 M55 259 H80" stroke="' + p.top2 + '" stroke-width="2" stroke-linecap="round" opacity=".62"/>' +
      '<circle cx="86" cy="271" r="7" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.5"/>' + star(86, 271, 4, "#fffaf0", 1, 0) +
      "</g>";
    var watch =
      '<circle cx="185" cy="181" r="17" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/><circle cx="185" cy="181" r="11.5" fill="none" stroke="' + p.top2 + '" stroke-width="1.3"/>' +
      '<path d="M185 172 V181 L191 186" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M185 160 V156" stroke="' + p.accent + '" stroke-width="2.6" stroke-linecap="round"/>';
    var character =
      '<path d="M86 102 C84 64 104 43 132 42 C161 42 177 65 175 102 L170 118 C159 124 151 120 149 112 L112 112 C110 120 101 124 90 118 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M90 165 Q130 149 170 165 L185 285 Q130 302 75 285 Z") +
      '<path d="M111 161 L130 199 L149 161 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M130 173 L139 183 L136 205 L130 213 L124 205 L121 183 Z" fill="#243955" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M127 192 H133" stroke="' + p.accent + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M93 165 L111 159 L130 199 L117 233 L95 186 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M167 165 L149 159 L130 199 L143 233 L165 186 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      dot(130, 226, 3.2, p.accent) + dot(130, 243, 3.2, p.accent) +
      star(154, 177, 5.5, p.accent, 1, 10) +
      arm(p, "M94 176 Q77 195 76 218", p.top, 18) +
      arm(p, "M167 176 Q187 183 184 197", p.top, 18) +
      hand(77, 222, p, 8.2) + hand(184, 200, p, 8.2) +
      ledger + watch +
      head(p) + face(p, { mouth: "smile", brow: "soft" }) +
      '<path d="M86 98 C86 66 104 46 132 45 C157 45 173 64 175 88 C165 78 152 70 140 68 C124 78 104 90 86 98 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M104 72 Q119 57 140 55" fill="none" stroke="#737794" stroke-width="3.6" stroke-linecap="round" opacity=".5"/>' +
      '<g fill="rgba(255,255,255,.2)" stroke="' + INK + '" stroke-width="2.4"><rect x="96" y="105" width="27" height="20" rx="6"/><rect x="137" y="105" width="27" height="20" rx="6"/><path d="M123 113 Q130 108 137 113" fill="none"/><path d="M96 112 L86 109 M164 112 L174 109" fill="none"/></g>' +
      '<path d="M100 112 H119" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".55"/>';
    return svgWrap("ISTJ", p, scene, character);
  };

  builders.ISFJ = function () {
    var p = { label: "ISFJ 温柔守护者", from: "#d7e9e0", to: "#ffe4d4", glow: "#fff1dd", hair: "#6e4d3b", hair2: "#503428", skin: "#f8d0b2", skinShade: "#e4ac8e", top: "#f8ebd9", top2: "#93bfa9", bottom: "#5d8d7b", accent: "#ffb48f", accent2: "#f6c85f", blush: "#f89594" };
    var scene =
      leaf(26, 148, 0.85, "#8fbea5", -25) + leaf(222, 138, 0.8, "#9fc8b2", 205) +
      leaf(46, 182, 0.55, "#b1d4c0", 25) + leaf(214, 190, 0.55, "#b1d4c0", 150) +
      heart(44, 78, 0.9, p.accent, 0.85, -12) + heart(220, 100, 0.75, p.accent, 0.8, 12) +
      spark(64, 112, 6, "#ffffff", 0.9, 0) + spark(201, 66, 7, "#ffffff", 0.9, 10) +
      dot(30, 218, 2.8, p.accent2, 0.6) + dot(228, 222, 2.6, p.accent2, 0.55);
    var mug =
      '<path d="M131 208 Q121 196 131 184 Q138 174 130 164" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".88"/>' +
      '<path d="M148 203 Q140 193 148 183" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M152 240 Q170 238 169 252 Q168 264 151 261" fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M152 240 Q170 238 169 252 Q168 264 151 261" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="106" y="232" width="46" height="38" rx="10" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M108 243 H150" stroke="' + p.accent + '" stroke-width="3" opacity=".85"/>' +
      heart(128, 244, 0.8, p.accent, 0.95, 0);
    var character =
      '<circle cx="176" cy="83" r="18" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M166 72 Q177 62 187 74" fill="none" stroke="' + p.hair2 + '" stroke-width="3.5" stroke-linecap="round" opacity=".5"/>' +
      '<path d="M84 102 C81 66 102 44 131 43 C161 43 178 67 175 102 L170 128 L91 128 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p) +
      '<path d="M101 167 Q130 157 159 167 L164 293 Q130 302 96 293 Z" fill="#fff6e9" stroke="' + p.top2 + '" stroke-width="2" opacity=".95"/>' +
      '<path d="M91 166 Q102 157 116 182 L120 294 L75 283 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M169 166 Q158 157 144 182 L140 294 L185 283 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M108 161 Q130 173 152 161 L149 174 Q130 183 111 174 Z" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      heart(130, 195, 0.8, p.accent, 0.95, 0) + heart(130, 216, 0.7, p.accent, 0.9, 0) +
      '<path d="M116 248 H147 V270 H116 Z" fill="none" stroke="' + p.top2 + '" stroke-width="1.8" rx="5" opacity=".85"/>' +
      arm(p, "M94 176 Q79 203 105 234", p.top2, 18) +
      arm(p, "M166 176 Q181 203 155 234", p.top2, 18) +
      hand(107, 243, p, 8.2) + hand(153, 243, p, 8.2) +
      mug +
      head(p) + face(p, { mouth: "soft", brow: "gentle" }) +
      '<path d="M86 99 C86 67 104 47 131 46 C155 46 172 63 175 92 C163 83 149 75 139 66 C129 80 108 93 86 99 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M97 82 Q107 64 125 54" fill="none" stroke="#a77d64" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
      '<path d="M174 100 Q182 121 176 142" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round" opacity=".42"/>' +
      '<circle cx="85" cy="128" r="3.4" fill="#fff7e7" stroke="' + INK + '" stroke-width="1.4"/><circle cx="175" cy="128" r="3.4" fill="#fff7e7" stroke="' + INK + '" stroke-width="1.4"/>' +
      spark(54, 166, 5, p.accent2, 0.95, 0) + spark(206, 166, 5, p.accent2, 0.95, 0);
    return svgWrap("ISFJ", p, scene, character);
  };

  builders.ESTJ = function () {
    var p = { label: "ESTJ 高效掌舵手", from: "#d3e8ef", to: "#ddf0e3", glow: "#f4f0de", hair: "#322d35", hair2: "#1e1b23", skin: "#efbe99", skinShade: "#d79b78", top: "#1e5c70", top2: "#2f7e92", bottom: "#123b4a", accent: "#f5ca5b", accent2: "#ff8c66", blush: "#f28d83" };
    var scene =
      '<g transform="translate(43 64)"><rect x="-25" y="-27" width="50" height="56" rx="9" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.3" transform="rotate(-6)"/>' +
      '<path d="M-14 -11 L-8 -5 L3 -17 M-14 7 L-8 13 L3 1 M-14 23 L-8 29 L3 17" fill="none" stroke="' + p.accent2 + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-6)"/></g>' +
      '<path d="M191 99 L206 78 L215 85 L229 34" fill="none" stroke="' + p.top2 + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' +
      '<path d="M222 35 L231 32 L232 42" fill="none" stroke="' + p.top2 + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' +
      spark(234, 144, 7, p.accent, 0.95, 0) + spark(35, 128, 6, "#ffffff", 0.85, 8) + dot(227, 174, 2.8, p.top2, 0.45);
    var clipboard =
      '<g transform="rotate(-5 63 236)">' +
      '<rect x="29" y="197" width="70" height="82" rx="8" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<rect x="51" y="189" width="26" height="16" rx="5" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<circle cx="46" cy="218" r="6" fill="none" stroke="' + p.accent2 + '" stroke-width="2.4"/><path d="M43 218 L46 221 L51 214" fill="none" stroke="' + p.accent2 + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M58 217 H87" stroke="' + p.top2 + '" stroke-width="2.6" stroke-linecap="round" opacity=".68"/>' +
      '<circle cx="46" cy="239" r="6" fill="none" stroke="' + p.accent2 + '" stroke-width="2.4"/><path d="M43 239 L46 242 L51 235" fill="none" stroke="' + p.accent2 + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M58 238 H84" stroke="' + p.top2 + '" stroke-width="2.6" stroke-linecap="round" opacity=".68"/>' +
      '<circle cx="46" cy="260" r="6" fill="none" stroke="#c7b4a7" stroke-width="2.4"/><path d="M58 259 H80" stroke="' + p.top2 + '" stroke-width="2.6" stroke-linecap="round" opacity=".68"/>' +
      "</g>";
    var pen = '<path d="M198 144 L215 105" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M198 144 L215 105" stroke="' + p.accent + '" stroke-width="4.2" stroke-linecap="round"/><path d="M214 107 L222 96 L219 111 Z" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    var character =
      '<path d="M85 100 C84 64 103 42 134 39 C162 39 178 64 175 102 L171 116 C162 125 150 120 148 110 L113 110 C111 121 99 126 89 116 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M89 164 Q130 147 171 164 L186 285 Q130 303 74 285 Z") +
      '<path d="M112 161 L130 197 L148 161 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M130 173 L138 184 L134 202 L130 210 L126 202 L122 184 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M93 165 L112 159 L130 197 L117 233 L95 186 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M168 165 L148 159 L130 197 L143 233 L165 186 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      dot(130, 225, 3.2, p.accent) + dot(130, 242, 3.2, p.accent) +
      '<path d="M100 168 L117 175 M160 168 L143 175" stroke="' + p.accent + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M150 186 H166 V198 L158 203 L150 198 Z" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="131" cy="280" r="6.5" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M131 280 V275 M131 280 L135 282" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>' +
      arm(p, "M94 176 Q74 195 86 227", p.top, 18) +
      arm(p, "M166 176 Q191 164 198 146", p.top, 18) +
      hand(89, 230, p, 8.3) +
      clipboard + pen +
      hand(198, 143, p, 8.4) +
      head(p) + face(p, { mouth: "smile", brow: "soft" }) +
      '<path d="M87 97 C88 66 106 45 135 44 C158 44 174 61 175 86 C164 72 148 64 134 62 C120 77 104 88 87 97 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M105 72 Q122 54 149 53" fill="none" stroke="#6c6572" stroke-width="3.8" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M88 98 Q84 106 88 114" fill="none" stroke="' + p.hair2 + '" stroke-width="4" stroke-linecap="round"/>' +
      spark(221, 84, 5, p.accent, 0.95, 0);
    return svgWrap("ESTJ", p, scene, character);
  };

  builders.ESFJ = function () {
    var p = { label: "ESFJ 暖心组织者", from: "#ffe0d7", to: "#d6eded", glow: "#fff0dc", hair: "#a96c42", hair2: "#7e4a2c", skin: "#f7c9aa", skinShade: "#e1a283", top: "#fff0dd", top2: "#e87563", bottom: "#bd5145", accent: "#ffd166", accent2: "#59b6a7", blush: "#f68c89" };
    var scene =
      '<path d="M-6 34 Q70 74 130 48 T268 28" fill="none" stroke="' + p.hair2 + '" stroke-width="1.8" opacity=".65"/>' +
      '<g stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"><path d="M24 46 L36 54 L28 68 Z" fill="' + p.accent + '"/><path d="M68 58 L80 62 L74 78 Z" fill="' + p.accent2 + '"/><path d="M118 50 L130 52 L126 70 Z" fill="' + p.accent + '"/><path d="M170 42 L182 40 L183 58 Z" fill="#ff9aa3"/><path d="M214 35 L226 32 L228 50 Z" fill="' + p.accent2 + '"/></g>' +
      heart(44, 112, 0.8, "#ff8d9d", 0.8, -12) + heart(224, 154, 0.75, "#ff8d9d", 0.8, 12) +
      spark(222, 96, 7, "#ffffff", 0.9, 0) + spark(38, 166, 6, p.accent, 0.9, 0) +
      dot(32, 208, 2.7, p.accent2, 0.6) + dot(232, 208, 2.5, p.accent, 0.7);
    var tray =
      '<g>' +
      '<rect x="105" y="189" width="33" height="25" rx="5" fill="#f1c67e" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M102 190 Q104 173 121 170 Q138 173 141 190 Z" fill="#ff9caa" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="121" cy="170" r="5" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<rect x="146" y="194" width="31" height="22" rx="5" fill="#f1c67e" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M143 195 Q145 179 161 177 Q178 179 180 195 Z" fill="#b9e2d5" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      heart(161, 179, 0.45, "#ff8d9d", 0.95, 0) +
      '<rect x="85" y="216" width="105" height="9" rx="4.5" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.3"/>' +
      "</g>";
    var character =
      '<path d="M172 58 C199 52 212 82 200 109 C218 105 228 127 214 148 C201 165 180 149 184 126 C190 103 181 83 166 76 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<circle cx="178" cy="73" r="6" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M84 102 C81 66 102 44 131 43 C161 43 178 67 175 102 L170 128 L91 128 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p) +
      '<path d="M103 167 Q130 157 157 167 L163 292 Q130 302 97 292 Z" fill="#fff7e9" stroke="' + p.top2 + '" stroke-width="2" opacity=".9"/>' +
      '<path d="M91 166 Q102 157 116 182 L120 294 L75 283 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M169 166 Q158 157 144 182 L140 294 L185 283 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M107 161 Q130 175 153 161 L149 175 Q130 184 111 175 Z" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      heart(130, 190, 0.66, p.accent, 0.95, 0) + heart(130, 207, 0.62, p.accent, 0.9, 0) +
      arm(p, "M93 176 Q68 164 57 140", p.top2, 18) +
      arm(p, "M167 176 Q183 190 180 210", p.top2, 18) +
      hand(55, 136, p, 8.5) +
      tray +
      hand(187, 213, p, 8.2) +
      '<path d="M44 128 Q39 120 44 111 M52 129 Q49 121 55 113" fill="none" stroke="' + p.accent + '" stroke-width="2.2" stroke-linecap="round"/>' +
      head(p) + face(p, { mouth: "grin", brow: "gentle" }) +
      '<path d="M86 99 C86 67 104 47 131 46 C155 46 172 63 175 92 C163 83 149 75 139 66 C129 80 108 93 86 99 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M97 82 Q108 63 128 53" fill="none" stroke="#d19a6a" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
      '<circle cx="170" cy="130" r="4" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<circle cx="86" cy="130" r="3.2" fill="#fff7e7" stroke="' + INK + '" stroke-width="1.3"/>' +
      spark(62, 192, 5, p.accent, 0.95, 0) + spark(205, 184, 5, p.accent, 0.95, 0);
    return svgWrap("ESFJ", p, scene, character);
  };

  /* ───────────── SP · 探险家 ───────────── */
  builders.ISTP = function () {
    var p = { label: "ISTP 冷静拆解师", from: "#d7e2ec", to: "#ffe4cb", glow: "#eef0dd", hair: "#303b4a", hair2: "#1d2631", skin: "#f1c19c", skinShade: "#d79b76", top: "#4c646c", top2: "#678187", bottom: "#2d424a", accent: "#ffb44f", accent2: "#79d5cb", blush: "#f08f86" };
    var scene =
      gear(45, 67, 22, "#d3dce3", 0.92, 10) + gear(72, 92, 12, "#f5c96b", 0.92, 0) +
      gear(224, 178, 17, "#d3dce3", 0.6, 15) +
      '<g transform="rotate(24 219 67)"><rect x="210" y="55" width="18" height="24" rx="4" fill="#f7f1e5" stroke="' + INK + '" stroke-width="2"/><path d="M214 52 H224 M214 82 H224" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/></g>' +
      spark(42, 174, 7, "#ffffff", 0.9, 0) + spark(206, 100, 6, p.accent, 0.9, 12) + dot(36, 134, 2.5, p.top2, 0.45);
    var wrench =
      '<g transform="rotate(9 68 222)">' +
      '<path d="M68 262 V212 M58 202 Q57 187 68 183 Q82 180 87 193 L77 197 Q73 191 68 196 Q64 202 72 207 L77 210" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M68 262 V212 M58 202 Q57 187 68 183 Q82 180 87 193 L77 197 Q73 191 68 196 Q64 202 72 207 L77 210" fill="none" stroke="#ced8df" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="68" cy="265" r="8.5" fill="#ced8df" stroke="' + INK + '" stroke-width="2.4"/><circle cx="68" cy="265" r="3.2" fill="' + p.top + '"/>' +
      "</g>";
    var character =
      '<path d="M86 99 C86 70 101 48 130 43 C157 43 177 65 175 96 L169 121 L149 121 L112 121 L90 121 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M90 165 Q130 149 169 165 L184 285 Q130 302 76 285 Z") +
      '<path d="M110 160 L130 192 L150 160 Z" fill="#f3ede2" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M130 170 V280" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M100 164 L110 158 L126 180 L117 189 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M160 164 L150 158 L134 180 L143 189 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M94 170 Q130 184 166 170" fill="none" stroke="' + p.accent + '" stroke-width="3.2" opacity=".85"/>' +
      '<path d="M140 210 H160 V230 H140 Z" fill="none" stroke="' + p.top2 + '" stroke-width="1.8" opacity=".9"/>' +
      '<path d="M84 268 H176 V286 H84 Z" fill="' + p.bottom + '" stroke="' + INK + '" stroke-width="2.3" opacity=".9"/>' +
      '<rect x="121" y="265" width="20" height="18" rx="4" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2"/>' +
      arm(p, "M94 176 Q77 195 71 215", p.top, 18) +
      arm(p, "M166 176 Q194 193 182 220", p.top, 18) +
      wrench +
      hand(72, 222, p, 8.3) + hand(180, 223, p, 8.3) +
      head(p) + face(p, { mouth: "smirk", brow: "soft" }) +
      '<path d="M85 97 C87 67 103 47 132 44 C156 44 174 62 175 92 L162 82 L153 98 L141 79 L130 97 L117 80 L106 98 L96 86 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M108 68 Q123 54 146 54" fill="none" stroke="#7f8f9f" stroke-width="3.8" stroke-linecap="round" opacity=".65"/>' +
      '<path d="M87 98 Q82 108 90 119" fill="none" stroke="' + p.hair2 + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M91 82 Q129 70 169 82" fill="none" stroke="' + p.top2 + '" stroke-width="7" stroke-linecap="round"/>' +
      '<g fill="rgba(255,255,255,.35)" stroke="' + INK + '" stroke-width="2.6"><circle cx="111" cy="77" r="14"/><circle cx="151" cy="77" r="14"/></g>' +
      '<circle cx="111" cy="77" r="5" fill="' + p.accent + '" opacity=".85"/><circle cx="151" cy="77" r="5" fill="' + p.accent + '" opacity=".85"/>' +
      spark(57, 245, 5, p.accent, 0.95, 0);
    return svgWrap("ISTP", p, scene, character);
  };

  builders.ISFP = function () {
    var p = { label: "ISFP 自由调色师", from: "#f2d9ee", to: "#ffe5d0", glow: "#d9efe6", hair: "#795474", hair2: "#5c3b59", skin: "#f9d0b3", skinShade: "#e3aa8d", top: "#f7eddf", top2: "#b39bdf", bottom: "#7254a5", accent: "#ff8a73", accent2: "#63c8ba", blush: "#ff9198" };
    var scene =
      '<g transform="translate(43 69) rotate(-12)"><ellipse rx="13" ry="18" fill="' + p.accent + '" opacity=".9"/><ellipse rx="13" ry="18" fill="' + p.top2 + '" opacity=".8" transform="rotate(62 18 14)"/><ellipse rx="13" ry="18" fill="' + p.accent2 + '" opacity=".85" transform="rotate(-58 -12 14)"/><circle r="4" fill="#ffd36a"/></g>' +
      '<path d="M207 64 C214 44 236 42 243 60 C246 78 224 88 207 84 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2" opacity=".86"/><path d="M209 66 C218 60 230 58 241 61" fill="none" stroke="#fff" stroke-width="1.8" opacity=".55"/>' +
      '<path d="M36 192 Q23 205 31 215 Q46 212 53 200 Z" fill="' + p.accent + '" opacity=".55"/><path d="M210 228 Q199 242 209 250 Q221 246 225 234 Z" fill="' + p.accent2 + '" opacity=".55"/>' +
      spark(90, 60, 7, "#ffffff", 0.9, 0) + spark(194, 154, 6, p.accent, 0.9, 0) + spark(52, 150, 5, "#ffffff", 0.85, 10) +
      dot(68, 46, 3, p.accent, 0.8) + dot(222, 166, 2.6, p.top2, 0.6);
    var palette =
      '<g transform="rotate(-10 67 231)">' +
      '<path d="M28 222 Q30 199 68 196 Q108 197 111 219 Q113 241 85 253 Q65 262 47 250 Q34 243 28 222 Z" fill="#f1d6b0" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<ellipse cx="42" cy="233" rx="7" ry="5" fill="#fffaf0" stroke="' + INK + '" stroke-width="1.7" transform="rotate(-20 42 233)"/>' +
      '<circle cx="64" cy="213" r="6" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="82" cy="217" r="6" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="96" cy="231" r="6" fill="#ffd166" stroke="' + INK + '" stroke-width="1.4"/><circle cx="73" cy="236" r="6" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="1.4"/>' +
      "</g>";
    var brush =
      '<path d="M178 177 L215 96" stroke="' + INK + '" stroke-width="6.5" stroke-linecap="round"/><path d="M178 177 L215 96" stroke="#c49363" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M213 98 Q212 84 220 78 Q229 88 224 101 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M219 78 Q217 67 222 61" fill="none" stroke="' + p.accent + '" stroke-width="3.4" stroke-linecap="round"/>';
    var character =
      '<path d="M82 102 C79 66 101 42 132 42 C164 42 182 68 178 104 C185 124 180 142 172 152 C163 148 156 140 152 130 L108 130 C104 140 97 148 88 152 C80 142 75 124 82 102 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p) +
      '<path d="M101 164 Q130 177 159 164 L153 185 Q130 196 107 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M109 192 L104 289 M153 192 L162 287" stroke="' + p.top2 + '" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="116" cy="209" r="5" fill="' + p.accent + '" opacity=".8"/><circle cx="150" cy="213" r="4" fill="' + p.accent2 + '" opacity=".85"/><circle cx="133" cy="204" r="3.6" fill="#ffd166" opacity=".9"/><circle cx="130" cy="264" r="5" fill="' + p.top2 + '" opacity=".55"/><circle cx="147" cy="279" r="4" fill="' + p.accent + '" opacity=".65"/>' +
      '<path d="M118 233 H143 V254 H118 Z" fill="none" stroke="' + p.top2 + '" stroke-width="1.8" opacity=".8"/>' +
      arm(p, "M93 176 Q74 196 78 218", p.top, 18) +
      arm(p, "M168 176 Q191 166 195 144", p.top, 18) +
      palette +
      hand(80, 222, p, 8.2) +
      brush +
      hand(196, 140, p, 8.4) +
      head(p) + face(p, { mouth: "soft", brow: "gentle" }) +
      '<path d="M87 99 C87 68 104 47 131 46 C155 46 172 64 175 92 C163 84 151 77 142 67 C133 81 111 94 87 99 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M112 47 Q127 34 148 44 Q139 55 121 56 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M139 38 Q142 32 148 34" fill="none" stroke="' + p.top2 + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="153" cy="50" r="3.2" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="1.3"/>' +
      '<circle cx="85" cy="128" r="3.4" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="1.3"/>' +
      spark(191, 126, 5, p.accent2, 0.95, 0) + spark(52, 255, 5, p.accent, 0.95, 0);
    return svgWrap("ISFP", p, scene, character);
  };

  builders.ESTP = function () {
    var p = { label: "ESTP 现场行动派", from: "#ffe0ca", to: "#d2ede9", glow: "#fff1d5", hair: "#303c4b", hair2: "#1c2733", skin: "#ecb88f", skinShade: "#d29870", top: "#e1643e", top2: "#f7efdf", bottom: "#1a4251", accent: "#ffcd58", accent2: "#65d1c3", blush: "#ef8d7f" };
    var scene =
      '<path d="M24 44 L40 72 L32 74 L49 102 L21 80 L31 78 Z" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" transform="rotate(-8 36 76)"/>' +
      '<path d="M212 46 L221 63 L225 56 L237 79 L217 65 L224 63 Z" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" transform="rotate(12 225 62)"/>' +
      '<path d="M180 88 H195 M176 98 H188 M184 108 H193" stroke="' + p.top + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
      '<path d="M22 230 H44 M18 241 H38 M25 252 H40" stroke="' + p.bottom + '" stroke-width="2.4" stroke-linecap="round" opacity=".38"/>' +
      spark(71, 115, 6, "#ffffff", 0.9, 0) + spark(204, 136, 7, p.accent, 0.9, 10) + dot(40, 166, 2.8, p.top, 0.5);
    var skateboard =
      '<g transform="rotate(-7 49 229)">' +
      '<rect x="35" y="168" width="26" height="118" rx="13" fill="' + p.bottom + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M49 182 V270" stroke="' + p.accent + '" stroke-width="5" stroke-linecap="round" opacity=".95"/>' +
      '<circle cx="28" cy="199" r="10" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/><circle cx="28" cy="199" r="3.3" fill="' + p.top + '"/>' +
      '<circle cx="28" cy="259" r="10" fill="#fffaf0" stroke="' + INK + '" stroke-width="2.4"/><circle cx="28" cy="259" r="3.3" fill="' + p.top + '"/>' +
      '<path d="M25 195 H44 M25 255 H44" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>' +
      "</g>";
    var character =
      '<path d="M83 102 C80 70 96 46 122 42 L116 30 L133 39 L146 25 L151 42 C173 48 184 72 175 102 L169 121 L92 121 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M90 165 Q130 147 170 165 L186 285 Q130 302 75 285 Z") +
      '<path d="M109 161 L130 203 L151 161 Z" fill="#fbf4e7" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M91 164 L108 158 L121 195 L111 223 L91 181 Z" fill="' + p.bottom + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M169 164 L152 158 L139 195 L149 223 L169 181 Z" fill="' + p.bottom + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M95 267 H170 V285 H95 Z" fill="' + p.bottom + '" stroke="' + INK + '" stroke-width="2.3" opacity=".92"/>' +
      '<path d="M126 178 L134 190 L129 197 L123 190 Z" fill="' + p.accent + '" transform="rotate(18 129 187)"/>' +
      '<path d="M148 213 L164 219 L158 239 L143 232 Z" fill="' + p.accent2 + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M151 221 L158 230 L152 231 L149 224 Z" fill="#fffaf0"/>' +
      arm(p, "M94 176 Q72 193 66 218", p.top2, 18) +
      arm(p, "M167 176 Q192 162 199 137", p.top2, 18) +
      '<path d="M68 222 L64 243 M183 211 L177 229" stroke="' + p.bottom + '" stroke-width="20" stroke-linecap="round"/><path d="M68 222 L64 243 M183 211 L177 229" stroke="' + p.accent2 + '" stroke-width="15" stroke-linecap="round"/>' +
      skateboard +
      hand(68, 223, p, 8.4) +
      '<path d="M199 134 L191 119 M199 134 L201 115 M199 134 L209 119" fill="none" stroke="' + p.skin + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="199" cy="134" r="9" fill="' + p.skin + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      head(p) + face(p, { eyes: "wink", mouth: "grin", brow: "raised" }) +
      '<path d="M86 99 C87 67 104 48 131 46 C155 46 174 64 175 92 L162 82 L155 98 L142 79 L131 96 L119 80 L108 98 L97 85 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M111 69 Q127 55 149 55" fill="none" stroke="' + p.top + '" stroke-width="4" stroke-linecap="round" opacity=".72"/>' +
      '<path d="M122 43 L117 29 M137 41 L140 24 M151 44 L160 31" stroke="' + p.hair + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M92 81 Q130 72 168 81" fill="none" stroke="' + p.bottom + '" stroke-width="6" stroke-linecap="round"/>' +
      '<g fill="' + p.bottom + '" stroke="' + p.accent + '" stroke-width="2"><rect x="100" y="70" width="28" height="19" rx="8"/><rect x="134" y="70" width="28" height="19" rx="8"/></g><path d="M128 78 Q131 74 134 78" fill="none" stroke="' + p.bottom + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M104 73 H114" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".35"/>' +
      spark(217, 188, 6, p.accent, 0.95, 0) + spark(38, 133, 5, "#ffffff", 0.9, 0);
    return svgWrap("ESTP", p, scene, character);
  };

  builders.ESFP = function () {
    var p = { label: "ESFP 快乐聚光体", from: "#ffe0c6", to: "#ffd7e3", glow: "#f3eacd", hair: "#3d2d46", hair2: "#281c30", skin: "#f4c09b", skinShade: "#dc9e79", top: "#f0647b", top2: "#ff9b85", bottom: "#2d8f93", accent: "#ffd45a", accent2: "#72d9cb", blush: "#f58a8d" };
    var scene =
      '<path d="M0 0 H58 L170 300 H48 Z" fill="#ffffff" opacity=".2"/><path d="M260 0 H202 L90 300 H212 Z" fill="#ffffff" opacity=".2"/>' +
      '<g transform="translate(43 68) rotate(-10)"><rect x="-7" y="-5" width="14" height="8" rx="2" fill="' + p.accent2 + '"/><rect x="33" y="12" width="12" height="7" rx="2" fill="' + p.accent + '" transform="rotate(30 39 15)"/><rect x="-31" y="23" width="10" height="6" rx="2" fill="' + p.bottom + '" transform="rotate(-35 -26 26)"/><circle cx="9" cy="38" r="3.3" fill="#ffffff"/><circle cx="-19" cy="-17" r="2.8" fill="' + p.accent + '"/></g>' +
      '<g transform="translate(216 78) rotate(8)"><rect x="-5" y="18" width="13" height="7" rx="2" fill="' + p.bottom + '"/><rect x="16" y="-3" width="12" height="7" rx="2" fill="' + p.accent + '"/><rect x="-33" y="-8" width="10" height="6" rx="2" fill="' + p.accent2 + '"/><circle cx="4" cy="-21" r="3" fill="#ffffff"/></g>' +
      '<g fill="' + p.bottom + '" transform="translate(211 160)"><circle cx="0" cy="0" r="6"/><path d="M6 0 V-25 Q16 -22 17 -14 Q14 -18 6 -16" fill="none" stroke="' + p.bottom + '" stroke-width="3.6" stroke-linecap="round"/></g>' +
      '<g fill="' + p.top + '" transform="translate(48 172)"><circle cx="0" cy="0" r="5.5"/><path d="M5 0 V-22 Q14 -19 15 -12 Q12 -15 5 -14" fill="none" stroke="' + p.top + '" stroke-width="3.4" stroke-linecap="round"/></g>' +
      spark(83, 108, 6, "#ffffff", 0.9, 0) + spark(230, 198, 7, p.accent, 0.95, 10) + star(180, 130, 5, p.accent, 0.9, 0);
    var mic =
      '<path d="M196 128 L205 99" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M196 128 L205 99" stroke="#f7ead9" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="210" cy="88" r="13" fill="' + p.accent + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M200 83 Q210 77 220 83 M199 89 H221 M201 95 Q210 100 219 95 M209 75 V101" fill="none" stroke="#fffaf0" stroke-width="1.8" opacity=".8"/>';
    var character =
      '<circle cx="85" cy="54" r="17" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6"/><circle cx="175" cy="54" r="17" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M72 67 Q84 48 99 61" fill="none" stroke="' + p.accent2 + '" stroke-width="5" stroke-linecap="round"/><path d="M161 61 Q177 48 188 67" fill="none" stroke="' + p.accent2 + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M84 103 C80 68 102 44 132 44 C164 44 180 70 177 104 L177 128 C170 144 148 148 140 132 L120 132 C112 148 90 144 83 128 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      neck(p) +
      torso(p, "M90 165 Q130 147 170 165 L186 285 Q130 302 75 285 Z") +
      '<path d="M111 161 L130 199 L149 161 Z" fill="' + p.bottom + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M92 164 L111 158 L130 199 L117 233 L94 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M168 164 L149 158 L130 199 L143 233 L166 185 Z" fill="' + p.top2 + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
      dot(111, 189, 3, "#fff5d6", 0.9) + dot(134, 206, 3.4, "#fff5d6", 0.9) + dot(155, 197, 3, "#fff5d6", 0.9) + dot(121, 218, 3, "#fff5d6", 0.9) + dot(145, 228, 2.8, "#fff5d6", 0.9) + dot(130, 243, 3.2, "#fff5d6", 0.9) + dot(158, 244, 2.6, "#fff5d6", 0.8) + dot(104, 239, 2.6, "#fff5d6", 0.8) +
      star(157, 179, 6, p.accent, 1, 10) +
      arm(p, "M94 176 Q68 164 54 139", p.top2, 18) +
      arm(p, "M167 176 Q190 162 198 132", p.top2, 18) +
      hand(52, 135, p, 8.5) +
      mic +
      hand(198, 128, p, 8.3) +
      head(p) + face(p, { mouth: "grin", brow: "raised" }) +
      '<path d="M86 100 C86 68 104 48 131 46 C154 46 172 64 175 92 C164 82 151 76 142 67 C128 83 108 95 86 100 Z" fill="' + p.hair + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M97 83 Q106 67 122 57" fill="none" stroke="' + p.accent2 + '" stroke-width="4" stroke-linecap="round" opacity=".9"/>' +
      '<path d="M170 99 Q179 120 177 141" fill="none" stroke="' + p.top + '" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
      star(87, 128, 5, p.accent, 1, -10) + star(175, 129, 5, p.accent, 1, 10) +
      spark(71, 160, 5, p.accent, 0.95, 0) + spark(211, 174, 5, "#ffffff", 0.95, 0);
    return svgWrap("ESFP", p, scene, character);
  };

  window.XINGE_PERSONAS = {
    codes: ["INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP", "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP"],
    build: function (code) {
      return builders[code] ? builders[code]() : "";
    },
  };
})();
