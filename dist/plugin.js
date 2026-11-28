import e, { Fragment as t, createContext as n, createElement as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { createRoot as f } from "react-dom/client";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
// node_modules/.pnpm/kice-chart@file+vendor+kice-chart-0.1.0.tgz_react@19.3.1/node_modules/kice-chart/dist/chunk-DBIFYCCD.js
var g = "Latin Modern Math, Latin Modern Roman, CMU Serif, STIX Two Text, Times New Roman, Georgia, serif", _ = "SM JMyungJo Std, SM중명조 Std, SM중명조, 신명중명조, KoPubWorldBatang, Hakgyoansim Bareonbatang, AppleMyungjo, Nanum Myeongjo, Noto Serif KR, Batang, serif", v = "SM JGothic Std, SM중고딕 Std, SM중고딕, 신명중고딕, HY중고딕, AppleGothic, KoPubWorldDotum, Hakgyoansim Bareondotum, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif", y = `${g}, ${_}`, b = v, x = {
	name: "kice-print",
	paper: "#FFFFFF",
	ink: "#0D0D0D",
	inkMuted: "#333333",
	grid: "#262626",
	gridDash: "2.5 2",
	fills: {
		white: "#FFFFFF",
		light: "#E2E2E2",
		mid: "#B2B2B2",
		dark: "#4A4A4A",
		black: "#181818"
	},
	stroke: {
		frame: .9,
		axis: .95,
		zeroLine: .8,
		grid: .78,
		tick: .72,
		dataLine: 1.6,
		barOutline: .68,
		leader: .68,
		dropLine: .68,
		legendBox: .8
	},
	defaultVoice: "gothic",
	fontFamily: y,
	mathFontFamily: g,
	mathLetterSpacing: "-0.03em",
	textScaleX: .92,
	axisArrowScale: 2,
	mathBaselineShift: "-0.035em",
	gothicBaselineShift: "-0.05em",
	hangulSerifFont: _,
	hangulGothicFont: v,
	fontSize: {
		title: 17,
		axisLabel: 16,
		unit: 14.5,
		tick: 15.5,
		dataLabel: 16,
		legend: 14,
		footnote: 12.5,
		caption: 19.5
	},
	radius: 0,
	radiusMark: 0
}, S = {
	"kice-print": x,
	"kice-gothic": {
		...x,
		name: "kice-gothic",
		defaultVoice: "gothic",
		fontFamily: b
	}
};
function C(e) {
	return e ? typeof e == "string" ? S[e] ?? x : {
		...x,
		...e,
		fills: {
			...x.fills,
			...e.fills ?? {}
		},
		stroke: {
			...x.stroke,
			...e.stroke ?? {}
		},
		fontSize: {
			...x.fontSize,
			...e.fontSize ?? {}
		}
	} : x;
}
// node_modules/.pnpm/kice-chart@file+vendor+kice-chart-0.1.0.tgz_react@19.3.1/node_modules/kice-chart/dist/chunk-N3Z2GCYX.js
function w(e, t) {
	if (!(e > 0) || !Number.isFinite(e)) return 1;
	let n = e / Math.max(1, t), r = 10 ** Math.floor(Math.log10(n)), i = n / r;
	return (i >= 7.071 ? 10 : i >= 3.162 ? 5 : i >= 1.414 ? 2 : 1) * r;
}
function T(e, t, n = 5, r) {
	let i = Math.min(e, t), a = Math.max(e, t), o = r && r > 0 ? r : w(a - i, n), s = [], c = Math.ceil(i / o - 1e-9) * o;
	for (let e = c, t = 0; e <= a + o * 1e-9 && t < 200; e += o, t++) {
		let t = Number((Math.round(e / o) * o).toPrecision(12));
		s.push(Object.is(t, -0) ? 0 : t);
	}
	return e <= t ? s : s.reverse();
}
function E(e, t, n = 5, r = {}) {
	let i = e, a = t;
	if (!Number.isFinite(i) || !Number.isFinite(a)) return [0, 1];
	if (r.zero !== !1 && (i > 0 && (i = 0), a < 0 && (a = 0)), i === a) return i === 0 ? [0, 1] : i > 0 ? [0, i * 1.25] : [i * 1.25, 0];
	let o = r.step && r.step > 0 ? r.step : w(a - i, n);
	return [Math.floor(i / o + 1e-9) * o, Math.ceil(a / o - 1e-9) * o];
}
function D(e, t) {
	let [n, r] = e, [i, a] = t, o = r === n ? 0 : (a - i) / (r - n), s = ((e) => i + (e - n) * o);
	return s.domain = e, s.range = t, s.invert = (e) => o === 0 ? n : n + (e - i) / o, s.ticks = (e = 5) => T(n, r, e), s;
}
function O(e, t) {
	let [n, r] = e, [i, a] = t, o = Math.log10(Math.max(1e-12, n)), s = Math.log10(Math.max(1e-12, r)), c = s === o ? 0 : (a - i) / (s - o), l = ((e) => e > 0 ? i + (Math.log10(e) - o) * c : NaN);
	return l.domain = e, l.range = t, l.invert = (e) => 10 ** (c === 0 ? o : o + (e - i) / c), l.ticks = () => {
		let e = Math.min(o, s), t = Math.max(o, s), i = [];
		for (let n = Math.ceil(e - 1e-9); n <= Math.floor(t + 1e-9); n++) i.push(Number((10 ** n).toPrecision(12)));
		return n <= r ? i : i.reverse();
	}, l;
}
function k(e, t, n = .25, r = .25) {
	let i = [...e], a = i.length, [o, s] = t, c = s - o, l = Math.max(1, a - n + 2 * r), u = a === 0 ? 0 : c / l, d = Math.max(0, u * (1 - n)), f = o + u * r, p = /* @__PURE__ */ new Map();
	i.forEach((e, t) => p.set(e, t));
	let m = ((e) => {
		let t = p.get(e);
		return t === void 0 ? void 0 : f + t * u;
	});
	return m.center = (e) => {
		let t = m(e);
		return t === void 0 ? void 0 : t + d / 2;
	}, m.domain = i, m.range = t, m.bandwidth = d, m.step = u, m.indexOf = (e) => p.get(e) ?? -1, m;
}
function A(e, t) {
	if (t <= 1 || e.length < 2) return [];
	let n = [];
	for (let r = 0; r < e.length - 1; r++) {
		let i = e[r], a = e[r + 1];
		for (let e = 1; e < t; e++) n.push(i + (a - i) * e / t);
	}
	return n;
}
function j(e) {
	let t = Infinity, n = -Infinity;
	for (let r of e) Number.isFinite(r) && (r < t && (t = r), r > n && (n = r));
	return t <= n ? [t, n] : [0, 1];
}
function M(e) {
	return { raw: e };
}
function N(e) {
	return typeof e == "object" && !!e && "tag" in e;
}
function P(e) {
	return Number.isFinite(e) ? Math.round(e * 100) / 100 : 0;
}
function F(e) {
	return Math.floor(e) + .5;
}
function I(e) {
	return e.replace(/[&<>"']/g, (e) => {
		switch (e) {
			case "&": return "&amp;";
			case "<": return "&lt;";
			case ">": return "&gt;";
			case "\"": return "&quot;";
			default: return "&#39;";
		}
	});
}
function L(e, t = {}, ...n) {
	let r = [];
	for (let e of n) if (Array.isArray(e)) for (let t of e) t != null && t !== !1 && r.push(t);
	else e != null && e !== !1 && r.push(e);
	return {
		tag: e,
		attrs: t,
		children: r
	};
}
function R(e) {
	let t = [`<${e.tag}`];
	for (let [n, r] of Object.entries(e.attrs)) {
		if (r == null || r === !1) continue;
		let e = r === !0 ? n : String(typeof r == "number" ? P(r) : r);
		t.push(` ${n}="${I(e)}"`);
	}
	if (e.children.length === 0) return t.push("/>"), t.join("");
	t.push(">");
	for (let n of e.children) typeof n == "string" ? t.push(I(n)) : n && "raw" in n ? t.push(n.raw) : n && t.push(R(n));
	return t.push(`</${e.tag}>`), t.join("");
}
var z = class {
	constructor(e = "kc") {
		this.items = /* @__PURE__ */ new Map(), this.prefix = e;
	}
	id(e) {
		return `${this.prefix}-${e}`;
	}
	add(e, t) {
		let n = this.id(e);
		return this.items.has(n) || this.items.set(n, {
			...t,
			attrs: {
				id: n,
				...t.attrs
			}
		}), n;
	}
	toElement() {
		return this.items.size === 0 ? null : L("defs", {}, [...this.items.values()]);
	}
}, B = [
	"solid-mid",
	"solid-dark",
	"hatch-45",
	"solid-white",
	"dots",
	"hatch-135",
	"solid-light",
	"crosshatch"
], V = [
	"solid",
	"dashed",
	"dotted",
	"dashdot"
], H = [
	"circle",
	"square",
	"triangle",
	"circle-open",
	"square-open",
	"triangle-open",
	"diamond",
	"diamond-open"
];
function U(e) {
	switch (e) {
		case "dashed": return "5 3";
		case "dotted": return "1.5 2.5";
		case "dashdot": return "6 2.5 1.5 2.5";
		default: return;
	}
}
function ee(e, t, n, r = 0) {
	let i = e ?? B[r % B.length];
	switch (i) {
		case "solid-white": return n.fills.white;
		case "solid-light": return n.fills.light;
		case "solid-mid": return n.fills.mid;
		case "solid-dark": return n.fills.dark;
		case "solid-black": return n.fills.black;
		case "hatch-45":
		case "hatch-135": {
			let e = Math.max(.1, n.hatch?.spacing ?? 5.2), r = Math.min(e, Math.max(0, n.hatch?.strokeWidth ?? 1.15)), a = n.hatch ? `-${e}-${r}` : "";
			return `url(#${t.add(`pat-${i}${a}`, L("pattern", {
				width: e,
				height: e,
				patternUnits: "userSpaceOnUse",
				patternTransform: i === "hatch-45" ? "rotate(45)" : "rotate(-45)"
			}, L("rect", {
				width: e,
				height: e,
				fill: n.paper
			}), L("line", {
				x1: e / 2,
				y1: 0,
				x2: e / 2,
				y2: e,
				stroke: n.ink,
				"stroke-width": r
			})))})`;
		}
		case "crosshatch": {
			let e = Math.max(.1, n.hatch?.spacing ?? 6.5), r = Math.min(e, Math.max(0, n.hatch?.strokeWidth ?? 1.05)), i = n.hatch ? `-${e}-${r}` : "";
			return `url(#${t.add(`pat-crosshatch${i}`, L("pattern", {
				width: e,
				height: e,
				patternUnits: "userSpaceOnUse",
				patternTransform: "rotate(45)"
			}, L("rect", {
				width: e,
				height: e,
				fill: n.paper
			}), L("line", {
				x1: e / 2,
				y1: 0,
				x2: e / 2,
				y2: e,
				stroke: n.ink,
				"stroke-width": r
			}), L("line", {
				x1: 0,
				y1: e / 2,
				x2: e,
				y2: e / 2,
				stroke: n.ink,
				"stroke-width": r
			})))})`;
		}
		case "plus": return `url(#${t.add("pat-plus", L("pattern", {
			width: 22,
			height: 22,
			patternUnits: "userSpaceOnUse"
		}, L("rect", {
			width: 22,
			height: 22,
			fill: n.paper
		}), L("path", {
			d: "M2 6h8 M6 2v8 M13 17h8 M17 13v8",
			fill: "none",
			stroke: n.ink,
			"stroke-width": 1.6
		})))})`;
		case "dots": {
			let e = Math.max(2, n.dots?.spacing ?? 11.5), r = Math.min(e / 4, Math.max(.2, n.dots?.radius ?? .95)), i = n.dots ? `-${e}-${r}` : "";
			return `url(#${t.add(`pat-dots${i}`, L("pattern", {
				width: e,
				height: e,
				patternUnits: "userSpaceOnUse"
			}, L("rect", {
				width: e,
				height: e,
				fill: n.paper
			}), L("circle", {
				cx: e * .25,
				cy: e * .25,
				r,
				fill: n.ink
			}), L("circle", {
				cx: e * .75,
				cy: e * .75,
				r,
				fill: n.ink
			})))})`;
		}
		case "h-stripe": return `url(#${t.add("pat-h-stripe", L("pattern", {
			width: 5,
			height: 5,
			patternUnits: "userSpaceOnUse"
		}, L("rect", {
			width: 5,
			height: 5,
			fill: n.paper
		}), L("line", {
			x1: 0,
			y1: 2.5,
			x2: 5,
			y2: 2.5,
			stroke: n.ink,
			"stroke-width": 1.2
		})))})`;
		case "v-stripe": return `url(#${t.add("pat-v-stripe", L("pattern", {
			width: 5,
			height: 5,
			patternUnits: "userSpaceOnUse"
		}, L("rect", {
			width: 5,
			height: 5,
			fill: n.paper
		}), L("line", {
			x1: 2.5,
			y1: 0,
			x2: 2.5,
			y2: 5,
			stroke: n.ink,
			"stroke-width": 1.2
		})))})`;
		default: return i;
	}
}
function te(e, t, n, r, i, a = {}) {
	if (e === "none") return null;
	let o = a.stroke ?? i.ink, s = a.strokeWidth ?? 1.1, c = e.endsWith("-open"), l = a.fill ?? (c ? i.paper : o);
	switch (e) {
		case "circle":
		case "circle-open": return L("circle", {
			cx: t,
			cy: n,
			r,
			fill: l,
			stroke: o,
			"stroke-width": s
		});
		case "square":
		case "square-open": return L("rect", {
			x: t - r,
			y: n - r,
			width: r * 2,
			height: r * 2,
			fill: l,
			stroke: o,
			"stroke-width": s
		});
		case "triangle":
		case "triangle-open": {
			let e = r * 1.18, i = r * 1.18;
			return L("path", {
				d: `M ${t} ${n - e} L ${t + i} ${n + e * .82} L ${t - i} ${n + e * .82} Z`,
				fill: l,
				stroke: o,
				"stroke-width": s,
				"stroke-linejoin": "miter"
			});
		}
		case "diamond":
		case "diamond-open": {
			let e = r * 1.2;
			return L("path", {
				d: `M ${t} ${n - e} L ${t + e} ${n} L ${t} ${n + e} L ${t - e} ${n} Z`,
				fill: l,
				stroke: o,
				"stroke-width": s,
				"stroke-linejoin": "miter"
			});
		}
		case "cross": {
			let e = r * .95;
			return L("path", {
				d: `M ${t - e} ${n - e} L ${t + e} ${n + e} M ${t + e} ${n - e} L ${t - e} ${n + e}`,
				fill: "none",
				stroke: o,
				"stroke-width": s * 1.2
			});
		}
	}
}
function ne(e, t, n = "arrow", r = 1) {
	return e.add(n, L("marker", {
		viewBox: "0 0 10 8",
		refX: r > 1 ? 9.2 : 8.6,
		refY: 4,
		markerWidth: 9.8 * r,
		markerHeight: 7.6 * r,
		markerUnits: "userSpaceOnUse",
		orient: "auto"
	}, L("path", {
		d: "M 0 0.6 L 9.8 4 L 0 7.4 L 2.4 4 Z",
		fill: t.ink
	})));
}
function re(e, t, n = "axis-arrow") {
	return ne(e, t, n, t.axisArrowScale ?? 2);
}
function ie(e, t, n = "arrow-start", r = 1) {
	return e.add(n, L("marker", {
		viewBox: "0 0 10 8",
		refX: r > 1 ? .8 : 1.4,
		refY: 4,
		markerWidth: 9.8 * r,
		markerHeight: 7.6 * r,
		markerUnits: "userSpaceOnUse",
		orient: "auto"
	}, L("path", {
		d: "M 10 0.6 L 0.2 4 L 10 7.4 L 7.6 4 Z",
		fill: t.ink
	})));
}
function ae(e, t, n, r, i, a = 3, o = 3.2) {
	let s = ne(r, i), c = (n - e - 5) / (a * 2), l = [`M ${e} ${t}`];
	for (let n = 0; n < a * 2; n++) {
		let r = e + n * c, i = r + c, a = (r + i) / 2, s = t + (n % 2 == 0 ? -o : o);
		l.push(`Q ${a} ${s} ${i} ${t}`);
	}
	return l.push(`L ${n} ${t}`), L("path", {
		d: l.join(" "),
		fill: "none",
		stroke: i.ink,
		"stroke-width": 1.15,
		"marker-end": `url(#${s})`
	});
}
function W(e, t, n = !1) {
	if (!Number.isFinite(e)) return "";
	let r = Object.is(e, -0) ? 0 : e, i = t === void 0 ? String(Number(r.toPrecision(10))) : r.toFixed(t);
	if (n) {
		let [e, t] = i.split("."), n = e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
		i = t === void 0 ? n : `${n}.${t}`;
	}
	return i.replace(/^-/, "−");
}
function oe(e) {
	return e >= 12896 && e <= 12927 || e >= 9312 && e <= 9471;
}
function se(e) {
	return e >= 8544 && e <= 8575;
}
function G(e) {
	return e >= 44032 && e <= 55215 || e >= 12592 && e <= 12687 || e >= 12288 && e <= 12351 || e >= 19968 && e <= 40959 || se(e) || oe(e);
}
function ce(e) {
	let t = [...e.trim()];
	return t.length === 1 && oe(t[0].codePointAt(0) ?? 0);
}
function le(e) {
	for (let t of e) if (G(t.codePointAt(0) ?? 0) || t === "℃") return !0;
	return !1;
}
function ue(e) {
	for (let t of e) {
		let e = t.codePointAt(0) ?? 0;
		if (e >= 44032 && e <= 55215 || e >= 12592 && e <= 12687) return !0;
	}
	return !1;
}
function K(e, t) {
	let n = 0;
	for (let r of e) {
		let e = r.codePointAt(0) ?? 0;
		oe(e) ? n += t * .96 : se(e) ? n += t * .72 : G(e) ? n += t * .92 : r === " " ? n += t * .26 : "ilIj.,:;|∣!()[]'".includes(r) ? n += t * .34 : "mwMW%℃".includes(r) ? n += t * .84 : n += e >= 65 && e <= 90 ? t * .68 : r === "−" || r === "-" || r === "+" ? t * .56 : e >= 48 && e <= 57 ? t * .45 : t * .52;
	}
	return n;
}
function q(e, t, n = 400, r = .92) {
	let i = /(\*[^*]+\*|[_^](?:\{[^}]+\}|[A-Za-z0-9+-]))/g, a = 0, o = 0, s;
	for (; (s = i.exec(e)) !== null;) {
		s.index > o && (a += K(e.slice(o, s.index), t));
		let n = s[0];
		if (n.startsWith("*") && n.endsWith("*")) a += K(n.slice(1, -1), t);
		else {
			let e = n.startsWith("_{") || n.startsWith("^{") ? n.slice(2, -1) : n.slice(1);
			a += K(e, t * .72);
		}
		o = s.index + n.length;
	}
	o < e.length && (a += K(e.slice(o), t));
	let c = ce(e) ? a : a * r;
	return n >= 600 ? c * 1.04 : c;
}
function J(e) {
	return e.replace(/\*([^*]+)\*/g, "$1").replace(/_\{([^}]+)\}/g, "$1").replace(/\^\{([^}]+)\}/g, "$1").replace(/_([A-Za-z0-9]+)/g, "$1").replace(/\^([A-Za-z0-9+-]+)/g, "$1");
}
function de(e) {
	let t = e.codePointAt(0) ?? 0;
	return t >= 48 && t <= 57 || t >= 65 && t <= 90 || t >= 97 && t <= 122 || e === "−" || e === "+" || e === "=" || e === "%" || e === "∣" || e === "|" || e === "±" || e === "×" || e === "·" || e === "∗" || e === "≤" || e === "≥" || e === "≠" || e === "≈";
}
var fe = /\([가나다라마바사아자차카타파하ㄱ-ㅎ]\)/g;
function pe(e, t, n, r, i, a, o) {
	let s = {
		math: {
			"font-family": r,
			"letter-spacing": i,
			"baseline-shift": a
		},
		hangul: {
			"font-family": t,
			"baseline-shift": o
		},
		serifSymbol: { "font-family": n }
	};
	if (!le(e)) return [L("tspan", s.math, e)];
	let c = [], l = "", u = null, d = () => {
		l && u && (c.push(L("tspan", s[u], l)), l = "");
	}, f = (e) => {
		for (let t of e) {
			let e = t.codePointAt(0) ?? 0, n;
			n = oe(e) || se(e) ? "serifSymbol" : de(t) || t === "." && u === "math" ? "math" : "hangul", u !== null && n !== u && d(), u = n, l += t;
		}
	};
	fe.lastIndex = 0;
	let p = 0, m;
	for (; (m = fe.exec(e)) !== null;) m.index > p && f(e.slice(p, m.index)), u !== null && u !== "serifSymbol" && d(), u = "serifSymbol", l += m[0], p = m.index + m[0].length;
	return p < e.length && f(e.slice(p)), d(), c;
}
function me(e) {
	let t = "";
	for (let n of e) {
		let e = n.charCodeAt(0);
		t += e >= 65 && e <= 90 ? String.fromCodePoint(119860 + (e - 65)) : n === "h" ? "ℎ" : e >= 97 && e <= 122 ? String.fromCodePoint(119886 + (e - 97)) : e >= 945 && e <= 969 ? String.fromCodePoint(120572 + (e - 945)) : n;
	}
	return t;
}
var he = "STIX Two Text, CMU Serif, Times New Roman, Georgia, serif";
function ge(e, t, n, r) {
	let i = (r ?? t.defaultVoice) === "gothic", a = i ? t.hangulGothicFont : t.hangulSerifFont, o = t.hangulSerifFont, s = i && t.gothicBaselineShift || void 0, c = t.mathFontFamily, l = t.mathLetterSpacing || void 0, u = t.mathBaselineShift || void 0, d = ue(e), f = /(\*[^*]+\*|[_^](?:\{[^}]+\}|[A-Za-z0-9+-]))/g, p = [], m = 0, h;
	for (; (h = f.exec(e)) !== null;) {
		h.index > m && p.push(...pe(e.slice(m, h.index), a, o, c, l, u, s));
		let t = h[0];
		if (t.startsWith("*") && t.endsWith("*")) {
			let e = t.slice(1, -1), n = d ? e : me(e), r = n !== e;
			p.push(L("tspan", {
				"font-family": r ? c : he,
				"font-style": r ? void 0 : "italic",
				"letter-spacing": l,
				"baseline-shift": u
			}, n));
		} else if (t.startsWith("_")) {
			let e = t.startsWith("_{") ? t.slice(2, -1) : t.slice(1), r = /^[A-Za-z]+$/.test(e), i = r && !d ? me(e) : e, a = i !== e;
			p.push(L("tspan", {
				"font-size": n * .72,
				dy: n * .24,
				"font-family": r && !a ? he : c,
				"font-style": r && !a ? "italic" : void 0,
				"letter-spacing": l,
				"baseline-shift": u
			}, i)), p.push(L("tspan", { dy: -n * .24 }, "​"));
		} else if (t.startsWith("^")) {
			let e = t.startsWith("^{") ? t.slice(2, -1) : t.slice(1);
			p.push(L("tspan", {
				"font-size": n * .72,
				dy: -n * .34,
				"font-family": c,
				"letter-spacing": l,
				"baseline-shift": u
			}, e)), p.push(L("tspan", { dy: n * .34 }, "​"));
		}
		m = h.index + t.length;
	}
	return m < e.length && p.push(...pe(e.slice(m), a, o, c, l, u, s)), p.length > 0 ? p : [e];
}
function Y(e, t) {
	let n = t.size ?? t.theme.fontSize.tick, r = ge(e, t.theme, n, t.voice), i = t.scaleX ?? t.theme.textScaleX ?? 1, a = {
		x: t.x,
		y: t.y,
		"text-anchor": t.anchor ?? "start",
		"dominant-baseline": t.baseline ?? "central",
		"font-size": n,
		"font-weight": t.weight,
		"font-style": t.italic ? "italic" : void 0,
		"font-family": t.fontFamily ?? t.theme.hangulSerifFont,
		fill: t.fill ?? t.theme.ink
	};
	return i > 0 && i !== 1 && !ce(e) && (a.transform = `translate(${P(t.x)}, ${P(t.y)}) scale(${P(i)}, 1) translate(${P(-t.x)}, ${P(-t.y)})`), t.halo && (a.stroke = t.theme.paper, a["stroke-width"] = t.haloWidth ?? 3.4, a["paint-order"] = "stroke", a["stroke-linejoin"] = "round"), L("text", a, r);
}
function _e(e, t, n, r, i, a = !1) {
	let o = e.trim();
	if (!ce(o)) return null;
	let s = L("text", {
		class: a ? void 0 : "kc-circled-jamo",
		x: t,
		y: n,
		"text-anchor": "middle",
		"dominant-baseline": "central",
		"font-size": r,
		"font-family": i.hangulSerifFont,
		fill: i.ink
	}, o);
	return a ? L("g", { class: "kc-circled-jamo" }, L("circle", {
		cx: t,
		cy: n,
		r: r * .48,
		fill: i.paper,
		stroke: "none"
	}), s) : s;
}
function ve(e, t, n) {
	return Math.max(q(e, n), q(t, n)) + 4;
}
function ye(e) {
	let t = e.size ?? e.theme.fontSize.tick, n = e.termSize ?? t * .88, r = ve(e.num, e.den, n), i = e.sign ? q(e.sign, t) + 2 : 0, a = e.suffix ? q(e.suffix, t) + 3 : 0, o = i + r + a, s = e.anchor === "end" ? e.x - o : e.anchor === "middle" ? e.x - o / 2 : e.x, c = s + i, l = c + r / 2, u = [];
	e.sign && u.push(Y(e.sign, {
		x: s,
		y: e.y,
		anchor: "start",
		size: t,
		theme: e.theme
	}));
	let d = Math.max(.85, n * .044);
	return u.push(Y(e.num, {
		x: l,
		y: e.y - n * .64,
		anchor: "middle",
		voice: e.voice,
		size: n,
		theme: e.theme
	}), L("line", {
		x1: c,
		y1: e.y,
		x2: c + r,
		y2: e.y,
		stroke: e.theme.ink,
		"stroke-width": d
	}), Y(e.den, {
		x: l,
		y: e.y + n * .66,
		anchor: "middle",
		voice: e.voice,
		size: n,
		theme: e.theme
	})), e.suffix && u.push(Y(e.suffix, {
		x: c + r + 2.5,
		y: e.y,
		anchor: "start",
		size: t,
		theme: e.theme
	})), L("g", { class: "kc-math-fraction" }, u);
}
function be(e) {
	if (e.includes("\n")) return e.split("\n").filter((e) => e.length > 0);
	let t = [], n = /\([^)]+\)|[^\s]/g, r;
	for (; (r = n.exec(e)) !== null;) t.push(r[0]);
	return t;
}
function xe(e, t) {
	let n = t.size ?? t.theme.fontSize.axisLabel, r = be(e), i = t.lineHeight ?? n * 1.18, a = (r.length - 1) * i, o = t.cy - a / 2;
	return L("g", { class: "kc-axis-title-vertical" }, r.map((e, r) => Y(e, {
		x: t.x,
		y: o + r * i,
		anchor: "middle",
		baseline: "central",
		size: n,
		fill: t.fill ?? t.theme.ink,
		voice: t.voice,
		theme: t.theme
	})));
}
function X(e, t) {
	let n = be(e), r = t;
	for (let e of n) r = Math.max(r, q(e, t));
	return r;
}
function Se(e) {
	let t = e.trim();
	if (t.length > 4 && t.startsWith("$$") && t.endsWith("$$")) {
		let e = t.slice(2, -2).trim();
		return e ? {
			tex: e,
			display: !0
		} : null;
	}
	if (t.length > 2 && t.startsWith("$") && t.endsWith("$")) {
		let e = t.slice(1, -1).trim();
		return !e || /(?:^|[^\\])\$/.test(e) ? null : {
			tex: e,
			display: !1
		};
	}
	return null;
}
var Ce = {
	alpha: "*α*",
	beta: "*β*",
	gamma: "*γ*",
	delta: "*δ*",
	epsilon: "*ε*",
	varepsilon: "*ε*",
	theta: "*θ*",
	lambda: "*λ*",
	mu: "*μ*",
	nu: "*ν*",
	pi: "*π*",
	rho: "*ρ*",
	sigma: "*σ*",
	tau: "*τ*",
	phi: "*φ*",
	chi: "*χ*",
	psi: "*ψ*",
	omega: "*ω*",
	Gamma: "Γ",
	Delta: "Δ",
	Theta: "Θ",
	Lambda: "Λ",
	Pi: "Π",
	Sigma: "Σ",
	Phi: "Φ",
	Psi: "Ψ",
	Omega: "Ω",
	times: "×",
	cdot: "·",
	pm: "±",
	mp: "∓",
	circ: "°",
	deg: "°",
	mid: "∣",
	vert: "∣",
	lvert: "∣",
	rvert: "∣",
	ast: "∗",
	star: "∗",
	leq: "≤",
	le: "≤",
	geq: "≥",
	ge: "≥",
	neq: "≠",
	ne: "≠",
	approx: "≈",
	infty: "∞",
	to: "→",
	rightarrow: "→",
	leftarrow: "←",
	",": " ",
	";": " ",
	":": " ",
	" ": " ",
	"!": ""
};
function we(e, t) {
	let n = t;
	for (; n < e.length && e[n] === " ";) n++;
	if (e[n] !== "{") return null;
	let r = 0, i = n + 1;
	for (; n < e.length; n++) if (e[n] === "\\" && n + 1 < e.length) n++;
	else if (e[n] === "{") r++;
	else if (e[n] === "}" && (r--, r === 0)) return {
		content: e.slice(i, n),
		end: n + 1
	};
	return null;
}
function Te(e, t) {
	let n = t;
	for (; n < e.length && e[n] === " ";) n++;
	if (n >= e.length) return null;
	if (e[n] === "{") return we(e, n);
	if (e[n] === "\\") {
		let t = n + 1;
		for (; t < e.length && /[A-Za-z]/.test(e[t]);) t++;
		return t === n + 1 && t < e.length && t++, {
			content: e.slice(n, t),
			end: t
		};
	}
	return {
		content: e[n],
		end: n + 1
	};
}
function Ee(e) {
	let t = "", n = 0;
	for (; n < e.length;) {
		let r = e[n];
		if (r === "\\") {
			let r = n + 1;
			if (r < e.length && /[A-Za-z]/.test(e[r])) for (; r < e.length && /[A-Za-z]/.test(e[r]);) r++;
			else r < e.length && r++;
			let i = e.slice(n + 1, r);
			if (i === "text" || i === "mathrm" || i === "operatorname") {
				let i = we(e, r);
				if (i) {
					t += i.content, n = i.end;
					continue;
				}
			} else if (i === "mathit") {
				let i = we(e, r);
				if (i) {
					t += `*${i.content}*`, n = i.end;
					continue;
				}
			} else if (i === "left" || i === "right") {
				n = r;
				continue;
			} else if (i in Ce) {
				t += Ce[i], n = r;
				continue;
			} else if (i === "|" || i === "{" || i === "}" || i === "%") {
				t += i === "|" ? "‖" : i, n = r;
				continue;
			}
			n = r;
		} else {
			if (r === "_" || r === "^") {
				let i = Te(e, n + 1);
				if (i) {
					let e = i.content.replace(/\\text\{([^}]*)\}|\\mathrm\{([^}]*)\}/g, (e, t, n) => t ?? n ?? "").replace(/\\ast|\\star|\*/g, "∗").replace(/-/g, "−").trim();
					t += e.length === 1 && /[A-Za-z0-9+-]/.test(e) ? `${r}${e}` : `${r}{${e}}`, n = i.end;
					continue;
				}
			}
			if (r === "{") {
				let r = we(e, n);
				if (r) {
					t += Ee(r.content), n = r.end;
					continue;
				}
			}
			if (r === "-") t += "−", n++;
			else if (r === "|") t += "∣", n++;
			else if (/[A-Za-z]/.test(r)) {
				let r = n;
				for (; r < e.length && /[A-Za-z]/.test(e[r]);) r++;
				t += `*${e.slice(n, r)}*`, n = r;
			} else t += r, n++;
		}
	}
	return t;
}
function De(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "{") t++;
		else if (r === "}") t = Math.max(0, t - 1);
		else if (r === "\\" && t === 0) {
			let t = /^\\(?:d|t)?frac\b/.exec(e.slice(n));
			if (!t) continue;
			let r = Te(e, n + t[0].length);
			if (!r) continue;
			let i = Te(e, r.end);
			if (!i) continue;
			return {
				prefix: e.slice(0, n).trim(),
				num: r.content.trim(),
				den: i.content.trim(),
				suffix: e.slice(i.end).trim()
			};
		}
	}
	return null;
}
function Oe(e, t) {
	let n = De(e);
	if (n) {
		let e = t.display ? t.fontSize : t.fontSize * .88, r = Ee(n.num), i = Ee(n.den), a = Math.max(q(r, e), q(i, e)) + 4, o = n.prefix ? Ee(n.prefix) : "", s = n.suffix ? Ee(n.suffix) : "", c = o ? q(o, t.fontSize) + 2 : 0, l = s ? q(s, t.fontSize) + 3 : 0, u = e * 2.4;
		return {
			width: c + a + l,
			height: u,
			baseline: e * 1.15
		};
	}
	let r = Ee(e);
	return {
		width: Math.max(t.fontSize * .6, q(r, t.fontSize)),
		height: t.fontSize * 1.15,
		baseline: t.fontSize * .575
	};
}
function ke(e, t) {
	let n = De(e);
	if (n) {
		let r = t.display ? t.fontSize : t.fontSize * .88, i = Ee(n.num), a = Ee(n.den), o = n.prefix ? Ee(n.prefix) : void 0, s = n.suffix ? Ee(n.suffix) : void 0, { width: c, height: l, baseline: u } = Oe(e, t);
		return {
			node: ye({
				sign: o,
				num: i,
				den: a,
				suffix: s,
				size: t.fontSize,
				termSize: r,
				voice: t.voice,
				theme: t.theme,
				x: c / 2,
				y: u,
				anchor: "middle"
			}),
			width: c,
			height: l,
			baseline: u
		};
	}
	let r = Ee(e), { width: i, height: a, baseline: o } = Oe(e, t);
	return {
		node: L("g", { class: "kc-math" }, Y(r, {
			x: i / 2,
			y: o,
			anchor: "middle",
			baseline: "central",
			size: t.fontSize,
			fill: t.color,
			voice: t.voice,
			theme: t.theme
		})),
		width: i,
		height: a,
		baseline: o
	};
}
function Ae(e, t) {
	let n = t.theme.mathRenderer?.(e, t);
	if (n) {
		let e = n.baseline ?? n.height / 2;
		return {
			node: n.node ?? L("g", { class: "kc-math-custom" }, M(n.svg ?? "")),
			width: n.width,
			height: n.height,
			baseline: e
		};
	}
	return ke(e, t);
}
function je(e, t) {
	let { size: n } = t, r = t.lineHeight ?? n, i = t.wordGap ?? n * .38, a = t.parenStyle ?? "arc", o = [], s = [], c = 0, l = n, u = (e, t) => {
		let n = e.trim().split(/\s+/u).filter(Boolean);
		for (let e = 0; e < n.length; e++) {
			o.length > 0 && (e > 0 || t) && (c += i);
			for (let t of n[e]) o.push({
				text: t,
				cy: c + r / 2
			}), c += r;
		}
	}, d = /\([^)]+\)/g, f = 0, p;
	for (; (p = d.exec(e)) !== null;) {
		if (p.index > f) {
			let t = e.slice(f, p.index);
			u(t, o.length > 0 && /^\s/.test(t));
		}
		let t = p[0], d = p.index > f && /\s$/.test(e.slice(f, p.index));
		if (a === "inline") o.length > 0 && d && (c += i), o.push({
			text: t,
			cy: c + r / 2
		}), c += r, l = Math.max(l, q(t, n));
		else {
			let e = t.slice(1, -1).trim();
			if (e.length > 0) {
				let t = n * .26, r = c;
				c += t, u(e, !1), c += t, s.push({
					top: r,
					bottom: c,
					cap: t
				});
			}
		}
		f = p.index + t.length;
	}
	if (f < e.length) {
		let t = e.slice(f);
		u(t, o.length > 0 && /^\s/.test(t));
	}
	return {
		rows: o,
		arcs: s,
		width: l,
		height: c
	};
}
function Me(e, t, n, r) {
	let i = Se(e);
	if (i) {
		let e = Ae(i.tex, {
			fontSize: t,
			color: r.ink,
			display: !0,
			voice: n,
			theme: r
		});
		return {
			width: e.width,
			height: e.height,
			draw: (t, n) => L("g", { transform: `translate(${P(t - e.width / 2)}, ${P(n)})` }, e.node)
		};
	}
	return {
		width: q(e, t),
		height: t,
		draw: (i, a) => Y(e, {
			x: i,
			y: a + t / 2,
			anchor: "middle",
			baseline: "central",
			size: t,
			voice: n,
			theme: r
		})
	};
}
function Ne(e, t, n) {
	if (!e) return null;
	let r = e.labelLayout, i = r?.fontSize ?? n.fontSize.axisLabel, a = n.fontSize.unit, o = e.labelVoice, s = {
		axis: e,
		side: t,
		fontSize: i,
		unitFontSize: a,
		voice: o,
		theme: n
	}, c = r?.render ?? n.axisTitleRenderer;
	if (c) {
		let e = c(s);
		if (e) return e;
	}
	if (!r && !(e.label && Se(e.label))) return null;
	let l = [], u = [], d = 0, f = 0, p = r?.math, m = !p && e.label ? Se(e.label) : null, h = r?.orientation ?? (p || m ? "horizontal" : r?.columns?.length ? "vertical" : e.verticalStack === !1 ? "horizontal" : "vertical");
	if (p) {
		let e = Ae(p, {
			fontSize: i,
			color: n.ink,
			display: !0,
			voice: o,
			theme: n
		});
		d = e.width, f = e.height, u.push({
			x: -d / 2,
			y: 0,
			w: d,
			h: f
		}), l.push((t, n) => [L("g", { transform: `translate(${P(t - d / 2)}, ${P(n)})` }, e.node)]);
	} else if (h === "vertical") {
		let t = (r?.columns ?? (e.label ? e.label.split("	") : [])).map((e) => je(e, {
			size: i,
			lineHeight: r?.lineHeight,
			wordGap: r?.wordGap,
			parenStyle: r?.parenStyle
		})).filter((e) => e.rows.length > 0);
		if (t.length > 0) {
			let e = r?.columnGap ?? i * 1.2, a = [0];
			for (let n = 1; n < t.length; n++) {
				let r = (t[n - 1].width + t[n].width) / 2 + i * .2;
				a.push(a[n - 1] + Math.max(e, r));
			}
			let s = a[0] - t[0].width / 2, c = a[t.length - 1] + t[t.length - 1].width / 2, p = (s + c) / 2;
			d = c - s, f = Math.max(...t.map((e) => e.height)), t.forEach((e, t) => {
				let n = a[t] - p;
				u.push({
					x: n - e.width / 2,
					y: 0,
					w: e.width,
					h: e.height
				});
			}), l.push((e, r) => {
				let s = [];
				return t.forEach((t, c) => {
					let l = e + (a[c] - p);
					for (let e of t.rows) s.push(Y(e.text, {
						x: l,
						y: r + e.cy,
						anchor: "middle",
						baseline: "central",
						size: i,
						voice: o,
						theme: n
					}));
					let u = i * .46;
					for (let e of t.arcs) s.push(L("path", {
						d: `M ${P(l - u)} ${P(r + e.top + e.cap)} Q ${P(l)} ${P(r + e.top - e.cap / 2)} ${P(l + u)} ${P(r + e.top + e.cap)} M ${P(l - u)} ${P(r + e.bottom - e.cap)} Q ${P(l)} ${P(r + e.bottom + e.cap / 2)} ${P(l + u)} ${P(r + e.bottom - e.cap)}`,
						fill: "none",
						stroke: n.ink,
						"stroke-width": Math.max(.85, i * .048),
						"stroke-linecap": "round"
					}));
				}), s;
			});
		}
	} else if (e.label) {
		let t = (m ? [e.label] : e.label.split("\n")).map((e) => Me(e, i, o, n)), a = Math.max(0, (r?.lineHeight ?? i * 1.15) - i), s = [], c = 0;
		for (let e of t) s.length > 0 && (c += a), s.push({
			item: e,
			y: c
		}), u.push({
			x: -e.width / 2,
			y: c,
			w: e.width,
			h: e.height
		}), d = Math.max(d, e.width), c += e.height;
		f = c, l.push((e, t) => s.map(({ item: n, y: r }) => n.draw(e, t + r)));
	}
	if (e.unit) {
		let t = Me(e.unit, a, o, n), s = r?.unitGap ?? i * .15, c = f > 0 ? f + s : 0;
		u.push({
			x: -t.width / 2,
			y: c,
			w: t.width,
			h: t.height
		}), d = Math.max(d, t.width), f = c + t.height, l.push((e, n) => [t.draw(e, n + c)]);
	}
	if (!l.length) return null;
	let g = p || m ? "kc-axis-title-math" : `kc-axis-title-${h}`;
	return {
		width: d,
		height: f,
		boxes: u,
		render: (e, t) => L("g", { class: g }, l.flatMap((n) => n(e, t)))
	};
}
function Pe(e, t) {
	if (!e?.length) return [];
	let n = [], { plotX: r, plotY: i, plotW: a, plotH: o, xToPx: s, yToPx: c, theme: l, defs: u } = t;
	for (let d of e) if (d.kind === "xband") {
		let e = s(d.from), t = s(d.to);
		if (e === void 0 || t === void 0) continue;
		let r = Math.min(e, t), a = Math.abs(t - e);
		n.push(L("rect", {
			x: r,
			y: i,
			width: a,
			height: o,
			fill: ee(d.fill ?? "solid-light", u, l),
			opacity: d.opacity ?? .55
		})), d.label && n.push(Y(d.label, {
			x: r + a / 2,
			y: i + 12,
			anchor: "middle",
			size: l.fontSize.dataLabel - 1,
			theme: l
		}));
	} else if (d.kind === "yband") {
		let e = c(d.from), t = c(d.to);
		if (e === void 0 || t === void 0) continue;
		let i = Math.min(e, t), o = Math.abs(t - e);
		n.push(L("rect", {
			x: r,
			y: i,
			width: a,
			height: o,
			fill: ee(d.fill ?? "solid-light", u, l),
			opacity: d.opacity ?? .55
		})), d.label && n.push(Y(d.label, {
			x: r + a - 6,
			y: i + o / 2,
			anchor: "end",
			size: l.fontSize.dataLabel - 1,
			theme: l
		}));
	} else if (d.kind === "dropline") {
		let e = s(d.x), u = c(d.y, d.axis);
		if (e === void 0 || u === void 0) continue;
		let f = F(e), p = F(u), m = d.toX !== !1, h = d.toY !== !1, g = d.axis === "y2" ? r + a : t.yAxisX ?? r;
		if (h && n.push(L("line", {
			x1: g,
			y1: p,
			x2: f,
			y2: p,
			stroke: l.ink,
			"stroke-width": l.stroke.dropLine,
			"stroke-dasharray": l.gridDash
		})), m) {
			let e = F(t.xAxisY ?? i + o);
			n.push(L("line", {
				x1: f,
				y1: p,
				x2: f,
				y2: e,
				stroke: l.ink,
				"stroke-width": l.stroke.dropLine,
				"stroke-dasharray": l.gridDash
			}));
		}
	} else if (d.kind === "span" && d.guides) {
		if (d.orientation === "vertical") {
			let e = c(Number(d.from)), i = c(Number(d.to));
			if (e === void 0 || i === void 0) continue;
			let o = d.x === void 0 ? d.position === "left" ? r + (d.offset ?? -14) : r + a + (d.offset ?? 14) : (s(d.x) ?? r + a) + (d.offset ?? 0), u = d.guideToX === void 0 ? t.yAxisX ?? r : s(d.guideToX) ?? t.yAxisX ?? r;
			for (let t of [e, i]) n.push(L("line", {
				x1: F(u),
				y1: F(t),
				x2: F(o),
				y2: F(t),
				stroke: l.ink,
				"stroke-width": l.stroke.dropLine,
				"stroke-dasharray": l.gridDash
			}));
			continue;
		}
		let e = s(d.from), u = s(d.to);
		if (e === void 0 || u === void 0) continue;
		let f = d.y === void 0 ? d.position === "bottom" ? i + o + (d.offset ?? 16) : i + (d.offset ?? -12) : (c(d.y) ?? i) + (d.offset ?? 0), p = d.guideToY === void 0 ? t.xAxisY ?? i + o : c(d.guideToY) ?? t.xAxisY ?? i + o;
		for (let t of [e, u]) n.push(L("line", {
			x1: F(t),
			y1: F(f),
			x2: F(t),
			y2: F(p),
			stroke: l.ink,
			"stroke-width": l.stroke.dropLine,
			"stroke-dasharray": l.gridDash
		}));
	} else if (d.kind === "event" && d.guide) {
		let e = s(d.x);
		if (e === void 0) continue;
		let r = d.position === "top", a = r ? i : t.xAxisY ?? i + o, u = d.guideToY === void 0 ? r ? i + o : i : c(d.guideToY) ?? (r ? i + o : i);
		n.push(L("line", {
			x1: F(e),
			y1: F(a),
			x2: F(e),
			y2: F(u),
			stroke: l.ink,
			"stroke-width": l.stroke.dropLine,
			"stroke-dasharray": l.gridDash
		}));
	}
	return n;
}
function Fe(e, t) {
	if (!e?.length) return [];
	let n = [], { plotX: r, plotY: i, plotW: a, plotH: o, xToPx: s, yToPx: c, theme: l } = t, u = i + o, d = r + a;
	for (let a of e) if (a.kind === "hline") {
		let e = c(Number(a.value), a.axis);
		if (e === void 0) continue;
		let t = F(e);
		n.push(L("line", {
			x1: r,
			y1: t,
			x2: d,
			y2: t,
			stroke: l.ink,
			"stroke-width": l.stroke.dropLine,
			"stroke-dasharray": U(a.lineStyle ?? "dashed")
		})), a.label && n.push(Y(a.label, {
			x: d - 4,
			y: t - 7,
			anchor: "end",
			size: l.fontSize.dataLabel - 1,
			theme: l,
			halo: !0
		}));
	} else if (a.kind === "vline") {
		let e = s(a.value);
		if (e === void 0) continue;
		let t = F(e);
		n.push(L("line", {
			x1: t,
			y1: i,
			x2: t,
			y2: u,
			stroke: l.ink,
			"stroke-width": l.stroke.dropLine,
			"stroke-dasharray": U(a.lineStyle ?? "dashed")
		})), a.label && n.push(Y(a.label, {
			x: t + 4,
			y: i + 10,
			anchor: "start",
			size: l.fontSize.dataLabel - 1,
			theme: l,
			halo: !0
		}));
	} else if (a.kind === "dropline") {
		let e = s(a.x), i = c(a.y, a.axis);
		if (e === void 0 || i === void 0) continue;
		let o = a.toX !== !1, f = a.toY !== !1, p = t.xAxisY ?? u;
		if (f && a.yLabel) {
			let e = a.yLabelSide ? a.yLabelSide === "right" : a.axis === "y2";
			n.push(Y(a.yLabel, {
				x: e ? d + 6 : r - 6,
				y: i,
				anchor: e ? "start" : "end",
				size: l.fontSize.tick,
				voice: a.voice,
				theme: l
			}));
		}
		if (o && a.xLabel) {
			let r = a.xLabelSide === "top";
			n.push(Y(a.xLabel, {
				x: e,
				y: r ? p - 12 : p + 13,
				anchor: "middle",
				size: l.fontSize.tick,
				voice: a.voice,
				theme: l,
				halo: t.xAxisY !== void 0
			}));
		}
		if (a.dot && n.push(L("circle", {
			cx: e,
			cy: i,
			r: a.dotRadius ?? 3.2,
			fill: l.ink
		})), a.label) {
			let [t, r] = a.labelOffset ?? [14, -18], o = e + t, s = i + r;
			if (a.leader) {
				let c = Math.hypot(t, r) || 1, u = a.dot ? 4.5 : 2;
				c > u + 8 && n.push(L("line", {
					x1: e + t / c * u,
					y1: i + r / c * u,
					x2: o - t / c * 8,
					y2: s - r / c * 8,
					stroke: l.ink,
					"stroke-width": l.stroke.leader
				}));
			}
			n.push(Y(a.label, {
				x: o,
				y: s,
				anchor: t > 4 ? "start" : t < -4 ? "end" : "middle",
				size: l.fontSize.dataLabel,
				theme: l,
				halo: !0
			}));
		}
	} else if (a.kind === "callout") {
		let e = s(a.x), t = c(a.y);
		if (e === void 0 || t === void 0) continue;
		let r = a.dx ?? 0, i = a.dy ?? -12, o = e + r, u = t + i;
		if (a.leader && (r !== 0 || i !== 0)) {
			let a = Math.hypot(r, i) || 1;
			n.push(L("line", {
				x1: e + r / a * 2,
				y1: t + i / a * 2,
				x2: o - r / a * 8,
				y2: u - i / a * 8,
				stroke: l.ink,
				"stroke-width": l.stroke.leader
			}));
		}
		let d = _e(a.text, o, u, l.fontSize.dataLabel, l, !0);
		if (d) n.push(d);
		else {
			let e = a.text.split("\n"), t = l.fontSize.dataLabel * 1.18, i = u - (e.length - 1) * t / 2, s = e.map((e, n) => Y(e, {
				x: o,
				y: i + n * t,
				anchor: a.anchor ?? (r > 4 ? "start" : r < -4 ? "end" : "middle"),
				size: l.fontSize.dataLabel,
				voice: a.voice,
				theme: l,
				halo: !0
			}));
			a.rotate ? n.push(L("g", { transform: `rotate(${a.rotate}, ${o}, ${u})` }, s)) : n.push(...s);
		}
	} else if (a.kind === "arrow") {
		let e = s(a.x1), r = c(a.y1), i = s(a.x2), o = c(a.y2);
		if (e === void 0 || r === void 0 || i === void 0 || o === void 0) continue;
		let u = a.color ?? l.ink, d = ne(t.defs, {
			...l,
			ink: u
		}, u === l.ink ? "arrow" : `arrow-${u.replace(/[^a-zA-Z0-9]/g, "")}`), f = Math.hypot(i - e, o - r) || 1, p = a.startDot ? 4 : 0, m = a.endDot ? 4.5 : 0, h = (i - e) / f, g = (o - r) / f;
		if (n.push(L("line", {
			x1: e + h * p,
			y1: r + g * p,
			x2: i - h * m,
			y2: o - g * m,
			stroke: u,
			"stroke-width": a.strokeWidth ?? 1.4,
			"marker-end": `url(#${d})`
		})), a.startDot && n.push(L("circle", {
			cx: e,
			cy: r,
			r: 3.1,
			fill: l.ink
		})), a.endDot && n.push(L("circle", {
			cx: i,
			cy: o,
			r: 3.1,
			fill: l.ink
		})), a.startLabel) {
			let [t, i] = a.startLabelOffset ?? [-10, 0];
			n.push(Y(a.startLabel, {
				x: e + t,
				y: r + i,
				anchor: t < -3 ? "end" : t > 3 ? "start" : "middle",
				size: l.fontSize.dataLabel,
				voice: a.voice,
				theme: l,
				halo: !0
			}));
		}
		if (a.endLabel) {
			let [e, t] = a.endLabelOffset ?? [10, 0];
			n.push(Y(a.endLabel, {
				x: i + e,
				y: o + t,
				anchor: e < -3 ? "end" : e > 3 ? "start" : "middle",
				size: l.fontSize.dataLabel,
				voice: a.voice,
				theme: l,
				halo: !0
			}));
		}
		if (a.label) {
			let [t, s] = a.labelOffset ?? [0, -12];
			n.push(Y(a.label, {
				x: (e + i) / 2 + t,
				y: (r + o) / 2 + s,
				anchor: "middle",
				size: l.fontSize.dataLabel - .5,
				voice: a.voice ?? "gothic",
				theme: l,
				halo: !0
			}));
		}
	} else if (a.kind === "span") {
		let e = a.arrows ?? "both", o = ne(t.defs, l, "span-arrow-end", .72), f = ie(t.defs, l, "span-arrow-start", .72), p = l.stroke.tick * 1.1;
		if (a.orientation === "vertical") {
			let t = c(Number(a.from)), i = c(Number(a.to));
			if (t === void 0 || i === void 0) continue;
			let u = Math.min(t, i), m = Math.max(t, i), h = F(a.x === void 0 ? a.position === "left" ? r + (a.offset ?? -14) : d + (a.offset ?? 14) : (s(a.x) ?? d) + (a.offset ?? 0));
			if (a.endCaps) for (let e of [u, m]) n.push(L("line", {
				x1: h - 5,
				y1: F(e),
				x2: h + 5,
				y2: F(e),
				stroke: l.ink,
				"stroke-width": p
			}));
			if (n.push(L("line", {
				x1: h,
				y1: u + +(e === "both"),
				x2: h,
				y2: m - +(e === "both"),
				stroke: l.ink,
				"stroke-width": p,
				"marker-start": e === "both" ? `url(#${f})` : void 0,
				"marker-end": e === "both" ? `url(#${o})` : void 0
			})), a.label) {
				let e = a.labelPosition ?? "right", t = e === "left" ? h - 6 : e === "middle" ? h : h + 6;
				n.push(Y(a.label, {
					x: t,
					y: (u + m) / 2,
					anchor: e === "left" ? "end" : e === "middle" ? "middle" : "start",
					size: l.fontSize.dataLabel - .5,
					voice: a.voice,
					theme: l,
					halo: e === "middle"
				}));
			}
			continue;
		}
		let m = s(a.from), h = s(a.to);
		if (m === void 0 || h === void 0) continue;
		let g = Math.min(m, h), _ = Math.max(m, h), v = F(a.y === void 0 ? a.position === "bottom" ? u + (a.offset ?? 16) : i + (a.offset ?? -12) : (c(a.y) ?? i) + (a.offset ?? 0));
		if (a.endCaps) for (let e of [g, _]) n.push(L("line", {
			x1: F(e),
			y1: v - 5,
			x2: F(e),
			y2: v + 5,
			stroke: l.ink,
			"stroke-width": p
		}));
		if (e === "inward" ? n.push(L("line", {
			x1: g - 12,
			y1: v,
			x2: g - 1,
			y2: v,
			stroke: l.ink,
			"stroke-width": p,
			"marker-end": `url(#${o})`
		}), L("line", {
			x1: _ + 12,
			y1: v,
			x2: _ + 1,
			y2: v,
			stroke: l.ink,
			"stroke-width": p,
			"marker-end": `url(#${o})`
		})) : n.push(L("line", {
			x1: g + +(e === "both"),
			y1: v,
			x2: _ - +(e === "both"),
			y2: v,
			stroke: l.ink,
			"stroke-width": p,
			"marker-start": e === "both" ? `url(#${f})` : void 0,
			"marker-end": e === "both" ? `url(#${o})` : void 0
		})), a.label) {
			let e = a.labelPosition ?? "above", t = e === "below" ? v + l.fontSize.dataLabel * .75 : e === "middle" ? v : v - l.fontSize.dataLabel * .65;
			n.push(Y(a.label, {
				x: (g + _) / 2,
				y: t,
				anchor: "middle",
				size: l.fontSize.dataLabel - .5,
				voice: a.voice,
				theme: l,
				halo: e === "middle"
			}));
		}
	} else if (a.kind === "event") {
		let e = s(a.x);
		if (e === void 0) continue;
		let r = a.position === "top", o = ne(t.defs, l, "event-arrow", .75), c = a.offset ?? 0, d = r ? i - c : (t.xAxisY ?? u) + c, f = r ? d - 14 - 2 : d + 14 + 2, p = r ? d - 1.5 : d + 1.5;
		if (n.push(L("line", {
			x1: F(e),
			y1: F(f),
			x2: F(e),
			y2: F(p),
			stroke: l.ink,
			"stroke-width": l.stroke.axis * .9,
			"marker-end": `url(#${o})`
		})), a.label) {
			let t = a.label.split("\n"), i = l.fontSize.tick - .5, o = i * 1.15;
			t.forEach((s, c) => {
				let u = r ? f - 6 - (t.length - 1 - c) * o : f + 9 + c * o;
				n.push(Y(s, {
					x: e,
					y: u,
					anchor: "middle",
					size: i,
					voice: a.voice,
					theme: l
				}));
			});
		}
	}
	return n;
}
function Ie(e) {
	return e === "box" ? {
		top: !0,
		right: !0,
		bottom: !0,
		left: !0
	} : e === "u" ? {
		top: !1,
		right: !0,
		bottom: !0,
		left: !0
	} : typeof e == "object" && e ? {
		top: !!e.top,
		right: !!e.right,
		bottom: !!e.bottom,
		left: !!e.left
	} : null;
}
function Le(e, t, n = 5) {
	return t?.ticks === void 0 ? (t?.step ? (() => {
		let [n, r] = e.domain, i = Math.min(n, r), a = Math.max(n, r), o = t.step, s = [], c = Math.ceil(i / o - 1e-9) * o;
		for (let e = c, t = 0; e <= a + o * 1e-9 && t < 200; e += o, t++) {
			let t = Number((Math.round(e / o) * o).toPrecision(12));
			s.push(Object.is(t, -0) ? 0 : t);
		}
		return n <= r ? s : s.reverse();
	})() : e.ticks(n)).map((e) => ({
		value: e,
		label: W(e, t?.decimals)
	})) : t.ticks.map((e) => typeof e == "number" ? {
		value: e,
		label: W(e, t.decimals)
	} : {
		value: e.value,
		label: e.label
	});
}
function Re(e, t) {
	return e.map((e) => typeof e == "number" ? {
		value: e,
		label: W(e, t)
	} : e);
}
function ze(e, t) {
	let n = e.title ? t.fontSize.title + 12 : 0, r = e.footnotes ? [...e.footnotes] : [], i = 0;
	return e.caption && (i += t.fontSize.caption + 10), r.length > 0 && (i += r.length * (t.fontSize.footnote + 5) + 6), (e.source || e.leftNote) && r.length === 0 && (i += t.fontSize.footnote + 8), {
		topTitleH: n,
		bottomFooterH: i,
		footnoteLines: r
	};
}
function Be(e, t) {
	let n = Se(e);
	return n ? Ae(n.tex, {
		fontSize: t.fontSize.tick,
		color: t.ink,
		display: n.display,
		theme: t
	}).width : q(e, t.fontSize.tick);
}
function Ve(e, t, n, r, i) {
	let a = Se(e);
	if (a) {
		let e = Ae(a.tex, {
			fontSize: i.fontSize.tick,
			color: i.ink,
			display: a.display,
			theme: i
		});
		return L("g", {
			class: "kc-tick-math",
			transform: `translate(${P(r === "end" ? t - e.width : r === "middle" ? t - e.width / 2 : t)}, ${P(n - e.baseline)})`
		}, e.node);
	}
	return Y(e, {
		x: t,
		y: n,
		anchor: r,
		baseline: "central",
		size: i.fontSize.tick,
		theme: i
	});
}
function He(e, t, n) {
	let r = 0;
	if (!t?.hideLabels) for (let t of e) r = Math.max(r, Be(t.label, n));
	let i = Ne(t, "left", n);
	if (i) {
		let e = t?.labelLayout?.fontSize ?? n.fontSize.axisLabel, a = t?.labelLayout?.gap ?? e * .28, o = r ? r + (t?.tickDir === "out" ? 8.5 : 6) : 0;
		return Math.ceil(Math.max(18, i.width + a + o));
	}
	let a = r > 0 ? r + 10 : 6, o = t?.label ? t.verticalStack === !1 ? Math.max(...t.label.split("\n").map((e) => q(e, n.fontSize.axisLabel))) + 10 : X(t.label, n.fontSize.axisLabel) + 12 : 0, s = t?.unit ? q(t.unit, n.fontSize.unit) + 6 : 0, c = t?.label && t.verticalStack === !1 ? Math.max(a, o, s) : Math.max(a + o, s);
	return Math.ceil(Math.max(18, c));
}
function Ue(e) {
	let { scale: t, ticks: n, axis: r, side: i, plot: a, frame: o, theme: s, defs: c } = e, l = i === "right", u = e.axisXOverride ?? (l ? a.x + a.w : a.x), d = e.gridRange ? e.gridRange[0] : a.x, f = e.gridRange ? e.gridRange[1] : a.x + a.w, p = r?.tickDir ?? "in", m = p === "none" ? 0 : p === "cross" ? 4.2 : 3.5, h = p === "none" ? 0 : p === "cross" ? 3.2 : 2.2, g = (l ? -1 : 1) * (p === "out" ? -1 : 1), _ = Ie(o), v = _ ? _.top : !1, y = _ ? _.bottom : o === "axes" && e.xAxisY === void 0, b = [], x = [];
	for (let i of n) {
		let n = t(i.value);
		if (!Number.isFinite(n) || n < a.y - 1 || n > a.y + a.h + 1) continue;
		let o = F(n), c = v && Math.abs(n - a.y) < 1 || y && Math.abs(n - (a.y + a.h)) < 1 || e.xAxisY !== void 0 && Math.abs(n - e.xAxisY) < 1;
		r?.grid && !c && b.push(L("line", {
			x1: d,
			y1: o,
			x2: f,
			y2: o,
			stroke: s.grid,
			"stroke-width": s.stroke.grid,
			"stroke-dasharray": s.gridDash === "none" ? void 0 : s.gridDash
		})), m > 0 && x.push(L("line", {
			x1: p === "cross" ? F(u) - m : F(u),
			y1: o,
			x2: p === "cross" ? F(u) + m : F(u) + g * m,
			y2: o,
			stroke: s.ink,
			"stroke-width": s.stroke.tick
		})), !r?.hideLabels && !(r?.hideZero && i.value === 0) && x.push(Ve(i.label, l ? u + (p === "out" ? m + 5 : 6) : u - (p === "out" ? m + 5 : 6), n, l ? "start" : "end", s));
	}
	if (r?.minorSubdivisions && r.minorSubdivisions > 1) {
		let e = A(n.map((e) => e.value), r.minorSubdivisions);
		for (let n of e) {
			let e = t(n);
			!Number.isFinite(e) || e < a.y || e > a.y + a.h || (r.minorGrid && b.push(L("line", {
				x1: d,
				y1: F(e),
				x2: f,
				y2: F(e),
				stroke: s.grid,
				"stroke-width": s.stroke.grid,
				"stroke-dasharray": s.gridDash === "none" ? void 0 : s.gridDash
			})), h > 0 && x.push(L("line", {
				x1: F(u),
				y1: F(e),
				x2: F(u) + g * h,
				y2: F(e),
				stroke: s.inkMuted,
				"stroke-width": s.stroke.tick * .8
			})));
		}
	}
	let S = o === "axes" && !l && r?.arrow !== !1, C = !!r?.reverse, w = S && !C ? a.y - 10 : a.y, T = S && C ? a.y + a.h + 10 : a.y + a.h;
	if (S) {
		let e = re(c, s), t = r?.arrowStart ? ie(c, s, "axis-arrow-start", s.axisArrowScale ?? 2) : null;
		x.push(L("line", {
			x1: F(u),
			y1: F(C ? a.y - (r?.arrowStart ? 10 : 0) : a.y + a.h + (r?.arrowStart ? 10 : 0)),
			x2: F(u),
			y2: F(C ? T : w),
			stroke: s.ink,
			"stroke-width": s.stroke.axis,
			"marker-start": t ? `url(#${t})` : void 0,
			"marker-end": `url(#${e})`
		}));
	}
	if (r?.axisBreak && !l) {
		let e = a.y + a.h - 12, t = F(u);
		x.push(L("rect", {
			x: t - 5,
			y: e - 4,
			width: 10,
			height: 8,
			fill: s.paper,
			stroke: "none"
		}), L("path", {
			d: `M ${t - 5.5} ${e - 1.5} Q ${t - 2.5} ${e - 4.5} ${t} ${e - 1.5} T ${t + 5.5} ${e - 1.5} M ${t - 5.5} ${e + 2.2} Q ${t - 2.5} ${e - .8} ${t} ${e + 2.2} T ${t + 5.5} ${e + 2.2}`,
			fill: "none",
			stroke: s.ink,
			"stroke-width": .9
		}));
	}
	let E = Ne(r, i, s);
	if (E && r) {
		let e = r.labelLayout, i = e?.fontSize ?? s.fontSize.axisLabel, o = e?.align ?? (e ? "top" : "center"), c = e?.anchorTo === "plot" ? a.y : S ? w : a.y - i / 2, [d, f] = e?.offset ?? [0, 0], h = (o === "center" ? a.y + (a.h - E.height) / 2 : o === "bottom" ? a.y + a.h - E.height : c) + f, g = e?.gap ?? i * .28, _ = E.width / 2 + g;
		if (!r.hideLabels) for (let e of n) {
			let n = t(e.value);
			if (!(r.hideZero && e.value === 0 || n < a.y - 1 || n > a.y + a.h + 1)) for (let t of E.boxes) {
				if (n + s.fontSize.tick / 2 < h + t.y || n - s.fontSize.tick / 2 > h + t.y + t.h) continue;
				let r = l ? -t.x : t.x + t.w, i = Be(e.label, s) + (p === "out" ? m + 5 : 6);
				_ = Math.max(_, r + g + i);
			}
		}
		return x.push(E.render(u + (l ? _ : -_) + d, h)), {
			grid: b,
			axis: x
		};
	}
	if (r?.unit) {
		let e = q(r.unit, s.fontSize.unit), t = !l && u - 2 - e < 2;
		x.push(Y(r.unit, {
			x: l ? u + 2 : t ? 4 : u - 2,
			y: a.y - Math.max(15, s.fontSize.unit * .95),
			anchor: l || t ? "start" : "end",
			baseline: "central",
			size: s.fontSize.unit,
			voice: r.labelVoice,
			theme: s
		}));
	}
	if (r?.label) {
		let e = r.hideLabels ? 0 : Math.max(0, ...n.map((e) => q(e.label, s.fontSize.tick))), t = X(r.label, s.fontSize.axisLabel), i = e + (p === "out" ? m + 9 : 11) + t / 2, o = l ? u + i : u - i;
		if (r.verticalStack !== !1) x.push(xe(r.label, {
			x: o,
			cy: a.y + a.h / 2,
			voice: r.labelVoice,
			theme: s
		}));
		else {
			let e = r.label.split("\n"), t = s.fontSize.axisLabel * 1.25, n = a.y - (r.unit ? 22 : 4), i = Math.max(...e.map((e) => q(e, s.fontSize.axisLabel))), o = l ? u + 8 + i / 2 : u - 8 - i / 2;
			e.forEach((e, i) => {
				x.push(Y(e, {
					x: o,
					y: n + i * t,
					anchor: "middle",
					size: s.fontSize.axisLabel,
					voice: r.labelVoice,
					theme: s
				}));
			});
		}
	}
	return {
		grid: b,
		axis: x
	};
}
function We(e) {
	let { scale: t, ticks: n, axis: r, plot: i, frame: a, theme: o, defs: s } = e, c = r?.position === "top", l = e.axisYOverride ?? (c ? i.y : i.y + i.h), u = e.gridRange ? e.gridRange[0] : i.y, d = e.gridRange ? e.gridRange[1] : i.y + i.h, f = r?.tickDir ?? "in", p = f === "none" ? 0 : f === "cross" ? 4.5 : 3.5, m = f === "none" ? 0 : f === "cross" ? 3.8 : 2.2, h = (c ? 1 : -1) * (f === "out" ? -1 : 1), g = Ie(a), _ = g ? g.left : a === "axes", v = g ? g.right : !1, y = [], b = [];
	for (let e of n) {
		let n = t(e.value);
		if (!Number.isFinite(n) || n < i.x - 1 || n > i.x + i.w + 1) continue;
		let a = F(n), s = _ && Math.abs(n - i.x) < 1 || v && Math.abs(n - (i.x + i.w)) < 1;
		r?.grid && !s && y.push(L("line", {
			x1: a,
			y1: u,
			x2: a,
			y2: d,
			stroke: o.grid,
			"stroke-width": o.stroke.grid,
			"stroke-dasharray": o.gridDash === "none" ? void 0 : o.gridDash
		})), p > 0 && b.push(L("line", {
			x1: a,
			y1: f === "cross" ? F(l) - p : F(l),
			x2: a,
			y2: f === "cross" ? F(l) + p : F(l) + h * p,
			stroke: o.ink,
			"stroke-width": o.stroke.tick
		}));
		let m = Math.max(f === "out" ? p + 10 : f === "cross" ? 15 : 13, o.fontSize.tick * (f === "cross" ? .8 : .72)), g = Math.max(f === "out" ? p + 8 : 11, o.fontSize.tick * .68);
		!r?.hideLabels && !(r?.hideZero && e.value === 0) && b.push(Ve(e.label, n, c ? l - g : l + m, "middle", o));
	}
	if (r?.minorSubdivisions && r.minorSubdivisions > 1 && m > 0) {
		let e = A(n.map((e) => e.value), r.minorSubdivisions);
		for (let n of e) {
			let e = t(n);
			!Number.isFinite(e) || e < i.x || e > i.x + i.w || b.push(L("line", {
				x1: F(e),
				y1: f === "cross" ? F(l) - m : F(l),
				x2: F(e),
				y2: f === "cross" ? F(l) + m : F(l) + h * m,
				stroke: o.inkMuted,
				"stroke-width": o.stroke.tick * .85
			}));
		}
	}
	if (a === "axes" && r?.arrow !== !1) {
		let e = re(s, o), t = r?.arrowStart ? ie(s, o, "axis-arrow-start", o.axisArrowScale ?? 2) : null;
		b.push(L("line", {
			x1: F(i.x - (r?.arrowStart ? 10 : 0)),
			y1: F(l),
			x2: F(i.x + i.w + 10),
			y2: F(l),
			stroke: o.ink,
			"stroke-width": o.stroke.axis,
			"marker-start": t ? `url(#${t})` : void 0,
			"marker-end": `url(#${e})`
		}));
	}
	if (r?.axisBreak && !c) {
		let e = i.x + 14, t = F(l);
		b.push(L("rect", {
			x: e - 4,
			y: t - 5,
			width: 8,
			height: 10,
			fill: o.paper,
			stroke: "none"
		}), L("path", {
			d: `M ${e - 1.8} ${t - 5.5} Q ${e - 4.8} ${t - 2.5} ${e - 1.8} ${t} T ${e - 1.8} ${t + 5.5} M ${e + 2} ${t - 5.5} Q ${e - 1} ${t - 2.5} ${e + 2} ${t} T ${e + 2} ${t + 5.5}`,
			fill: "none",
			stroke: o.ink,
			"stroke-width": .9
		}));
	}
	let x = Math.max(12, o.fontSize.tick * .68), S = Math.max(f === "out" ? p + 10 : f === "cross" ? 15 : 13, o.fontSize.tick * (f === "cross" ? .8 : .72)), C = Math.max(f === "out" ? p + 8 : 11, o.fontSize.tick * .68), w = Math.max(35, S + o.fontSize.tick * .55 + o.fontSize.axisLabel * .65), T = Math.max(33, C + o.fontSize.tick * .55 + o.fontSize.axisLabel * .65);
	if (r?.showOrigin) {
		let t = e.originX ?? i.x;
		b.push(Y("0", {
			x: t - 8,
			y: e.axisYOverride === void 0 ? l + x : e.originX === void 0 ? l : l + x,
			anchor: "end",
			baseline: "central",
			size: o.fontSize.tick,
			theme: o
		}));
	}
	if (r?.unit) {
		let e = n[n.length - 1], a = (e ? t(e.value) : i.x + i.w) + (e && !r.hideLabels ? q(e.label, o.fontSize.tick) : 0) / 2 + .5;
		b.push(Y(r.unit, {
			x: a,
			y: c ? l - Math.max(11, o.fontSize.tick * .68) : l + S,
			anchor: "start",
			baseline: "central",
			size: o.fontSize.unit,
			theme: o
		}));
	}
	let E = Ne(r ? {
		...r,
		unit: void 0
	} : void 0, c ? "top" : "bottom", o);
	if (E && r) {
		let [e, t] = r.labelLayout?.offset ?? [0, 0], n = c ? l - (r.hideLabels ? 16 : T) - E.height / 2 : l + (r.hideLabels ? Math.max(18, o.fontSize.axisLabel * .9) : w) - E.height / 2;
		b.push(E.render(i.x + i.w / 2 + e, n + t));
	} else if (r?.label) {
		let t = a === "axes" && q(r.label, o.fontSize.axisLabel) <= Math.max(36, o.fontSize.axisLabel * 2.25), s = !r.hideLabels && n.some((e) => !!e.label), u = c ? l - (r.hideLabels ? 16 : T) : e.axisYOverride !== void 0 || t || !s ? l + Math.max(f === "cross" ? 16 : 14, o.fontSize.axisLabel * .78) : l + w;
		b.push(Y(r.label, {
			x: a === "axes" ? i.x + i.w + 8 : i.x + i.w / 2,
			y: u,
			anchor: a === "axes" ? "end" : "middle",
			baseline: "central",
			size: o.fontSize.axisLabel,
			voice: r.labelVoice,
			theme: o
		}));
	}
	return {
		grid: y,
		axis: b
	};
}
function Ge(e) {
	let { scale: t, axis: n, plot: r, frame: i, theme: a, defs: o, separators: s } = e, c = r.y + r.h, l = [];
	if (i === "axes" && n?.arrow !== !1) {
		let e = re(o, a);
		l.push(L("line", {
			x1: F(r.x),
			y1: F(c),
			x2: F(r.x + r.w + 10),
			y2: F(c),
			stroke: a.ink,
			"stroke-width": a.stroke.axis,
			"marker-end": `url(#${e})`
		}));
	} else i === "axes" && l.push(L("line", {
		x1: F(r.x),
		y1: F(c),
		x2: F(r.x + r.w + 10),
		y2: F(c),
		stroke: a.ink,
		"stroke-width": a.stroke.axis
	}));
	let u = n?.tickDir ?? (Ie(i) ? "in" : "none"), d = u === "none" ? 0 : 3.2, f = c + (e.labelOffset ?? 0);
	if (t.domain.forEach((r, i) => {
		let o = e.labels?.[i] ?? r, p = t.center(r);
		if (p !== void 0) {
			if (d > 0 && l.push(L("line", {
				x1: F(p),
				y1: F(c),
				x2: F(p),
				y2: F(c) + (u === "in" ? -d : d),
				stroke: a.ink,
				"stroke-width": a.stroke.tick
			})), !n?.hideLabels) {
				if (o.includes("	")) {
					let e = o.split("	"), t = a.fontSize.tick * 1.02, r = p - (e.length - 1) * t / 2;
					e.forEach((e, i) => {
						e.split("\n").forEach((e, o) => {
							l.push(Y(e, {
								x: r + i * t,
								y: f + 12.5 + o * (a.fontSize.tick * 1.08),
								anchor: "middle",
								baseline: "central",
								size: a.fontSize.tick - .5,
								voice: n?.labelVoice,
								theme: a
							}));
						});
					});
				} else {
					let e = o.split("\n"), t = e.length > 1 && e.every((e) => [...e.trim()].length <= 1), r = a.fontSize.tick * (t ? 1.03 : 1.12);
					e.forEach((e, t) => {
						l.push(Y(e, {
							x: p,
							y: f + 13 + t * r,
							anchor: "middle",
							baseline: "central",
							size: a.fontSize.tick,
							voice: n?.labelVoice,
							theme: a
						}));
					});
				}
			}
			if (s && i < t.domain.length - 1) {
				let e = (p + (t.center(t.domain[i + 1]) ?? p)) / 2;
				l.push(L("line", {
					x1: F(e),
					y1: F(c - 4),
					x2: F(e),
					y2: F(c + 4),
					stroke: a.inkMuted,
					"stroke-width": .65
				}));
			}
		}
	}), n?.unit) {
		let i = t.domain[t.domain.length - 1], o = i ? t.center(i) ?? r.x + r.w : r.x + r.w, s = e.labels?.[t.domain.length - 1] ?? i, c = s ? q(s.split("\n")[0], a.fontSize.tick) : 0;
		l.push(Y(n.unit, {
			x: o + c / 2 + .5,
			y: f + 13,
			anchor: "start",
			baseline: "central",
			size: a.fontSize.unit,
			theme: a
		}));
	}
	let p = Ne(n ? {
		...n,
		unit: void 0
	} : void 0, "bottom", a);
	if (p && n) {
		let [e, t] = n.labelLayout?.offset ?? [0, 0];
		l.push(p.render(r.x + r.w / 2 + e, c + 31 - p.height / 2 + t));
	} else n?.label && l.push(Y(n.label, {
		x: r.x + r.w / 2,
		y: c + 31,
		anchor: "middle",
		baseline: "central",
		size: a.fontSize.axisLabel,
		theme: a
	}));
	return l;
}
function Ke(e, t, n) {
	let r = Ie(t);
	if (!r) return null;
	let i = F(e.x), a = F(e.y), o = Math.round(e.w), s = Math.round(e.h), c = i + o, l = a + s;
	if (r.top && r.right && r.bottom && r.left) return L("rect", {
		x: i,
		y: a,
		width: o,
		height: s,
		fill: "none",
		stroke: n.ink,
		"stroke-width": n.stroke.frame
	});
	let u = [];
	return !r.top && r.left && r.bottom && r.right ? u.push(`M ${i} ${a} V ${l} H ${c} V ${a}`) : (r.top && u.push(`M ${i} ${a} H ${c}`), r.right && u.push(`M ${c} ${a} V ${l}`), r.bottom && u.push(`M ${i} ${l} H ${c}`), r.left && u.push(`M ${i} ${a} V ${l}`)), u.length === 0 ? null : L("path", {
		class: "kc-plot-border",
		d: u.join(" "),
		fill: "none",
		stroke: n.ink,
		"stroke-width": n.stroke.frame
	});
}
function qe(e, t, n, r, i = "end") {
	let a = r.fontSize.dataLabel - .5, o = Math.ceil(q(e, a) + 12), s = Math.ceil(a + 9), c = i === "end" ? t - o : t;
	return L("g", { class: "kc-unit-box" }, L("rect", {
		x: F(c),
		y: F(n),
		width: o,
		height: s,
		fill: r.paper,
		stroke: r.ink,
		"stroke-width": r.stroke.legendBox
	}), Y(e, {
		x: c + o / 2,
		y: n + s / 2,
		anchor: "middle",
		baseline: "central",
		size: a,
		voice: "gothic",
		theme: r
	}));
}
function Je(e) {
	let { width: t, height: n, spec: r, theme: i, titleCenterX: a, embedded: o } = e, s = r.padding ?? 8, c = [], l = [];
	if (o || c.push(L("rect", {
		x: 0,
		y: 0,
		width: t,
		height: n,
		fill: i.paper
	})), r.title) {
		let e = /^\([가-힣A-Za-z0-9]+\)$/.test(r.title.trim());
		c.push(Y(r.title, {
			x: a ?? t / 2,
			y: s + i.fontSize.title * .55,
			anchor: "middle",
			baseline: "central",
			size: i.fontSize.title,
			voice: r.titleVoice ?? (e ? "serif" : "gothic"),
			theme: i
		}));
	}
	let u = n - s, d = (r.footnotes?.length ?? 0) > 0, f = !!(r.source || r.leftNote);
	if (d) {
		let e = r.footnotes, n = i.fontSize.footnote + 4.5;
		for (let a = e.length - 1; a >= 0; a--) l.push(Y(e[a], {
			x: s,
			y: u - i.fontSize.footnote * .45,
			anchor: "start",
			baseline: "central",
			size: i.fontSize.footnote,
			voice: r.footnoteVoice ?? "gothic",
			theme: i
		})), a === e.length - 1 && r.source && l.push(Y(r.source, {
			x: t - s,
			y: u - i.fontSize.footnote * .45,
			anchor: "end",
			baseline: "central",
			size: i.fontSize.footnote,
			voice: r.sourceVoice ?? i.defaultVoice,
			theme: i
		})), u -= n;
	} else f && (r.leftNote && l.push(Y(r.leftNote, {
		x: s,
		y: u - i.fontSize.footnote * .45,
		anchor: "start",
		baseline: "central",
		size: i.fontSize.footnote,
		voice: i.defaultVoice,
		theme: i
	})), r.source && l.push(Y(r.source, {
		x: t - s,
		y: u - i.fontSize.footnote * .45,
		anchor: "end",
		baseline: "central",
		size: i.fontSize.footnote,
		voice: r.sourceVoice ?? i.defaultVoice,
		theme: i
	})), u -= i.fontSize.footnote + 6);
	return r.caption && l.push(Y(r.caption, {
		x: t / 2,
		y: u - i.fontSize.caption * .5,
		anchor: "middle",
		baseline: "central",
		size: i.fontSize.caption,
		voice: r.captionVoice ?? "serif",
		theme: i
	})), {
		header: c,
		footer: l
	};
}
function Ye(e) {
	let { width: t, height: n, spec: r, theme: i, defs: a, body: o, titleCenterX: s, embedded: c } = e, { header: l, footer: u } = Je({
		width: t,
		height: n,
		spec: r,
		theme: i,
		titleCenterX: s,
		embedded: c
	}), d = [
		...l,
		...o,
		...u
	];
	if (c) return L("g", { class: "kc-panel-item" }, d);
	let f = a.toElement();
	return L("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: t,
		height: n,
		viewBox: `0 0 ${t} ${n}`,
		role: "img",
		"aria-label": r.title ?? r.caption ?? "KICE chart"
	}, f, d);
}
function Xe(e) {
	return R(e);
}
var Ze = 17, Qe = 10, $e = 9.5, et = 8, tt = 6, nt = 3.5, rt = 11;
function it(e) {
	return Math.max(1, e / 13.2);
}
function at(e) {
	return Math.round(4 * it(e));
}
function ot(e) {
	let t = it(e);
	return [Math.round(tt * t), Math.round(nt * t * 2) / 2];
}
function st(e, t, n) {
	let r = it(t);
	return n === "wide" || n !== "square" && e.some((e) => e.kind === "line") ? [Math.round(Ze * r * 10) / 10, Math.round(et * r * 10) / 10] : [Math.round(Qe * r * 10) / 10, Math.round($e * r * 10) / 10];
}
function ct(e, t, n) {
	return q(e, t, 400, n.textScaleX ?? 1) * 1.15;
}
function lt(e, t, n, r, i, a) {
	let o = Array(Math.min(e.length, Math.max(1, Math.floor(t)))).fill(0);
	return e.forEach((e, t) => {
		let s = t % o.length;
		o[s] = Math.max(o[s], n + r + ct(e.label, i, a));
	}), o;
}
function ut(e, t, n, r, i) {
	let a = n.fontSize.legend - .8;
	if (e.length === 0) return {
		width: 0,
		height: 0,
		layout: t
	};
	let [o, s] = st(e, a, r), [c, l] = ot(a), u = i?.swatchSize?.[0] ?? o, d = i?.swatchSize?.[1] ?? s, f = at(a), p = Math.round(rt * it(a)), m = i?.padX ?? c, h = i?.padY ?? l, g = i?.rowHeight ?? Math.max(Math.ceil(a * 1.32), d + 4);
	if (i?.columns !== void 0) {
		let r = lt(e, i.columns, u, f, a, n);
		return {
			width: Math.ceil(r.reduce((e, t) => e + t, 0) + (r.length - 1) * p + m * 2),
			height: Math.ceil(Math.ceil(e.length / r.length) * g + h * 2),
			layout: t
		};
	}
	if (t === "row") {
		let r = m * 2;
		return e.forEach((t, i) => {
			r += u + f + ct(t.label, a, n), i < e.length - 1 && (r += p);
		}), {
			width: Math.ceil(r),
			height: Math.ceil(g + h * 2),
			layout: t
		};
	}
	let _ = 0;
	for (let t of e) _ = Math.max(_, u + f + ct(t.label, a, n));
	return {
		width: Math.ceil(_ + m * 2),
		height: Math.ceil(e.length * g + h * 2),
		layout: t
	};
}
function dt(e) {
	let { items: t, x: n, y: r, layout: i, theme: a, defs: o, swatchStyle: s, voice: c } = e;
	if (t.length === 0) return null;
	let l = e.framed !== !1, u = a.fontSize.legend - .8, [d, f] = ot(u), p = e.padX ?? d, m = e.padY ?? f, [h, g] = st(t, u, s), _ = e.swatchSize?.[0] ?? h, v = e.swatchSize?.[1] ?? g, y = at(u), b = Math.round(rt * it(u)), x = e.rowHeight ?? Math.max(Math.ceil(u * 1.32), v + 4), S = ut(t, i, a, s, e), C = l ? L("rect", {
		x: F(n),
		y: F(r),
		width: S.width,
		height: S.height,
		fill: a.paper,
		stroke: a.ink,
		"stroke-width": a.stroke.legendBox
	}) : null, w = e.columns === void 0 ? void 0 : lt(t, e.columns, _, y, u, a), T = n + p, E = r + m + x / 2, D = [];
	return t.forEach((e, t) => {
		let r = [], s = e.kind ?? "bar";
		if (s === "bar") {
			let n = _, i = v;
			r.push(L("rect", {
				x: F(T),
				y: F(E - i / 2),
				width: n,
				height: i,
				fill: ee(e.fill, o, a, t),
				stroke: a.ink,
				"stroke-width": a.stroke.barOutline
			}));
		} else if (s === "line") {
			if (r.push(L("line", {
				x1: T,
				y1: E,
				x2: T + _,
				y2: E,
				stroke: e.strokeColor ?? a.ink,
				"stroke-width": e.strokeWidth ?? a.stroke.dataLine,
				"stroke-dasharray": U(e.lineStyle)
			})), e.marker && e.marker !== "none") {
				let t = te(e.marker, T + _ / 2, E, 2.4, a);
				t && r.push(t);
			}
		} else {
			let n = te(e.marker ?? "circle", T + _ / 2, E, 3, a, { fill: e.fill ? ee(e.fill, o, a, t) : void 0 });
			n && r.push(n);
		}
		r.push(Y(e.label, {
			x: T + _ + y,
			y: E,
			anchor: "start",
			baseline: "central",
			size: u,
			voice: c ?? "gothic",
			theme: a
		}));
		let l = _ + y + ct(e.label, u, a);
		if (D.push({
			index: t,
			label: e.label,
			nodes: r,
			hitBox: {
				x: T - 2,
				y: E - x / 2,
				width: l + 4,
				height: x
			}
		}), w) {
			let e = t % w.length;
			e === w.length - 1 ? (T = n + p, E += x) : T += w[e] + b;
		} else i === "row" ? T += l + b : E += x;
	}), {
		frameNode: C,
		items: D,
		metrics: S
	};
}
function ft(e) {
	let t = dt(e);
	if (!t) return null;
	let n = [];
	t.frameNode && n.push(t.frameNode);
	for (let e of t.items) n.push(...e.nodes);
	return L("g", { class: "kc-legend" }, n);
}
function pt(e, t, n, r = 5) {
	let i = Math.round(t.x), a = Math.round(t.y), o = i + Math.round(t.w), s = a + Math.round(t.h);
	switch (e) {
		case "top-left": return {
			x: i + r,
			y: a + r
		};
		case "top-right": return {
			x: o - n.width - r,
			y: a + r
		};
		case "bottom-left": return {
			x: i + r,
			y: s - n.height - r
		};
		case "bottom-right": return {
			x: o - n.width - r,
			y: s - n.height - r
		};
	}
}
function mt(e) {
	let { spec: t, radiusOf: n, x: r, y: i, theme: a } = e, o = [...t.values].sort((e, t) => t - e), s = o.length > 0 ? Math.max(...o.map((e) => n(e))) : 14, c = a.fontSize.legend - 1.2, l = ct(t.title, c, a), u = Math.max(...o.map((e) => q(W(e), c - .5)), 12), d = Math.max(l, s * 2 + 16 + u), f = Math.ceil(d + 14), p = Math.ceil(17 + s * 2 + 13), m = r + 8 + s, h = i + p - 6, g = m + s + 12, _ = [L("rect", {
		x: F(r),
		y: F(i),
		width: f,
		height: p,
		fill: a.paper,
		stroke: a.ink,
		"stroke-width": a.stroke.legendBox
	}), Y(t.title, {
		x: r + f / 2,
		y: i + 10.5,
		anchor: "middle",
		size: c,
		voice: "gothic",
		theme: a
	})];
	for (let e of o) {
		let t = n(e), r = h - t, i = h - t * 2;
		_.push(L("circle", {
			cx: m,
			cy: r,
			r: t,
			fill: a.paper,
			stroke: a.ink,
			"stroke-width": 1.15
		}), L("line", {
			x1: m,
			y1: F(i),
			x2: g - 2.5,
			y2: F(i),
			stroke: a.ink,
			"stroke-width": .65,
			"stroke-dasharray": "2 1.5"
		}), Y(W(e), {
			x: g,
			y: i,
			anchor: "start",
			baseline: "central",
			size: c - .5,
			theme: a
		}));
	}
	return {
		node: L("g", { class: "kc-size-legend" }, _),
		width: f,
		height: p
	};
}
function ht(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.width ?? 340, s = ze(e, r), c = e.series.map((e) => ({
		...e,
		pts: e.points.map((e) => Array.isArray(e) ? {
			x: e[0],
			y: e[1]
		} : e)
	})), l = e.stacked ?? c.length > 1, u = e.percent ?? !1, d = c[0]?.pts.map((e) => e.x) ?? [0, 1], f = [];
	if (l) {
		let e = d.map((e, t) => c.reduce((e, n) => e + Math.max(0, n.pts[t]?.y ?? 0), 0) || 1), t = Array(d.length).fill(0);
		for (let n of c) {
			let r = d.map((r, i) => {
				let a = Math.max(0, n.pts[i]?.y ?? 0), o = u ? a / e[i] * 100 : a, s = t[i], c = s + o;
				return t[i] = c, {
					x: r,
					y0: s,
					y1: c
				};
			});
			f.push(r);
		}
	} else for (let e of c) f.push(e.pts.map((e) => ({
		x: e.x,
		y0: 0,
		y1: e.y
	})));
	let p = f.flatMap((e) => e.map((e) => e.x)), m = f.flatMap((e) => e.flatMap((e) => [e.y0, e.y1])), h = e.xAxis?.domain ?? j(p), g = u ? [0, 100] : e.yAxis?.domain ?? E(...j(m), 4, { zero: !0 }), _ = Le(D(g, [100, 0]), e.yAxis, 4), v = Le(D(h, [0, 100]), e.xAxis, 5), y = c.length > 1 ? "bottom" : "none", b = e.legend?.position ?? y, x = e.legend?.items ?? c.map((e, t) => ({
		label: e.label,
		kind: "bar",
		fill: e.fill ?? B[t % B.length]
	})), S = e.legend?.layout ?? (b === "bottom" || b === "top" ? "row" : "column"), w = b === "none" ? {
		width: 0,
		height: 0
	} : ut(x, S, r), T = b === "bottom" && w.height > 0 ? w.height + 10 : 0, O = a + He(_, e.yAxis, r), k = a + 10, A = a + s.topTitleH + (e.yAxis?.unit ? r.fontSize.unit + 10 : 6), M = (e.xAxis?.hideLabels ? 6 : 22) + (e.xAxis?.label ? 20 : 0), N = a + M + T + s.bottomFooterH, F = e.height ?? Math.round(A + 150 + N), I = {
		x: O,
		y: A,
		w: Math.max(90, o - O - k),
		h: Math.max(70, F - A - N)
	}, R = D(h, [I.x, I.x + I.w]), V = D(g, [I.y + I.h, I.y]), H = [];
	H.push(...Pe(e.annotations, {
		plotX: I.x,
		plotY: I.y,
		plotW: I.w,
		plotH: I.h,
		xToPx: (e) => R(Number(e)),
		yToPx: (e) => V(e),
		theme: r,
		defs: t
	}));
	let te = Ue({
		scale: V,
		ticks: _,
		axis: e.yAxis,
		side: "left",
		plot: I,
		frame: i,
		theme: r,
		defs: t
	}), re = We({
		scale: R,
		ticks: v,
		axis: i === "box" && e.xAxis?.arrow ? {
			...e.xAxis,
			label: void 0
		} : e.xAxis,
		plot: I,
		frame: i,
		theme: r,
		defs: t
	});
	H.push(L("g", { class: "kc-grid" }, [...te.grid, ...re.grid]));
	let ie = [], ae = [];
	f.forEach((e, n) => {
		let i = c[n];
		if (e.length < 2) return;
		let a = e.map((e, t) => `${t === 0 ? "M" : "L"} ${P(R(e.x))} ${P(V(e.y1))}`).join(" "), o = [...e].reverse().map((e) => `L ${P(R(e.x))} ${P(V(e.y0))}`).join(" ");
		if ((i.fill || l) && ie.push(L("path", {
			d: `${a} ${o} Z`,
			fill: ee(i.fill ?? B[n % B.length], t, r, n),
			stroke: "none"
		})), ie.push(L("path", {
			d: a,
			fill: "none",
			stroke: r.ink,
			"stroke-width": i.strokeWidth ?? r.stroke.dataLine,
			"stroke-dasharray": U(i.lineStyle)
		})), i.markers) for (let e of i.markers) {
			let t = R(e.x), n = V(e.y);
			if (ae.push(L("circle", {
				cx: t,
				cy: n,
				r: 3.4,
				fill: r.ink
			})), e.label) {
				let [i, a] = e.labelOffset ?? [0, 16];
				ae.push(Y(e.label, {
					x: t + i,
					y: n + a,
					anchor: "middle",
					size: r.fontSize.dataLabel,
					theme: r,
					halo: !0
				}));
			}
		}
	}), H.push(L("g", { class: "kc-areas" }, ie)), ae.length > 0 && H.push(L("g", { class: "kc-area-markers" }, ae));
	let W = Ke(I, i, r);
	if (W && H.push(W), H.push(L("g", { class: "kc-axes" }, [...te.axis, ...re.axis])), i === "box" && e.xAxis?.arrow && e.xAxis.label) {
		let n = ne(t, r), i = I.y + I.h + 18;
		H.push(Y(e.xAxis.label, {
			x: I.x + I.w - 30,
			y: i,
			anchor: "end",
			size: r.fontSize.axisLabel,
			voice: e.xAxis.labelVoice ?? "gothic",
			theme: r
		}), L("line", {
			x1: I.x + I.w - 25,
			y1: i,
			x2: I.x + I.w - 2,
			y2: i,
			stroke: r.ink,
			"stroke-width": 1,
			"marker-end": `url(#${n})`
		}));
	}
	if (H.push(...Fe(e.annotations, {
		plotX: I.x,
		plotY: I.y,
		plotW: I.w,
		plotH: I.h,
		xToPx: (e) => R(Number(e)),
		yToPx: (e) => V(e),
		theme: r,
		defs: t
	})), b !== "none" && x.length > 0) {
		let n, i;
		if (b === "bottom") n = I.x + (I.w - w.width) / 2, i = I.y + I.h + M + 2;
		else if (b === "top") n = I.x + (I.w - w.width) / 2, i = a + s.topTitleH + 2;
		else if (b === "right") n = I.x + I.w + 10, i = I.y + 4;
		else {
			let t = pt(b, I, w, e.legend?.inset ?? 6);
			n = t.x, i = t.y;
		}
		let o = ft({
			items: x,
			x: n,
			y: i,
			layout: S,
			framed: e.legend?.framed,
			theme: r,
			defs: t
		});
		o && H.push(o);
	}
	return {
		node: Ye({
			width: o,
			height: F,
			spec: e,
			theme: r,
			defs: t,
			body: H,
			embedded: n
		}),
		width: o,
		height: F
	};
}
function gt(e, t) {
	let n = e.orientation === "horizontal", r = n ? [t.y, t.y + t.h] : [t.x, t.x + t.w], i = k(e.categories, r, n ? .36 : .42, n ? .28 : .32), a = e.categoryBand;
	if (!a) return i;
	let o = a.width ?? i.bandwidth, s = (e) => {
		let t = a.centers?.[i.indexOf(e)];
		return t === void 0 ? i.center(e) : r[0] + t;
	};
	return Object.assign((e) => {
		let t = s(e);
		return t === void 0 ? void 0 : t - o / 2;
	}, {
		...i,
		bandwidth: o,
		center: s,
		step: Math.max(i.step, o)
	});
}
function _t(e, t, n, r, i, a = i.stroke.axis) {
	return L("line", {
		x1: F(e),
		y1: F(t),
		x2: F(n),
		y2: F(r),
		stroke: i.ink,
		"stroke-width": a
	});
}
function vt(e, t) {
	return e.categoryLabelOffset === void 0 ? e.orientation === "horizontal" ? 8 : (e.plotRect ? Math.max(13, t.fontSize.tick * .75) : 13) + (e.categoryBrackets && !e.axisMode ? 5 : 0) : e.categoryLabelOffset;
}
function yt(e, t, n, r, i, a) {
	let o = e.orientation === "horizontal", s = o ? e.yAxis : e.xAxis, c = e.axisMode ? "none" : e.frame ?? "box", l = n.y + n.h, u = vt(e, r), d = [], f = [], p = !o && e.categoryBrackets && !e.axisMode, m = e.categoryTicks ?? (o ? e.categorySeparators === !1 ? "none" : "boundary" : "center"), h = s?.tickDir ?? (Ie(c) || o || e.categoryTicks ? "in" : "none"), g = o ? 4 : 3.2, _ = (t) => {
		if (e.axisMode || h === "none") return;
		let i = h === "cross" || h === "out" ? g : 0, a = h === "cross" || h === "in" ? g : 0;
		d.push(o ? _t(n.x - i, t, n.x + a, t, r, r.stroke.tick) : _t(t, l - a, t, l + i, r, r.stroke.tick));
	};
	if (o && c === "axes") {
		let e = _t(n.x, l, n.x, n.y - (s?.arrow === !1 ? 0 : 10), r);
		s?.arrow !== !1 && (e.attrs["marker-end"] = `url(#${re(i, r)})`), d.push(e);
	} else if (!o) {
		let a = !!e.plotRect && c === "axes" && s?.arrow === !1;
		a && d.push(_t(n.x, l, n.x + n.w, l, r)), d.push(...Ge({
			scale: t,
			axis: {
				...s,
				tickDir: "none"
			},
			frame: a ? "none" : c,
			plot: n,
			theme: r,
			defs: i,
			labels: e.categoryLabels,
			labelOffset: u - 13,
			separators: !e.axisMode && !e.categoryTicks && e.categorySeparators
		}));
	}
	e.categories.forEach((i, a) => {
		let c = t.center(i);
		if (o && !s?.hideLabels) {
			let t = e.categoryLabels?.[a] ?? i, o = n.x - u, l = t.split("\n");
			l.forEach((e, t) => d.push(Y(e, {
				x: o,
				y: c + (t - (l.length - 1) / 2) * r.fontSize.axisLabel * 1.12,
				anchor: "end",
				baseline: "central",
				size: r.fontSize.axisLabel,
				voice: s?.labelVoice ?? "gothic",
				theme: r
			})));
		}
		if (m === "center" && _(c), p) {
			let n = Math.min(t.step, t.bandwidth * (e.barWidthRatio ?? 1)) / 2;
			d.push(L("path", {
				d: `M ${F(c - n)} ${F(l + 2)} v 3 H ${F(c + n)} v -3`,
				fill: "none",
				stroke: r.ink,
				"stroke-width": r.stroke.tick
			}));
		}
		if (a + 1 < e.categories.length) {
			let i = (c + t.center(e.categories[a + 1])) / 2;
			m === "boundary" && _(i);
			let s = e.categoryDividers || e.categoryGroups?.some((e) => e.divider && e.last === a);
			!e.axisMode && s && f.push(o ? _t(n.x, i, n.x + n.w, i, r, r.stroke.tick) : _t(i, n.y, i, l, r, r.stroke.tick));
		}
	});
	for (let i of e.categoryGroups ?? []) {
		let c = t.center(e.categories[i.first]), l = t.center(e.categories[i.last]);
		c !== void 0 && l !== void 0 && (s?.hideLabels || d.push(Y(i.label, {
			x: o ? n.x - u - a - 8 : (c + l) / 2,
			y: o ? (c + l) / 2 : n.y - 12,
			anchor: o ? "end" : "middle",
			size: r.fontSize.axisLabel,
			voice: s?.labelVoice,
			theme: r
		})));
	}
	return {
		axis: d,
		grid: f
	};
}
function bt(e, t) {
	if (!t) return e;
	let n = Math.min(...e.domain), r = Math.max(...e.domain), [i, a] = t.domain;
	if (!(n < i && i < a && a < r && t.at > 0 && t.at < 1)) return e;
	let o = e(n), s = e(r), c = Math.sign(s - o), l = Math.min(t.gap ?? 4, Math.abs(s - o) * Math.min(t.at, 1 - t.at)), u = o + (s - o) * t.at, d = u - c * l / 2, f = u + c * l / 2, p = D([n, i], [o, d]), m = D([i, a], [d, f]), h = D([a, r], [f, s]);
	return Object.assign((e) => (e <= i ? p : e >= a ? h : m)(e), {
		domain: e.domain,
		range: e.range,
		ticks: (t) => e.ticks(t).filter((e) => e <= i || e >= a),
		invert: (e) => ((e - d) * c <= 0 ? p : (e - f) * c >= 0 ? h : m).invert(e)
	});
}
function xt(e, t, n, r, i, a) {
	let o = (t(e.domain[0]) + t(e.domain[1])) / 2, s = Math.abs(t(e.domain[0]) - t(e.domain[1])), c = (r ? n.y : n.x) - i.stroke.frame / 2, l = (r ? n.h : n.w) + i.stroke.frame;
	return L("g", { class: "kc-bar-value-break" }, (a ?? [[c, c + l]]).flatMap(([t, n]) => St(t, n - t, o, s, e, r, i)));
}
function St(e, t, n, r, i, a, o) {
	let s = Math.min(512, Math.max(2, Math.round(2 * t / (i.waveLength ?? 32)))), c = t / s, l = (e, t) => a ? `${P(t)},${P(e)}` : `${P(e)},${P(t)}`, u = (t, n = !1) => Array.from({ length: s }, (r, a) => {
		let o = n ? s - 1 - a : a;
		return `Q${l(e + (o + .5) * c, t + (o % 2 ? -2 : 2) * (i.amplitude ?? 2))} ${l(e + (n ? o : o + 1) * c, t)}`;
	}).join(""), d = n - r / 2, f = n + r / 2, p = `M${l(e, d)}${u(d)}`, m = `M${l(e + t, f)}${u(f, !0)}`;
	return [L("path", {
		d: `${p}L${m.slice(1)}Z`,
		fill: o.paper
	}), L("path", {
		d: p + m,
		fill: "none",
		stroke: o.ink,
		"stroke-width": o.stroke.tick
	})];
}
function Ct(e) {
	return e.replace(/[\t\n]+/g, " ").replace(/\s+/g, " ").trim();
}
function wt(e) {
	return J(Ct(e));
}
function Tt(e) {
	if (!e) return "";
	let t = Ct(e), n = /^\((.+)\)$/.exec(t);
	return n ? n[1].trim() : t;
}
function Et(e) {
	return J(Tt(e));
}
function Dt(e, t, n, r, i) {
	let a = W(e, void 0, i);
	if (t) {
		let e = `${W(n, 1)}%`;
		return r ? `${a} ${r} (${e})` : `${a} (${e})`;
	}
	return r ? `${a} ${r}` : a;
}
function Ot(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.orientation ?? "vertical", a = e.layout ?? "grouped", o = a === "stacked" || a === "percent", s = a === "percent", c = i === "horizontal", l = e.frame ?? "box", u = e.padding ?? 8, d = e.width ?? (c ? 500 : 420), f = ze(e, r), p = e.categories.length, m = e.series.length, h = [], g = [];
	for (let t = 0; t < p; t++) {
		let n = 0, r = 0;
		for (let i of e.series) {
			let e = i.values[t] ?? 0;
			g.push(e), e >= 0 ? n += e : r += e;
		}
		h.push(n, r);
	}
	let _ = c ? e.xAxis : e.yAxis, v = c ? e.yAxis : e.xAxis, y;
	if (s) y = [0, 100];
	else if (_?.domain) y = _.domain;
	else {
		let [e, t] = j(o ? h : g);
		y = E(e, t, 5, {
			zero: _?.zero !== !1,
			step: _?.step
		});
	}
	_?.reverse && (y = [y[1], y[0]]);
	let b = Le(bt(D(y, [0, 100]), e.valueBreak), _, 5).filter(({ value: t }) => !e.valueBreak || t <= e.valueBreak.domain[0] || t >= e.valueBreak.domain[1]), x = m > 1 || e.legend?.origin ? c ? "bottom" : "top-right" : "none", S = e.legend?.position ?? x, w = e.legend?.items ?? e.series.map((e, t) => ({
		label: e.label,
		kind: "bar",
		fill: e.fill ?? (m === 1 ? "solid-light" : B[t % B.length])
	})), T = e.legend?.layout ?? (S === "bottom" || S === "top" ? "row" : "column"), O = {
		padX: e.legend?.padX,
		padY: e.legend?.padY,
		columns: e.legend?.columns,
		swatchSize: e.legend?.swatchSize,
		rowHeight: e.legend?.rowHeight
	}, k = S === "none" ? {
		width: 0,
		height: 0
	} : ut(w, T, r, e.legend?.swatchStyle, O), A = !e.legend?.origin && S === "bottom" && k.height > 0 ? k.height + 6 : 0, M = !e.legend?.origin && S === "top" && k.height > 0 ? k.height + 6 : 0, N = e.categories.map((t, n) => e.categoryLabels?.[n] ?? t), P = Math.max(18, ...N.flatMap((e) => e.split("\n").map((e) => q(e, r.fontSize.axisLabel)))), I = Math.max(1, ...N.flatMap((e) => e.split("	").map((e) => e.split("\n").length))), R = vt(e, r), V = Math.max(0, ...(e.categoryGroups ?? []).map((e) => q(e.label, r.fontSize.axisLabel) + 8)), H = !e.axisMode || e.axisMode === "value", U = e.axisMode === "value" && _?.arrow !== !0 ? "none" : l, te = u + (c ? v?.hideLabels ? 6 : P + V + R + 2 : H ? He(b, _, r) : 6), ne = c && H ? e.x2Axis ?? (_?.position === "top" ? _ : void 0) : void 0, re = c && H && (e.x2Axis !== void 0 || _?.position !== "top"), ie = (e) => (e?.hideLabels ? 6 : 22) + (e?.label ? 18 : 0), ae = Math.max(14, ...[e.xAxis?.unit, ne?.unit].map((e) => e ? q(e, r.fontSize.unit) + 12 : 0)), oe = u + Math.max(l === "axes" ? 16 : 10, ae, !e.legend?.origin && S === "right" ? k.width + 10 : 0), se = !c && H && _?.unit ? r.fontSize.unit + 12 : !e.axisMode && l === "axes" ? 18 : 6, G = u + f.topTitleH + M + Math.max(se, ne ? ie(ne) : 0, !c && V && !v?.hideLabels ? 12 + r.fontSize.axisLabel / 2 : 0), ce = c ? re ? ie(_) : 6 : (v?.hideLabels ? 6 : R + Math.max(9, r.fontSize.tick * .6) + (I - 1) * r.fontSize.tick * 1.15) + (v?.label ? 18 : 0), le = u + ce + A + f.bottomFooterH, ue = c ? Math.max(110, p * 46) : 175, K = e.height ?? Math.ceil((e.plotRect ? e.plotRect.y + e.plotRect.h : G + ue) + le), J = e.plotRect ?? {
		x: te,
		y: G,
		w: Math.max(80, d - te - oe),
		h: Math.max(70, K - G - le)
	}, de = [], fe = c ? D(y, [F(J.x), F(J.x + J.w)]) : D(y, [F(J.y + J.h), F(J.y)]), pe = bt(fe, e.valueBreak), me = gt(e, J), he = (t) => c ? pe(Number(t)) : typeof t == "string" ? me.center(t) : me.center(e.categories[t] ?? ""), ge = (t) => c ? me.center(e.categories[t] ?? "") : pe(t);
	de.push(...Pe(e.annotations, {
		plotX: J.x,
		plotY: J.y,
		plotW: J.w,
		plotH: J.h,
		xToPx: he,
		yToPx: ge,
		theme: r,
		defs: t
	}));
	let _e = yt(e, me, J, r, t, P), ve = [], ye = [];
	if (H) {
		let n = c ? We({
			scale: pe,
			ticks: b,
			axis: e.x2Axis ? {
				..._,
				position: "bottom"
			} : _,
			plot: J,
			frame: U,
			theme: r,
			defs: t
		}) : Ue({
			scale: pe,
			ticks: b,
			axis: _,
			side: "left",
			plot: J,
			frame: U,
			theme: r,
			defs: t
		});
		ye.push(...n.grid), ve.push(...n.axis), !c && (e.axisMode === "value" && U !== "axes" || l === "axes" && _?.arrow === !1) && ve.unshift(_t(J.x, J.y, J.x, J.y + J.h, r));
		let i = Ie(U);
		if (c && (ne && !i?.top && ve.unshift(_t(J.x, J.y, J.x + J.w, J.y, r)), re && !i?.bottom && (U === "axes" ? _?.arrow === !1 : e.axisMode === "value" || e.x2Axis) && ve.unshift(_t(J.x, J.y + J.h, J.x + J.w, J.y + J.h, r))), c && e.x2Axis) {
			let n = {
				...e.x2Axis,
				position: "top"
			}, [i, a] = n.domain ?? [0, 100], o = D(n.reverse ? [a, i] : [i, a], [F(J.x), F(J.x + J.w)]), s = We({
				scale: o,
				ticks: Le(o, n),
				axis: n,
				plot: J,
				frame: U,
				theme: r,
				defs: t
			});
			ye.push(...s.grid), ve.push(...s.axis);
		}
	}
	ye.push(..._e.grid), de.push(L("g", { class: "kc-grid" }, ye)), ve.push(..._e.axis);
	let be = Math.min(...y), xe = Math.max(...y), X = (e) => Math.max(be, Math.min(xe, e)), Se = be < 0 && xe > 0 && !e.axisMode || e.axisMode === "baseline", Ce = F(pe(X(0))), we = (e) => Se && e === 0 ? Ce : pe(X(e)), Te = we(0), Ee = e.valueBreak?.local ? e.valueBreak : void 0, De = [];
	if (Ee && H) {
		let e = c ? J.y + (_?.position === "top" ? 0 : J.h) : J.x;
		De.push([e - 6, e + 6]);
	}
	let Oe = [], ke = [], Ae = Math.min(me.step, me.bandwidth * Math.max(0, e.barWidthRatio ?? 1)), je = o ? 1 : Math.max(1, m), Me = je === 1 ? 0 : Math.min(Math.max(0, e.groupGap ?? 2), Math.max(0, Ae - je) / (je - 1)), Ne = (Ae - (je - 1) * Me) / je, Re = (e.labelPosition ?? (o ? "inside" : "outside")) === "inside", Be = r.fontSize.dataLabel - (o ? 1.5 : .5), Ve = b.some((e) => /\d,\d{3}/.test(e.label)), Ge = Tt(_?.unit), qe = Et(_?.unit), Ye = [], Xe = e.series.map((e, n) => {
		let i = !o && m === 1 ? "solid-light" : B[n % B.length];
		return ee(e.fill ?? i, t, r, n);
	}), Ze = /* @__PURE__ */ new Map();
	e.categories.forEach((n, i) => {
		let a = me.center(n), l = e.series.map((e) => e.values[i] ?? NaN), u = s ? l.reduce((e, t) => e + (Number.isFinite(t) && t > 0 ? t : 0), 0) : 0;
		if (Ye.push(u), a === void 0 || !(Ne > 0)) return;
		let d = a - Ae / 2, f = /* @__PURE__ */ new Map(), p = o && e.stackConnectors, h = s || p ? l.findLastIndex((e) => Number.isFinite(e) && e > 0) : -1, g = p && !s ? l.findLastIndex((e) => Number.isFinite(e) && e < 0) : -1, _ = 0, v = 0;
		e.series.forEach((a, y) => {
			let b = l[y];
			if (!Number.isFinite(b) || o && b === 0 || s && b < 0) return;
			let x = s ? b / u * 100 : b, S = o ? x < 0 ? v : _ : 0, C = s && y === h ? 100 : S + x;
			o && x < 0 && (v = C), o && x > 0 && (_ = C);
			let w = we(S), T = we(C), E = Math.abs(T - w), D = d + (o ? 0 : y * (Ne + Me)), O = Math.min(w, T), k = `${n}|${y}`;
			if (Ee && Math.min(S, C) <= Ee.domain[0] && Math.max(S, C) >= Ee.domain[1] && De.push([D - 5, D + Ne + 5]), p && C >= be && C <= xe && y !== (x < 0 ? g : h)) {
				let e = Ze.get(y);
				e && e.sign === Math.sign(x) && e.edge < D && ke.push({
					si: y,
					fromCi: e.ci,
					toCi: i,
					fromKey: e.key,
					toKey: k,
					fromEdge: e.edge,
					toPos: D,
					x1: c ? e.tip : e.edge,
					y1: c ? e.edge : e.tip,
					x2: c ? T : D,
					y2: c ? D : T,
					stroke: r.ink,
					strokeWidth: r.stroke.leader,
					dashArray: "3 2"
				}), f.set(y, {
					edge: D + Ne,
					tip: T,
					sign: Math.sign(x),
					ci: i,
					key: k
				});
			}
			if (E === 0 && (b !== 0 || C < be || C > xe || Re)) return;
			let A = !o && m === 1 ? "solid-light" : B[y % B.length], j = ee(a.fills?.[i] ?? a.fill ?? A, t, r, y), M = c ? E : Ne, P = c ? Ne : E, F = [], I = a.labels?.[i];
			if ((e.showValues || I != null) && I !== "" && (Re || C >= be && C <= xe)) {
				let e = (I ?? W(x, s ? 1 : void 0, Ve)).split("\n"), t = Be * 1.15, n = Be + (e.length - 1) * t;
				if (!(Re && I == null && (q(e[0], Be) + 2 > M || n + 2 > P))) {
					let i = Math.sign(T - w) || Math.sign(pe(xe) - pe(be)), a = Re ? (w + T) / 2 : T + i * (c ? 5 : 3.5 + n / 2), o = D + Ne / 2, s = Re && (j === r.fills.dark || j === r.fills.black), l = !Re && !c && je > 1 && q(e[0], Be) > M + Me, u = l || Re && !s && ![
						r.fills.white,
						r.fills.light,
						r.fills.mid
					].includes(j);
					e.forEach((n, d) => F.push(Y(n, {
						x: c ? a : o,
						y: (c ? o : a) + (d - (e.length - 1) / 2) * t,
						anchor: c && !Re ? i > 0 ? "start" : "end" : "middle",
						size: Be,
						fill: s ? r.paper : r.ink,
						halo: u,
						haloWidth: l ? 2.4 : void 0,
						theme: r
					})));
				}
			}
			let L = o ? {
				x: c ? O : D,
				y: c ? D : O,
				width: M,
				height: P
			} : c ? {
				x: J.x,
				y: D,
				width: J.w,
				height: Ne
			} : {
				x: D,
				y: J.y,
				width: Ne,
				height: J.h
			};
			Oe.push({
				key: k,
				ci: i,
				si: y,
				category: n,
				categoryLabel: wt(N[i]),
				categoryRichLabel: Ct(N[i]),
				seriesLabel: wt(a.label),
				seriesRichLabel: Ct(a.label),
				rawValue: b,
				value: x,
				start: S,
				end: C,
				pos: D,
				thickness: Ne,
				p0: w,
				p1: T,
				basePx: Te,
				fill: j,
				stroke: r.ink,
				strokeWidth: r.stroke.barOutline,
				insideLabel: Re,
				labelNodes: F,
				hitBox: L,
				formatted: Dt(b, s, x, qe, Ve)
			});
		}), Ze = f;
	});
	let Qe = [];
	Se && Qe.push(c ? L("line", {
		x1: Ce,
		y1: F(J.y),
		x2: Ce,
		y2: F(J.y + J.h),
		stroke: r.ink,
		"stroke-width": r.stroke.zeroLine
	}) : L("line", {
		x1: F(J.x),
		y1: Ce,
		x2: F(J.x + J.w),
		y2: Ce,
		stroke: r.ink,
		"stroke-width": r.stroke.zeroLine
	}));
	let $e = e.axisMode ? null : Ke(J, l, r);
	$e && Qe.push($e), Qe.push(L("g", { class: "kc-axes" }, ve)), e.valueBreak && pe !== fe && Qe.push(xt(e.valueBreak, pe, J, c, r, Ee ? De : void 0)), Qe.push(...Fe(e.annotations, {
		plotX: J.x,
		plotY: J.y,
		plotW: J.w,
		plotH: J.h,
		xToPx: he,
		yToPx: ge,
		theme: r,
		defs: t
	}));
	let et = null;
	if (S !== "none" && w.length > 0) {
		let n, i;
		if (e.legend?.origin) [n, i] = e.legend.origin;
		else if (S === "bottom") n = J.x + (J.w - k.width) / 2, i = J.y + J.h + ce + 1;
		else if (S === "top") n = J.x + (J.w - k.width) / 2, i = u + f.topTitleH + 2;
		else if (S === "right") n = J.x + J.w + 10, i = J.y + 4;
		else {
			let t = pt(S, J, k, e.legend?.inset ?? 5);
			n = t.x, i = t.y;
		}
		et = dt({
			items: w,
			x: n,
			y: i,
			layout: T,
			framed: e.legend?.framed,
			swatchStyle: e.legend?.swatchStyle,
			voice: e.legend?.voice,
			...O,
			theme: r,
			defs: t
		});
	}
	let { header: tt, footer: nt } = Je({
		width: d,
		height: K,
		spec: e,
		theme: r,
		titleCenterX: J.x + J.w / 2,
		embedded: n
	}), rt = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: d,
		height: K,
		plot: J,
		horizontal: c,
		layout: a,
		isStacked: o,
		isPercent: s,
		categories: e.categories,
		categoryLabels: N.map(wt),
		categoryRichLabels: N.map(Ct),
		seriesLabels: e.series.map((e) => wt(e.label)),
		seriesRichLabels: e.series.map((e) => Ct(e.label)),
		seriesFills: Xe,
		values: e.series.map((e) => e.values),
		percentTotals: Ye,
		valueUnit: qe,
		valueUnitRich: Ge,
		groupThousands: Ve,
		segments: Oe,
		connectors: ke,
		legend: et,
		defsNodes: rt,
		headerNodes: tt,
		underlayNodes: de,
		overlayNodes: Qe,
		footerNodes: nt
	};
}
function kt(e, t = new z(), n = !1) {
	let r = Ot(e, t, n), i = [...r.underlayNodes];
	r.connectors.length > 0 && i.push(L("g", { class: "kc-stack-connectors" }, r.connectors.map((e) => L("line", {
		x1: e.x1,
		y1: e.y1,
		x2: e.x2,
		y2: e.y2,
		stroke: e.stroke,
		"stroke-width": e.strokeWidth,
		"stroke-dasharray": e.dashArray
	}))));
	let a = [], o = [];
	for (let e of r.segments) {
		let t = Math.abs(e.p1 - e.p0);
		if (t > 0) {
			let n = Math.min(e.p0, e.p1);
			a.push(L("rect", {
				x: r.horizontal ? n : e.pos,
				y: r.horizontal ? e.pos : n,
				width: r.horizontal ? t : e.thickness,
				height: r.horizontal ? e.thickness : t,
				fill: e.fill,
				stroke: e.stroke,
				"stroke-width": e.strokeWidth
			}));
		}
		o.push(...e.labelNodes);
	}
	if (i.push(L("g", { class: "kc-bars" }, a)), o.length > 0 && i.push(L("g", { class: "kc-bar-labels" }, o)), i.push(...r.overlayNodes), r.legend) {
		let e = [];
		r.legend.frameNode && e.push(r.legend.frameNode);
		for (let t of r.legend.items) e.push(...t.nodes);
		i.push(L("g", { class: "kc-legend" }, e));
	}
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			titleCenterX: r.plot.x + r.plot.w / 2,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function At(e) {
	return e.replace(/[\t\n]+/g, " ").replace(/\s+/g, " ").trim();
}
function jt(e) {
	return J(At(e));
}
function Mt(e) {
	if (!e) return "";
	let t = At(e), n = /^\((.+)\)$/.exec(t);
	return n ? n[1].trim() : t;
}
function Nt(e) {
	return J(Mt(e));
}
function Pt(e, t) {
	let n = W(e);
	return t ? `${n} ${t}` : n;
}
function Ft(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.width ?? 520, s = ze(e, r), c = !!e.y2Axis || e.bars.some((e) => e.axis === "y2") || e.lines.some((e) => e.axis === "y2"), l = e.barLayout === "stacked", u = [...new Set(e.bars.map((e) => e.axis ?? "y"))], d = e.bars.map((e, t) => l ? u.indexOf(e.axis ?? "y") : t), f = u.map(() => e.categories.map(() => ({
		positive: 0,
		negative: 0
	}))), p = e.bars.map((t) => e.categories.map((e, n) => {
		let r = t.values[n];
		if (r == null || !Number.isFinite(r)) return null;
		if (!l) return [0, r];
		let i = f[u.indexOf(t.axis ?? "y")][n], a = r < 0 ? "negative" : "positive", o = i[a];
		return i[a] += r, [o, i[a]];
	})), m = [], h = [];
	p.forEach((t, n) => {
		let r = e.bars[n].axis === "y2" ? h : m;
		for (let e of t) e && r.push(e[1]);
	});
	for (let t of e.lines) {
		let e = t.axis === "y2" ? h : m;
		for (let n of t.values) n !== null && Number.isFinite(n) && e.push(n);
	}
	let g = (e, t) => {
		if (t?.domain) return t.reverse ? [t.domain[1], t.domain[0]] : t.domain;
		let [n, r] = j(e), i = E(n, r, 6, {
			zero: t?.zero !== !1,
			step: t?.step
		});
		return t?.reverse ? [i[1], i[0]] : i;
	}, _ = g(m, e.yAxis), v = c ? g(h, e.y2Axis) : null, y = e.legend?.position ?? "bottom-right", b = e.legend?.items ?? [...e.lines.map((e, t) => ({
		label: e.label,
		kind: e.pointsOnly ? "marker" : "line",
		lineStyle: e.lineStyle ?? V[t % V.length],
		marker: e.marker ?? (e.pointsOnly ? H[t % H.length] : "square")
	})), ...e.bars.map((t, n) => ({
		label: t.label,
		kind: "bar",
		fill: t.fill ?? (e.bars.length === 1 ? "solid-light" : B[n % B.length])
	}))], x = e.legend?.layout ?? (y === "bottom" || y === "top" ? "row" : "column"), S = {
		padX: e.legend?.padX,
		padY: e.legend?.padY
	}, w = y === "none" ? {
		width: 0,
		height: 0
	} : ut(b, x, r, e.legend?.swatchStyle, S), T = y === "bottom" && w.height > 0 ? w.height + 10 : 0, O = y === "top" && w.height > 0 ? w.height + 10 : 0, A = e.valueBreak, M = (e, t) => Math.min(...t) < e[0] && e[0] < e[1] && e[1] < Math.max(...t);
	if (A && (!(A.at > 0 && A.at < 1) || !M(A.domain, _) || v && (!A.y2Domain || !M(A.y2Domain, v) || _[1] > _[0] != v[1] > v[0]))) throw RangeError("kice-combo: valueBreak requires an interior cut on each axis and matching axis directions");
	let N = A?.y2Domain ? {
		...A,
		domain: A.y2Domain
	} : void 0, P = (e, t) => !t || e <= t[0] || e >= t[1], I = Le(D(_, [100, 0]), e.yAxis, 6).filter((e) => P(e.value, A?.domain)), R = v ? Le(D(v, [100, 0]), e.y2Axis, 6).filter((e) => P(e.value, N?.domain)) : [], U = a + He(I, e.yAxis, r), te = y === "right" && w.width > 0 ? w.width + 16 : 0, ie = v ? He(R, e.y2Axis, r) : 0, ae = a + te + Math.max(ie, e.xAxis?.unit ? Lt(e.xAxis.unit, r.fontSize.unit) + 12 : 14), W = e.yAxis?.unit || e.y2Axis?.unit ? r.fontSize.unit + 12 : i === "axes" ? 16 : 4, oe = a + s.topTitleH + O + W, se = Math.max(1, ...e.categories.flatMap((e) => e.split("	").map((e) => e.split("\n").length))), G = e.xAxis?.hideLabels ? 0 : 18 + (se - 1) * r.fontSize.tick * 1.12, ce = G + 6 + (e.xAxis?.label ? 18 : 0) + (e.periods?.length ? r.fontSize.axisLabel + 14 : 0), le = a + ce + T + s.bottomFooterH, ue = e.height ?? Math.ceil((e.plotRect ? e.plotRect.y + e.plotRect.h : oe + 190) + le), K = e.plotRect ?? {
		x: U,
		y: oe,
		w: Math.max(80, o - U - ae),
		h: Math.max(80, ue - oe - le)
	}, q = k(e.categories, [K.x, K.x + K.w], .34, e.categoryDividers ? .17 : .3), J = bt(D(_, [F(K.y + K.h), F(K.y)]), A), de = v ? bt(D(v, [F(K.y + K.h), F(K.y)]), N) : null, fe = (e) => e === "y2" && de ? de : J, pe = m.some((e) => e < 0) || h.some((e) => e < 0), me = e.zeroLine ?? pe, he = Mt(e.yAxis?.unit), ge = Mt(e.y2Axis?.unit), _e = Nt(e.yAxis?.unit), ve = Nt(e.y2Axis?.unit), ye = (e) => e === "y2" ? ve : _e, be = (e) => e === "y2" ? ge : he, xe = [];
	xe.push(...Pe(e.annotations, {
		plotX: K.x,
		plotY: K.y,
		plotW: K.w,
		plotH: K.h,
		xToPx: (t) => typeof t == "string" ? q.center(t) : q.center(e.categories[t] ?? ""),
		yToPx: (e, t) => fe(t)(e),
		theme: r,
		defs: t
	}));
	let X = Ue({
		scale: J,
		ticks: I,
		axis: e.yAxis,
		side: "left",
		plot: K,
		frame: i,
		theme: r,
		defs: t
	}), Se = de ? Ue({
		scale: de,
		ticks: R,
		axis: e.y2Axis,
		side: "right",
		plot: K,
		frame: i,
		theme: r,
		defs: t
	}) : {
		grid: [],
		axis: []
	};
	if (i === "axes" && de) {
		let n = e.y2Axis?.arrow !== !1;
		Se.axis.unshift(L("line", {
			x1: F(K.x + K.w),
			x2: F(K.x + K.w),
			y1: K.y + K.h,
			y2: K.y - (n ? 10 : 0),
			stroke: r.ink,
			"stroke-width": r.stroke.axis,
			"marker-end": n ? `url(#${re(t, r)})` : void 0
		}));
	}
	if (xe.push(L("g", { class: "kc-grid" }, [...X.grid, ...Se.grid])), e.categoryDividers && e.categories.length > 1) {
		let t = [];
		for (let n = 0; n < e.categories.length - 1; n++) {
			let i = e.categories[n], a = F((q(i) ?? 0) + q.bandwidth + (q.step - q.bandwidth) / 2);
			t.push(L("line", {
				x1: a,
				y1: K.y,
				x2: a,
				y2: K.y + K.h,
				stroke: r.inkMuted,
				"stroke-width": .72
			}));
		}
		xe.push(L("g", { class: "kc-category-dividers" }, t));
	}
	let Ce = Math.max(1, l ? u.length : e.bars.length), we = e.barWidthRatio ?? .62, Te = q.step * we, Ee = Te / Ce, De = Math.max(1, Ee - +(Ce > 1)), Oe = (e, t) => F(e - Te / 2 + d[t] * Ee), ke = e.categories.map(At), Ae = e.categories.map(jt), je = e.categories.map((e) => q.center(e) ?? K.x), Me = [], Ne = e.bars.map((n, i) => {
		let a = n.axis ?? "y", o = ee(n.fill ?? (e.bars.length === 1 ? "solid-light" : B[i % B.length]), t, r, i), s = ye(a), c = fe(a), [u, d] = c.domain, f = Math.min(u, d), m = Math.max(u, d), h = (e) => Math.min(m, Math.max(f, e)), g = me && f < 0 && m > 0 ? F(c(0)) : null, _ = (e) => g !== null && e === 0 ? g : c(h(e)), v = _(0);
		return e.categories.forEach((e, t) => {
			let c = p[i][t], u = q.center(e), d = n.values[t];
			if (!c || u === void 0 || d == null || !Number.isFinite(d)) return;
			let f = _(c[0]), m = _(c[1]), h = Math.abs(m - f);
			if (h === 0 && d !== 0) return;
			let g = Oe(u, i), y = Math.min(f, m);
			Me.push({
				key: `bar|${e}|${i}`,
				ci: t,
				si: i,
				category: e,
				categoryLabel: Ae[t],
				seriesLabel: jt(n.label),
				axis: a,
				rawValue: d,
				x: g,
				width: De,
				p0: f,
				p1: m,
				basePx: v,
				fill: o,
				stroke: r.ink,
				strokeWidth: r.stroke.barOutline,
				hitBox: l ? {
					x: g,
					y,
					width: De,
					height: Math.max(4, h)
				} : {
					x: g,
					y: K.y,
					width: De,
					height: K.h
				},
				formatted: Pt(d, s)
			});
		}), {
			label: jt(n.label),
			richLabel: At(n.label),
			fill: o,
			axis: a,
			unit: s,
			richUnit: be(a)
		};
	}), Ie = null;
	if (me) {
		let [e, t] = J.domain;
		if (Math.min(e, t) < 0 && Math.max(e, t) > 0) {
			let e = F(J(0));
			Ie = L("line", {
				x1: K.x,
				y1: e,
				x2: K.x + K.w,
				y2: e,
				stroke: r.ink,
				"stroke-width": r.stroke.zeroLine
			});
		}
	}
	let Re = [], Be = [], Ve = e.lines.map((t, n) => {
		let r = t.axis ?? "y", i = ye(r), a = fe(r), o = t.lineStyle ?? V[n % V.length], s = t.marker ?? (t.pointsOnly ? H[n % H.length] : "square"), c = t.markerRadius ?? 2.6, l = [];
		e.categories.forEach((e, o) => {
			let u = t.values[o];
			if (u == null || !Number.isFinite(u)) return;
			let f = q.center(e);
			if (f === void 0) return;
			let p = t.alignToBar, m = p !== void 0 && d[p] !== void 0 ? Oe(f, p) + De / 2 : f, h = {
				key: `line|${e}|${n}`,
				ci: o,
				li: n,
				category: e,
				categoryLabel: Ae[o],
				seriesLabel: jt(t.label),
				axis: r,
				value: u,
				x: m,
				y: a(u),
				marker: s,
				markerRadius: c,
				formatted: Pt(u, i)
			};
			l.push(h), Be.push(h);
		});
		let u = !t.pointsOnly && l.length > 1 ? l.map((e, t) => `${t === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ") : null;
		return Re.push({
			li: n,
			label: jt(t.label),
			axis: r,
			pointsOnly: !!t.pointsOnly,
			lineStyle: o,
			marker: s,
			markerRadius: c,
			pathD: u,
			points: l
		}), {
			label: jt(t.label),
			richLabel: At(t.label),
			lineStyle: o,
			marker: s,
			axis: r,
			unit: i,
			richUnit: be(r)
		};
	}), We = [], qe = Ke(K, i, r);
	if (qe && We.push(qe), We.push(L("g", { class: "kc-axes" }, [
		...X.axis,
		...Se.axis,
		...Ge({
			scale: q,
			axis: e.xAxis,
			plot: K,
			frame: i,
			theme: r,
			defs: t,
			separators: e.categorySeparators
		})
	])), e.periods?.length) {
		let n = K.y + K.h + G + (e.xAxis?.label ? 18 : 0) + 8, i = ne(t, r), a = e.periods.flatMap(({ from: e, to: t, label: a }) => {
			let o = q.center(e), s = q.center(t);
			return o === void 0 || s === void 0 || o === s ? [] : [L("line", {
				x1: o,
				x2: s,
				y1: n,
				y2: n,
				stroke: r.ink,
				"stroke-width": r.stroke.axis,
				"marker-end": `url(#${i})`
			}), Y(a, {
				x: (o + s) / 2,
				y: n + r.fontSize.axisLabel,
				anchor: "middle",
				size: r.fontSize.axisLabel,
				theme: r
			})];
		});
		We.push(L("g", { class: "kc-periods" }, a));
	}
	A && We.push(xt(A, J, K, !1, r)), We.push(...Fe(e.annotations, {
		plotX: K.x,
		plotY: K.y,
		plotW: K.w,
		plotH: K.h,
		xToPx: (t) => typeof t == "string" ? q.center(t) : q.center(e.categories[t] ?? ""),
		yToPx: (e, t) => fe(t)(e),
		theme: r,
		defs: t
	}));
	let Ye = null;
	if (y !== "none" && b.length > 0) {
		let n, i;
		if (y === "bottom") n = K.x + (K.w - w.width) / 2, i = K.y + K.h + ce + 4;
		else if (y === "top") n = K.x + (K.w - w.width) / 2, i = a + s.topTitleH + 2;
		else if (y === "right") n = K.x + K.w + ie + 10, i = K.y + (K.h - w.height) / 2;
		else {
			let t = pt(y, K, w, e.legend?.inset ?? 6);
			n = t.x, i = t.y;
		}
		Ye = dt({
			items: b,
			x: n,
			y: i,
			layout: x,
			framed: e.legend?.framed,
			swatchStyle: e.legend?.swatchStyle,
			voice: e.legend?.voice,
			padX: e.legend?.padX,
			padY: e.legend?.padY,
			theme: r,
			defs: t
		});
	}
	let { header: Xe, footer: Ze } = Je({
		width: o,
		height: ue,
		spec: e,
		theme: r,
		embedded: n
	}), Qe = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: o,
		height: ue,
		plot: K,
		stacked: l,
		categories: e.categories,
		categoryLabels: Ae,
		categoryRichLabels: ke,
		categoryCenters: je,
		barSeriesMeta: Ne,
		lineSeriesMeta: Ve,
		barValues: e.bars.map((e) => e.values),
		lineValues: e.lines.map((e) => e.values),
		barSegs: Me,
		lineSeries: Re,
		linePoints: Be,
		zeroLineNode: Ie,
		legend: Ye,
		defsNodes: Qe,
		headerNodes: Xe,
		underlayNodes: xe,
		overlayNodes: We,
		footerNodes: Ze
	};
}
function It(e, t = new z(), n = !1) {
	let r = Ft(e, t, n), i = [...r.underlayNodes], a = [];
	for (let e of r.barSegs) {
		let t = Math.abs(e.p1 - e.p0);
		t !== 0 && a.push(L("rect", {
			x: e.x,
			y: Math.min(e.p0, e.p1),
			width: e.width,
			height: t,
			fill: e.fill,
			stroke: e.stroke,
			"stroke-width": e.strokeWidth
		}));
	}
	i.push(L("g", { class: "kc-bars" }, a)), r.zeroLineNode && i.push(r.zeroLineNode);
	let o = [];
	for (let e of r.lineSeries) if (e.pathD && o.push(L("path", {
		d: e.pathD,
		fill: "none",
		stroke: r.theme.ink,
		"stroke-width": r.theme.stroke.dataLine,
		"stroke-dasharray": U(e.lineStyle),
		"stroke-linejoin": "round"
	})), e.marker !== "none") for (let t of e.points) {
		let n = te(e.marker, t.x, t.y, e.markerRadius, r.theme);
		n && o.push(n);
	}
	if (i.push(L("g", { class: "kc-lines" }, o)), i.push(...r.overlayNodes), r.legend) {
		let e = [];
		r.legend.frameNode && e.push(r.legend.frameNode);
		for (let t of r.legend.items) e.push(...t.nodes);
		i.push(L("g", { class: "kc-legend" }, e));
	}
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Lt(e, t) {
	return e.length * t * .72;
}
function Rt(e, t, n, r) {
	let i = [], a = t.length, o = e.length, s = (e, t, n, i) => {
		let a = i - n;
		return Math.abs(a) < 1e-12 ? (e + t) / 2 : e + (r - n) / a * (t - e);
	};
	for (let c = 0; c < a - 1; c++) for (let a = 0; a < o - 1; a++) {
		let o = n[c][a], l = n[c][a + 1], u = n[c + 1][a + 1], d = n[c + 1][a], f = e[a], p = e[a + 1], m = t[c], h = t[c + 1], g = o >= r | (l >= r ? 2 : 0) | (u >= r ? 4 : 0) | (d >= r ? 8 : 0);
		if (g === 0 || g === 15) continue;
		let _ = [s(f, p, o, l), m], v = [p, s(m, h, l, u)], y = [s(f, p, d, u), h], b = [f, s(m, h, o, d)];
		switch (g) {
			case 1:
			case 14:
				i.push([b, _]);
				break;
			case 2:
			case 13:
				i.push([_, v]);
				break;
			case 3:
			case 12:
				i.push([b, v]);
				break;
			case 4:
			case 11:
				i.push([v, y]);
				break;
			case 5:
				i.push([b, _], [v, y]);
				break;
			case 6:
			case 9:
				i.push([_, y]);
				break;
			case 7:
			case 8:
				i.push([b, y]);
				break;
			case 10: i.push([_, v], [b, y]);
		}
	}
	let c = new Uint8Array(i.length), l = [], u = (e, t) => Math.abs(e[0] - t[0]) < 1e-5 && Math.abs(e[1] - t[1]) < 1e-5;
	for (let e = 0; e < i.length; e++) {
		if (c[e]) continue;
		c[e] = 1;
		let t = [i[e][0], i[e][1]], n = !0;
		for (; n;) {
			n = !1;
			for (let e = 0; e < i.length; e++) {
				if (c[e]) continue;
				let [r, a] = i[e];
				u(t[t.length - 1], r) ? (t.push(a), c[e] = 1, n = !0) : u(t[t.length - 1], a) ? (t.push(r), c[e] = 1, n = !0) : u(t[0], a) ? (t.unshift(r), c[e] = 1, n = !0) : u(t[0], r) && (t.unshift(a), c[e] = 1, n = !0);
			}
		}
		l.push(t);
	}
	return l;
}
function zt(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.width ?? 460, s = ze(e, r), c = e.contours ? [...e.contours] : [];
	if (e.grid) for (let t of e.grid.levels) {
		let n = Rt(e.grid.xValues, e.grid.yValues, e.grid.z, t);
		n.length > 0 && c.push({
			level: t,
			paths: n,
			lineStyle: t < 0 ? "dashed" : "solid",
			strokeWidth: t === 0 ? 1.7 : .95,
			label: W(t)
		});
	}
	let l = e.grid ? e.grid.xValues : c.flatMap((e) => e.paths.flatMap((e) => e.map((e) => e[0]))), u = e.grid ? e.grid.yValues : c.flatMap((e) => e.paths.flatMap((e) => e.map((e) => e[1]))), d = e.xAxis?.domain ?? j(l), f = e.xAxis?.reverse ? [d[1], d[0]] : d, p = e.yAxis?.domain ?? j(u), m = e.yAxis?.reverse ? [p[1], p[0]] : p, h = Le(D(m, [100, 0]), e.yAxis, 5), g = Le(D(f, [0, 100]), e.xAxis, 6), _ = a + He(h, e.yAxis, r), v = a + (e.rightLabels?.length ? 22 : 10), y = a + s.topTitleH + 6, b = a + (e.xAxis?.hideLabels ? 8 : Math.max(22, r.fontSize.tick * 1.25)) + (e.xAxis?.label ? Math.max(22, r.fontSize.axisLabel * 1.15) : 0) + s.bottomFooterH, x = e.height ?? Math.round(y + 200 + b), S = {
		x: _,
		y,
		w: Math.max(90, o - _ - v),
		h: Math.max(80, x - y - b)
	}, w = D(f, [S.x, S.x + S.w]), T = D(m, [S.y + S.h, S.y]), E = t.add("clip-contour", L("clipPath", {}, L("rect", {
		x: S.x,
		y: S.y,
		width: S.w,
		height: S.h
	}))), O = [...Pe(e.annotations, {
		plotX: S.x,
		plotY: S.y,
		plotW: S.w,
		plotH: S.h,
		xToPx: (e) => w(Number(e)),
		yToPx: (e) => T(e),
		theme: r,
		defs: t
	})], k = c.map((e, t) => {
		let n = e.lineStyle ?? (e.level < 0 ? "dashed" : "solid"), i = U(n), a = e.strokeWidth ?? (e.level === 0 ? 1.65 : .9), o = [], s = [];
		for (let t of e.paths) {
			if (t.length < 2) continue;
			let n = t.map(([e, t]) => ({
				x: w(e),
				y: T(t)
			})), i = n.map((e, t) => `${t === 0 ? "M" : "L"} ${P(e.x)} ${P(e.y)}`).join(" "), a = 0;
			for (let e = 0; e < n.length - 1; e++) a += Math.hypot(n[e + 1].x - n[e].x, n[e + 1].y - n[e].y);
			let c = n[Math.floor(n.length / 2)];
			o.push({
				d: i,
				length: a,
				midX: c.x,
				midY: c.y
			}), e.label && n.length >= 4 && c.x > S.x + 14 && c.x < S.x + S.w - 14 && c.y > S.y + 12 && c.y < S.y + S.h - 12 && s.push(Y(e.label, {
				x: c.x,
				y: c.y,
				anchor: "middle",
				size: r.fontSize.tick - 2,
				theme: r,
				halo: !0,
				haloWidth: 3.8
			}));
		}
		return {
			li: t,
			key: `ct-${t}-${e.level}`,
			level: e.level,
			label: e.label ?? W(e.level),
			lineStyle: n,
			dashArray: i,
			strokeWidth: a,
			branches: o,
			labelNodes: s
		};
	}), A = Ue({
		scale: T,
		ticks: h,
		axis: {
			tickDir: "out",
			...e.yAxis
		},
		side: "left",
		plot: S,
		frame: i,
		theme: r,
		defs: t
	}), M = We({
		scale: w,
		ticks: g,
		axis: {
			tickDir: "out",
			...e.xAxis
		},
		plot: S,
		frame: i,
		theme: r,
		defs: t
	}), N = [], F = Ke(S, i, r);
	F && N.push(F), N.push(L("g", { class: "kc-axes" }, [...A.axis, ...M.axis])), e.rightLabels?.length && N.push(L("g", { class: "kc-contour-right-labels" }, e.rightLabels.map((e) => Y(e.text, {
		x: S.x + S.w + 6,
		y: T(e.y),
		anchor: "start",
		size: r.fontSize.dataLabel,
		theme: r
	})))), e.unitBox && N.push(qe(e.unitBox, Math.round(S.x + S.w), Math.round(S.y), r, "end")), N.push(...Fe(e.annotations, {
		plotX: S.x,
		plotY: S.y,
		plotW: S.w,
		plotH: S.h,
		xToPx: (e) => w(Number(e)),
		yToPx: (e) => T(e),
		theme: r,
		defs: t
	}));
	let { header: I, footer: R } = Je({
		width: o,
		height: x,
		spec: e,
		theme: r,
		embedded: n
	}), B = t.toElement()?.children ?? [], V = e.unitBox ? /단위\s*:\s*(.+)$/.exec(e.unitBox) : null;
	return {
		spec: e,
		theme: r,
		width: o,
		height: x,
		plot: S,
		clipId: E,
		unit: V ? V[1].trim() : "",
		levels: k,
		defsNodes: B,
		headerNodes: I,
		underlayNodes: O,
		overlayNodes: N,
		footerNodes: R
	};
}
function Bt(e, t = new z(), n = !1) {
	let r = zt(e, t, n), i = [...r.underlayNodes], a = [], o = [];
	for (let e of r.levels) {
		for (let t of e.branches) a.push(L("path", {
			d: t.d,
			fill: "none",
			stroke: r.theme.ink,
			"stroke-width": e.strokeWidth,
			"stroke-dasharray": e.dashArray
		}));
		o.push(...e.labelNodes);
	}
	return i.push(L("g", {
		class: "kc-contours",
		"clip-path": `url(#${r.clipId})`
	}, [...a, ...o])), i.push(...r.overlayNodes), {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Vt(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.width ?? 270, s = e.height ?? Math.round(215 + a.topTitleH + a.bottomFooterH), c = e.yLabel ?? "고도(상댓값)", l = X(c, r.fontSize.axisLabel), u = i + Math.ceil(l) + 12, d = i + 56, f = i + a.topTitleH + 18, p = i + 24 + a.bottomFooterH, m = u, h = f, g = Math.max(100, o - u - d), _ = Math.max(100, s - f - p), v = D([0, 100], [h + _, h + 10]), y = m + g * .52, b = m + 8, x = m + g - 4, S = (e) => {
		let t = Math.max(0, Math.min(1, e / 100)), n = Math.sin(t * Math.PI * 3) * 2.2 * (1 - t);
		return b + (y - b) * t ** .88 + n;
	}, w = (e) => {
		let t = Math.max(0, Math.min(1, e / 100)), n = Math.sin(t * Math.PI * 2.5) * 2.4 * (1 - t);
		return x - (x - y) * t ** .9 + n;
	}, T = (() => {
		let e = [];
		for (let t = 0; t <= 24; t++) {
			let n = t / 24 * 100;
			e.push(`${t === 0 ? "M" : "L"} ${P(S(n))} ${P(v(n))}`);
		}
		for (let t = 23; t >= 0; t--) {
			let n = t / 24 * 100;
			e.push(`L ${P(w(n))} ${P(v(n))}`);
		}
		return e.push("Z"), e.join(" ");
	})(), E = t.add("clip-mountain", L("clipPath", {}, L("path", { d: T }))), O = re(t, r), k = [], A = [], j = [], M = [], N = 0, I = 0;
	return e.zones.forEach((e, n) => {
		let i = v(N), a = v(I), o = v(e.leftTop), s = v(e.rightTop);
		e.fill && A.push(L("polygon", {
			points: `${P(m)},${P(i)} ${P(m + g)},${P(a)} ${P(m + g)},${P(s)} ${P(m)},${P(o)}`,
			fill: ee(e.fill, t, r, n),
			stroke: "none"
		})), (e.leftTop < 99 || e.rightTop < 99) && j.push(L("line", {
			x1: m,
			y1: o,
			x2: m + g,
			y2: s,
			stroke: r.ink,
			"stroke-width": 1.35
		}));
		let c = (N + I + e.leftTop + e.rightTop) / 4, l = v(c), u = w(c) - S(c);
		if (e.outside ?? u < 58) {
			let t = m + g - 2, n = l - 6;
			M.push(L("line", {
				x1: (S(c) + w(c)) / 2,
				y1: l,
				x2: t - 4,
				y2: n,
				stroke: r.ink,
				"stroke-width": r.stroke.leader
			}), Y(e.label, {
				x: t,
				y: n,
				anchor: "start",
				size: r.fontSize.dataLabel - .5,
				voice: "gothic",
				theme: r
			}));
		} else M.push(Y(e.label, {
			x: (S(c) + w(c)) / 2,
			y: l,
			anchor: "middle",
			size: r.fontSize.dataLabel - .5,
			voice: "gothic",
			theme: r,
			halo: !!e.fill
		}));
		N = e.leftTop, I = e.rightTop;
	}), k.push(L("g", {
		class: "kc-elevation-bands",
		"clip-path": `url(#${E})`
	}, [...A, ...j]), L("path", {
		d: T,
		fill: "none",
		stroke: r.ink,
		"stroke-width": 1.75,
		"stroke-linejoin": "round"
	}), L("g", { class: "kc-elevation-labels" }, M)), k.push(L("line", {
		x1: F(m),
		y1: F(h + _),
		x2: F(m),
		y2: h - 6,
		stroke: r.ink,
		"stroke-width": r.stroke.axis,
		"marker-end": `url(#${O})`
	}), L("line", {
		x1: F(m),
		y1: F(h + _),
		x2: m + g + 6,
		y2: F(h + _),
		stroke: r.ink,
		"stroke-width": r.stroke.axis
	}), xe(c, {
		x: i + l / 2,
		cy: h + _ * .45,
		voice: "gothic",
		theme: r
	}), Y(e.leftEndLabel ?? "북", {
		x: b,
		y: h + _ + 14,
		anchor: "middle",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	}), Y(e.rightEndLabel ?? "남", {
		x,
		y: h + _ + 14,
		anchor: "middle",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	})), {
		node: Ye({
			width: o,
			height: s,
			spec: e,
			theme: r,
			defs: t,
			body: k,
			embedded: n
		}),
		width: o,
		height: s
	};
}
function Ht(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = Math.max(1, e.columns.length), s = e.width ?? Math.max(320, 120 + o * 150), c = [...e.columns.flatMap((e) => [...e.valence, ...e.conduction]), ...e.levels?.map((e) => e.value) ?? []], l = e.domain ?? j(c), u = Math.max(1, l[1] - l[0]), d = [l[0] - u * .08, l[1] + u * .08], f = i + 56, p = i + 32, m = i + a.topTitleH + 22, h = i + 26 + a.bottomFooterH, g = e.height ?? Math.round(m + 165 + h), _ = m, v = g - h, y = D(d, [v, _]), b = ne(t, r), x = [], S = f, w = s - f - p - 16, T = o > 1 ? Math.min(72, w * .24) : 0, E = (w - T * (o - 1)) / o, O = [];
	if (e.levels?.length) for (let t of e.levels) {
		let e = F(y(t.value));
		O.push(L("line", {
			x1: S,
			y1: e,
			x2: s - p,
			y2: e,
			stroke: r.inkMuted,
			"stroke-width": .68,
			"stroke-dasharray": "3 2"
		}), Y(t.label, {
			x: S - 6,
			y: e,
			anchor: "end",
			size: r.fontSize.tick,
			theme: r
		}));
	}
	x.push(L("g", { class: "kc-band-levels" }, O)), x.push(L("line", {
		x1: F(S),
		y1: v + 8,
		x2: F(S),
		y2: _ - 12,
		stroke: r.ink,
		"stroke-width": r.stroke.axis,
		"marker-end": `url(#${b})`
	}), Y(e.axisLabel ?? "에너지", {
		x: S - 6,
		y: _ - 6,
		anchor: "end",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	}));
	let k = [];
	if (e.columns.forEach((n, i) => {
		let a = S + 18 + i * (E + T), o = a + E, s = (a + o) / 2, c = y(n.valence[1]), l = y(n.valence[0]), u = y(n.conduction[1]), d = y(n.conduction[0]);
		k.push({
			cx: s,
			x0: a,
			x1: o,
			condMidY: (u + d) / 2,
			valMidY: (c + l) / 2
		});
		let f = [
			L("rect", {
				x: F(a),
				y: F(u),
				width: E,
				height: Math.max(12, d - u),
				fill: r.paper,
				stroke: r.ink,
				"stroke-width": .9
			}),
			L("rect", {
				x: F(a),
				y: F(c),
				width: E,
				height: Math.max(12, l - c),
				fill: r.fills.light,
				stroke: r.ink,
				"stroke-width": .9
			}),
			Y(n.label, {
				x: s,
				y: l + 16,
				anchor: "middle",
				size: r.fontSize.axisLabel,
				theme: r
			})
		], p = n.electrons ?? 0, m = d - 5.5, h = [];
		for (let e = 0; e < p; e++) {
			let t = a + 10 + (E - 20) * e / Math.max(1, p - 1);
			h.push(t), f.push(L("circle", {
				cx: t,
				cy: m,
				r: 2.8,
				fill: "#D4D4D4",
				stroke: r.ink,
				"stroke-width": .85
			}));
		}
		if (p > 0 && e.electronLabel) {
			let t = h[Math.floor(p / 2)];
			f.push(Y(e.electronLabel, {
				x: a + E * .28,
				y: u + 11,
				anchor: "middle",
				size: r.fontSize.dataLabel - 1.5,
				voice: "gothic",
				theme: r
			}), L("line", {
				x1: a + E * .42,
				y1: u + 14,
				x2: t - 2,
				y2: m - 3,
				stroke: r.ink,
				"stroke-width": .65
			}));
		}
		let g = n.holes ?? 0, _ = c + 5.5, v = [];
		for (let e = 0; e < g; e++) {
			let t = a + 10 + (E - 20) * e / Math.max(1, g - 1);
			v.push(t), f.push(L("circle", {
				cx: t,
				cy: _,
				r: 2.8,
				fill: r.paper,
				stroke: r.ink,
				"stroke-width": .85
			}));
		}
		if (g > 0 && e.holeLabel) {
			let t = v[Math.floor(g / 2)];
			f.push(Y(e.holeLabel, {
				x: a + E * .35,
				y: l - 11,
				anchor: "middle",
				size: r.fontSize.dataLabel - 1.5,
				voice: "gothic",
				theme: r
			}), L("line", {
				x1: a + E * .44,
				y1: l - 17,
				x2: t - 1,
				y2: _ + 3.2,
				stroke: r.ink,
				"stroke-width": .65
			}));
		}
		if (n.transition) {
			let e = n.transition.direction === "down";
			if (f.push(L("line", {
				x1: F(s),
				y1: e ? d : c,
				x2: F(s),
				y2: e ? c - 2 : d + 2,
				stroke: r.ink,
				"stroke-width": 1.1,
				"marker-end": `url(#${b})`
			})), n.transition.photonLabel) {
				let e = (d + c) / 2, i = s + Math.min(34, E * .45);
				f.push(ae(s + 3, e, i, t, r, 3, 2.8), Y(n.transition.photonLabel, {
					x: i + 5,
					y: e,
					anchor: "start",
					size: r.fontSize.dataLabel - .5,
					voice: "gothic",
					theme: r
				}));
			}
		}
		x.push(L("g", { class: "kc-band-column" }, f));
	}), k.length >= 2) {
		let t = (k[0].x1 + k[1].x0) / 2;
		if (e.conductionLabel) {
			let n = k[0].condMidY - 2;
			x.push(L("line", {
				x1: k[0].x1 + 2,
				y1: k[0].condMidY,
				x2: t - 24,
				y2: n,
				stroke: r.ink,
				"stroke-width": .65
			}), L("line", {
				x1: k[1].x0 - 2,
				y1: k[1].condMidY,
				x2: t + 24,
				y2: n,
				stroke: r.ink,
				"stroke-width": .65
			}), Y(e.conductionLabel, {
				x: t,
				y: n,
				anchor: "middle",
				size: r.fontSize.dataLabel - 1,
				voice: "gothic",
				theme: r,
				halo: !0
			}));
		}
		if (e.valenceLabel) {
			let n = k[0].valMidY + 6;
			x.push(L("line", {
				x1: k[0].x1 + 2,
				y1: k[0].valMidY,
				x2: t - 28,
				y2: n - 4,
				stroke: r.ink,
				"stroke-width": .65
			}), L("line", {
				x1: k[1].x0 - 2,
				y1: k[1].valMidY,
				x2: t + 28,
				y2: n - 4,
				stroke: r.ink,
				"stroke-width": .65
			}), Y(e.valenceLabel, {
				x: t,
				y: n,
				anchor: "middle",
				size: r.fontSize.dataLabel - 1,
				voice: "gothic",
				theme: r,
				halo: !0
			}));
		}
	}
	return {
		node: Ye({
			width: s,
			height: g,
			spec: e,
			theme: r,
			defs: t,
			body: x,
			embedded: n
		}),
		width: s,
		height: g
	};
}
function Ut(e, t) {
	return e === void 0 ? W(t) : typeof e == "string" ? e : `${e.sign ?? ""}${e.num}/${e.den}${e.suffix ? ` ${e.suffix}` : ""}`;
}
function Wt(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = e.width ?? 285, o = ze(e, r), [s, c] = j(e.levels.map((e) => e.energy)), l = Math.max(1e-6, c - s), u = e.levels.some((e) => typeof e.leftLabel == "object" && e.leftLabel !== null), d = u ? Math.max(88, r.fontSize.tick * 4.4) : Math.max(36, ...e.levels.map((e) => typeof e.leftLabel == "string" ? q(e.leftLabel, r.fontSize.tick) + 12 : 0)), f = Math.max(32, ...e.levels.map((e) => e.rightLabel ? q(e.rightLabel, r.fontSize.tick) + 10 : 0)), p = i + d + 14, m = p, h = a - i - f, g = i + o.topTitleH + Math.max(34, u ? r.fontSize.axisLabel * 2.2 : r.fontSize.axisLabel * 1.6), _ = i + 20 + o.bottomFooterH, v = e.height ?? Math.round(g + 240 + _), y = g, b = v - _, x = (t) => {
		let n = (t - s) / l;
		return e.spacing === "compressed" ? n ** .72 : n;
	}, S = D([0, 1], [b, y]), w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map();
	for (let t of e.levels) w.set(t.id, S(x(t.energy))), T.set(t.id, t);
	let E = ne(t, r), O = [L("line", {
		x1: F(p),
		y1: b + 14,
		x2: F(p),
		y2: y - 22,
		stroke: r.ink,
		"stroke-width": r.stroke.axis,
		"marker-end": `url(#${E})`
	}), Y(e.axisLabel ?? "에너지", {
		x: p - 8,
		y: y - 17,
		anchor: "end",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	})], k = [...e.levels].sort((e, t) => (w.get(e.id) ?? 0) - (w.get(t.id) ?? 0)), A = k.filter((e) => e.leftLabel !== void 0), M = u ? r.fontSize.tick * 2.55 : r.fontSize.tick * 1.45, N = A.map((e) => w.get(e.id));
	for (let e = 1; e < N.length; e++) N[e] - N[e - 1] < M && (N[e] = N[e - 1] + M);
	let P = N.length - 1;
	if (P >= 0) {
		let e = w.get(A[P].id);
		N[P] <= e && (N[P] = e);
	}
	let I = /* @__PURE__ */ new Map();
	A.forEach((e, t) => I.set(e.id, N[t]));
	let R = p - 24, B = k.map((e) => {
		let t = w.get(e.id), n = e.rightLabel ? Y(e.rightLabel, {
			x: h + 6,
			y: t,
			anchor: "start",
			size: r.fontSize.tick,
			theme: r
		}) : null, i = [];
		if (e.leftLabel !== void 0) {
			let n = I.get(e.id) ?? t;
			(Math.abs(n - t) > 1.5 || typeof e.leftLabel == "object") && i.push(L("line", {
				x1: R + 3,
				y1: n,
				x2: p,
				y2: t,
				stroke: r.ink,
				"stroke-width": r.stroke.leader
			})), typeof e.leftLabel == "string" ? i.push(Y(e.leftLabel, {
				x: Math.abs(n - t) > 1.5 ? R : p - 6,
				y: n,
				anchor: "end",
				size: r.fontSize.tick,
				theme: r
			})) : i.push(ye({
				...e.leftLabel,
				x: R,
				y: n,
				anchor: "end",
				size: r.fontSize.tick,
				theme: r
			}));
		}
		let a = e.rightLabel ?? `n=${e.id}`;
		return {
			id: e.id,
			energy: e.energy,
			y: t,
			barX0: m,
			barX1: h,
			rightLabel: J(a),
			rightRichLabel: a,
			leftRichLabel: Ut(e.leftLabel, e.energy),
			rightLabelNode: n,
			leftLabelNodes: i
		};
	}), V = Math.max(1, e.transitions.length), H = [];
	e.transitions.forEach((e, n) => {
		let i = w.get(e.from), a = w.get(e.to), o = T.get(e.from), s = T.get(e.to);
		if (i === void 0 || a === void 0 || !o || !s) return;
		let c = e.xPos ?? (n + 1) / (V + 1), l = F(m + 14 + (h - m - 28) * c), u = a > i ? 1 : -1, d = i + u * 1.5, f = a - u * 2.5, p = (i + a) / 2, g = e.labelSide ?? "right", _ = null;
		e.wavy && (_ = ae(l + 3, p, l + 24, t, r, 2.5, 2.6));
		let v = e.label ? Y(e.label, {
			x: l + (e.wavy ? 28 : g === "right" ? 5 : -5),
			y: p,
			anchor: e.wavy || g === "right" ? "start" : "end",
			size: r.fontSize.dataLabel,
			theme: r
		}) : null, y = e.label ?? `${o.rightLabel ?? e.from} → ${s.rightLabel ?? e.to}`;
		H.push({
			ti: n,
			key: `tr-${n}-${e.from}-${e.to}`,
			from: e.from,
			to: e.to,
			fromLabel: o.rightLabel ?? `*n*=${e.from}`,
			toLabel: s.rightLabel ?? `*n*=${e.to}`,
			deltaEnergy: Math.abs(o.energy - s.energy),
			direction: s.energy < o.energy ? "emission" : "absorption",
			x: l,
			y1: d,
			y2: f,
			length: Math.abs(f - d),
			label: J(y),
			richLabel: y,
			labelNode: v,
			wavyNode: _
		});
	});
	let { header: U, footer: ee } = Je({
		width: a,
		height: v,
		spec: e,
		theme: r,
		embedded: n
	}), te = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: a,
		height: v,
		axisX: p,
		barX0: m,
		barX1: h,
		arrowId: E,
		energyUnit: e.energyUnit ?? "",
		axisNodes: O,
		levels: B,
		transitions: H,
		defsNodes: te,
		headerNodes: U,
		footerNodes: ee
	};
}
function Gt(e, t = new z(), n = !1) {
	let r = Wt(e, t, n), i = [...r.axisNodes], a = [], o = [];
	for (let e of r.levels) a.push(L("line", {
		x1: e.barX0,
		y1: F(e.y),
		x2: e.barX1,
		y2: F(e.y),
		stroke: r.theme.ink,
		"stroke-width": Math.max(1.9, r.theme.stroke.dataLine * .8)
	})), e.rightLabelNode && a.push(e.rightLabelNode), o.push(...e.leftLabelNodes);
	i.push(L("g", { class: "kc-energy-levels" }, a)), i.push(L("g", { class: "kc-energy-left-labels" }, o));
	let s = [];
	for (let e of r.transitions) s.push(L("line", {
		x1: e.x,
		y1: e.y1,
		x2: e.x,
		y2: e.y2,
		stroke: r.theme.ink,
		"stroke-width": Math.max(1, r.theme.stroke.axis * .9),
		"marker-end": `url(#${r.arrowId})`
	})), e.wavyNode && s.push(e.wavyNode), e.labelNode && s.push(e.labelNode);
	return i.push(L("g", { class: "kc-energy-transitions" }, s)), {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Kt(e, t, n) {
	if (!(n > 0) || t >= n - .05) return e;
	let r = P(n + 4);
	if (t <= .01) return `0 ${r}`;
	let i = e ? e.trim().split(/[\s,]+/).map(Number).filter((e) => Number.isFinite(e) && e > 0) : [];
	if (i.length === 0) return `${P(t)} ${r}`;
	let a = i.length % 2 == 1 ? [...i, ...i] : i, o = [], s = 0, c = 0;
	for (; s < t - 1e-4 && c < 2048;) {
		let e = a[c % a.length], n = c % 2 == 0;
		if (s + e <= t) o.push(P(e)), s += e, c++;
		else return n ? o.push(P(t - s), r) : o.push(r), o.join(" ");
	}
	return o.length === 0 ? `0 ${r}` : (o.length % 2 == 1 ? o.push(r) : o[o.length - 1] = r, o.join(" "));
}
function qt(e, t, n, r, i = 12) {
	let a = 0, o = e.x, s = e.y;
	for (let c = 1; c <= i; c++) {
		let l = c / i, u = 1 - l, d = u * u * u * e.x + 3 * u * u * l * t.x + 3 * u * l * l * n.x + l * l * l * r.x, f = u * u * u * e.y + 3 * u * u * l * t.y + 3 * u * l * l * n.y + l * l * l * r.y;
		a += Math.hypot(d - o, f - s), o = d, s = f;
	}
	return a;
}
function Jt(e, t, n, r = 10) {
	let i = 0, a = e.x, o = e.y;
	for (let s = 1; s <= r; s++) {
		let c = s / r, l = 1 - c, u = l * l * e.x + 2 * l * c * t.x + c * c * n.x, d = l * l * e.y + 2 * l * c * t.y + c * c * n.y;
		i += Math.hypot(u - a, d - o), a = u, o = d;
	}
	return i;
}
function Yt(e) {
	let t = e.length;
	if (t < 2) return [];
	let n = e.every((t, n) => n === 0 || t.x > e[n - 1].x), r = [];
	if (!n) {
		for (let n = 0; n < t - 1; n++) {
			let i = e[Math.max(0, n - 1)], a = e[n], o = e[n + 1], s = e[Math.min(t - 1, n + 2)];
			r.push({
				c1: {
					x: a.x + (o.x - i.x) / 6,
					y: a.y + (o.y - i.y) / 6
				},
				c2: {
					x: o.x - (s.x - a.x) / 6,
					y: o.y - (s.y - a.y) / 6
				}
			});
		}
		return r;
	}
	let i = [], a = [], o = [];
	for (let n = 0; n < t - 1; n++) i.push(e[n + 1].x - e[n].x), a.push(e[n + 1].y - e[n].y), o.push(a[n] / (i[n] || 1));
	let s = Array(t);
	s[0] = o[0], s[t - 1] = o[t - 2];
	for (let e = 1; e < t - 1; e++) o[e - 1] * o[e] <= 0 ? s[e] = 0 : s[e] = 3 * (i[e - 1] + i[e]) / ((2 * i[e] + i[e - 1]) / o[e - 1] + (i[e] + 2 * i[e - 1]) / o[e]);
	for (let n = 0; n < t - 1; n++) {
		let t = i[n] / 3;
		r.push({
			c1: {
				x: e[n].x + t,
				y: e[n].y + s[n] * t
			},
			c2: {
				x: e[n + 1].x - t,
				y: e[n + 1].y - s[n + 1] * t
			}
		});
	}
	return r;
}
function Xt(e) {
	let t = Math.max(16, Math.min(480, Math.round(e.samples ?? 96))), n = e.to - e.from;
	if (!(e.period > 0) || !Number.isFinite(n)) return [];
	let r = e.phase ?? 0, i = e.offset ?? 0, a = e.kind ?? "sin", o = [];
	for (let s = 0; s <= t; s++) {
		let c = e.from + n * s / t, l = 2 * Math.PI * (c - r) / e.period, u = a === "cos" ? Math.cos(l) : a === "sin2" ? Math.sin(l) * Math.sin(l) : Math.sin(l), d = e.amplitude;
		if (e.beatPeriod && e.beatPeriod > 0) {
			let t = e.beatMin ?? .35, n = t + (1 - t) * Math.abs(Math.sin(Math.PI * (c - r) / e.beatPeriod));
			d *= n;
		}
		o.push([c, i + d * u]);
	}
	return o;
}
function Zt(e) {
	if (!(e.period > 0)) return [];
	let t = Math.min(e.from, e.to), n = Math.max(e.from, e.to), r = e.period / 4, i = e.phase ?? 0, a = Math.ceil((t - i) / r - 1e-6), o = Math.floor((n - i) / r + 1e-6), s = [t];
	for (let e = a; e <= o && s.length < 48; e++) {
		let a = i + e * r;
		a > t + 1e-6 && a < n - 1e-6 && s.push(Number(a.toPrecision(10)));
	}
	return s.push(n), s;
}
function Qt(e) {
	return e.wave ? Xt(e.wave) : e.points ?? [];
}
function $t(e, t, n) {
	return e.map((e) => {
		if (e === null) return null;
		let r = Array.isArray(e) ? {
			x: e[0],
			y: e[1]
		} : e, i = t(r.x), a = n(r.y);
		if (i === void 0 || !Number.isFinite(i) || !Number.isFinite(a)) return null;
		let o = r.cp1 ? (() => {
			let e = t(r.cp1[0]), i = n(r.cp1[1]);
			return e !== void 0 && Number.isFinite(e) && Number.isFinite(i) ? {
				x: e,
				y: i
			} : void 0;
		})() : void 0, s = r.cp2 ? (() => {
			let e = t(r.cp2[0]), i = n(r.cp2[1]);
			return e !== void 0 && Number.isFinite(e) && Number.isFinite(i) ? {
				x: e,
				y: i
			} : void 0;
		})() : void 0;
		return {
			x: i,
			y: a,
			dataX: r.x,
			dataY: r.y,
			segment: r.segment,
			cp1: o,
			cp2: s,
			label: r.label,
			labelOffset: r.labelOffset,
			marker: r.marker
		};
	});
}
function en(e, t, n, r = 0) {
	if (e.length === 0) return {
		points: [],
		segments: [],
		pathD: "",
		areaD: null,
		startOffset: r,
		length: 0,
		areaCenter: null
	};
	if (e.length === 1) return {
		points: e,
		segments: [],
		pathD: `M ${P(e[0].x)} ${P(e[0].y)}`,
		areaD: null,
		startOffset: r,
		length: 0,
		areaCenter: null
	};
	let i = e.some((e, n) => n > 0 && (e.segment ?? t) === "smooth") ? Yt(e) : null, a = [`M ${P(e[0].x)} ${P(e[0].y)}`], o = [], s = 0;
	for (let n = 0; n < e.length - 1; n++) {
		let r = e[n], c = e[n + 1], l = c.segment ?? t;
		if (l === "smooth" && i) {
			let { c1: e, c2: t } = i[n];
			a.push(`C ${P(e.x)} ${P(e.y)} ${P(t.x)} ${P(t.y)} ${P(c.x)} ${P(c.y)}`);
			let u = qt(r, e, t, c);
			o.push({
				from: r,
				to: c,
				kind: l,
				c1: e,
				c2: t,
				length: u
			}), s += u;
		} else if (l === "sigmoid") {
			let e = (r.x + c.x) / 2, t = {
				x: e,
				y: r.y
			}, n = {
				x: e,
				y: c.y
			};
			a.push(`C ${P(t.x)} ${P(t.y)} ${P(n.x)} ${P(n.y)} ${P(c.x)} ${P(c.y)}`);
			let i = qt(r, t, n, c);
			o.push({
				from: r,
				to: c,
				kind: l,
				c1: t,
				c2: n,
				length: i
			}), s += i;
		} else if (l === "quad" && c.cp1) {
			a.push(`Q ${P(c.cp1.x)} ${P(c.cp1.y)} ${P(c.x)} ${P(c.y)}`);
			let e = Jt(r, c.cp1, c);
			o.push({
				from: r,
				to: c,
				kind: l,
				c1: c.cp1,
				length: e
			}), s += e;
		} else if (l === "cubic" && c.cp1 && c.cp2) {
			a.push(`C ${P(c.cp1.x)} ${P(c.cp1.y)} ${P(c.cp2.x)} ${P(c.cp2.y)} ${P(c.x)} ${P(c.y)}`);
			let e = qt(r, c.cp1, c.cp2, c);
			o.push({
				from: r,
				to: c,
				kind: l,
				c1: c.cp1,
				c2: c.cp2,
				length: e
			}), s += e;
		} else if (l === "step-after") {
			a.push(`H ${P(c.x)} V ${P(c.y)}`);
			let e = Math.abs(c.x - r.x) + Math.abs(c.y - r.y);
			o.push({
				from: r,
				to: c,
				kind: l,
				length: e
			}), s += e;
		} else if (l === "step-before") {
			a.push(`V ${P(c.y)} H ${P(c.x)}`);
			let e = Math.abs(c.y - r.y) + Math.abs(c.x - r.x);
			o.push({
				from: r,
				to: c,
				kind: l,
				length: e
			}), s += e;
		} else {
			a.push(`L ${P(c.x)} ${P(c.y)}`);
			let e = Math.hypot(c.x - r.x, c.y - r.y);
			o.push({
				from: r,
				to: c,
				kind: "linear",
				length: e
			}), s += e;
		}
	}
	let c = a.join(" "), l = null, u = null;
	if (n !== null) {
		let t = e[0], r = e[e.length - 1];
		l = `${c} L ${P(r.x)} ${P(n)} L ${P(t.x)} ${P(n)} Z`;
		let i = 0, a = 0, s = 0;
		for (let e of o) for (let t = 0; t < 6; t++) {
			let r = nn(e, (t + .5) / 6), o = Math.abs(n - r.y) * (Math.abs(e.to.x - e.from.x) / 6);
			i += o, a += r.x * o, s += (r.y + n) / 2 * o;
		}
		u = i > 0 ? {
			x: a / i,
			y: s / i
		} : {
			x: (t.x + r.x) / 2,
			y: (t.y + r.y + n) / 3
		};
	}
	return {
		points: e,
		segments: o,
		pathD: c,
		areaD: l,
		startOffset: r,
		length: s,
		areaCenter: u
	};
}
function tn(e, t = "linear", n = null) {
	let r = [], i = [], a = 0;
	if (t === "step-open") {
		let t = e.filter((e) => e !== null);
		for (let e = 0; e < t.length - 1; e++) {
			let o = t[e], s = t[e + 1], c = en([o, {
				...s,
				y: o.y,
				dataY: o.dataY
			}], "linear", n, a);
			if (r.push(c), a += c.length, Math.abs(s.y - o.y) > .5) {
				let e = Math.hypot(0, s.y - o.y);
				i.push({
					x1: s.x,
					y1: o.y,
					x2: s.x,
					y2: s.y,
					style: "dashed",
					startOffset: a,
					length: e
				}), a += e;
			}
		}
		return {
			runs: r,
			jumps: i,
			totalLength: a
		};
	}
	let o = t ?? "linear", s = [], c = () => {
		if (s.length > 0) {
			let e = en(s, o, n, a);
			r.push(e), a += e.length, s = [];
		}
	};
	for (let t of e) if (t === null) c();
	else if (s.length > 0 && (t.segment === "jump-dashed" || t.segment === "jump-solid")) {
		let e = s[s.length - 1];
		c();
		let n = Math.hypot(t.x - e.x, t.y - e.y);
		i.push({
			x1: e.x,
			y1: e.y,
			x2: t.x,
			y2: t.y,
			style: t.segment === "jump-solid" ? "solid" : "dashed",
			startOffset: a,
			length: n
		}), a += n, s.push({
			...t,
			segment: void 0
		});
	} else s.push(t);
	return c(), {
		runs: r,
		jumps: i,
		totalLength: a
	};
}
function nn(e, t) {
	let n = 1 - t;
	return (e.kind === "smooth" || e.kind === "sigmoid" || e.kind === "cubic") && e.c1 && e.c2 ? {
		x: n * n * n * e.from.x + 3 * n * n * t * e.c1.x + 3 * n * t * t * e.c2.x + t * t * t * e.to.x,
		y: n * n * n * e.from.y + 3 * n * n * t * e.c1.y + 3 * n * t * t * e.c2.y + t * t * t * e.to.y
	} : e.kind === "quad" && e.c1 ? {
		x: n * n * e.from.x + 2 * n * t * e.c1.x + t * t * e.to.x,
		y: n * n * e.from.y + 2 * n * t * e.c1.y + t * t * e.to.y
	} : e.kind === "step-after" ? {
		x: e.from.x + (e.to.x - e.from.x) * t,
		y: t >= 1 ? e.to.y : e.from.y
	} : e.kind === "step-before" ? {
		x: e.from.x + (e.to.x - e.from.x) * t,
		y: t <= 0 ? e.from.y : e.to.y
	} : {
		x: e.from.x + (e.to.x - e.from.x) * t,
		y: e.from.y + (e.to.y - e.from.y) * t
	};
}
function rn(e, t, n) {
	let r = 1e-6, i = null;
	for (let n of e.runs) for (let e of n.points) Math.abs(e.dataX - t) <= r && (i = e);
	if (i) return {
		x: i.x,
		y: i.y,
		dataY: i.dataY
	};
	for (let i of e.runs) for (let e of i.segments) {
		let i = Math.min(e.from.dataX, e.to.dataX), a = Math.max(e.from.dataX, e.to.dataX);
		if (t < i - r || t > a + r) continue;
		let o = e.to.dataX - e.from.dataX;
		if (Math.abs(o) <= r) continue;
		let s = Math.max(0, Math.min(1, (t - e.from.dataX) / o));
		if (e.kind === "linear" || e.kind === "step-after" || e.kind === "step-before") {
			let t = nn(e, s), n = e.kind === "linear" ? e.from.dataY + (e.to.dataY - e.from.dataY) * s : e.kind === "step-after" ? s >= 1 ? e.to.dataY : e.from.dataY : s <= 0 ? e.from.dataY : e.to.dataY;
			return {
				x: t.x,
				y: t.y,
				dataY: n
			};
		}
		let c = e.from.x + (e.to.x - e.from.x) * s, l = e.to.x >= e.from.x ? 1 : -1, u = 0, d = 1;
		for (let t = 0; t < 14; t++) {
			let t = (u + d) / 2;
			(nn(e, t).x - c) * l < 0 ? u = t : d = t;
		}
		let f = nn(e, (u + d) / 2);
		return {
			x: f.x,
			y: f.y,
			dataY: n(f.y)
		};
	}
	return null;
}
function an(e, t, n) {
	let r = 1e-6, i = null;
	for (let n of e.runs) for (let e of n.points) Math.abs(e.dataY - t) <= r && (i = e);
	if (i) return {
		x: i.x,
		y: i.y,
		dataX: i.dataX
	};
	for (let i of e.runs) for (let e of i.segments) {
		let i = Math.min(e.from.dataY, e.to.dataY), a = Math.max(e.from.dataY, e.to.dataY);
		if (t < i - r || t > a + r) continue;
		let o = e.to.dataY - e.from.dataY;
		if (Math.abs(o) <= r) continue;
		let s = Math.max(0, Math.min(1, (t - e.from.dataY) / o));
		if (e.kind === "linear") {
			let t = nn(e, s);
			return {
				x: t.x,
				y: t.y,
				dataX: e.from.dataX + (e.to.dataX - e.from.dataX) * s
			};
		}
		let c = e.from.y + (e.to.y - e.from.y) * s, l = e.to.y >= e.from.y ? 1 : -1, u = 0, d = 1;
		for (let t = 0; t < 14; t++) {
			let t = (u + d) / 2;
			(nn(e, t).y - c) * l < 0 ? u = t : d = t;
		}
		let f = nn(e, (u + d) / 2);
		return {
			x: f.x,
			y: f.y,
			dataX: n(f.x)
		};
	}
	return null;
}
function on(e) {
	let t = [], n = [], r = [], i = [];
	for (let a of e.series) {
		let e = a.xAxis === "x2" ? n : t, o = a.axis === "y2" ? i : r;
		for (let t of Qt(a)) {
			if (t === null) continue;
			let n = Array.isArray(t) ? {
				x: t[0],
				y: t[1]
			} : t;
			Number.isFinite(n.x) && e.push(n.x), Number.isFinite(n.y) && o.push(n.y);
		}
	}
	return {
		x1s: t,
		x2s: n,
		y1s: r,
		y2s: i
	};
}
function sn(e, t, n, r) {
	if (!e) return [];
	let i = [];
	if (e.topCorners) {
		let [r, a] = e.topCorners, o = t.y - n.fontSize.axisLabel * .72;
		r && i.push(Y(r, {
			x: t.x,
			y: o,
			anchor: "middle",
			size: n.fontSize.axisLabel,
			theme: n
		})), a && i.push(Y(a, {
			x: t.x + t.w,
			y: o,
			anchor: "middle",
			size: n.fontSize.axisLabel,
			theme: n
		}));
	}
	if (e.left) {
		let a = n.fontSize.axisLabel - .5, o = t.x - Math.max(15, a * .95), s = ne(r, n, "ind-arrow", .85), c = [...e.left.label.replace(/\s+/g, "")].length * a * 1.05;
		if (e.left.direction === "down") {
			let r = t.y + Math.min(t.h * .28, c / 2 + 8);
			i.push(xe(e.left.label, {
				x: o,
				cy: r,
				size: a,
				voice: e.left.voice ?? "gothic",
				theme: n
			}));
			let l = r + c / 2 + 6, u = Math.min(t.y + t.h - 4, l + 28);
			i.push(L("line", {
				x1: F(o),
				y1: F(l),
				x2: F(o),
				y2: F(u),
				stroke: n.ink,
				"stroke-width": n.stroke.axis,
				"marker-end": `url(#${s})`
			}));
		} else {
			let r = t.y + t.h / 2 + 12;
			i.push(xe(e.left.label, {
				x: o,
				cy: r,
				size: a,
				voice: e.left.voice ?? "gothic",
				theme: n
			}));
			let l = r - c / 2 - 4, u = Math.max(t.y + 4, l - 28);
			i.push(L("line", {
				x1: F(o),
				y1: F(l),
				x2: F(o),
				y2: F(u),
				stroke: n.ink,
				"stroke-width": n.stroke.axis,
				"marker-end": `url(#${s})`
			}));
		}
	}
	if (e.bottom) {
		let a = n.fontSize.axisLabel - .5, o = t.y + t.h + a * .95 + 4, s = ne(r, n, "ind-arrow", .85), c = q(e.bottom.label, a);
		if (e.bottom.direction === "right") {
			let r = t.x + t.w, c = r - 22, l = c - 5;
			i.push(Y(e.bottom.label, {
				x: l,
				y: o,
				anchor: "end",
				size: a,
				voice: e.bottom.voice ?? "gothic",
				theme: n
			}), L("line", {
				x1: F(c),
				y1: F(o),
				x2: F(r),
				y2: F(o),
				stroke: n.ink,
				"stroke-width": n.stroke.axis,
				"marker-end": `url(#${s})`
			}));
		} else {
			let r = t.x, l = r + 22;
			i.push(L("line", {
				x1: F(l),
				y1: F(o),
				x2: F(r),
				y2: F(o),
				stroke: n.ink,
				"stroke-width": n.stroke.axis,
				"marker-end": `url(#${s})`
			}), Y(e.bottom.label, {
				x: l + 5 + c / 2,
				y: o,
				anchor: "middle",
				size: a,
				voice: e.bottom.voice ?? "gothic",
				theme: n
			}));
		}
	}
	return i;
}
function cn(e, t, n, r) {
	let i = e.frame ?? "box", a = e.padding ?? 8, o = e.width ?? 360, s = ze(e, t), { x1s: c, x2s: l, y1s: u, y2s: d } = on(e), f = !!e.x2Axis || l.length > 0, p = !!e.y2Axis || d.length > 0, m = e.xAxis?.domain ?? E(...j(c.length ? c : [0, 1]), 5, {
		zero: e.xAxis?.zero ?? !1,
		step: e.xAxis?.step
	}), h = e.xAxis?.reverse ? [m[1], m[0]] : m, g = f ? e.x2Axis?.domain ?? E(...j(l.length ? l : [0, 1]), 5, {
		zero: e.x2Axis?.zero ?? !1,
		step: e.x2Axis?.step
	}) : null, _ = g ? e.x2Axis?.reverse ? [g[1], g[0]] : g : null, v = e.yAxis?.domain ?? E(...j(u.length ? u : [0, 1]), 5, {
		zero: e.yAxis?.zero ?? !1,
		step: e.yAxis?.step
	}), y = e.yAxis?.reverse ? [v[1], v[0]] : v, b = p ? e.y2Axis?.domain ?? E(...j(d.length ? d : [0, 1]), 5, {
		zero: e.y2Axis?.zero ?? !1,
		step: e.y2Axis?.step
	}) : null, x = b ? e.y2Axis?.reverse ? [b[1], b[0]] : b : null, S = Le(e.yAxis?.scale === "log" ? O(y, [100, 0]) : D(y, [100, 0]), e.yAxis, 5), C = x ? e.y2Axis?.scale === "log" ? O(x, [100, 0]) : D(x, [100, 0]) : null, w = C ? Le(C, e.y2Axis, 5) : [], T = Le(e.xAxis?.scale === "log" ? O(h, [0, 100]) : D(h, [0, 100]), e.xAxis, 5), A = _ ? e.x2Axis?.scale === "log" ? O(_, [0, 100]) : D(_, [0, 100]) : null, M = A ? Le(A, e.x2Axis, 5) : [], N = e.series.some((e) => !!e.directLabel), P = N || e.series.length <= 1 ? "none" : "bottom-right", F = e.legend?.position ?? (e.legend?.origin ? "top-left" : P), I = e.legend?.layout ?? (F === "bottom" || F === "top" ? "row" : "column"), L = {
		padX: e.legend?.padX,
		padY: e.legend?.padY,
		columns: e.legend?.columns,
		swatchSize: e.legend?.swatchSize,
		rowHeight: e.legend?.rowHeight
	}, R = F === "none" ? {
		width: 0,
		height: 0,
		layout: I
	} : ut(r, I, t, e.legend?.swatchStyle, L), z = !e.legend?.origin && F === "bottom" && R.height > 0 ? R.height + 10 : 0, B = !e.legend?.origin && F === "top" && R.height > 0 ? R.height + 10 : 0, V = e.xAxis?.position === "top", H = !!e.xAxis?.crossZero, U = !!e.yAxis?.crossZero, ee = e.axisIndicators?.left ? Math.max(24, t.fontSize.axisLabel + 12) : 0, te = !!e.annotations?.some((e) => e.kind === "span" && e.y === void 0 && (e.position ?? "top") === "top"), ne = !!e.annotations?.some((e) => e.kind === "event" && e.position === "top"), re = !!e.annotations?.some((e) => e.kind === "event" && (e.position ?? "bottom") === "bottom"), ie = Math.max(e.axisIndicators?.topCorners ? t.fontSize.axisLabel + 8 : 0, te ? t.fontSize.dataLabel + 18 : 0, ne ? t.fontSize.tick + 22 : 0), ae = Math.max(e.axisIndicators?.bottom ? t.fontSize.axisLabel + 14 : 0, re ? t.fontSize.tick * 2 + 22 : 0), W = a + Math.max(ee, U ? 16 : He(S, e.yAxis, t)), oe = N ? Math.max(...e.series.filter((e) => e.directLabel).map((e) => q(e.label, t.fontSize.dataLabel) + 12), 18) : 0, se = e.xAxis?.unit ? q(e.xAxis.unit, t.fontSize.unit) + 12 : 0, G = !!e.annotations?.some((e) => e.kind === "span" && e.orientation === "vertical" && e.x === void 0 && (e.position ?? "right") === "right"), ce = x ? He(w, e.y2Axis, t) : 0, le = !e.legend?.origin && F === "right" ? R.width + 12 : 0, ue = G ? Math.max(34, t.fontSize.dataLabel * 1.8) : 0, K = a + Math.max(i === "axes" ? 20 : 12, oe, se, ce + le, ue), J = e.x2Axis?.position ?? (V ? "bottom" : "top"), de = V || f && J === "top", fe = V ? e.xAxis : f && J === "top" ? e.x2Axis : void 0, pe = V ? f && J === "bottom" ? e.x2Axis : void 0 : e.xAxis, me = Math.max(ie, de ? (fe?.hideLabels ? 8 : Math.max(22, t.fontSize.tick * 1.25)) + (fe?.label ? Math.max(20, t.fontSize.axisLabel * 1.2) : 0) : e.yAxis?.unit || e.yAxis?.label && e.yAxis.verticalStack === !1 ? e.yAxis?.unit && e.yAxis?.label && e.yAxis.verticalStack === !1 ? 36 : 22 : i === "axes" ? 18 : 8), he = a + s.topTitleH + B + me, ge = V ? M : T, Y = !!pe && !pe?.hideLabels && ge.some((e) => !!e.label), _e = pe?.hideLabels ? 8 : Math.max(22, t.fontSize.tick * 1.25), ve = pe?.label ? i === "axes" && (!Y || q(pe.label, t.fontSize.axisLabel) <= Math.max(36, t.fontSize.axisLabel * 2.25)) ? Math.max(6, t.fontSize.axisLabel * .35) : Math.max(20, t.fontSize.axisLabel * 1.2) : 0, ye = Math.max(ae, !pe || H ? Math.max(12, e.yAxis?.arrowStart || i === "axes" && e.yAxis?.reverse ? 20 : 12) : _e + ve), be = a + ye + z + s.bottomFooterH, xe = e.height ?? Math.round((e.plotRect ? e.plotRect.y + e.plotRect.h : he + 200) + be), X = e.plotRect ?? {
		x: W,
		y: he,
		w: Math.max(80, o - W - K),
		h: Math.max(80, xe - he - be)
	}, Se = e.categories ? k(e.categories, [X.x, X.x + X.w], .2, .25) : null, Ce = e.xAxis?.scale === "log" ? O(h, [X.x, X.x + X.w]) : D(h, [X.x, X.x + X.w]), we = _ ? e.x2Axis?.scale === "log" ? O(_, [X.x, X.x + X.w]) : D(_, [X.x, X.x + X.w]) : null, Te = e.yAxis?.scale === "log" ? O(y, [X.y + X.h, X.y]) : D(y, [X.y + X.h, X.y]), Ee = x ? e.y2Axis?.scale === "log" ? O(x, [X.y + X.h, X.y]) : D(x, [X.y + X.h, X.y]) : null, De = H ? Te(0) : void 0, Oe = U ? Ce(0) : void 0, ke = De ?? (V ? X.y : X.y + X.h), Ae = Oe ?? X.x, je = (t, n) => n === "x2" && we ? we(Number(t)) : Se ? typeof t == "string" ? Se.center(t) : Se.center(e.categories[t] ?? "") : Ce(Number(t)), Me = (e, t) => t === "y2" && Ee ? Ee(e) : Te(e), Ne, Pe;
	if (e.gridBounds) {
		let t = e.gridBounds.xMin === void 0 ? X.x : Ce(e.gridBounds.xMin), n = e.gridBounds.xMax === void 0 ? X.x + X.w : Ce(e.gridBounds.xMax);
		Ne = [Math.min(t, n), Math.max(t, n)];
		let r = e.gridBounds.yMax === void 0 ? X.y : Te(e.gridBounds.yMax), i = e.gridBounds.yMin === void 0 ? X.y + X.h : Te(e.gridBounds.yMin);
		Pe = [Math.min(r, i), Math.max(r, i)];
	}
	let Fe = Ue({
		scale: Te,
		ticks: S,
		axis: e.yAxis,
		side: "left",
		plot: X,
		frame: i,
		theme: t,
		defs: n,
		gridRange: Ne,
		xAxisY: De,
		axisXOverride: Oe
	}), Ie = Ee ? Ue({
		scale: Ee,
		ticks: w,
		axis: e.y2Axis,
		side: "right",
		plot: X,
		frame: i,
		theme: t,
		defs: n,
		gridRange: Ne,
		xAxisY: De
	}) : {
		grid: [],
		axis: []
	}, Re = Se ? {
		grid: [],
		axis: Ge({
			scale: Se,
			axis: e.xAxis,
			plot: X,
			frame: i,
			theme: t,
			defs: n
		})
	} : We({
		scale: Ce,
		ticks: T,
		axis: e.xAxis,
		plot: X,
		frame: i,
		theme: t,
		defs: n,
		axisYOverride: De,
		originX: Oe,
		gridRange: Pe
	}), Be = we ? We({
		scale: we,
		ticks: M,
		axis: {
			...e.x2Axis,
			position: J
		},
		plot: X,
		frame: i,
		theme: t,
		defs: n,
		gridRange: Pe
	}) : {
		grid: [],
		axis: []
	}, Ve = sn(e.axisIndicators, X, t, n);
	return {
		width: o,
		height: xe,
		plot: X,
		xDom: h,
		x2Dom: _,
		yDom: y,
		y2Dom: x,
		xTicks: T,
		x2Ticks: M,
		yTicks: S,
		y2Ticks: w,
		xScale: Ce,
		x2Scale: we,
		yScale: Te,
		y2Scale: Ee,
		catScale: Se,
		xAxisY: ke,
		yAxisX: Ae,
		crossZeroY: De,
		crossZeroX: Oe,
		xToPx: je,
		yToPx: Me,
		legendPos: F,
		legendLayout: I,
		legendMetrics: R,
		bottomAxisH: ye,
		topTitleH: s.topTitleH,
		gridNodes: [
			...Fe.grid,
			...Ie.grid,
			...Re.grid,
			...Be.grid
		],
		axisNodes: [
			...Fe.axis,
			...Ie.axis,
			...Re.axis,
			...Be.axis,
			...Ve
		]
	};
}
function ln(e) {
	return e.replace(/[\t\n]+/g, " ").replace(/\s+/g, " ").trim();
}
function un(e) {
	return J(ln(e));
}
function dn(e) {
	if (!e) return "";
	let t = ln(e), n = /^\((.+)\)$/.exec(t);
	return n ? n[1].trim() : t;
}
function fn(e, t) {
	for (let n of t) if (Math.abs(n.value - e) <= 1e-6) return n.rich;
	return null;
}
function pn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.legend?.items ?? e.series.map((e, t) => ({
		label: e.label,
		kind: "line",
		lineStyle: e.lineStyle ?? V[t % V.length],
		marker: e.marker ?? "none",
		strokeWidth: e.strokeWidth,
		strokeColor: e.strokeColor
	})), s = cn(e, r, t, o), { width: c, height: l, plot: u, xScale: d, x2Scale: f, yScale: p, y2Scale: m, xAxisY: h, yAxisX: g, xToPx: _, yToPx: v } = s, y = e.hoverAxis ?? (e.yAxis?.reverse && e.xAxis?.position === "top" ? "y" : "x"), b = [], x = [], S = [], w = [];
	for (let t of e.xAxis?.ticks ?? []) typeof t == "object" && b.push({
		value: t.value,
		rich: ln(t.label)
	});
	for (let t of e.x2Axis?.ticks ?? []) typeof t == "object" && x.push({
		value: t.value,
		rich: ln(t.label)
	});
	for (let t of e.yAxis?.ticks ?? []) typeof t == "object" && S.push({
		value: t.value,
		rich: ln(t.label)
	});
	for (let t of e.y2Axis?.ticks ?? []) typeof t == "object" && w.push({
		value: t.value,
		rich: ln(t.label)
	});
	for (let t of e.annotations ?? []) t.kind === "dropline" ? (t.xLabel && typeof t.x == "number" && b.push({
		value: t.x,
		rich: ln(t.xLabel)
	}), t.yLabel && (t.axis === "y2" ? w : S).push({
		value: t.y,
		rich: ln(t.yLabel)
	})) : t.kind === "event" && t.label && typeof t.x == "number" && b.push({
		value: t.x,
		rich: ln(t.label)
	});
	e.categories && e.categories.forEach((e, t) => b.push({
		value: t,
		rich: ln(e)
	}));
	let T = dn(e.xAxis?.unit), E = dn(e.x2Axis?.unit), D = dn(e.yAxis?.unit), O = dn(e.y2Axis?.unit), k = J(T), A = J(D), j = (e, t, n) => {
		let r = fn(e, t);
		if (r) return {
			rich: r,
			plain: un(r)
		};
		let i = W(Math.abs(e) >= 100 ? Math.round(e * 10) / 10 : Math.round(e * 100) / 100), a = n ? `${i} ${n}` : i;
		return {
			rich: a,
			plain: un(a)
		};
	}, M = [...Pe(e.annotations, {
		plotX: u.x,
		plotY: u.y,
		plotW: u.w,
		plotH: u.h,
		xAxisY: h,
		yAxisX: g,
		xToPx: _,
		yToPx: v,
		theme: r,
		defs: t
	}), L("g", { class: "kc-grid" }, s.gridNodes)], N = [], P = [];
	e.series.forEach((e, n) => {
		let i = e.axis === "y2" && m ? "y2" : "y", a = e.xAxis === "x2" && f ? "x2" : "x", o = Qt(e), s = e.wave ? "smooth" : e.curve, c = tn($t(o, (e) => _(e, a), (e) => v(e, i)), s, e.areaFill ? e.areaBaseY === void 0 ? h : v(e.areaBaseY, i) : null), l = e.strokeColor ?? r.ink, u = e.strokeWidth ?? r.stroke.dataLine, d = e.lineStyle ?? V[n % V.length], p = U(d), g = e.lineJoin ?? (e.curve === "smooth" || e.curve === "sigmoid" ? "round" : "miter"), b = e.marker ?? "none", x = e.markerRadius ?? 3, S = e.arrowEnd ? ne(t, {
			...r,
			ink: l
		}, l === r.ink ? "arrow" : `arrow-${l.replace(/[^a-zA-Z0-9]/g, "")}`) : null, C = e.areaFill ? ee(e.areaFill, t, r, n) : null, w = e.areaOpacity ?? .85, T = [];
		if (e.areaLabel && c.runs.length > 0) {
			let t = c.runs.find((e) => e.areaCenter) ?? c.runs[0];
			if (t.areaCenter) {
				let [n, i] = e.areaLabelOffset ?? [0, 0];
				T.push(Y(e.areaLabel, {
					x: t.areaCenter.x + n,
					y: t.areaCenter.y + i,
					anchor: "middle",
					size: r.fontSize.dataLabel,
					theme: r
				}));
			}
		}
		let E = [], D = [], O = [];
		e.wave && y === "x" && P.push(...Zt(e.wave));
		for (let t of c.runs) {
			let n = t.startOffset;
			t.points.forEach((i, a) => {
				a > 0 && t.segments[a - 1] && (n += t.segments[a - 1].length), e.wave || P.push(y === "y" ? i.dataY : i.dataX);
				let o = i.marker ?? b;
				if (o && o !== "none") {
					let e = te(o, i.x, i.y, x, r);
					e && (E.push(e), D.push({
						arcOffset: n,
						node: e
					}));
				}
				if (i.label) {
					let [e, t] = i.labelOffset ?? [0, -11];
					O.push(Y(i.label, {
						x: i.x + e,
						y: i.y + t,
						anchor: e > 4 ? "start" : e < -4 ? "end" : "middle",
						size: r.fontSize.dataLabel,
						theme: r,
						halo: !0
					}));
				}
			}), e.curve === "step-open" && t.points.length === 2 && y === "x" && P.push((t.points[0].dataX + t.points[1].dataX) / 2);
		}
		let k = [];
		if (e.milestones?.length) for (let t of e.milestones) {
			let e = _(t.x, a), n = v(t.y, i);
			if (e === void 0 || !Number.isFinite(n)) continue;
			P.push(y === "y" ? t.y : t.x);
			let o = te(t.marker ?? "circle", e, n, 3.2, r);
			if (o && k.push(o), t.label) {
				let [i, a] = t.labelOffset ?? [10, 0];
				O.push(Y(t.label, {
					x: e + i,
					y: n + a,
					anchor: i > 4 ? "start" : i < -4 ? "end" : "middle",
					size: r.fontSize.dataLabel,
					voice: t.voice,
					theme: r,
					halo: !0
				}));
			}
		}
		if (e.directLabel && c.runs.length > 0) {
			let t = c.runs[0], n = c.runs[c.runs.length - 1], i = e.directLabel === "start" ? t.points[0] : n.points[n.points.length - 1];
			if (i) {
				let [t, n] = e.directLabelOffset ?? [e.directLabel === "start" ? -6 : 6, 0];
				O.push(Y(e.label, {
					x: i.x + t,
					y: i.y + n,
					anchor: e.directLabelAnchor ?? (e.directLabel === "start" ? "end" : "start"),
					baseline: "central",
					size: r.fontSize.dataLabel + 1.5,
					voice: e.directLabelVoice,
					theme: r
				}));
			}
		}
		let A = ln(e.label);
		N.push({
			si: n,
			key: `line-${n}-${un(e.label) || n}`,
			axis: i,
			xAxis: a,
			isStepOpen: e.curve === "step-open",
			label: un(e.label),
			richLabel: A,
			strokeColor: l,
			strokeWidth: u,
			lineStyle: d,
			dashArray: p,
			lineJoin: g,
			marker: b,
			markerRadius: x,
			arrowEndId: S,
			areaFill: C,
			areaOpacity: w,
			geometry: c,
			areaLabelNodes: T,
			markerNodes: E,
			timedMarkers: D,
			milestoneNodes: k,
			directLabelNodes: O
		});
	});
	for (let t of e.annotations ?? []) y === "x" && (t.kind === "dropline" || t.kind === "event") && typeof t.x == "number" && Number.isFinite(t.x) ? P.push(t.x) : y === "y" && t.kind === "dropline" && Number.isFinite(t.y) && P.push(t.y);
	if (y === "y") for (let e of s.yTicks) P.push(e.value);
	P.sort((e, t) => e - t);
	let F = [];
	for (let e of P) (F.length === 0 || Math.abs(e - F[F.length - 1]) > 1e-5) && F.push(e);
	let I = [];
	if (y === "y") for (let e of F) {
		let t = v(e);
		if (!Number.isFinite(t)) continue;
		let n = [];
		for (let r of N) {
			let i = r.xAxis === "x2" ? x : b, a = r.xAxis === "x2" ? E : T, o = r.xAxis === "x2" && f ? (e) => f.invert(e) : (e) => d.invert(e), s = an(r.geometry, e, o);
			if (!s) continue;
			let c = j(s.dataX, i, a);
			n.push({
				si: r.si,
				seriesLabel: r.label,
				seriesRichLabel: r.richLabel,
				dataY: s.dataX,
				px: s.x,
				py: t,
				formattedY: c.plain,
				richY: c.rich,
				strokeColor: r.strokeColor,
				lineStyle: r.lineStyle,
				marker: r.marker
			});
		}
		if (n.length === 0) continue;
		let r = j(e, S, D), i = Math.max(...n.map((e) => e.px));
		I.push({
			index: I.length,
			key: `y:${e}`,
			dataX: e,
			px: i,
			py: t,
			formattedX: r.plain,
			richX: r.rich,
			entries: n
		});
	}
	else for (let e of F) {
		let t = _(e);
		if (t === void 0 || !Number.isFinite(t)) continue;
		let n = [];
		for (let r of N) {
			let i = r.axis === "y2" ? w : S, a = r.axis === "y2" ? O : D, o = r.axis === "y2" && m ? (e) => m.invert(e) : (e) => p.invert(e), s = rn(r.geometry, e, o);
			if (!s) continue;
			let c = j(s.dataY, i, a);
			if (r.isStepOpen) {
				let t = r.geometry.runs.find((t) => t.points.length === 2 && Math.abs(t.points[1].dataX - e) <= 1e-6), n = r.geometry.runs.find((t) => t.points.length === 2 && Math.abs(t.points[0].dataX - e) <= 1e-6);
				if (t && n && Math.abs(t.points[0].dataY - n.points[0].dataY) > 1e-6) {
					let e = j(t.points[0].dataY, i, a), r = j(n.points[0].dataY, i, a);
					c = {
						rich: `${e.rich} → ${r.rich}`,
						plain: `${e.plain} → ${r.plain}`
					};
				}
			}
			n.push({
				si: r.si,
				seriesLabel: r.label,
				seriesRichLabel: r.richLabel,
				dataY: s.dataY,
				px: t,
				py: s.y,
				formattedY: c.plain,
				richY: c.rich,
				strokeColor: r.strokeColor,
				lineStyle: r.lineStyle,
				marker: r.marker
			});
		}
		if (n.length === 0) continue;
		let r = j(e, b, T), i = Math.min(...n.map((e) => e.py));
		I.push({
			index: I.length,
			key: `x:${e}`,
			dataX: e,
			px: t,
			py: i,
			formattedX: r.plain,
			richX: r.rich,
			entries: n
		});
	}
	let R = [], B = Ke(u, i, r);
	B && R.push(B), R.push(L("g", { class: "kc-axes" }, s.axisNodes)), R.push(...Fe(e.annotations, {
		plotX: u.x,
		plotY: u.y,
		plotW: u.w,
		plotH: u.h,
		xAxisY: h,
		xToPx: _,
		yToPx: v,
		theme: r,
		defs: t
	}));
	let H = null;
	if (s.legendPos !== "none" && o.length > 0) {
		let n, i;
		if (e.legend?.origin) [n, i] = e.legend.origin;
		else if (s.legendPos === "bottom") n = u.x + (u.w - s.legendMetrics.width) / 2, i = u.y + u.h + s.bottomAxisH + 2;
		else if (s.legendPos === "top") n = u.x + (u.w - s.legendMetrics.width) / 2, i = a + s.topTitleH + 2;
		else if (s.legendPos === "right") n = u.x + u.w + 10, i = u.y + 4;
		else {
			let t = pt(s.legendPos, u, s.legendMetrics, e.legend?.inset ?? 6);
			n = t.x, i = t.y;
		}
		H = dt({
			items: o,
			x: n,
			y: i,
			layout: s.legendLayout,
			framed: e.legend?.framed,
			columns: e.legend?.columns,
			swatchSize: e.legend?.swatchSize,
			rowHeight: e.legend?.rowHeight,
			swatchStyle: e.legend?.swatchStyle,
			voice: e.legend?.voice,
			padX: e.legend?.padX,
			padY: e.legend?.padY,
			theme: r,
			defs: t
		});
	}
	let { header: re, footer: ie } = Je({
		width: c,
		height: l,
		spec: e,
		theme: r,
		embedded: n
	}), ae = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: c,
		height: l,
		plot: u,
		hoverAxis: y,
		xAxisY: h,
		xUnit: k,
		yUnit: A,
		xUnitRich: T,
		yUnitRich: D,
		series: N,
		stops: I,
		legend: H,
		defsNodes: ae,
		headerNodes: re,
		underlayNodes: M,
		overlayNodes: R,
		footerNodes: ie
	};
}
function mn(e, t = new z(), n = !1) {
	let r = pn(e, t, n), i = [...r.underlayNodes], a = [], o = [], s = [];
	for (let e of r.series) {
		for (let t of e.geometry.runs) e.areaFill && t.areaD && a.push(L("path", {
			d: t.areaD,
			fill: e.areaFill,
			opacity: e.areaOpacity,
			stroke: "none"
		})), t.points.length > 1 && o.push(L("path", {
			d: t.pathD,
			fill: "none",
			stroke: e.strokeColor,
			"stroke-width": e.strokeWidth,
			"stroke-dasharray": e.dashArray,
			"stroke-linejoin": e.lineJoin,
			"stroke-linecap": e.lineJoin === "round" ? "round" : "butt",
			"marker-end": e.arrowEndId ? `url(#${e.arrowEndId})` : void 0
		}));
		for (let t of e.geometry.jumps) o.push(L("line", {
			x1: t.x1,
			y1: t.y1,
			x2: t.x2,
			y2: t.y2,
			stroke: t.style === "solid" ? e.strokeColor : r.theme.ink,
			"stroke-width": t.style === "solid" ? e.strokeWidth : r.theme.stroke.dropLine,
			"stroke-dasharray": t.style === "dashed" ? r.theme.gridDash : void 0
		}));
		o.push(...e.milestoneNodes, ...e.markerNodes), s.push(...e.areaLabelNodes, ...e.directLabelNodes);
	}
	if (a.length > 0 && i.push(L("g", { class: "kc-areas" }, a)), i.push(L("g", { class: "kc-lines" }, o)), s.length > 0 && i.push(L("g", { class: "kc-direct-labels" }, s)), i.push(...r.overlayNodes), r.legend) {
		let e = [];
		r.legend.frameNode && e.push(r.legend.frameNode);
		for (let t of r.legend.items) e.push(...t.nodes);
		i.push(L("g", { class: "kc-legend" }, e));
	}
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function hn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.width ?? 440, s = (Math.max(0, ...e.bands.map((e) => e.row ?? 0)) + 1) * 34 + 10, c = i + a.topTitleH + 6 + s, l = 26 + (e.axisLabel ? 22 : 0), u = e.height ?? Math.round(c + l + a.bottomFooterH + i), d = i + 12, f = o - i - 12, p = e.scale === "log" ? O(e.domain, [d, f]) : D(e.domain, [d, f]), m = Re(e.ticks), h = [], g = [];
	for (let t of e.bands) {
		let e = p(t.from), n = p(t.to);
		if (!Number.isFinite(e) || !Number.isFinite(n)) continue;
		let i = t.row ?? 0, a = c - 14 - i * 34, o = a - 24, s = (e + n) / 2;
		if (g.push(L("line", {
			x1: e,
			y1: F(o),
			x2: n,
			y2: F(o),
			stroke: r.ink,
			"stroke-width": .8
		}), L("line", {
			x1: e,
			y1: F(a),
			x2: n,
			y2: F(a),
			stroke: r.ink,
			"stroke-width": .8
		}), Y(t.label, {
			x: s,
			y: (o + a) / 2,
			anchor: "middle",
			size: r.fontSize.dataLabel,
			voice: "gothic",
			theme: r
		})), t.zoomRange) {
			let o = p(t.zoomRange[0]), s = p(t.zoomRange[1]), l = c - 14 - Math.max(0, i - 1) * 34 - 24;
			g.push(L("line", {
				x1: e,
				y1: F(a),
				x2: o,
				y2: F(l),
				stroke: r.ink,
				"stroke-width": .75,
				"stroke-dasharray": "3 2"
			}), L("line", {
				x1: n,
				y1: F(a),
				x2: s,
				y2: F(l),
				stroke: r.ink,
				"stroke-width": .75,
				"stroke-dasharray": "3 2"
			}));
		}
	}
	h.push(L("g", { class: "kc-number-line-bands" }, g));
	let _ = [L("line", {
		x1: d,
		y1: F(c),
		x2: f,
		y2: F(c),
		stroke: r.ink,
		"stroke-width": r.stroke.axis
	})];
	if (e.minorTicks) for (let t of e.minorTicks) {
		let e = p(t);
		Number.isFinite(e) && _.push(L("line", {
			x1: F(e),
			y1: F(c),
			x2: F(e),
			y2: F(c) - 4.5,
			stroke: r.ink,
			"stroke-width": r.stroke.tick * .85
		}));
	}
	for (let e of m) {
		let t = p(e.value);
		Number.isFinite(t) && _.push(L("line", {
			x1: F(t),
			y1: F(c),
			x2: F(t),
			y2: F(c) - 8,
			stroke: r.ink,
			"stroke-width": r.stroke.tick
		}), Y(e.label, {
			x: t,
			y: c + 15,
			anchor: "middle",
			size: r.fontSize.tick,
			theme: r
		}));
	}
	return e.axisLabel && _.push(Y(e.axisLabel, {
		x: f,
		y: c + 37,
		anchor: "end",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	})), h.push(L("g", { class: "kc-number-line-axis" }, _)), {
		node: Ye({
			width: o,
			height: u,
			spec: e,
			theme: r,
			defs: t,
			body: h,
			embedded: n
		}),
		width: o,
		height: u
	};
}
function gn(e) {
	if (e.length === 0) return {
		d: "",
		length: 0
	};
	if (e.length === 1) return {
		d: `M ${P(e[0].x)} ${P(e[0].y)}`,
		length: 0
	};
	if (e.length === 2) return {
		d: `M ${P(e[0].x)} ${P(e[0].y)} L ${P(e[1].x)} ${P(e[1].y)}`,
		length: Math.hypot(e[1].x - e[0].x, e[1].y - e[0].y)
	};
	let t = [`M ${P(e[0].x)} ${P(e[0].y)}`], n = 0;
	for (let r = 0; r < e.length - 1; r++) {
		let i = e[Math.max(0, r - 1)], a = e[r], o = e[r + 1], s = e[Math.min(e.length - 1, r + 2)], c = a.x + (o.x - i.x) / 6, l = a.y + (o.y - i.y) / 6, u = o.x - (s.x - a.x) / 6, d = o.y - (s.y - a.y) / 6;
		t.push(`C ${P(c)} ${P(l)} ${P(u)} ${P(d)} ${P(o.x)} ${P(o.y)}`), n += Math.hypot(o.x - a.x, o.y - a.y) * 1.04;
	}
	return {
		d: t.join(" "),
		length: n
	};
}
function _n(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "axes", a = e.padding ?? 8, o = e.width ?? 290, s = ze(e, r), c = e.curves.flatMap((e) => e.points.map((e) => e[0])), l = e.curves.flatMap((e) => e.points.map((e) => e[1])), u = e.xAxis?.domain ?? E(...j(c), 4, { zero: e.xAxis?.zero ?? !0 }), d = e.yAxis?.domain ?? E(...j(l), 4, { zero: e.yAxis?.zero ?? !0 }), f = Le(e.yAxis?.scale === "log" ? O(d, [100, 0]) : D(d, [100, 0]), e.yAxis, 4), p = Le(e.xAxis?.scale === "log" ? O(u, [0, 100]) : D(u, [0, 100]), e.xAxis, 4), m = a + He(f, e.yAxis, r), h = a + 18, g = a + s.topTitleH + (e.yAxis?.label && e.yAxis.verticalStack === !1 ? Math.max(22, r.fontSize.axisLabel * 1.2) : 16), _ = a + (e.xAxis?.hideLabels ? 8 : Math.max(22, r.fontSize.tick * 1.25)) + (e.xAxis?.label ? Math.max(20, r.fontSize.axisLabel * 1.15) : 0) + s.bottomFooterH, v = e.height ?? Math.round(g + 150 + _), y = {
		x: m,
		y: g,
		w: Math.max(80, o - m - h),
		h: Math.max(70, v - g - _)
	}, b = e.xAxis?.scale === "log" ? O(u, [y.x, y.x + y.w]) : D(u, [y.x, y.x + y.w]), x = e.yAxis?.scale === "log" ? O(d, [y.y + y.h, y.y]) : D(d, [y.y + y.h, y.y]), S = (e) => b(Number(e)), w = (e) => x(e), T = Ue({
		scale: x,
		ticks: f,
		axis: e.yAxis,
		side: "left",
		plot: y,
		frame: i,
		theme: r,
		defs: t
	}), k = We({
		scale: b,
		ticks: p,
		axis: e.xAxis,
		plot: y,
		frame: i,
		theme: r,
		defs: t
	}), A = [...Pe(e.annotations, {
		plotX: y.x,
		plotY: y.y,
		plotW: y.w,
		plotH: y.h,
		xToPx: S,
		yToPx: w,
		theme: r,
		defs: t
	}), L("g", { class: "kc-grid" }, [...T.grid, ...k.grid])], M = [
		"승화 곡선",
		"융해 곡선",
		"증기 압력 곡선"
	], N = [];
	e.curves.forEach((e, t) => {
		let n = e.points.map(([e, t]) => ({
			x: b(e),
			y: x(t)
		})).filter((e) => Number.isFinite(e.x) && Number.isFinite(e.y));
		if (n.length < 2) return;
		let { d: i, length: a } = gn(n), o = n[Math.floor(n.length / 2)], s = e.label ?? M[t] ?? `상 경계 ${t + 1}`;
		N.push({
			ci: t,
			key: `pc-${t}`,
			label: J(s),
			richLabel: s,
			pathD: i,
			length: a,
			midX: o.x,
			midY: o.y,
			strokeWidth: e.strokeWidth ?? r.stroke.dataLine + .2,
			lineStyle: e.lineStyle ?? "solid",
			dashArray: U(e.lineStyle)
		});
	});
	let P = (e.regions ?? []).map((e, t) => {
		let n = b(e.x), i = x(e.y);
		return {
			ri: t,
			key: `pr-${t}`,
			text: e.text,
			px: n,
			py: i,
			node: Y(e.text, {
				x: n,
				y: i,
				anchor: "middle",
				size: r.fontSize.dataLabel,
				voice: e.voice ?? "gothic",
				theme: r
			})
		};
	}), F = (e, t) => {
		for (let n of t ?? []) if (typeof n == "object" && Math.abs(n.value - e) <= 1e-6) return n.label;
		return W(Math.round(e * 1e3) / 1e3);
	}, I = (e.points ?? []).map((t, n) => {
		let i = b(t.x), a = x(t.y), o = t.marker ?? "circle", s = te(o, i, a, 3.6, r), c = null;
		if (t.label) {
			let [e, n] = t.labelOffset ?? [8, -8];
			c = Y(t.label, {
				x: i + e,
				y: a + n,
				anchor: e > 3 ? "start" : e < -3 ? "end" : "middle",
				size: r.fontSize.dataLabel,
				voice: t.voice,
				theme: r
			});
		}
		let l = F(t.x, e.xAxis?.ticks), u = F(t.y, e.yAxis?.ticks), d = t.label ?? `상태점 ${n + 1}`;
		return {
			pi: n,
			key: `pp-${n}`,
			dataX: t.x,
			dataY: t.y,
			px: i,
			py: a,
			shape: o,
			label: J(d),
			richLabel: d,
			formattedX: J(l),
			richX: l,
			formattedY: J(u),
			richY: u,
			markerNode: s,
			labelNode: c
		};
	}), R = [], B = Ke(y, i, r);
	B && R.push(B), R.push(L("g", { class: "kc-axes" }, [...T.axis, ...k.axis])), R.push(...Fe(e.annotations, {
		plotX: y.x,
		plotY: y.y,
		plotW: y.w,
		plotH: y.h,
		xToPx: S,
		yToPx: w,
		theme: r,
		defs: t
	}));
	let { header: V, footer: H } = Je({
		width: o,
		height: v,
		spec: e,
		theme: r,
		embedded: n
	}), ee = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: o,
		height: v,
		plot: y,
		xAxisTitle: e.xAxis?.label ? e.xAxis.label.replace(/[\t\n]+/g, " ").trim() : "온도",
		yAxisTitle: e.yAxis?.label ? e.yAxis.label.replace(/[\t\n]+/g, " ").trim() : "압력",
		curves: N,
		regions: P,
		points: I,
		defsNodes: ee,
		headerNodes: V,
		underlayNodes: A,
		overlayNodes: R,
		footerNodes: H
	};
}
function vn(e, t = new z(), n = !1) {
	let r = _n(e, t, n), i = [...r.underlayNodes];
	if (i.push(L("g", { class: "kc-phase-curves" }, r.curves.map((e) => L("path", {
		d: e.pathD,
		fill: "none",
		stroke: r.theme.ink,
		"stroke-width": e.strokeWidth,
		"stroke-dasharray": e.dashArray,
		"stroke-linecap": "round"
	})))), r.regions.length > 0 && i.push(L("g", { class: "kc-phase-regions" }, r.regions.map((e) => e.node))), r.points.length > 0) {
		let e = [];
		for (let t of r.points) t.markerNode && e.push(t.markerNode), t.labelNode && e.push(t.labelNode);
		i.push(L("g", { class: "kc-phase-points" }, e));
	}
	return i.push(...r.overlayNodes), {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function yn(e, t, n, r) {
	let i = (r - 90) * Math.PI / 180;
	return {
		x: e + n * Math.cos(i),
		y: t + n * Math.sin(i)
	};
}
function bn(e, t, n, r, i, a) {
	let o = a - i;
	if (o >= 360 - 1e-10) {
		let a = yn(e, t, r, i), o = yn(e, t, r, i + 180);
		if (n <= .1) return `M ${P(a.x)} ${P(a.y)} A ${P(r)} ${P(r)} 0 1 1 ${P(o.x)} ${P(o.y)} A ${P(r)} ${P(r)} 0 1 1 ${P(a.x)} ${P(a.y)} Z`;
		let s = yn(e, t, n, i), c = yn(e, t, n, i + 180);
		return `M ${P(a.x)} ${P(a.y)} A ${P(r)} ${P(r)} 0 1 1 ${P(o.x)} ${P(o.y)} A ${P(r)} ${P(r)} 0 1 1 ${P(a.x)} ${P(a.y)} Z M ${P(s.x)} ${P(s.y)} A ${P(n)} ${P(n)} 0 1 0 ${P(c.x)} ${P(c.y)} A ${P(n)} ${P(n)} 0 1 0 ${P(s.x)} ${P(s.y)} Z`;
	}
	let s = +(o > 180), c = yn(e, t, r, i), l = yn(e, t, r, a);
	if (n <= .1) return `M ${P(e)} ${P(t)} L ${P(c.x)} ${P(c.y)} A ${P(r)} ${P(r)} 0 ${s} 1 ${P(l.x)} ${P(l.y)} Z`;
	let u = yn(e, t, n, a), d = yn(e, t, n, i);
	return [
		`M ${P(c.x)} ${P(c.y)}`,
		`A ${P(r)} ${P(r)} 0 ${s} 1 ${P(l.x)} ${P(l.y)}`,
		`L ${P(u.x)} ${P(u.y)}`,
		`A ${P(n)} ${P(n)} 0 ${s} 0 ${P(d.x)} ${P(d.y)}`,
		"Z"
	].join(" ");
}
function xn(e, t) {
	let n = e.reduce((e, t) => e + t.value, 0), r = 0;
	return e.flatMap((e, i) => {
		if (!(e.value > 0)) return [];
		let a = t + r / n * 360;
		r += e.value;
		let o = t + r / n * 360;
		return [{
			slice: e,
			index: i,
			start: a,
			end: o,
			mid: (a + o) / 2
		}];
	});
}
function Sn(e, t, n, r, i, a, o) {
	let s = [], c = o ? -90 : 90;
	for (let o = c + 360 * Math.floor((r - c) / 360); o < i; o += 360) {
		let c = Math.max(r, o), l = Math.min(i, o + 180);
		if (l <= c) continue;
		let u = yn(e, t, n, c), d = yn(e, t, n, l);
		s.push(`M ${P(u.x)} ${P(u.y)} A ${P(n)} ${P(n)} 0 0 1 ${P(d.x)} ${P(d.y)} v ${P(a)} A ${P(n)} ${P(n)} 0 0 0 ${P(u.x)} ${P(u.y + a)} Z`);
	}
	return s;
}
function Cn(e, t, n, r, i, a, o = "middle", s = i.ink, c = !1) {
	if (!e) return [];
	let l = e.split("\n").map((e) => {
		let t = Se(e), n = t && Ae(t.tex, {
			display: !0,
			fontSize: r,
			theme: i,
			color: s,
			voice: a
		});
		return {
			line: e,
			math: n,
			h: n ? n.height : r
		};
	}), u = r * .1, d = n - (l.reduce((e, t) => e + t.h, 0) + (l.length - 1) * u) / 2;
	return l.map(({ line: e, math: n, h: l }) => {
		let f = d + l / 2, p = n ? L("g", { transform: `translate(${P(t - (o === "end" ? n.width : o === "middle" ? n.width / 2 : 0))} ${P(d)})` }, n.node) : o === "middle" && _e(e, t, f, r, i, c) || Y(e, {
			x: t,
			y: f,
			size: r,
			theme: i,
			voice: a,
			anchor: o,
			fill: s,
			halo: c
		});
		return d += l + u, p;
	});
}
function wn(e, t, n, r, i, a, o, s, c, l, u, d) {
	if (!t) return [];
	let f = yn(n, r, a - 4, o), p = yn(n, r, a + 14, o), m = p.x >= n, h = yn(n, r, i ? (i + a) / 2 : a * .56, o), g = e.labelAt ? {
		x: n + e.labelAt[0],
		y: r + e.labelAt[1]
	} : s ? {
		x: p.x + (m ? 4 : -4),
		y: p.y
	} : h, _ = e.leader?.map(([e, t]) => ({
		x: n + e,
		y: r + t
	})) ?? (s ? [f, p] : []);
	return (_.length > 1 ? [L("polyline", {
		points: _.map((e) => `${P(e.x)},${P(e.y)}`).join(" "),
		fill: "none",
		stroke: c.ink,
		"stroke-width": c.stroke.leader
	})] : []).concat(Cn(t, g.x, g.y, c.fontSize.dataLabel, c, e.labelVoice ?? d ?? (l ? "gothic" : c.defaultVoice), e.anchor ?? (s ? m ? "start" : "end" : "middle"), e.labelColor, e.halo ?? (!s && !l && u !== c.fills.white && u !== c.fills.light)));
}
function Tn(e) {
	return e.replace(/[\t\n]+/g, " ").replace(/\s+/g, " ").trim();
}
function En(e) {
	return J(Tn(e));
}
function Dn(e) {
	if (!e) return "";
	let t = /단위\s*:\s*(.+)$/.exec(En(e));
	return t ? t[1].trim() : "";
}
function On(e) {
	let t = En(e);
	return t.length === 0 || /^[-−+.,\d\s%]+$/.test(t);
}
function kn(e, t, n, r, i, a, o, s, c, l) {
	let u = [], d = [], f = [], p = i * (e.innerRadiusRatio ?? 0), m = !!e.outerSlices?.length, h = m ? i * (e.ringBoundaryRatio ?? .57) : i, g = (e.startAngle ?? 0) % 360, _ = e.depth ?? 0, v = e.heading ?? e.below ?? e.tag ?? "", y = v ? Tn(v) : "", b = v ? En(v) : "", x = e.heading ? a.labelVoices?.heading ?? (/^\([가-힣A-Za-z0-9]+\)$/.test(y) ? "serif" : "gothic") : e.below ? a.labelVoices?.below ?? o.defaultVoice : "serif", S = (e, d, f, m) => {
		let h = e.reduce((e, t) => e + (t.value > 0 ? t.value : 0), 0);
		for (let { slice: v, index: S, start: C, end: w, mid: T } of xn(e, g)) {
			let e = v.explode ?? 0, { x: E, y: D } = yn(n, r, e, T), O = ee(v.fill ?? (m ? "solid-white" : B[S % B.length]), s, o), k = v.displayValue ?? [v.label, a.showValues !== !1 && !m ? W(v.value) : ""].filter(Boolean).join("\n"), A = (d + f) * Math.sin(Math.min(160, w - C) * Math.PI / 360), j = v.outside ?? (!v.labelAt && (m ? w - C < 38 || A < Math.max(...k.split("\n").map((e) => q(e, o.fontSize.dataLabel))) * .72 : w - C < 26 || f - d < 22)), M = wn(v, k, E, D, d, f, T, j, o, m, O, a.labelVoices?.slice), N = En(v.label), P = null;
			if (c.length > 0) {
				let e = N ? c.findIndex((e) => e.label === N) : -1;
				if (e >= 0) P = e;
				else {
					let e = c.findIndex((e) => e.fill === O);
					e >= 0 ? P = e : !m && S < c.length && (P = S);
				}
			}
			let F = P !== null && On(v.label), I = F ? c[P].richLabel : Tn(v.label || v.displayValue || (P === null ? `항목 ${S + 1}` : c[P].richLabel)), L = En(I), R = F ? l : v.labelVoice ?? a.labelVoices?.slice ?? (m ? "gothic" : o.defaultVoice);
			u.push({
				key: `${t}|${m ? "O" : "I"}|${S}`,
				pi: t,
				outer: m,
				sliceIndex: S,
				cx: n,
				cy: r,
				rIn: d,
				rOut: f,
				explode: e,
				plotStartDeg: g,
				relStartDeg: C - g,
				relEndDeg: w - g,
				relMidDeg: T - g,
				startDeg: C,
				endDeg: w,
				midDeg: T,
				depth: _,
				hasOuterWall: _ > 0 && f === i,
				hasInnerWall: _ > 0 && d > 0 && d === p,
				fill: O,
				stroke: o.ink,
				strokeWidth: o.stroke.frame,
				value: v.value,
				ringTotal: h,
				pct: h > 0 ? v.value / h * 100 : 0,
				label: L,
				richLabel: I,
				labelVoice: R,
				plotTitle: b,
				plotRichTitle: y,
				plotTitleVoice: x,
				outside: j,
				labelNodes: M,
				legendIndex: P
			});
		}
	};
	e.outerSlices && S(e.outerSlices, h, i, !0), S(e.slices, p, h, !1), e.outlineWidth && d.push(L("circle", {
		cx: n,
		cy: r,
		r: i,
		fill: "none",
		stroke: o.ink,
		"stroke-width": e.outlineWidth
	}));
	for (let t = 0; t < (e.divisions ?? 0); t++) {
		let a = g + t * 360 / e.divisions, s = yn(n, r, i, a), c = yn(n, r, i * .9, a);
		d.push(L("line", {
			x1: s.x,
			y1: s.y,
			x2: c.x,
			y2: c.y,
			stroke: o.ink,
			"stroke-width": e.outlineWidth ?? o.stroke.frame
		}));
	}
	e.centerLabel && p && f.push(...Cn(e.centerLabel, n, r, o.fontSize.dataLabel, o, a.labelVoices?.center));
	let C = o.fontSize.caption * .85;
	return e.tag && f.push(...Cn(e.tag, n - i - C, r - i + C / 2, o.fontSize.caption, o)), e.heading && f.push(...Cn(e.heading, n, r - i - (e.headingGap ?? C), o.fontSize.caption, o, a.labelVoices?.heading)), e.below && f.push(...Cn(e.below, n, r + i + _ + C, o.fontSize.caption, o, a.labelVoices?.below)), {
		pi: t,
		cx: n,
		cy: r,
		radius: i,
		hole: p,
		startDeg: g,
		depth: _,
		hasDoubleRing: m,
		slices: u,
		rimNodes: d,
		chromeLabelNodes: f
	};
}
function An(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = "plots" in e ? e.plots : [e], o = ze(e, r), s = e.legend, c = s?.position ?? (s?.origin ? "top-left" : "none"), l = s?.items ?? a[0].slices.map((e, t) => ({
		label: e.label,
		fill: e.fill ?? B[t % B.length]
	})), u = s?.layout ?? (c === "bottom" || c === "top" ? "row" : "column"), d = ut(l, u, r, s?.swatchStyle, s), f = !s?.origin && l.length > 0, p = e.width ?? (a[0].outerSlices ? 340 : 300) * a.length, m = i + o.topTitleH + 18 + (f && c === "top" ? d.height + 10 : 0), h = i + 12 + o.bottomFooterH + (f && c === "bottom" ? d.height + 10 : 0), g = (p - 2 * i - (f && c === "right" ? d.width + 10 : 0)) / a.length, _ = a.map((e) => {
		let t = [...e.slices, ...e.outerSlices ?? []].filter((e) => e.outside).map((e) => q(e.label, r.fontSize.dataLabel)), n = Math.min(82, Math.max(46, Math.ceil(Math.max(28, ...t) + 18)));
		return e.radius ?? Math.max(1, Math.min(126, g / 2 - n));
	}), v = r.fontSize.caption * .85, y = (e, t) => t + (e.heading ? (e.headingGap ?? v) + r.fontSize.caption / 2 : 0), b = (e, t) => t + (e.depth ?? 0) + (e.below ? v + r.fontSize.caption / 2 : 0), x = m + Math.max(...a.map((e, t) => y(e, _[t]))), S = e.height ?? Math.ceil(Math.max(...a.map((e, t) => (e.center?.[1] ?? x) + b(e, _[t]))) + h), w = s?.voice ?? "gothic", T = c !== "none" && l.length > 0 ? l.map((e, n) => ({
		label: En(e.label),
		richLabel: Tn(e.label),
		fill: ee(e.fill, t, r, n)
	})) : [], E = (e.rules ?? []).map(({ from: e, to: t }) => L("line", {
		class: "kc-panel-rule",
		x1: e[0],
		y1: e[1],
		x2: t[0],
		y2: t[1],
		stroke: r.ink,
		"stroke-width": r.stroke.frame
	})), D = 0, O = [], k = [];
	a.forEach((n, a) => {
		let [o, s] = n.center ?? [i + g * (a + .5), e.height === void 0 ? x : (m + S - h) / 2], c = n.radius ?? Math.max(1, Math.min(_[a], (S - m - h) / 2));
		D = Math.max(D, s + c);
		let l = kn(n, a, o, s, c, e, r, t, T, w);
		O.push(l), k.push(...l.slices);
	});
	let A = e.unitBox ? qe(e.unitBox, p - i, D - 20, r, "end") : null, j = null;
	if (c !== "none" && l.length > 0) {
		let e = s?.origin ? {
			x: s.origin[0],
			y: s.origin[1]
		} : c === "right" ? {
			x: p - i - d.width,
			y: (S - d.height) / 2
		} : c === "top" || c === "bottom" ? {
			x: (p - d.width) / 2,
			y: c === "top" ? i + o.topTitleH : S - i - o.bottomFooterH - d.height - 2
		} : pt(c, {
			x: i,
			y: i + o.topTitleH,
			w: p - 2 * i,
			h: S - 2 * i - o.topTitleH - o.bottomFooterH
		}, d, s?.inset);
		j = dt({
			...s,
			...e,
			items: l,
			layout: u,
			theme: r,
			defs: t
		});
	}
	let { header: M, footer: N } = Je({
		width: p,
		height: S,
		spec: e,
		theme: r,
		embedded: n
	}), P = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: p,
		height: S,
		unit: Dn(e.unitBox),
		ruleNodes: E,
		unitBoxNode: A,
		plots: O,
		allSlices: k,
		legend: j,
		legendLabels: T.map((e) => e.label),
		legendFills: T.map((e) => e.fill),
		defsNodes: P,
		headerNodes: M,
		footerNodes: N
	};
}
function jn(e, t = new z(), n = !1) {
	let r = An(e, t, n), i = [...r.ruleNodes];
	for (let e of r.plots) {
		let t = [], n = [], r = [];
		for (let i of e.slices) {
			let { x: e, y: a } = yn(i.cx, i.cy, i.explode, i.midDeg), o = {
				fill: i.fill,
				stroke: i.stroke,
				"stroke-width": i.strokeWidth,
				"stroke-linejoin": "round"
			};
			if (i.depth) {
				if (i.hasOuterWall) for (let n of Sn(e, a, i.rOut, i.startDeg, i.endDeg, i.depth, !1)) t.push(L("path", {
					d: n,
					...o
				}));
				if (i.hasInnerWall) for (let n of Sn(e, a, i.rIn, i.startDeg, i.endDeg, i.depth, !0)) t.push(L("path", {
					d: n,
					...o
				}));
			}
			n.push(L("path", {
				d: bn(e, a, i.rIn, i.rOut, i.startDeg, i.endDeg),
				...o
			})), r.push(...i.labelNodes);
		}
		n.push(...e.rimNodes), r.push(...e.chromeLabelNodes), i.push(L("g", { class: "kc-pie-plot" }, t, L("g", { class: "kc-pie-slices" }, n), L("g", { class: "kc-pie-labels" }, r)));
	}
	if (r.unitBoxNode && i.push(r.unitBoxNode), r.legend) {
		let e = [];
		r.legend.frameNode && e.push(r.legend.frameNode);
		for (let t of r.legend.items) e.push(...t.nodes);
		i.push(L("g", { class: "kc-legend" }, e));
	}
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Mn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.panels && e.panels.length > 0 ? e.panels : [{ series: e.series ?? [] }], s = o.length, c = e.columns ?? (s <= 3 ? s : 3), l = Math.ceil(s / c), u = Math.max(3, e.axes.length), d = e.maxValue ?? Math.max(...o.flatMap((e) => e.series.flatMap((e) => e.values)), 1), f = s === 1 ? 260 : 185, p = s === 1 ? 230 : 168, m = e.width ?? i * 2 + c * f + (c - 1) * 14, h = o[0]?.series ?? [], g = e.legend?.position ?? (h.length > 1 ? "bottom" : "none"), _ = e.legend?.items ?? h.map((e, t) => ({
		label: e.label,
		kind: "line",
		lineStyle: e.lineStyle ?? V[t % V.length],
		marker: e.marker ?? "none"
	})), v = e.legend?.layout ?? (g === "bottom" ? "row" : "column"), y = g === "none" ? {
		width: 0,
		height: 0
	} : ut(_, v, r), b = g === "bottom" && y.height > 0 ? y.height + 10 : 0, x = e.height ?? Math.round(i * 2 + a.topTitleH + l * p + (l - 1) * 14 + b + a.bottomFooterH), S = e.axisArrows === !1 ? null : re(t, r), w = (m - i * 2 - (c - 1) * 14) / c, T = Math.min(w * .25, p * .29), E = [], D = [], O = e.axes.map((e) => J(e.replace(/\n/g, " ")));
	o.forEach((n, o) => {
		let s = o % c, l = Math.floor(o / c), f = i + s * (w + 14), m = i + a.topTitleH + l * (p + 14), h = f + w / 2, g = m + p * .5, _ = [];
		if (n.badge) {
			let e = _e(n.badge, f + 12, m + 16, r.fontSize.axisLabel, r);
			e ? _.push(e) : _.push(Y(n.badge, {
				x: f + 12,
				y: m + 16,
				anchor: "middle",
				size: r.fontSize.axisLabel,
				theme: r
			}));
		}
		let v = e.rings ?? 0;
		for (let e = 1; e <= v; e++) {
			let t = T * e / v;
			_.push(L("circle", {
				cx: h,
				cy: g,
				r: t,
				fill: "none",
				stroke: r.grid,
				"stroke-width": r.stroke.grid,
				"stroke-dasharray": r.gridDash
			}));
		}
		let y = e.centerLabel ? 14 : 0;
		for (let t = 0; t < u; t++) {
			let n = (t * 360 / u - 90) * (Math.PI / 180), i = h + Math.cos(n) * y, a = g + Math.sin(n) * y, o = h + Math.cos(n) * (T + 8), s = g + Math.sin(n) * (T + 8);
			if (_.push(L("line", {
				x1: i,
				y1: a,
				x2: o,
				y2: s,
				stroke: r.ink,
				"stroke-width": .9,
				"marker-end": S ? `url(#${S})` : void 0
			})), e.outerEndLabel) {
				let t = h + Math.cos(n) * (T + 19), i = g + Math.sin(n) * (T + 19);
				_.push(Y(e.outerEndLabel, {
					x: t,
					y: i,
					anchor: "middle",
					size: r.fontSize.tick - 2,
					theme: r
				}));
			}
			let c = e.outerEndLabel && u === 3 ? n + Math.PI / u : n, l = e.outerEndLabel && u === 3 ? T + 32 : T + 22, d = h + Math.cos(c) * l, f = g + Math.sin(c) * l, p = e.axes[t].split("\n"), m = (r.fontSize.dataLabel - 1.5) * 1.18, v = f - (p.length - 1) * m / 2;
			p.forEach((e, t) => {
				_.push(Y(e, {
					x: d,
					y: v + t * m,
					anchor: "middle",
					size: r.fontSize.dataLabel - 1.5,
					voice: "gothic",
					theme: r
				}));
			});
		}
		e.centerLabel && _.push(Y(e.centerLabel, {
			x: h,
			y: g,
			anchor: "middle",
			size: r.fontSize.tick - 2,
			theme: r
		}));
		let b = n.series.map((e, i) => {
			let a = e.lineStyle ?? V[i % V.length], s = U(a), c = e.values.length > 0 && e.values.every((t) => Math.abs(t - e.values[0]) < 1e-6), l = e.shape === "circle" || e.shape === void 0 && c, f = e.fill ? ee(e.fill, t, r, i) : "none", p = e.fillOpacity ?? .2, m = e.marker ?? "none", _ = e.values.slice(0, u).map((e, t) => {
				let n = (t * 360 / u - 90) * (Math.PI / 180), r = Math.max(2, e / d * T);
				return {
					x: h + Math.cos(n) * r,
					y: g + Math.sin(n) * r,
					value: e,
					axisLabel: O[t] ?? `축 ${t + 1}`
				};
			}), v = Math.max(4, (e.values[0] ?? 0) / d * T), y = !l && _.length >= 3 ? `${_.map((e, t) => `${t === 0 ? "M" : "L"} ${P(e.x)} ${P(e.y)}`).join(" ")} Z` : "", b = [];
			if (!l && m !== "none") for (let e of _) {
				let t = te(m, e.x, e.y, 2.8, r);
				t && b.push(t);
			}
			let x = {
				key: `pol-${o}-${i}`,
				pi: o,
				si: i,
				panelBadge: n.badge ?? "",
				label: J(e.label),
				richLabel: e.label,
				cx: h,
				cy: g,
				shape: l ? "circle" : "polygon",
				circleR: v,
				points: _,
				pathD: y,
				fill: f,
				fillOpacity: p,
				lineStyle: a,
				dashArray: s,
				marker: m,
				markerNodes: b
			};
			return D.push(x), x;
		});
		E.push({
			pi: o,
			badge: n.badge ?? "",
			cx: h,
			cy: g,
			rAxis: T,
			frameNodes: _,
			series: b
		});
	});
	let k = null;
	g !== "none" && _.length > 0 && (k = dt({
		items: _,
		x: g === "top-right" ? m - i - y.width - 4 : (m - y.width) / 2,
		y: g === "top-right" ? i + a.topTitleH + 4 : x - i - a.bottomFooterH - y.height - 2,
		layout: v,
		framed: e.legend?.framed,
		voice: e.legend?.voice,
		theme: r,
		defs: t
	}));
	let { header: A, footer: j } = Je({
		width: m,
		height: x,
		spec: e,
		theme: r,
		embedded: n
	}), M = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: m,
		height: x,
		axes: O,
		panels: E,
		allSeries: D,
		legend: k,
		defsNodes: M,
		headerNodes: A,
		footerNodes: j
	};
}
function Nn(e, t = new z(), n = !1) {
	let r = Mn(e, t, n), i = r.panels.map((e) => {
		let t = [...e.frameNodes];
		for (let n of e.series) n.shape === "circle" ? t.push(L("circle", {
			cx: n.cx,
			cy: n.cy,
			r: n.circleR,
			fill: n.fill,
			"fill-opacity": n.fill === "none" ? void 0 : n.fillOpacity,
			stroke: r.theme.ink,
			"stroke-width": r.theme.stroke.dataLine,
			"stroke-dasharray": n.dashArray
		})) : n.pathD && t.push(L("path", {
			d: n.pathD,
			fill: n.fill,
			"fill-opacity": n.fill === "none" ? void 0 : n.fillOpacity,
			stroke: r.theme.ink,
			"stroke-width": r.theme.stroke.dataLine,
			"stroke-dasharray": n.dashArray,
			"stroke-linejoin": "round"
		})), t.push(...n.markerNodes);
		return L("g", { class: "kc-polar-panel" }, t);
	});
	if (r.legend) {
		let e = [];
		r.legend.frameNode && e.push(r.legend.frameNode);
		for (let t of r.legend.items) e.push(...t.nodes);
		i.push(L("g", { class: "kc-legend" }, e));
	}
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Pn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.width ?? 360, s = ze(e, r), c = e.series.map((e) => ({
		...e,
		pts: (e.points ?? []).filter((e) => e !== null).map((e) => Array.isArray(e) ? {
			x: e[0],
			y: e[1]
		} : e)
	})), l = c.flatMap((e) => e.pts.map((e) => e.x)), u = [...c.flatMap((e) => e.pts.map((e) => e.y)), ...e.polarity.flatMap((e) => [e.from, e.to])], d = e.xAxis?.domain ?? E(...j(l), 4, { zero: !0 }), f = e.yAxis?.domain ?? j(u), p = Le(D(f, [100, 0]), e.yAxis, 4), m = Le(D(d, [0, 100]), e.xAxis, 4), h = !!e.highlights?.some((e) => e.badge), g = e.stripLabel ? 26 : 0, _ = a + He(p, e.yAxis, r), v = a + 12 + 14 + g + 6, y = a + s.topTitleH + (h ? 24 : 8), b = a + 22 + (e.xAxis?.label ? 22 : 0) + s.bottomFooterH, x = e.height ?? Math.round(y + 175 + b), S = {
		x: _,
		y,
		w: Math.max(100, o - _ - v),
		h: Math.max(90, x - y - b)
	}, w = D(d, [S.x, S.x + S.w]), T = D(f, [S.y + S.h, S.y]), O = Math.round(S.x + S.w) + 12, k = ne(t, r), A = ie(t, r), M = [];
	if (e.highlights?.length) {
		let t = [];
		for (let n of e.highlights) {
			let e = w(n.x), i = n.width ?? 6;
			if (t.push(L("rect", {
				x: e - i / 2,
				y: S.y,
				width: i,
				height: S.h,
				fill: "#B8B8B8",
				stroke: "none"
			})), n.badge) {
				let i = _e(n.badge, e, S.y - 13, r.fontSize.dataLabel, r);
				i ? t.push(i) : t.push(Y(n.badge, {
					x: e,
					y: S.y - 13,
					anchor: "middle",
					size: r.fontSize.dataLabel,
					theme: r
				}));
			}
		}
		M.push(L("g", { class: "kc-polarity-highlights" }, t));
	}
	let N = [];
	for (let e of c) {
		let t = e.pts.map((e) => ({
			x: w(e.x),
			y: T(e.y)
		}));
		if (t.length > 1) {
			let n = t.map((e, t) => `${t === 0 ? "M" : "L"} ${P(e.x)} ${P(e.y)}`).join(" ");
			N.push(L("path", {
				d: n,
				fill: "none",
				stroke: r.ink,
				"stroke-width": e.strokeWidth ?? r.stroke.dataLine,
				"stroke-dasharray": U(e.lineStyle)
			}));
		}
		if (e.directLabel && t.length > 0) {
			let n = t[Math.max(0, t.length - 2)];
			N.push(Y(e.label, {
				x: n.x + (e.directLabel === "start" ? -12 : 10),
				y: n.y - 4,
				anchor: "middle",
				size: r.fontSize.dataLabel,
				theme: r,
				halo: !0
			}));
		}
	}
	if (M.push(L("g", { class: "kc-polarity-curves" }, N)), e.ageSpan) {
		let t = F(T(e.ageSpan.fromAge)), n = F(T(e.ageSpan.toAge)), i = F(w(e.ageSpan.x)), a = [
			L("line", {
				x1: S.x,
				y1: t,
				x2: O,
				y2: t,
				stroke: r.ink,
				"stroke-width": .72,
				"stroke-dasharray": "3 2"
			}),
			L("line", {
				x1: S.x,
				y1: n,
				x2: O,
				y2: n,
				stroke: r.ink,
				"stroke-width": .72,
				"stroke-dasharray": "3 2"
			}),
			L("line", {
				x1: i,
				y1: n + 2,
				x2: i,
				y2: t - 2,
				stroke: r.ink,
				"stroke-width": .9,
				"marker-start": `url(#${A})`,
				"marker-end": `url(#${k})`
			})
		];
		if (e.ageSpan.label) {
			let o = _e(e.ageSpan.label, i + 14, (t + n) / 2, r.fontSize.dataLabel - 1, r);
			o ? a.push(o) : a.push(Y(e.ageSpan.label, {
				x: i + 12,
				y: (t + n) / 2,
				anchor: "start",
				size: r.fontSize.dataLabel,
				theme: r
			}));
		}
		M.push(L("g", { class: "kc-polarity-span" }, a));
	}
	let I = [];
	for (let t of e.polarity) {
		let e = Math.max(S.y, Math.min(S.y + S.h, T(t.to))), n = Math.max(S.y, Math.min(S.y + S.h, T(t.from)));
		I.push(L("rect", {
			x: F(O),
			y: e,
			width: 14,
			height: Math.max(.5, n - e),
			fill: t.normal ? r.ink : r.paper,
			stroke: "none"
		}));
	}
	I.push(L("rect", {
		x: F(O),
		y: F(S.y),
		width: 14,
		height: Math.round(S.h),
		fill: "none",
		stroke: r.ink,
		"stroke-width": r.stroke.frame
	})), e.stripLabel && I.push(xe(e.stripLabel, {
		x: O + 14 + 15,
		cy: S.y + S.h / 2,
		size: r.fontSize.axisLabel - 1,
		voice: "gothic",
		theme: r
	})), M.push(L("g", { class: "kc-polarity-strip" }, I));
	let R = Ue({
		scale: T,
		ticks: p,
		axis: e.yAxis,
		side: "left",
		plot: S,
		frame: i,
		theme: r,
		defs: t
	}), B = We({
		scale: w,
		ticks: m,
		axis: e.xAxis,
		plot: S,
		frame: i,
		theme: r,
		defs: t
	}), V = Ke(S, i, r);
	return V && M.push(V), M.push(L("g", { class: "kc-axes" }, [...R.axis, ...B.axis])), {
		node: Ye({
			width: o,
			height: x,
			spec: e,
			theme: r,
			defs: t,
			body: M,
			embedded: n
		}),
		width: o,
		height: x
	};
}
function Fn(e) {
	return e.replace(/[\t\n]+/g, " ").replace(/\s+/g, " ").trim();
}
function In(e) {
	return J(Fn(e));
}
function Ln(e) {
	if (!e) return "";
	let t = J(e).trim(), n = /^\((.+)\)$/.exec(t);
	return n ? n[1].trim() : t;
}
function Rn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.panels && e.panels.length > 0 ? e.panels : [{ rows: e.rows ?? [] }], s = o.length, c = o.flatMap((e) => e.rows.flatMap((e) => [Math.abs(e.left), Math.abs(e.right)])), l = Math.max(...c, 1), u = e.xStep ?? w(l, 3), d = e.maxValue ?? Math.ceil(l / u) * u, f = [];
	for (let e = 0, t = 0; e <= d + u * 1e-6 && t < 20; e += u, t++) f.push(Number(e.toPrecision(10)));
	let p = ee(e.leftFill ?? "solid-mid", t, r, 0), m = ee(e.rightFill ?? "solid-white", t, r, 3), h = e.layout === "categorical", g = e.leftLabel ?? (h ? "" : "남"), _ = e.rightLabel ?? (h ? "" : "여"), v = (t) => W(t) + (e.valueSuffix ?? ""), y = h ? Math.max(24, ...o.flatMap((e) => e.rows.map((e) => q(e.label, r.fontSize.axisLabel) + 16))) : 0, b = h ? Math.max(0, ...c.map((e) => q(v(e), r.fontSize.dataLabel))) + 6 : 0, x = Math.max(1, ...o.map((e) => e.rows.length)) + .7, S = e.yUnit ?? "(세)", T = e.xUnit ?? "(%)", E = e.valueSuffix ? e.valueSuffix : Ln(h ? "" : T), O = (t) => {
		let n = W(t);
		return e.valueSuffix ? `${n}${e.valueSuffix}` : E ? `${n} ${E}` : n;
	}, k = o.some((e) => !!e.title), A = e.width ?? (h ? 360 * s + (s - 1) * 24 : s === 1 ? 260 : s * 215 + (s - 1) * 24 + i * 2), j = i + a.topTitleH + (k ? 18 : 0) + (h ? 2 : 18), M = i + (h ? r.fontSize.axisLabel + 5 : 38) + a.bottomFooterH, N = h ? Math.max(1, e.height ? e.height - j - M : 32 * x) : Math.max(130, e.height ? e.height - j - M : 175), P = e.height ?? Math.round(j + N + M), I = (A - i * 2 - 24 * (s - 1)) / s, R = Math.max(80, I - 28 - 10), B = [], V = [];
	o.forEach((n, a) => {
		let o = i + a * (I + 24), s = n.title ? Fn(n.title) : "", c = n.title ? In(n.title) : "";
		if (h) {
			let e = [], i = [], l = [], u = [], f = o + I / 2, h = Math.max(1, (I - y) / 2 - b), S = D([0, d], [0, h]), C = N / x, w = (e, t, n, i, a = "middle") => Y(e, {
				x: t,
				y: n,
				size: i,
				anchor: a,
				baseline: "central",
				theme: r
			});
			n.title && e.push(w(n.title, f, j - 12, r.fontSize.title));
			for (let [e, l] of n.rows.entries()) {
				let n = j + (e + .85) * C;
				i[e] = w(l.label, f, n, r.fontSize.axisLabel);
				let d = l.fill ? ee(l.fill, t, r) : void 0, h = d ?? p, b = d ?? m, x = Fn(l.label), T = In(l.label), E = Fn(g) || "좌", D = Fn(_) || "우", k = In(g) || "좌", A = In(_) || "우";
				for (let t of [-1, 1]) {
					let i = F(f + t * y / 2), d = t < 0 ? l.left : l.right, p = S(d), m = i + t * p, g = w(v(d), m + t * 4, n, r.fontSize.dataLabel, t < 0 ? "end" : "start"), _ = n - C / 4, j = C / 2, M = o + (t < 0 ? 0 : I), N = {
						key: `${a}|${e}|${t < 0 ? "L" : "R"}`,
						pi: a,
						ri: e,
						side: t,
						panelTitle: c,
						panelRichTitle: s,
						rowLabel: T,
						rowRichLabel: x,
						sideLabel: t < 0 ? k : A,
						leftLabel: k,
						leftRichLabel: E,
						rightLabel: A,
						rightRichLabel: D,
						value: d,
						leftValue: l.left,
						rightValue: l.right,
						leftFill: h,
						rightFill: b,
						origin: i,
						tip: m,
						y: _,
						height: j,
						fill: t < 0 ? h : b,
						stroke: r.ink,
						strokeWidth: r.stroke.barOutline,
						rectX: Math.min(i, m),
						rectWidth: p,
						labelNodes: [g],
						hitBox: {
							x: Math.min(i, M),
							y: n - C / 2,
							width: Math.abs(M - i),
							height: C
						},
						formatted: O(d),
						leftFormatted: O(l.left),
						rightFormatted: O(l.right)
					};
					u.push(N), V.push(N);
				}
			}
			let T = j + N;
			for (let e of [-1, 1]) {
				let t = F(f + e * y / 2), n = o + (e < 0 ? 0 : I);
				l.push(L("path", {
					d: `M ${t} ${F(j)} V ${F(T)} H ${n}`,
					fill: "none",
					stroke: r.ink,
					"stroke-width": r.stroke.axis
				}));
				let i = e < 0 ? g : _;
				i && l.push(w(i, (n + t) / 2, T + r.fontSize.axisLabel * .75 + 2, r.fontSize.axisLabel));
			}
			B.push({
				pi: a,
				title: c,
				className: "kc-pyramid-panel kc-categorical",
				underlayNodes: e,
				rowLabelNodes: i,
				bars: u,
				overlayNodes: l
			});
			return;
		}
		let l = o + 28, u = j, C = l + R / 2, w = R / 2, E = D([0, d], [C, l]), k = D([0, d], [C, l + R]), A = n.rows, M = A.length, P = e.yMax ?? (M > 0 && A[M - 1].yValue !== void 0 ? A[M - 1].yValue + (A.length > 1 && A[0].yValue !== void 0 ? A[1].yValue - A[0].yValue : 5) : M), z = A.length > 0 && A[0].yValue !== void 0 ? A[0].yValue : 0, H = D([z, P], [u + N, u]), U = [], te = [], ne = [];
		n.title && U.push(Y(n.title, {
			x: C,
			y: u - 24,
			anchor: "middle",
			size: r.fontSize.title - 1,
			theme: r
		})), S && U.push(Y(S, {
			x: l - 6,
			y: u - 12,
			anchor: "middle",
			size: r.fontSize.unit - .5,
			theme: r
		}));
		let re = Fn(g) || "남", ie = Fn(_) || "여", ae = In(g) || "남", oe = In(_) || "여";
		A.forEach((e, n) => {
			let i = e.fill ? ee(e.fill, t, r) : void 0, o = i ?? p, u = i ?? m, d = e.yValue === void 0 ? n : e.yValue, f = n < M - 1 && A[n + 1].yValue !== void 0 ? A[n + 1].yValue : e.yValue === void 0 ? n + 1 : P, h = H(d), g = H(f), _ = Math.max(1, Math.abs(h - g)), v = F(Math.min(g, h)), y = Fn(e.label), b = In(e.label);
			if (e.left > 0) {
				let t = E(e.left), i = Math.max(.5, C - t), d = {
					key: `${a}|${n}|L`,
					pi: a,
					ri: n,
					side: -1,
					panelTitle: c,
					panelRichTitle: s,
					rowLabel: b,
					rowRichLabel: y,
					sideLabel: ae,
					leftLabel: ae,
					leftRichLabel: re,
					rightLabel: oe,
					rightRichLabel: ie,
					value: e.left,
					leftValue: e.left,
					rightValue: e.right,
					leftFill: o,
					rightFill: u,
					origin: C,
					tip: t,
					y: v,
					height: _,
					fill: o,
					stroke: r.ink,
					strokeWidth: r.stroke.barOutline * .9,
					rectX: F(t),
					rectWidth: i,
					labelNodes: [],
					hitBox: {
						x: l,
						y: v,
						width: w,
						height: _
					},
					formatted: O(e.left),
					leftFormatted: O(e.left),
					rightFormatted: O(e.right)
				};
				ne.push(d), V.push(d);
			}
			if (e.right > 0) {
				let t = k(e.right), i = Math.max(.5, t - C), l = {
					key: `${a}|${n}|R`,
					pi: a,
					ri: n,
					side: 1,
					panelTitle: c,
					panelRichTitle: s,
					rowLabel: b,
					rowRichLabel: y,
					sideLabel: oe,
					leftLabel: ae,
					leftRichLabel: re,
					rightLabel: oe,
					rightRichLabel: ie,
					value: e.right,
					leftValue: e.left,
					rightValue: e.right,
					leftFill: o,
					rightFill: u,
					origin: F(C),
					tip: F(C) + i,
					y: v,
					height: _,
					fill: u,
					stroke: r.ink,
					strokeWidth: r.stroke.barOutline * .9,
					rectX: F(C),
					rectWidth: i,
					labelNodes: [],
					hitBox: {
						x: C,
						y: v,
						width: w,
						height: _
					},
					formatted: O(e.right),
					leftFormatted: O(e.left),
					rightFormatted: O(e.right)
				};
				ne.push(l), V.push(l);
			}
		}), te.push(L("line", {
			x1: F(l),
			y1: u,
			x2: F(l),
			y2: u + N,
			stroke: r.ink,
			"stroke-width": r.stroke.axis
		}), L("line", {
			x1: l,
			y1: F(u + N),
			x2: l + R,
			y2: F(u + N),
			stroke: r.ink,
			"stroke-width": r.stroke.axis
		}), L("line", {
			x1: F(C),
			y1: u,
			x2: F(C),
			y2: u + N,
			stroke: r.ink,
			"stroke-width": r.stroke.axis * .95
		}));
		let se = e.yTicks ?? (M > 0 && A[0].yValue !== void 0 ? [
			0,
			20,
			40,
			60,
			80
		].filter((e) => e >= z && e <= P) : A.map((e, t) => t)), G = new Set(se);
		if (A.length > 0 && A[0].yValue !== void 0) {
			for (let e of A) {
				let t = H(e.yValue), n = G.has(e.yValue);
				te.push(L("line", {
					x1: F(l),
					y1: F(t),
					x2: F(l) + (n ? 4.5 : 2.8),
					y2: F(t),
					stroke: r.ink,
					"stroke-width": n ? r.stroke.tick : r.stroke.tick * .75
				}));
			}
			te.push(L("line", {
				x1: F(l),
				y1: F(H(P)),
				x2: F(l) + 2.8,
				y2: F(H(P)),
				stroke: r.ink,
				"stroke-width": r.stroke.tick * .75
			}));
		}
		for (let e of se) {
			let t = H(e);
			te.push(Y(W(e), {
				x: l - 5,
				y: e === z ? t - 3 : t,
				anchor: "end",
				baseline: "central",
				size: r.fontSize.tick - .5,
				theme: r
			}));
		}
		for (let e = 0; e < f.length; e++) {
			let t = f[e];
			if (t === 0) te.push(Y("0", {
				x: C,
				y: u + N + 12,
				anchor: "middle",
				size: r.fontSize.tick - .5,
				theme: r
			}));
			else {
				let e = E(t), n = k(t);
				for (let i of [e, n]) te.push(L("line", {
					x1: F(i),
					y1: F(u + N),
					x2: F(i),
					y2: F(u + N) - 4,
					stroke: r.ink,
					"stroke-width": r.stroke.tick
				}), Y(W(t), {
					x: i,
					y: u + N + 12,
					anchor: "middle",
					size: r.fontSize.tick - .5,
					theme: r
				}));
			}
			if (e < f.length - 1) {
				let n = (t + f[e + 1]) / 2;
				for (let e of [E(n), k(n)]) te.push(L("line", {
					x1: F(e),
					y1: F(u + N),
					x2: F(e),
					y2: F(u + N) - 2.6,
					stroke: r.ink,
					"stroke-width": r.stroke.tick * .75
				}));
			}
		}
		te.push(Y(g, {
			x: l + w * .5,
			y: u + N + 26,
			anchor: "middle",
			size: r.fontSize.axisLabel - .5,
			voice: "gothic",
			theme: r
		}), Y(_, {
			x: C + w * .5,
			y: u + N + 26,
			anchor: "middle",
			size: r.fontSize.axisLabel - .5,
			voice: "gothic",
			theme: r
		})), T && te.push(Y(T, {
			x: l + R + 2,
			y: u + N + 26,
			anchor: "end",
			size: r.fontSize.unit - 1,
			theme: r
		})), B.push({
			pi: a,
			title: c,
			className: "kc-pyramid-panel",
			underlayNodes: U,
			rowLabelNodes: [],
			bars: ne,
			overlayNodes: te
		});
	});
	let { header: H, footer: U } = Je({
		width: A,
		height: P,
		spec: e,
		theme: r,
		embedded: n
	});
	return {
		spec: e,
		theme: r,
		width: A,
		height: P,
		categorical: h,
		panels: B,
		bars: V,
		defsNodes: t.toElement()?.children ?? [],
		headerNodes: H,
		footerNodes: U
	};
}
function zn(e, t = new z(), n = !1) {
	let r = Rn(e, t, n), i = r.panels.map((e) => {
		let t = [...e.underlayNodes], n = /* @__PURE__ */ new Set();
		for (let r of e.bars) {
			if (!n.has(r.ri)) {
				n.add(r.ri);
				let i = e.rowLabelNodes[r.ri];
				i && t.push(i);
			}
			r.rectWidth > 0 && t.push(L("rect", {
				x: r.rectX,
				y: r.y,
				width: r.rectWidth,
				height: r.height,
				fill: r.fill,
				stroke: r.stroke,
				"stroke-width": r.strokeWidth
			})), t.push(...r.labelNodes);
		}
		return t.push(...e.overlayNodes), L("g", { class: e.className }, t);
	});
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Bn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.width ?? 270, s = e.height ?? Math.round(210 + a.topTitleH + a.bottomFooterH), c = i + 32, l = i + 18, u = i + a.topTitleH + 16, d = i + 26 + a.bottomFooterH, f = c, p = u, m = Math.max(90, o - c - l), h = Math.max(80, s - u - d), [g, _] = j(e.curves.flatMap((e) => [
		e.reactantEnergy,
		e.peakEnergy,
		e.productEnergy
	])), v = Math.max(1, _ - g), y = D([g - v * .2, _ + v * .16], [p + h, p]), b = ne(t, r), x = ie(t, r), S = [], w = [], T = f + m * .24, E = f + m * .49, O = f + m * .72, k = f + m * .96;
	for (let t of e.curves) {
		let e = y(t.reactantEnergy), n = y(t.peakEnergy), i = y(t.productEnergy), a = [
			`M ${P(f)} ${P(e)}`,
			`L ${P(T)} ${P(e)}`,
			`C ${P(T + m * .12)} ${P(e)} ${P(E - m * .13)} ${P(n)} ${P(E)} ${P(n)}`,
			`C ${P(E + m * .12)} ${P(n)} ${P(O - m * .11)} ${P(i)} ${P(O)} ${P(i)}`,
			`L ${P(k)} ${P(i)}`
		].join(" ");
		w.push(L("path", {
			d: a,
			fill: "none",
			stroke: r.ink,
			"stroke-width": r.stroke.dataLine + .3,
			"stroke-dasharray": U(t.lineStyle),
			"stroke-linecap": "round"
		})), t.label && w.push(Y(t.label, {
			x: E,
			y: n - 12,
			anchor: "middle",
			size: r.fontSize.dataLabel - 1,
			theme: r
		}));
	}
	S.push(L("g", { class: "kc-reaction-curves" }, w));
	let A = e.curves[0];
	if (A && S.push(Y(e.reactantLabel, {
		x: f + m * .16,
		y: y(A.reactantEnergy) - 14,
		anchor: "middle",
		size: r.fontSize.dataLabel + 1,
		theme: r
	}), Y(e.productLabel, {
		x: f + m * .84,
		y: y(A.productEnergy) - 14,
		anchor: "middle",
		size: r.fontSize.dataLabel + 1,
		theme: r
	})), e.dimensions?.length) {
		let t = [];
		for (let n of e.dimensions) {
			let e = y(n.fromEnergy), i = y(n.toEnergy), a = F(f + m * (n.xPos ?? .5));
			t.push(L("line", {
				x1: T,
				y1: F(e),
				x2: a + 6,
				y2: F(e),
				stroke: r.inkMuted,
				"stroke-width": .65,
				"stroke-dasharray": "3 2"
			}), L("line", {
				x1: E,
				y1: F(i),
				x2: a + 6,
				y2: F(i),
				stroke: r.inkMuted,
				"stroke-width": .65,
				"stroke-dasharray": "3 2"
			}), L("line", {
				x1: a,
				y1: e,
				x2: a,
				y2: i,
				stroke: r.ink,
				"stroke-width": .9,
				"marker-start": `url(#${x})`,
				"marker-end": `url(#${b})`
			}), Y(n.label, {
				x: a + 7,
				y: (e + i) / 2,
				anchor: "start",
				size: r.fontSize.dataLabel - 1,
				theme: r
			}));
		}
		S.push(L("g", { class: "kc-reaction-dimensions" }, t));
	}
	return S.push(L("line", {
		x1: F(f),
		y1: F(p + h),
		x2: F(f),
		y2: p - 8,
		stroke: r.ink,
		"stroke-width": r.stroke.axis,
		"marker-end": `url(#${b})`
	}), L("line", {
		x1: F(f),
		y1: F(p + h),
		x2: f + m + 8,
		y2: F(p + h),
		stroke: r.ink,
		"stroke-width": r.stroke.axis,
		"marker-end": `url(#${b})`
	}), xe(e.yLabel ?? "엔탈피", {
		x: f - 18,
		cy: p + h * .25,
		voice: "gothic",
		theme: r
	}), Y(e.xLabel ?? "반응의 진행", {
		x: f + m + 6,
		y: p + h + 17,
		anchor: "end",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	})), {
		node: Ye({
			width: o,
			height: s,
			spec: e,
			theme: r,
			defs: t,
			body: S,
			embedded: n
		}),
		width: o,
		height: s
	};
}
function Vn(e, t, n, r, i, a, o = 10) {
	let s = 0, c = e, l = t;
	for (let u = 1; u <= o; u++) {
		let d = u / o, f = 1 - d, p = f * f * e + 2 * f * d * n + d * d * i, m = f * f * t + 2 * f * d * r + d * d * a;
		s += Math.hypot(p - c, m - l), c = p, l = m;
	}
	return s;
}
function Hn(e, t) {
	let n = [], r = [];
	if (e.length < 2) return {
		pieces: n,
		pointOffsets: e.map(() => 0),
		totalLength: 0
	};
	let i = t.closed ? [...e, e[0]] : e, a = 0;
	for (let o = 0; o < i.length - 1; o++) {
		o < e.length && (r[o] = a);
		let s = i[o], c = i[o + 1], l = s.pt.curveBulge ?? 0;
		if (Math.abs(l) > .2) {
			let e = c.px - s.px, r = c.py - s.py, i = Math.hypot(e, r) || 1, o = -r / i, u = e / i, d = (s.px + c.px) / 2 + o * l, f = (s.py + c.py) / 2 + u * l;
			if (t.arrows) {
				let e = (s.px + d) / 2, t = (s.py + f) / 2, r = (d + c.px) / 2, i = (f + c.py) / 2, o = (e + r) / 2, l = (t + i) / 2, u = Vn(s.px, s.py, e, t, o, l), p = Vn(o, l, r, i, c.px, c.py);
				n.push({
					d: `M ${P(s.px)} ${P(s.py)} Q ${P(e)} ${P(t)} ${P(o)} ${P(l)}`,
					startOffset: a,
					length: u,
					hasEndArrow: !0
				}), a += u, n.push({
					d: `M ${P(o)} ${P(l)} Q ${P(r)} ${P(i)} ${P(c.px)} ${P(c.py)}`,
					startOffset: a,
					length: p,
					hasEndArrow: !1
				}), a += p;
			} else {
				let e = Vn(s.px, s.py, d, f, c.px, c.py);
				n.push({
					d: `M ${P(s.px)} ${P(s.py)} Q ${P(d)} ${P(f)} ${P(c.px)} ${P(c.py)}`,
					startOffset: a,
					length: e,
					hasEndArrow: !1
				}), a += e;
			}
		} else if (t.arrows) {
			let e = (s.px + c.px) / 2, t = (s.py + c.py) / 2, r = Math.hypot(c.px - s.px, c.py - s.py) / 2;
			n.push({
				d: `M ${P(s.px)} ${P(s.py)} L ${P(e)} ${P(t)}`,
				startOffset: a,
				length: r,
				hasEndArrow: !0
			}), a += r, n.push({
				d: `M ${P(e)} ${P(t)} L ${P(c.px)} ${P(c.py)}`,
				startOffset: a,
				length: r,
				hasEndArrow: !1
			}), a += r;
		} else {
			let e = Math.hypot(c.px - s.px, c.py - s.py);
			n.push({
				d: `M ${P(s.px)} ${P(s.py)} L ${P(c.px)} ${P(c.py)}`,
				startOffset: a,
				length: e,
				hasEndArrow: !1
			}), a += e;
		}
	}
	return !t.closed && e.length > 0 && (r[e.length - 1] = a), {
		pieces: n,
		pointOffsets: r,
		totalLength: a
	};
}
function Un(e, t, n, r, i) {
	let a = e.frame ?? "box", o = e.padding ?? 8, s = ze(e, t), c = e.series.flatMap((e) => e.points), l = c.map((e) => e.x).filter(Number.isFinite), u = c.map((e) => e.y).filter(Number.isFinite), d = e.xAxis?.domain ?? E(...j(l.length ? l : [0, 1]), 5, {
		zero: e.xAxis?.zero ?? !1,
		step: e.xAxis?.step
	}), f = e.xAxis?.reverse ? [d[1], d[0]] : d, p = e.yAxis?.domain ?? E(...j(u.length ? u : [0, 1]), 5, {
		zero: e.yAxis?.zero ?? !1,
		step: e.yAxis?.step
	}), m = e.yAxis?.reverse ? [p[1], p[0]] : p, h = e.y2Axis ? e.y2Axis.domain ?? p : null, g = h ? e.y2Axis?.reverse ? [h[1], h[0]] : h : null, _ = Le(e.yAxis?.scale === "log" ? O(m, [100, 0]) : D(m, [100, 0]), e.yAxis, 5), v = g ? Le(e.y2Axis?.scale === "log" ? O(g, [100, 0]) : D(g, [100, 0]), e.y2Axis, 5) : [], y = Le(e.xAxis?.scale === "log" ? O(f, [0, 100]) : D(f, [0, 100]), e.xAxis, 5), b = !!(e.sizeLegend && (e.sizeLegend.position ?? "right") === "right"), x = b ? mt({
		spec: e.sizeLegend,
		radiusOf: i,
		x: 0,
		y: 0,
		theme: t
	}) : null, S = e.series.length > 1 && e.series.some((e) => e.label) ? "top-right" : "none", C = e.legend?.position ?? (e.legend?.origin ? "top-left" : S), w = e.legend?.layout ?? (C === "bottom" || C === "top" ? "row" : "column"), T = {
		padX: e.legend?.padX,
		padY: e.legend?.padY,
		columns: e.legend?.columns,
		swatchSize: e.legend?.swatchSize,
		rowHeight: e.legend?.rowHeight
	}, k = C === "none" ? {
		width: 0,
		height: 0,
		layout: w
	} : ut(r, w, t, e.legend?.swatchStyle, T), A = !e.legend?.origin && C === "bottom" && k.height > 0 ? k.height + 10 : 0, M = !e.legend?.origin && C === "top" && k.height > 0 ? k.height + 10 : 0, N = !!e.xAxis?.crossZero, P = !!e.yAxis?.crossZero, F = !!e.annotations?.some((e) => e.kind === "event" && e.position === "top"), I = !!e.annotations?.some((e) => e.kind === "span" && e.y === void 0 && (e.position ?? "top") === "top"), L = !!e.annotations?.some((e) => e.kind === "event" && (e.position ?? "bottom") === "bottom"), R = e.width ?? (b ? 410 : 340), z = o + (P ? e.xAxis?.arrowStart ? 24 : 16 : He(_, e.yAxis, t)), B = e.xAxis?.unit ? q(e.xAxis.unit, t.fontSize.unit) + 12 : 12, V = g ? He(v, e.y2Axis, t) : 0, H = !e.legend?.origin && C === "right" ? k.width + 12 : 0, U = o + Math.max(a === "axes" ? 18 : 12, B, x ? x.width + 16 : 0, V + H), ee = Math.max(F ? t.fontSize.tick + 22 : 0, I ? t.fontSize.dataLabel + 18 : 0), te = o + s.topTitleH + M + Math.max(ee, e.yAxis?.unit ? t.fontSize.unit + 12 : a === "axes" ? 18 : 8), ne = !e.xAxis?.hideLabels && y.some((e) => !!e.label), re = e.xAxis?.hideLabels ? 8 : Math.max(22, t.fontSize.tick * 1.25), ie = e.xAxis?.label ? a === "axes" && (!ne || q(e.xAxis.label, t.fontSize.axisLabel) <= Math.max(36, t.fontSize.axisLabel * 2.25)) ? Math.max(6, t.fontSize.axisLabel * .35) : Math.max(20, t.fontSize.axisLabel * 1.2) : 0, ae = Math.max(L ? t.fontSize.tick * 2 + 22 : 0, N ? e.yAxis?.arrowStart ? 22 : 14 : re + ie), W = o + ae + A + s.bottomFooterH, oe = Math.max(90, R - z - U), se = e.height ?? Math.round((e.plotRect ? e.plotRect.y + e.plotRect.h : te + Math.min(260, Math.max(170, oe * .92))) + W), G = e.plotRect ?? {
		x: z,
		y: te,
		w: oe,
		h: Math.max(90, se - te - W)
	}, ce = e.xAxis?.scale === "log" ? O(f, [G.x, G.x + G.w]) : D(f, [G.x, G.x + G.w]), le = e.yAxis?.scale === "log" ? O(m, [G.y + G.h, G.y]) : D(m, [G.y + G.h, G.y]), ue = g ? e.y2Axis?.scale === "log" ? O(g, [G.y + G.h, G.y]) : D(g, [G.y + G.h, G.y]) : null, K = N ? le(0) : void 0, J = P ? ce(0) : void 0, de = K ?? G.y + G.h, fe = J ?? G.x, pe, me;
	if (e.gridBounds) {
		let t = e.gridBounds.xMin === void 0 ? G.x : ce(e.gridBounds.xMin), n = e.gridBounds.xMax === void 0 ? G.x + G.w : ce(e.gridBounds.xMax);
		pe = [Math.min(t, n), Math.max(t, n)];
		let r = e.gridBounds.yMax === void 0 ? G.y : le(e.gridBounds.yMax), i = e.gridBounds.yMin === void 0 ? G.y + G.h : le(e.gridBounds.yMin);
		me = [Math.min(r, i), Math.max(r, i)];
	}
	let he = Ue({
		scale: le,
		ticks: _,
		axis: e.yAxis,
		side: "left",
		plot: G,
		frame: a,
		theme: t,
		defs: n,
		gridRange: pe,
		xAxisY: K,
		axisXOverride: J
	}), ge = ue ? Ue({
		scale: ue,
		ticks: v,
		axis: e.y2Axis,
		side: "right",
		plot: G,
		frame: a,
		theme: t,
		defs: n,
		gridRange: pe,
		xAxisY: K
	}) : {
		grid: [],
		axis: []
	}, Y = We({
		scale: ce,
		ticks: y,
		axis: e.xAxis,
		plot: G,
		frame: a,
		theme: t,
		defs: n,
		axisYOverride: K,
		originX: J,
		gridRange: me
	});
	return {
		width: R,
		height: se,
		plot: G,
		xDom: f,
		yDom: m,
		y2Dom: g,
		xTicks: y,
		yTicks: _,
		y2Ticks: v,
		xScale: ce,
		yScale: le,
		y2Scale: ue,
		xAxisY: de,
		yAxisX: fe,
		crossZeroY: K,
		crossZeroX: J,
		legendPos: C,
		legendLayout: w,
		legendMetrics: k,
		bottomAxisH: ae,
		topTitleH: s.topTitleH,
		gridNodes: [
			...he.grid,
			...ge.grid,
			...Y.grid
		],
		axisNodes: [
			...he.axis,
			...ge.axis,
			...Y.axis
		]
	};
}
function Wn(e) {
	return e.replace(/[\t\n]+/g, " ").replace(/\s+/g, " ").trim();
}
function Gn(e) {
	return J(Wn(e));
}
function Kn(e) {
	if (!e) return "";
	let t = Wn(e), n = /^\((.+)\)$/.exec(t);
	return n ? n[1].trim() : t;
}
function qn(e, t) {
	for (let n of t) if (Math.abs(n.value - e) <= 1e-6) return n.rich;
	return null;
}
function Jn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.series.flatMap((e) => e.points).map((e) => e.size).filter((e) => e !== void 0 && Number.isFinite(e)), s = o.length > 0, [c, l] = e.sizeRange ?? [6, 17], u = Math.max(...o, ...e.sizeLegend?.values ?? [], 1), d = Math.min(...o, ...e.sizeLegend?.values ?? [], 0), f = (e) => {
		if (u <= 0) return c;
		if (d >= 0 && u > 0) return Math.max(3.5, Math.sqrt(Math.max(0, e) / u) * l);
		let t = (e - d) / (u - d || 1);
		return c + Math.sqrt(Math.max(0, t)) * (l - c);
	}, p = e.legend?.items ?? e.series.filter((e) => e.label).map((e, t) => ({
		label: e.label,
		kind: e.connect ? "line" : "marker",
		marker: e.marker ?? H[t % H.length],
		lineStyle: e.lineStyle,
		fill: e.fill,
		strokeColor: e.strokeColor
	})), m = Un(e, r, t, p, f), { width: h, height: g, plot: _, xScale: v, yScale: y, xAxisY: b, yAxisX: x } = m, S = (e) => v(Number(e)), w = (e) => y(e), T = [], E = [];
	for (let t of e.xAxis?.ticks ?? []) typeof t == "object" && T.push({
		value: t.value,
		rich: Wn(t.label)
	});
	for (let t of e.yAxis?.ticks ?? []) typeof t == "object" && E.push({
		value: t.value,
		rich: Wn(t.label)
	});
	for (let t of e.annotations ?? []) t.kind === "dropline" && (t.xLabel && typeof t.x == "number" && T.push({
		value: t.x,
		rich: Wn(t.xLabel)
	}), t.yLabel && E.push({
		value: t.y,
		rich: Wn(t.yLabel)
	}));
	let D = Kn(e.xAxis?.unit), O = Kn(e.yAxis?.unit), k = (e, t, n) => {
		let r = qn(e, t);
		if (r) return {
			rich: r,
			plain: Gn(r)
		};
		let i = W(Math.abs(e) >= 100 ? Math.round(e * 10) / 10 : Math.round(e * 100) / 100), a = n ? `${i} ${n}` : i;
		return {
			rich: a,
			plain: Gn(a)
		};
	}, A = [...Pe(e.annotations, {
		plotX: _.x,
		plotY: _.y,
		plotW: _.w,
		plotH: _.h,
		xAxisY: b,
		yAxisX: x,
		xToPx: S,
		yToPx: w,
		theme: r,
		defs: t
	}), L("g", { class: "kc-grid" }, m.gridNodes)], j = [], M = [];
	e.series.forEach((e, n) => {
		let i = e.points.map((e, t) => ({
			pt: e,
			pi: t,
			px: v(e.x),
			py: y(e.y)
		})).filter((e) => Number.isFinite(e.px) && Number.isFinite(e.py)), a = e.strokeColor ?? r.ink, o = e.strokeWidth ?? r.stroke.dataLine, c = e.lineStyle ?? "solid", l = U(c), u = e.connect && e.connectArrows ? ne(t, {
			...r,
			ink: a
		}, a === r.ink ? "path-arrow" : `path-arrow-${n}`) : null, d = e.connect && i.length > 1 ? Hn(i, {
			closed: e.closed,
			arrows: e.connectArrows
		}) : null, p = e.marker ?? (s ? "circle-open" : H[n % H.length]), m = e.markerRadius ?? 3.5, h = e.interactive !== !1, g = e.label ? Wn(e.label) : "", _ = Gn(g), b = i.map(({ pt: i, pi: o, px: s, py: c }, l) => {
			let u = i.size === void 0 ? m : f(i.size), v = i.marker ?? p, y = i.fill ?? e.fill, b = y ? ee(y, t, r, n) : v === "circle-open" ? "none" : void 0, x = i.size === void 0 ? 1.1 : 1.2, S = te(v, s, c, u, r, {
				fill: b,
				stroke: a,
				strokeWidth: x
			}), C = [];
			if (i.label) {
				let [e, t] = i.labelOffset ?? [u + 6, 0], n = s + e, a = c + t;
				if (i.leader) {
					let i = Math.hypot(e, t) || 1, o = u + 2;
					i > o + 8 && C.push(L("line", {
						x1: s + e / i * o,
						y1: c + t / i * o,
						x2: n - e / i * 8,
						y2: a - t / i * 8,
						stroke: r.ink,
						"stroke-width": r.stroke.leader
					}));
				}
				let o = _e(i.label, n, a, r.fontSize.dataLabel, r, !0);
				if (o) C.push(o);
				else {
					let t = e > 4 ? "start" : e < -4 ? "end" : "middle", o = i.label.split("\n"), s = r.fontSize.dataLabel * 1.18, c = a - (o.length - 1) * s / 2;
					o.forEach((e, a) => {
						C.push(Y(e, {
							x: n,
							y: c + a * s,
							anchor: t,
							baseline: "central",
							size: r.fontSize.dataLabel,
							voice: i.voice,
							theme: r,
							halo: !0
						}));
					});
				}
			}
			let w = k(i.x, T, D), A = k(i.y, E, O), j = i.label ? Wn(i.label) : g || `점 ${o + 1}`, N = {
				key: `pt:${n}:${o}:${Gn(i.label ?? "")}`,
				si: n,
				pi: o,
				interactive: h,
				dataX: i.x,
				dataY: i.y,
				size: i.size,
				px: s,
				py: c,
				radius: u,
				shape: v,
				fill: b,
				stroke: a,
				strokeWidth: x,
				arcOffset: d ? d.pointOffsets[l] ?? 0 : l,
				label: Gn(j),
				richLabel: j,
				labelVoice: i.voice,
				seriesLabel: _,
				seriesRichLabel: g,
				formattedX: w.plain,
				richX: w.rich,
				formattedY: A.plain,
				richY: A.rich,
				formattedSize: i.size === void 0 ? void 0 : W(i.size),
				markerNode: S,
				labelNodes: C
			};
			return h && M.push(N), N;
		});
		j.push({
			si: n,
			key: `sc-${n}-${_ || n}`,
			label: _,
			richLabel: g,
			interactive: h,
			connect: !!e.connect,
			strokeColor: a,
			strokeWidth: o,
			lineStyle: c,
			dashArray: l,
			arrowId: u,
			trajectory: d,
			points: b
		});
	});
	let N = [], P = Ke(_, i, r);
	P && N.push(P), N.push(L("g", { class: "kc-axes" }, m.axisNodes)), N.push(...Fe(e.annotations, {
		plotX: _.x,
		plotY: _.y,
		plotW: _.w,
		plotH: _.h,
		xAxisY: b,
		xToPx: S,
		yToPx: w,
		theme: r,
		defs: t
	}));
	let F = null;
	if (e.sizeLegend) {
		let t = e.sizeLegend.position ?? "right", n = mt({
			spec: e.sizeLegend,
			radiusOf: f,
			x: 0,
			y: 0,
			theme: r
		}), i = t === "right" ? _.x + _.w + 10 : _.x + _.w - n.width - 8, a = t === "bottom-right" ? _.y + _.h - n.height - 8 : _.y + (t === "right" ? 0 : 8);
		F = mt({
			spec: e.sizeLegend,
			radiusOf: f,
			x: i,
			y: a,
			theme: r
		}).node;
	}
	let I = null;
	if (m.legendPos !== "none" && p.length > 0) {
		let n, i;
		if (e.legend?.origin) [n, i] = e.legend.origin;
		else if (m.legendPos === "bottom") n = _.x + (_.w - m.legendMetrics.width) / 2, i = _.y + _.h + m.bottomAxisH + 2;
		else if (m.legendPos === "top") n = _.x + (_.w - m.legendMetrics.width) / 2, i = a + m.topTitleH + 2;
		else if (m.legendPos === "right") n = _.x + _.w + 10, i = _.y + 4;
		else {
			let t = pt(m.legendPos, _, m.legendMetrics, e.legend?.inset ?? 6);
			n = t.x, i = t.y;
		}
		I = dt({
			items: p,
			x: n,
			y: i,
			layout: m.legendLayout,
			framed: e.legend?.framed,
			columns: e.legend?.columns,
			swatchSize: e.legend?.swatchSize,
			rowHeight: e.legend?.rowHeight,
			swatchStyle: e.legend?.swatchStyle,
			voice: e.legend?.voice,
			padX: e.legend?.padX,
			padY: e.legend?.padY,
			theme: r,
			defs: t
		});
	}
	let { header: R, footer: B } = Je({
		width: h,
		height: g,
		spec: e,
		theme: r,
		embedded: n
	}), V = t.toElement()?.children ?? [];
	return {
		spec: e,
		theme: r,
		width: h,
		height: g,
		plot: _,
		xAxisY: b,
		yAxisX: x,
		xAxisTitle: e.xAxis?.label ? Wn(e.xAxis.label) : "X",
		yAxisTitle: e.yAxis?.label ? Wn(e.yAxis.label) : "Y",
		sizeTitle: e.sizeLegend?.title ? Wn(e.sizeLegend.title) : "크기",
		series: j,
		interactivePoints: M,
		sizeLegendNode: F,
		legend: I,
		defsNodes: V,
		headerNodes: R,
		underlayNodes: A,
		overlayNodes: N,
		footerNodes: B
	};
}
function Yn(e, t = new z(), n = !1) {
	let r = Jn(e, t, n), i = [...r.underlayNodes], a = [], o = [], s = [];
	for (let e of r.series) {
		if (e.trajectory) for (let t of e.trajectory.pieces) a.push(L("path", {
			d: t.d,
			fill: "none",
			stroke: e.strokeColor,
			"stroke-width": e.strokeWidth,
			"stroke-dasharray": e.dashArray,
			"marker-end": t.hasEndArrow && e.arrowId ? `url(#${e.arrowId})` : void 0
		}));
		for (let t of e.points) t.markerNode && o.push(t.markerNode), s.push(...t.labelNodes);
	}
	if (a.length > 0 && i.push(L("g", { class: "kc-paths" }, a)), i.push(L("g", { class: "kc-points" }, o)), i.push(...r.overlayNodes), s.length > 0 && i.push(L("g", { class: "kc-point-labels" }, s)), r.sizeLegendNode && i.push(r.sizeLegendNode), r.legend) {
		let e = [];
		r.legend.frameNode && e.push(r.legend.frameNode);
		for (let t of r.legend.items) e.push(...t.nodes);
		i.push(L("g", { class: "kc-legend" }, e));
	}
	return {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function Xn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.width ?? 310, s = i + (e.strips.some((e) => !!e.label) ? Math.max(...e.strips.map((e) => q(e.label ?? "", r.fontSize.axisLabel))) + 14 : 20), c = i + 20, l = (e.axisLabel ? 22 : 4) + 24, u = i + a.topTitleH + l, d = e.strips.length * 26 + Math.max(0, e.strips.length - 1) * 38, f = e.height ?? Math.round(u + d + 14 + a.bottomFooterH + i), p = s, m = o - c, h = D(e.domain, [p, m]), g = e.ticks ?? T(e.domain[0], e.domain[1], 4), _ = u - 7, v = [], y = [L("line", {
		x1: p,
		y1: F(_),
		x2: m,
		y2: F(_),
		stroke: r.ink,
		"stroke-width": r.stroke.axis
	})];
	for (let e of g) {
		let t = h(e);
		y.push(L("line", {
			x1: F(t),
			y1: F(_),
			x2: F(t),
			y2: F(_) - 5,
			stroke: r.ink,
			"stroke-width": r.stroke.tick
		}), Y(W(e), {
			x: t,
			y: _ - 14,
			anchor: "middle",
			size: r.fontSize.tick,
			theme: r
		}));
	}
	e.axisLabel && y.push(Y(e.axisLabel, {
		x: m + 8,
		y: _ - 33,
		anchor: "end",
		size: r.fontSize.axisLabel,
		theme: r
	})), v.push(L("g", { class: "kc-spectrum-axis" }, y));
	let b = (e) => u + e * 64;
	if (e.connectors?.length) {
		let t = [];
		for (let n of e.connectors) {
			let i = F(h(n.value)), a = n.fromStrip ?? 0, o = n.toStrip ?? e.strips.length - 1;
			t.push(L("line", {
				x1: i,
				y1: b(a) + 26,
				x2: i,
				y2: b(o),
				stroke: r.inkMuted,
				"stroke-width": r.stroke.dropLine,
				"stroke-dasharray": "3 2"
			}));
		}
		v.push(L("g", { class: "kc-spectrum-connectors" }, t));
	}
	return e.strips.forEach((e, t) => {
		let n = b(t), i = e.kind === "emission", a = i ? "#000000" : "#CCCCCC", o = i ? "#FFFFFF" : "#000000", s = [L("rect", {
			x: p,
			y: n,
			width: m - p,
			height: 26,
			fill: a,
			stroke: "none"
		})];
		e.label && s.push(Y(e.label, {
			x: p - 8,
			y: n + 13,
			anchor: "end",
			size: r.fontSize.axisLabel,
			voice: "gothic",
			theme: r
		}));
		for (let t of e.lines) {
			let e = h(t.value), i = t.width ?? 2.2;
			if (s.push(L("line", {
				x1: e,
				y1: n,
				x2: e,
				y2: n + 26,
				stroke: o,
				"stroke-width": i
			})), t.badge) {
				let i = n + 26 + 17;
				s.push(L("line", {
					x1: F(e),
					y1: n + 26,
					x2: F(e),
					y2: i - 9,
					stroke: r.ink,
					"stroke-width": r.stroke.leader
				}));
				let a = _e(t.badge, e, i, r.fontSize.dataLabel, r);
				a ? s.push(a) : s.push(Y(t.badge, {
					x: e,
					y: i,
					anchor: "middle",
					size: r.fontSize.dataLabel,
					theme: r
				}));
			} else t.label && s.push(Y(t.label, {
				x: e,
				y: n + 26 + 14,
				anchor: "middle",
				size: r.fontSize.dataLabel - 1,
				theme: r
			}));
		}
		v.push(L("g", { class: "kc-spectrum-strip" }, s));
	}), {
		node: Ye({
			width: o,
			height: f,
			spec: e,
			theme: r,
			defs: t,
			body: v,
			embedded: n
		}),
		width: o,
		height: f
	};
}
function Zn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = Math.max(1, e.headers.length), s = e.rowHeight ?? 30, c = 1 + e.rows.length, l = Array.from({ length: o }, (t, n) => {
		let i = q(e.headers[n] ?? "", r.fontSize.dataLabel), a = Math.max(0, ...e.rows.map((e) => q(e[n] ?? "", r.fontSize.dataLabel)));
		return Math.ceil(Math.max(i, a) + 22);
	}), u = e.colWidths && e.colWidths.length === o ? e.colWidths : l, d = u.reduce((e, t) => e + t, 0) || 1, f = l.reduce((e, t) => e + t, 0), p = e.width ?? i * 2 + f, m = Math.max(80, p - i * 2), h = u.map((e) => e / d * m), g = c * s, _ = e.height ?? Math.round(i * 2 + a.topTitleH + g + a.bottomFooterH), v = i + a.topTitleH + Math.max(0, (_ - i * 2 - a.topTitleH - a.bottomFooterH - g) / 2), y = i, b = [];
	b.push(L("rect", {
		x: F(y),
		y: F(v),
		width: Math.round(m),
		height: Math.round(g),
		fill: r.paper,
		stroke: r.ink,
		"stroke-width": r.stroke.frame
	}));
	for (let e = 1; e < c; e++) {
		let t = F(v + e * s);
		b.push(L("line", {
			x1: y,
			y1: t,
			x2: y + m,
			y2: t,
			stroke: r.ink,
			"stroke-width": r.stroke.barOutline
		}));
	}
	let x = y;
	for (let e = 0; e < o - 1; e++) x += h[e], b.push(L("line", {
		x1: F(x),
		y1: v,
		x2: F(x),
		y2: v + g,
		stroke: r.ink,
		"stroke-width": r.stroke.barOutline
	}));
	return x = y, e.headers.forEach((t, n) => {
		b.push(Y(t, {
			x: x + h[n] / 2,
			y: v + s / 2,
			anchor: "middle",
			size: r.fontSize.dataLabel,
			voice: e.headerVoice ?? "gothic",
			theme: r
		})), x += h[n];
	}), e.rows.forEach((t, n) => {
		x = y;
		let i = v + (n + 1) * s + s / 2;
		t.forEach((t, n) => {
			n >= o || (b.push(Y(t, {
				x: x + h[n] / 2,
				y: i,
				anchor: "middle",
				size: r.fontSize.dataLabel,
				voice: e.cellVoice ?? "serif",
				theme: r
			})), x += h[n]);
		});
	}), {
		node: Ye({
			width: p,
			height: _,
			spec: e,
			theme: r,
			defs: t,
			body: [L("g", { class: "kc-table" }, b)],
			embedded: n
		}),
		width: p,
		height: _
	};
}
function Qn(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.mode ?? "cube", s = e.width ?? 400, c = e.height ?? Math.round(280 + a.topTitleH + a.bottomFooterH), l = [], u = t.add("sphere-grad", L("radialGradient", {
		cx: "35%",
		cy: "32%",
		r: "65%"
	}, L("stop", {
		offset: "0%",
		"stop-color": "#F5F5F5"
	}), L("stop", {
		offset: "55%",
		"stop-color": "#9E9E9E"
	}), L("stop", {
		offset: "100%",
		"stop-color": "#454545"
	})));
	if (o === "triangle") {
		let o = i + a.topTitleH + 28, u = c - i - a.bottomFooterH - 28, d = Math.max(100, u - o), f = d / (Math.sqrt(3) / 2), p = s / 2, m = {
			x: p,
			y: o
		}, h = {
			x: p - f / 2,
			y: o + d
		}, g = {
			x: p + f / 2,
			y: o + d
		}, _ = [];
		for (let e = 1; e < 5; e++) {
			let t = e / 5, n = (e, t, n) => ({
				x: e.x + (t.x - e.x) * n,
				y: e.y + (t.y - e.y) * n
			}), i = n(h, m, t), a = n(g, m, t), o = n(h, g, t), s = n(m, g, t), c = n(g, h, t), l = n(m, h, t);
			for (let [e, t] of [
				[i, a],
				[o, s],
				[c, l]
			]) _.push(L("line", {
				x1: e.x,
				y1: e.y,
				x2: t.x,
				y2: t.y,
				stroke: r.grid,
				"stroke-width": r.stroke.grid,
				"stroke-dasharray": r.gridDash
			}));
		}
		l.push(L("g", { class: "kc-ternary-grid" }, _)), l.push(L("polygon", {
			points: `${P(m.x)},${P(m.y)} ${P(h.x)},${P(h.y)} ${P(g.x)},${P(g.y)}`,
			fill: "none",
			stroke: r.ink,
			"stroke-width": r.stroke.frame
		}), Y(e.axes[0], {
			x: m.x,
			y: m.y - 14,
			anchor: "middle",
			size: r.fontSize.axisLabel,
			voice: "gothic",
			theme: r
		}), Y(e.axes[1], {
			x: h.x - 8,
			y: h.y + 15,
			anchor: "middle",
			size: r.fontSize.axisLabel,
			voice: "gothic",
			theme: r
		}), Y(e.axes[2], {
			x: g.x + 8,
			y: g.y + 15,
			anchor: "middle",
			size: r.fontSize.axisLabel,
			voice: "gothic",
			theme: r
		}));
		let v = [];
		for (let t of e.points) {
			let [e, n, i] = t.coords, a = e + n + i || 1, o = (e * m.x + n * h.x + i * g.x) / a, s = (e * m.y + n * h.y + i * g.y) / a;
			v.push(L("circle", {
				cx: o,
				cy: s,
				r: 4,
				fill: r.ink
			}));
			let [c, l] = t.labelOffset ?? [8, -6];
			v.push(Y(t.label, {
				x: o + c,
				y: s + l,
				anchor: c >= 0 ? "start" : "end",
				size: r.fontSize.dataLabel,
				theme: r,
				halo: !0
			}));
		}
		return l.push(L("g", { class: "kc-ternary-points" }, v)), {
			node: Ye({
				width: s,
				height: c,
				spec: e,
				theme: r,
				defs: t,
				body: l,
				embedded: n
			}),
			width: s,
			height: c
		};
	}
	let d = s * .37, f = i + a.topTitleH + (c - i * 2 - a.topTitleH - a.bottomFooterH) * .62, p = Math.min(s * .25, 96), m = Math.min((c - a.bottomFooterH) * .34, 90), h = p * .62, g = Math.cos(222 * Math.PI / 180), _ = Math.sin(222 * Math.PI / 180), v = (e, t, n) => ({
		x: d + e * p + n * h * g,
		y: f - t * m - n * h * _
	}), y = re(t, r);
	if (e.showGuideBox !== !1) {
		let e = (e, t, n) => v(e, t, n);
		l.push(L("g", { class: "kc-cube-guides" }, [
			[[
				0,
				0,
				1
			], [
				1,
				0,
				1
			]],
			[[
				1,
				0,
				1
			], [
				1,
				0,
				0
			]],
			[[
				0,
				1,
				0
			], [
				1,
				1,
				0
			]],
			[[
				0,
				1,
				0
			], [
				0,
				1,
				1
			]],
			[[
				0,
				1,
				1
			], [
				1,
				1,
				1
			]],
			[[
				1,
				1,
				1
			], [
				1,
				1,
				0
			]],
			[[
				0,
				0,
				1
			], [
				0,
				1,
				1
			]],
			[[
				1,
				0,
				1
			], [
				1,
				1,
				1
			]],
			[[
				1,
				0,
				0
			], [
				1,
				1,
				0
			]]
		].map(([t, n]) => {
			let i = e(...t), a = e(...n);
			return L("line", {
				x1: i.x,
				y1: i.y,
				x2: a.x,
				y2: a.y,
				stroke: r.ink,
				"stroke-width": .72
			});
		})));
	}
	let b = v(1.58, 0, 0), x = v(0, 1.56, 0), S = v(0, 0, 1.82);
	l.push(L("g", { class: "kc-cube-axes" }, L("line", {
		x1: d,
		y1: f,
		x2: b.x,
		y2: b.y,
		stroke: r.ink,
		"stroke-width": 1.15,
		"marker-end": `url(#${y})`
	}), L("line", {
		x1: d,
		y1: f,
		x2: x.x,
		y2: x.y,
		stroke: r.ink,
		"stroke-width": 1.15,
		"marker-end": `url(#${y})`
	}), L("line", {
		x1: d,
		y1: f,
		x2: S.x,
		y2: S.y,
		stroke: r.ink,
		"stroke-width": 1.15,
		"marker-end": `url(#${y})`
	})));
	let w = e.highLabel ?? "(고)";
	l.push(Y(e.originLabel ?? "(저)", {
		x: d - 16,
		y: f - 4,
		anchor: "middle",
		size: r.fontSize.tick - 1,
		theme: r
	}), Y(w, {
		x: x.x + 18,
		y: x.y + 12,
		anchor: "middle",
		size: r.fontSize.tick - 1,
		theme: r
	}), Y(w, {
		x: b.x - 16,
		y: b.y + 16,
		anchor: "middle",
		size: r.fontSize.tick - 1,
		theme: r
	}), Y(w, {
		x: S.x - 16,
		y: S.y - 10,
		anchor: "middle",
		size: r.fontSize.tick - 1,
		theme: r
	}), Y(e.axes[0], {
		x: b.x + 8,
		y: b.y,
		anchor: "start",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	}), Y(e.axes[1], {
		x: x.x,
		y: x.y - 14,
		anchor: "middle",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	}), Y(e.axes[2], {
		x: S.x,
		y: S.y + 16,
		anchor: "middle",
		size: r.fontSize.axisLabel,
		voice: "gothic",
		theme: r
	}));
	let T = [];
	for (let t of e.points) {
		let e = v(...t.coords);
		T.push(L("circle", {
			cx: e.x,
			cy: e.y,
			r: 5.5,
			fill: `url(#${u})`,
			stroke: r.ink,
			"stroke-width": .75
		}));
		let [n, i] = t.labelOffset ?? [0, t.coords[1] > .5 ? -14 : 16];
		T.push(Y(t.label, {
			x: e.x + n,
			y: e.y + i,
			anchor: "middle",
			size: r.fontSize.dataLabel,
			theme: r
		}));
	}
	return l.push(L("g", { class: "kc-cube-points" }, T)), {
		node: Ye({
			width: s,
			height: c,
			spec: e,
			theme: r,
			defs: t,
			body: l,
			embedded: n
		}),
		width: s,
		height: c
	};
}
function $n(e, t, n, r, i) {
	let a = e.filter((e) => e.value > 0), o = a.reduce((e, t) => e + t.value, 0);
	if (a.length === 0 || o <= 0) return [];
	let s = r * i / o, c = a.map((e) => ({
		item: e,
		area: e.value * s
	})), l = [], u = t, d = n, f = r, p = i, m = (e, t) => {
		let n = e.reduce((e, t) => e + t.area, 0);
		if (n <= 0 || t <= 0) return Infinity;
		let r = 0;
		for (let i of e) {
			let e = i.area;
			e <= 0 || (r = Math.max(r, t * t * e / (n * n), n * n / (t * t * e)));
		}
		return r;
	}, h = 0;
	for (; h < c.length;) {
		let e = Math.min(f, p), t = [c[h++]];
		for (; h < c.length && m([...t, c[h]], e) <= m(t, e);) t.push(c[h++]);
		let n = t.reduce((e, t) => e + t.area, 0);
		if (f >= p) {
			let e = p > 0 ? n / p : 0, r = d;
			for (let n of t) {
				let t = e > 0 ? n.area / e : 0;
				l.push({
					x: u,
					y: r,
					w: e,
					h: t,
					item: n.item
				}), r += t;
			}
			u += e, f = Math.max(0, f - e);
		} else {
			let e = f > 0 ? n / f : 0, r = u;
			for (let n of t) {
				let t = e > 0 ? n.area / e : 0;
				l.push({
					x: r,
					y: d,
					w: t,
					h: e,
					item: n.item
				}), r += t;
			}
			d += e, p = Math.max(0, p - e);
		}
	}
	return l;
}
function er(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = e.panels && e.panels.length > 0 ? e.panels : [{ items: e.items ?? [] }], s = o.length, c = e.gap ?? 14, l = o.some((e) => !!e.title) ? 24 : 0, u = s === 1 ? 230 : 196, d = e.width ?? i * 2 + s * u + (s - 1) * c, f = (d - i * 2 - (s - 1) * c) / s, p = e.height ? Math.max(90, e.height - i * 2 - a.topTitleH - l - a.bottomFooterH) : f, m = e.height ?? Math.round(i * 2 + a.topTitleH + l + p + a.bottomFooterH), h = i + a.topTitleH + l, g = [];
	return o.forEach((e, n) => {
		let a = i + n * (f + c), o = $n(e.items, a, h, f, p), s = [];
		e.title && s.push(Y(e.title, {
			x: a + f / 2,
			y: h - 13,
			anchor: "middle",
			size: r.fontSize.title,
			voice: "serif",
			theme: r
		})), o.forEach((e, n) => {
			let i = e.item.label === "기타", a = ee(e.item.fill ?? (i ? "solid-white" : "solid-light"), t, r, n);
			s.push(L("rect", {
				x: F(e.x),
				y: F(e.y),
				width: Math.max(.5, e.w),
				height: Math.max(.5, e.h),
				fill: a,
				stroke: r.ink,
				"stroke-width": r.stroke.barOutline
			}));
			let o = Math.min(r.fontSize.dataLabel - 1, Math.max(9.5, Math.min(e.w * .3, e.h * .44))), c = e.item.label.split("\n");
			if (c.length === 1 && q(e.item.label, o) > e.w - 8 && e.item.label.length >= 4 && e.h >= o * 2.2) {
				let t = Math.ceil(e.item.label.length / 2);
				c = [e.item.label.slice(0, t), e.item.label.slice(t)];
			}
			let l = Math.max(...c.map((e) => q(e, o)), 1);
			if (l > e.w - 8 && (o = Math.max(8.5, o * ((e.w - 8) / l))), e.w >= 16 && e.h >= 12) {
				let t = o * 1.18, n = e.y + e.h / 2 - (c.length - 1) * t / 2;
				c.forEach((i, a) => {
					s.push(Y(i, {
						x: e.x + e.w / 2,
						y: n + a * t,
						anchor: "middle",
						size: o,
						voice: "gothic",
						theme: r
					}));
				});
			}
		}), s.push(L("rect", {
			x: F(a),
			y: F(h),
			width: Math.round(f),
			height: Math.round(p),
			fill: "none",
			stroke: r.ink,
			"stroke-width": r.stroke.frame
		})), g.push(L("g", { class: "kc-treemap-panel" }, s));
	}), {
		node: Ye({
			width: d,
			height: m,
			spec: e,
			theme: r,
			defs: t,
			body: g,
			embedded: n
		}),
		width: d,
		height: m
	};
}
function tr(e, t) {
	let n = t, r = Math.max(0, e), i = 999.842594 + .06793952 * n - .00909529 * n * n + .0001001685 * n * n * n - 1120083e-12 * n * n * n * n + 6.536332e-9 * n * n * n * n * n, a = .824493 - .0040899 * n + 76438e-9 * n * n - 8.2467e-7 * n * n * n + 5.3875e-9 * n * n * n * n, o = -.00572466 + 10227e-8 * n - 16546e-10 * n * n;
	return i + a * r + o * r ** 1.5 + 48314e-8 * r * r - 1e3;
}
function nr(e, t, n, r) {
	let i = n - 4, a = r + 4;
	if (tr(i, t) > e || tr(a, t) < e) return null;
	for (let n = 0; n < 20; n++) {
		let n = (i + a) / 2;
		tr(n, t) < e ? i = n : a = n;
	}
	return (i + a) / 2;
}
function rr(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.frame ?? "box", a = e.padding ?? 8, o = e.width ?? 310, s = ze(e, r), c = e.series.flatMap((e) => e.points), l = e.xAxis?.domain ?? E(...j(c.map((e) => e.x)), 4, { zero: !1 }), u = e.yAxis?.domain ?? E(...j(c.map((e) => e.y)), 5, { zero: !1 }), d = {
		label: "수온\n(℃)",
		...e.yAxis
	}, f = {
		label: "염분(psu)",
		...e.xAxis
	}, p = Le(D(u, [100, 0]), d, 5), m = Le(D(l, [0, 100]), f, 5), h = a + He(p, d, r), g = a + 12, _ = a + s.topTitleH + 6, v = a + Math.max(22, r.fontSize.tick * 1.25) + Math.max(22, r.fontSize.axisLabel * 1.15) + s.bottomFooterH, y = Math.max(90, o - h - g), b = e.height ?? Math.round(_ + y * .92 + v), x = {
		x: h,
		y: _,
		w: y,
		h: Math.max(90, b - _ - v)
	}, S = D(l, [x.x, x.x + x.w]), w = D(u, [x.y + x.h, x.y]), T = t.add("clip-ts", L("clipPath", {}, L("rect", {
		x: x.x,
		y: x.y,
		width: x.w,
		height: x.h
	}))), O = [tr(l[0], u[1]), tr(l[1], u[0])], k = Math.floor(Math.min(...O)), A = Math.ceil(Math.max(...O)), M = e.isopycnals ?? Array.from({ length: Math.max(1, A - k + 1) }, (e, t) => k + t), N = [];
	for (let e of M) {
		let t = [];
		for (let n = 0; n <= 28; n++) {
			let r = u[0] + (u[1] - u[0]) * n / 28, i = nr(e, r, l[0], l[1]);
			i !== null && t.push({
				x: S(i),
				y: w(r)
			});
		}
		t.length > 1 && N.push({
			sigma: e,
			d: t.map((e, t) => `${t === 0 ? "M" : "L"} ${P(e.x)} ${P(e.y)}`).join(" ")
		});
	}
	let I = [...Pe(e.annotations, {
		plotX: x.x,
		plotY: x.y,
		plotW: x.w,
		plotH: x.h,
		xToPx: (e) => S(Number(e)),
		yToPx: (e) => w(e),
		theme: r,
		defs: t
	})], R = [];
	if (e.isopycnalLabel) {
		let t = e.isopycnalLabel, n = S(t.x), i = w(t.y), a = n + (t.dx ?? 18), o = i + (t.dy ?? 12);
		R.push(L("line", {
			x1: n,
			y1: i,
			x2: a - 3,
			y2: o,
			stroke: r.ink,
			"stroke-width": r.stroke.leader
		}), Y(t.text, {
			x: a,
			y: o,
			anchor: "start",
			size: r.fontSize.dataLabel - 1,
			voice: "gothic",
			theme: r,
			halo: !0
		}));
	}
	let B = [], V = [];
	e.series.forEach((e, n) => {
		let i = e.points.map((e, t) => ({
			pt: e,
			pi: t,
			px: S(e.x),
			py: w(e.y)
		})), a = null, o = 0;
		if (e.connect && i.length > 1) {
			a = i.map((e, t) => `${t === 0 ? "M" : "L"} ${P(e.px)} ${P(e.py)}`).join(" ");
			for (let e = 0; e < i.length - 1; e++) o += Math.hypot(i[e + 1].px - i[e].px, i[e + 1].py - i[e].py);
		}
		let s = e.marker ?? H[n % H.length], c = e.markerRadius ?? 3, l = e.lineStyle ?? "solid", u = e.label ? J(e.label) : `해역 ${n + 1}`, d = i.map(({ pt: i, pi: a, px: o, py: l }) => {
			let d = i.marker ?? s, f = te(d, o, l, c, r, {
				fill: i.fill ? ee(i.fill, t, r, n) : e.fill ? ee(e.fill, t, r, n) : void 0,
				strokeWidth: .95
			}), p = [];
			if (i.label) {
				let [e, t] = i.labelOffset ?? [12, 0], n = o + e, a = l + t;
				if (i.leader) {
					let i = Math.hypot(e, t) || 1;
					p.push(L("line", {
						x1: o + e / i * (c + 1.5),
						y1: l + t / i * (c + 1.5),
						x2: n - e / i * 6,
						y2: a - t / i * 6,
						stroke: r.ink,
						"stroke-width": r.stroke.leader
					}));
				}
				p.push(Y(i.label, {
					x: n,
					y: a,
					anchor: e > 4 ? "start" : e < -4 ? "end" : "middle",
					size: r.fontSize.dataLabel - .5,
					voice: i.voice,
					theme: r,
					halo: !0
				}));
			}
			let m = i.label ?? `${u} #${a + 1}`, h = {
				key: `ts-${n}-${a}`,
				si: n,
				pi: a,
				salinity: i.x,
				temp: i.y,
				sigmaT: tr(i.x, i.y),
				px: o,
				py: l,
				radius: c,
				shape: d,
				label: J(m),
				richLabel: m,
				seriesLabel: u,
				markerNode: f,
				labelNodes: p
			};
			return V.push(h), h;
		});
		B.push({
			key: `tss-${n}`,
			si: n,
			label: u,
			connect: !!e.connect,
			pathD: a,
			pathLength: o,
			lineStyle: l,
			dashArray: U(l),
			points: d
		});
	});
	let ne = Ue({
		scale: w,
		ticks: p,
		axis: d,
		side: "left",
		plot: x,
		frame: i,
		theme: r,
		defs: t
	}), re = We({
		scale: S,
		ticks: m,
		axis: f,
		plot: x,
		frame: i,
		theme: r,
		defs: t
	}), ie = [];
	for (let e of p) {
		let t = w(e.value);
		t > x.y + 1 && t < x.y + x.h - 1 && ie.push(L("line", {
			x1: F(x.x + x.w),
			y1: F(t),
			x2: F(x.x + x.w) - 3.5,
			y2: F(t),
			stroke: r.ink,
			"stroke-width": r.stroke.tick
		}));
	}
	for (let e of m) {
		let t = S(e.value);
		t > x.x + 1 && t < x.x + x.w - 1 && ie.push(L("line", {
			x1: F(t),
			y1: F(x.y),
			x2: F(t),
			y2: F(x.y) + 3.5,
			stroke: r.ink,
			"stroke-width": r.stroke.tick
		}));
	}
	let ae = [], W = Ke(x, i, r);
	W && ae.push(W), ae.push(L("g", { class: "kc-axes" }, [
		...ne.axis,
		...re.axis,
		...ie
	])), ae.push(...Fe(e.annotations, {
		plotX: x.x,
		plotY: x.y,
		plotW: x.w,
		plotH: x.h,
		xToPx: (e) => S(Number(e)),
		yToPx: (e) => w(e),
		theme: r,
		defs: t
	}));
	let { header: oe, footer: se } = Je({
		width: o,
		height: b,
		spec: e,
		theme: r,
		embedded: n
	});
	return {
		spec: e,
		theme: r,
		width: o,
		height: b,
		plot: x,
		clipId: T,
		isopycnalPaths: N,
		isopycnalLabelNodes: R,
		series: B,
		allPoints: V,
		defsNodes: t.toElement()?.children ?? [],
		headerNodes: oe,
		underlayNodes: I,
		overlayNodes: ae,
		footerNodes: se
	};
}
function ir(e, t = new z(), n = !1) {
	let r = rr(e, t, n), i = [...r.underlayNodes];
	i.push(L("g", {
		class: "kc-ts-isopycnals",
		"clip-path": `url(#${r.clipId})`
	}, r.isopycnalPaths.map((e) => L("path", {
		d: e.d,
		fill: "none",
		stroke: r.theme.ink,
		"stroke-width": .72,
		"stroke-dasharray": "3 2.2"
	})))), i.push(...r.isopycnalLabelNodes);
	let a = [], o = [];
	for (let e of r.series) {
		e.pathD && a.push(L("path", {
			d: e.pathD,
			fill: "none",
			stroke: r.theme.ink,
			"stroke-width": 1.35,
			"stroke-dasharray": e.dashArray
		}));
		for (let t of e.points) t.markerNode && a.push(t.markerNode), o.push(...t.labelNodes);
	}
	return i.push(L("g", { class: "kc-ts-points" }, a)), o.length > 0 && i.push(L("g", { class: "kc-ts-labels" }, o)), i.push(...r.overlayNodes), {
		node: Ye({
			width: r.width,
			height: r.height,
			spec: e,
			theme: r.theme,
			defs: t,
			body: i,
			embedded: n
		}),
		width: r.width,
		height: r.height
	};
}
function ar(e) {
	let { cx: t, cy: n, directionDeg: r, speed: i, speedUnit: a, cloudCover: o, shaftLen: s, stationR: c, theme: l } = e, u = [], d = (r - 90) * Math.PI / 180, f = Math.cos(d), p = Math.sin(d), m = -p, h = f, g = Math.round(Math.max(0, i) / (a === "kt" ? 5 : 2.5)), _ = Math.floor(g / 10);
	g %= 10;
	let v = Math.floor(g / 2), y = g % 2, b = t + f * s, x = n + p * s;
	if (i > .2) {
		u.push(L("line", {
			x1: t + f * c,
			y1: n + p * c,
			x2: b,
			y2: x,
			stroke: l.ink,
			"stroke-width": 1.2,
			"stroke-linecap": "round"
		}));
		let e = s * .36, r = s * .14, i = .28, a = s;
		for (let o = 0; o < _; o++) {
			let o = t + f * a, s = n + p * a, c = t + f * (a - r * 1.4), d = n + p * (a - r * 1.4), g = o + m * e + f * e * i, _ = s + h * e + p * e * i;
			u.push(L("path", {
				d: `M ${P(o)} ${P(s)} L ${P(g)} ${P(_)} L ${P(c)} ${P(d)} Z`,
				fill: l.ink
			})), a -= r * 1.8;
		}
		for (let o = 0; o < v; o++) {
			let o = t + f * a, s = n + p * a, c = o + m * e + f * e * i, d = s + h * e + p * e * i;
			u.push(L("line", {
				x1: o,
				y1: s,
				x2: c,
				y2: d,
				stroke: l.ink,
				"stroke-width": 1.15,
				"stroke-linecap": "round"
			})), a -= r;
		}
		if (y > 0) {
			_ === 0 && v === 0 && (a -= r * .9);
			let o = t + f * a, s = n + p * a, c = o + e * .56 * m + f * (e * .56 * i), d = s + e * .56 * h + p * (e * .56 * i);
			u.push(L("line", {
				x1: o,
				y1: s,
				x2: c,
				y2: d,
				stroke: l.ink,
				"stroke-width": 1.15,
				"stroke-linecap": "round"
			}));
		}
	}
	let S = o >= .85 ? l.ink : l.paper;
	return u.push(L("circle", {
		cx: t,
		cy: n,
		r: c,
		fill: S,
		stroke: l.ink,
		"stroke-width": 1.2
	})), o > .15 && o < .85 && u.push(L("path", {
		d: `M ${P(t)} ${P(n - c)} A ${P(c)} ${P(c)} 0 0 1 ${P(t)} ${P(n + c)} Z`,
		fill: l.ink
	})), L("g", { class: "kc-wind-barb-glyph" }, u);
}
function or(e, t, n, r) {
	let i = e + n / 2, a = t + n / 2;
	return L("g", { class: "kc-compass-box" }, L("rect", {
		x: F(e),
		y: F(t),
		width: n,
		height: n,
		fill: r.paper,
		stroke: r.ink,
		"stroke-width": .75
	}), L("line", {
		x1: F(i + 1.5),
		y1: t + 3.5,
		x2: F(i + 1.5),
		y2: t + n - 3,
		stroke: r.ink,
		"stroke-width": .75
	}), L("line", {
		x1: e + 3.5,
		y1: F(a + 1.5),
		x2: e + n - 3.5,
		y2: F(a + 1.5),
		stroke: r.ink,
		"stroke-width": .75
	}), L("path", {
		d: `M ${P(i + 1.5)} ${P(t + 3.5)} L ${P(e + 4.5)} ${P(a + 1.5)}`,
		fill: "none",
		stroke: r.ink,
		"stroke-width": .75
	}));
}
function sr(e, t = new z(), n = !1) {
	let r = C(e.theme), i = e.padding ?? 8, a = ze(e, r), o = Math.max(1, e.observations.length), s = e.width ?? i * 2 + o * 104 + (o - 1) * 14, c = e.height ?? Math.round(i * 2 + a.topTitleH + 22 + 92 + a.bottomFooterH), l = (s - i * 2 - (o - 1) * 14) / o, u = Math.max(70, c - i * 2 - a.topTitleH - 22 - a.bottomFooterH), d = i + a.topTitleH + 22, f = e.speedUnit ?? "m/s", p = [];
	return e.observations.forEach((e, t) => {
		let n = i + t * (l + 14), a = (e.directionDeg - 90) * Math.PI / 180, o = Math.min(l, u) * .44, s = n + l / 2 - Math.cos(a) * o * .36, c = d + u / 2 - Math.sin(a) * o * .36, m = [
			Y(e.time, {
				x: n + l / 2,
				y: d - 12,
				anchor: "middle",
				size: r.fontSize.title - .5,
				theme: r
			}),
			L("rect", {
				x: F(n),
				y: F(d),
				width: Math.round(l),
				height: Math.round(u),
				fill: r.paper,
				stroke: r.ink,
				"stroke-width": r.stroke.frame
			}),
			ar({
				cx: s,
				cy: c,
				directionDeg: e.directionDeg,
				speed: e.speed,
				speedUnit: f,
				cloudCover: e.cloudCover ?? 1,
				shaftLen: o,
				stationR: 7.5,
				theme: r
			})
		];
		e.compass !== !1 && m.push(or(Math.round(n) + Math.round(l) - 20, Math.round(d) + Math.round(u) - 20, 20, r)), p.push(L("g", { class: "kc-wind-card" }, m));
	}), {
		node: Ye({
			width: s,
			height: c,
			spec: e,
			theme: r,
			defs: t,
			body: p,
			embedded: n
		}),
		width: s,
		height: c
	};
}
function cr(e, t, n) {
	switch (e.type) {
		case "kice-combo": return It(e, t, n);
		case "kice-bar": return kt(e, t, n);
		case "kice-line": return mn(e, t, n);
		case "kice-scatter": return Yn(e, t, n);
		case "kice-pyramid": return zn(e, t, n);
		case "kice-pie": return jn(e, t, n);
		case "kice-phase": return vn(e, t, n);
		case "kice-energy-level": return Gt(e, t, n);
		case "kice-polar": return Nn(e, t, n);
		case "kice-contour": return Bt(e, t, n);
		case "kice-ts-diagram": return ir(e, t, n);
		case "kice-wind-barb": return sr(e, t, n);
		case "kice-spectrum": return Xn(e, t, n);
		case "kice-number-line": return hn(e, t, n);
		case "kice-reaction-path": return Bn(e, t, n);
		case "kice-ternary": return Qn(e, t, n);
		case "kice-area": return ht(e, t, n);
		case "kice-energy-band": return Ht(e, t, n);
		case "kice-elevation-zone": return Vt(e, t, n);
		case "kice-treemap": return er(e, t, n);
		case "kice-polarity-strip": return Pn(e, t, n);
		case "kice-table": return Zn(e, t, n);
	}
}
function lr(e, t = new z()) {
	let n = C(e.theme), r = e.padding ?? 10, i = e.gap ?? 20, a = Math.max(1, e.columns ?? e.panels.length), o = ze(e, n), s = e.panels.map((n) => cr({
		...n,
		theme: n.theme ?? e.theme,
		padding: n.padding ?? 8
	}, t, !0)), c = Math.ceil(s.length / a), l = Array(a).fill(0), u = Array(c).fill(0);
	s.forEach((e, t) => {
		let n = t % a, r = Math.floor(t / a);
		l[n] = Math.max(l[n], e.width), u[r] = Math.max(u[r], e.height);
	});
	let d = e.width ?? r * 2 + l.reduce((e, t) => e + t, 0) + i * Math.max(0, a - 1), f = u.reduce((e, t) => e + t, 0) + i * Math.max(0, c - 1), p = e.height ?? r * 2 + o.topTitleH + f + o.bottomFooterH, m = [], h = r + o.topTitleH;
	for (let e = 0; e < c; e++) {
		let t = r;
		for (let n = 0; n < a; n++) {
			let r = s[e * a + n];
			if (r) {
				let e = t + (l[n] - r.width) / 2, i = h;
				m.push(L("g", { transform: `translate(${e}, ${i})` }, r.node));
			}
			t += l[n] + i;
		}
		h += u[e] + i;
	}
	return {
		node: Ye({
			width: d,
			height: p,
			spec: e,
			theme: n,
			defs: t,
			body: m,
			embedded: !1
		}),
		width: d,
		height: p
	};
}
var ur = (e) => typeof e == "number" && Number.isFinite(e), dr = (e) => Array.isArray(e) && e.length === 2 && e.every(ur);
function fr(e, t, n) {
	let r = (e, t) => n.push({
		path: e,
		message: t
	});
	e.rules === void 0 || Array.isArray(e.rules) && e.rules.every((e) => e && dr(e.from) && dr(e.to)) || r(`${t}.rules`, "expected divider segments with two endpoints");
	let i = "plots" in e, a = i ? e.plots : [e];
	if (!Array.isArray(a) || !a.length) return r(`${t}.plots`, "expected a nonempty array of pies");
	i && "slices" in e && r(t, "use either plots or slices, not both"), a.forEach((e, n) => {
		let a = i ? `${t}.plots[${n}]` : t;
		if (!e || typeof e != "object") return r(a, "expected a pie plot");
		for (let t of [
			"heading",
			"below",
			"tag",
			"centerLabel"
		]) e[t] !== void 0 && typeof e[t] != "string" && r(`${a}.${t}`, "expected text");
		e.center !== void 0 && !dr(e.center) && r(`${a}.center`, "expected [x, y] in pixels");
		for (let t of [
			"radius",
			"headingGap",
			"outlineWidth",
			"depth",
			"divisions",
			"startAngle",
			"innerRadiusRatio",
			"ringBoundaryRatio"
		]) {
			let n = e[t];
			n !== void 0 && (!ur(n) || t !== "startAngle" && n < 0 || t === "radius" && n === 0 || t === "divisions" && (!Number.isInteger(n) || n > 360) || t === "ringBoundaryRatio" && (n <= 0 || n >= 1) || t === "innerRadiusRatio" && n >= (e.outerSlices?.length ? e.ringBoundaryRatio ?? .57 : 1)) && r(`${a}.${t}`, "invalid pie dimension");
		}
		for (let t of ["slices", "outerSlices"]) {
			let n = e[t];
			if (t === "outerSlices" && n === void 0) continue;
			if (!Array.isArray(n) || !n.length) {
				r(`${a}.${t}`, "must contain at least one slice");
				continue;
			}
			let i = 0;
			n.forEach((e, n) => {
				let o = `${a}.${t}[${n}]`;
				if (!e || typeof e != "object") return r(o, "expected a slice");
				!ur(e.value) || e.value < 0 ? r(`${o}.value`, "expected a finite nonnegative value") : i += e.value, (typeof e.label != "string" || e.displayValue !== void 0 && typeof e.displayValue != "string") && r(o, "expected string labels"), e.labelAt !== void 0 && !dr(e.labelAt) && r(`${o}.labelAt`, "expected [x, y] in pixels"), e.leader === void 0 || Array.isArray(e.leader) && e.leader.every(dr) || r(`${o}.leader`, "expected an array of points"), e.explode !== void 0 && (!ur(e.explode) || e.explode < 0) && r(`${o}.explode`, "expected nonnegative pixels");
			}), i > 0 && ur(i) || r(`${a}.${t}`, "ring total must be positive and finite");
		}
	});
}
function pr(e, t, n) {
	let r = (e, r) => n.push({
		path: `${t}.${e}`,
		message: r
	}), i = (e) => typeof e == "number" && Number.isFinite(e), a = (e) => Array.isArray(e) && e.length === 2 && e.every(i), o = e.categories;
	!Array.isArray(o) || !o.length || !o.every((e) => typeof e == "string") ? r("categories", "must be a non-empty string array") : new Set(o).size !== o.length && r("categories", "keys must be unique; use categoryLabels for repeated printed names"), !Array.isArray(e.series) || !e.series.length ? r("series", "must contain at least one series") : e.series.forEach((t, n) => {
		let a = `series[${n}]`;
		if (!t || typeof t.label != "string" || !Array.isArray(t.values)) r(a, "must have a string label and a values array");
		else {
			t.values.every((t) => t === null || i(t) && (e.layout !== "percent" || t >= 0)) || r(`${a}.values`, e.layout === "percent" ? "percent composition requires finite non-negative values" : "values must be finite numbers");
			for (let e of ["fills", "labels"]) {
				let n = t[e];
				n === void 0 || Array.isArray(n) && n.every((e) => e === null || typeof e == "string") || r(`${a}.${e}`, "must be an array of strings or null");
			}
		}
	}), e.plotRect !== void 0 && (!e.plotRect || ![
		e.plotRect.x,
		e.plotRect.y,
		e.plotRect.w,
		e.plotRect.h
	].every(i) || e.plotRect.w <= 0 || e.plotRect.h <= 0) && r("plotRect", "must have finite x, y and positive w, h");
	for (let t of [
		"xAxis",
		"yAxis",
		"x2Axis"
	]) {
		let n = e[t]?.domain;
		n === void 0 || a(n) && n[0] !== n[1] || r(`${t}.domain`, "provide two distinct finite endpoints");
	}
	e.categoryLabelOffset !== void 0 && !i(e.categoryLabelOffset) && r("categoryLabelOffset", "must be a finite pixel offset");
	let s = e.categoryBand?.centers;
	s === void 0 || Array.isArray(s) && s.length === o?.length && s.every(i) || r("categoryBand.centers", "provide one finite pixel offset per category"), e.categoryLabels === void 0 || Array.isArray(e.categoryLabels) && e.categoryLabels.length === o?.length && e.categoryLabels.every((e) => typeof e == "string") || r("categoryLabels", "provide one string per category"), e.categoryGroups === void 0 || Array.isArray(e.categoryGroups) && e.categoryGroups.every((e) => e && typeof e.label == "string" && Number.isInteger(e.first) && Number.isInteger(e.last) && e.first >= 0 && e.last >= e.first && e.last < o?.length) || r("categoryGroups", "each group needs a label and inclusive first/last category indices");
	for (let [t, n] of [
		["categoryBand.width", e.categoryBand?.width],
		["groupGap", e.groupGap],
		["barWidthRatio", e.barWidthRatio]
	]) n !== void 0 && !(i(n) && n >= 0) && r(t, "must be a non-negative finite number");
	e.legend?.origin !== void 0 && !a(e.legend.origin) && r("legend.origin", "must be [x, y] in SVG pixels"), e.legend?.columns !== void 0 && !(Number.isSafeInteger(e.legend.columns) && e.legend.columns >= 1) && r("legend.columns", "must be a positive integer"), e.legend?.swatchSize === void 0 || a(e.legend.swatchSize) && e.legend.swatchSize.every((e) => e > 0) || r("legend.swatchSize", "provide positive width and height"), e.legend?.rowHeight !== void 0 && !(i(e.legend.rowHeight) && e.legend.rowHeight > 0) && r("legend.rowHeight", "must be a positive row pitch");
	let c = e.valueBreak;
	if (c !== void 0) {
		let t = e.layout === "percent" ? [0, 100] : (e.orientation === "horizontal" ? e.xAxis : e.yAxis)?.domain;
		(!c || !a(c.domain) || c.domain[0] >= c.domain[1] || a(t) && (Math.min(...t) >= c.domain[0] || c.domain[1] >= Math.max(...t))) && r("valueBreak.domain", "break endpoints must be increasing and strictly inside the value domain"), c && i(c.at) && c.at > 0 && c.at < 1 || r("valueBreak.at", "break position must be between 0 and 1 (exclusive)");
		for (let e of [
			"gap",
			"waveLength",
			"amplitude"
		]) {
			let t = c?.[e];
			t !== void 0 && !(i(t) && (e === "amplitude" ? t >= 0 : t > 0)) && r(`valueBreak.${e}`, "invalid wave dimension");
		}
	}
}
var mr = (e) => typeof e == "number" && Number.isFinite(e);
function hr(e, t, n) {
	if (!Array.isArray(e.series) || e.series.length === 0) n.push({
		path: `${t}.series`,
		message: "must contain at least one series"
	});
	else {
		if (e.plotRect) {
			let { x: r, y: i, w: a, h: o } = e.plotRect;
			mr(r) && mr(i) && mr(a) && a > 0 && mr(o) && o > 0 || n.push({
				path: `${t}.plotRect`,
				message: "plotRect requires finite x, y and positive w, h"
			});
		}
		e.series.forEach((e, r) => {
			let i = `${t}.series[${r}]`;
			if (e.wave) {
				mr(e.wave.from) && mr(e.wave.to) && mr(e.wave.amplitude) && mr(e.wave.period) && e.wave.period > 0 || n.push({
					path: `${i}.wave`,
					message: "wave requires finite from, to, amplitude, and positive period"
				});
				return;
			}
			if (!Array.isArray(e.points) || e.points.length === 0) {
				n.push({
					path: `${i}.points`,
					message: "must contain at least one point (or a wave config)"
				});
				return;
			}
			let a = 0;
			e.points.forEach((e, t) => {
				e !== null && (Array.isArray(e) ? !mr(e[0]) || !mr(e[1]) ? n.push({
					path: `${i}.points[${t}]`,
					message: "point tuple must contain finite [x, y]"
				}) : a++ : !e || typeof e != "object" || !mr(e.x) || !mr(e.y) ? n.push({
					path: `${i}.points[${t}]`,
					message: "point object must contain finite x and y"
				}) : (e.segment !== "quad" || Array.isArray(e.cp1) && mr(e.cp1[0]) && mr(e.cp1[1]) || n.push({
					path: `${i}.points[${t}].cp1`,
					message: "quad segment requires finite cp1 [x, y]"
				}), e.segment !== "cubic" || Array.isArray(e.cp1) && mr(e.cp1[0]) && mr(e.cp1[1]) && Array.isArray(e.cp2) && mr(e.cp2[0]) && mr(e.cp2[1]) || n.push({
					path: `${i}.points[${t}]`,
					message: "cubic segment requires finite cp1 and cp2 [x, y]"
				}), a++));
			}), a === 0 && n.push({
				path: `${i}.points`,
				message: "must contain at least one non-null point"
			});
		});
	}
}
var gr = (e) => typeof e == "number" && Number.isFinite(e);
function _r(e, t, n) {
	if (!Array.isArray(e.series) || e.series.length === 0) n.push({
		path: `${t}.series`,
		message: "must contain at least one series"
	});
	else {
		if (e.plotRect) {
			let { x: r, y: i, w: a, h: o } = e.plotRect;
			gr(r) && gr(i) && gr(a) && a > 0 && gr(o) && o > 0 || n.push({
				path: `${t}.plotRect`,
				message: "plotRect requires finite x, y and positive w, h"
			});
		}
		e.series.forEach((e, r) => {
			let i = `${t}.series[${r}]`;
			!Array.isArray(e.points) || e.points.length === 0 ? n.push({
				path: `${i}.points`,
				message: "must contain at least one point"
			}) : e.points.forEach((e, t) => {
				e && typeof e == "object" && gr(e.x) && gr(e.y) || n.push({
					path: `${i}.points[${t}]`,
					message: "point must contain finite x and y"
				}), e && e.size !== void 0 && !(gr(e.size) && e.size >= 0) && n.push({
					path: `${i}.points[${t}].size`,
					message: "size must be a finite non-negative number"
				});
			});
		});
	}
}
var vr = [
	"kice-combo",
	"kice-bar",
	"kice-line",
	"kice-scatter",
	"kice-pyramid",
	"kice-pie",
	"kice-phase",
	"kice-energy-level",
	"kice-polar",
	"kice-contour",
	"kice-ts-diagram",
	"kice-wind-barb",
	"kice-spectrum",
	"kice-number-line",
	"kice-reaction-path",
	"kice-ternary",
	"kice-area",
	"kice-energy-band",
	"kice-elevation-zone",
	"kice-treemap",
	"kice-polarity-strip",
	"kice-table",
	"kice-panel"
], yr = new Set(vr);
function br(e) {
	let t = [], n = (e, r) => {
		if (!e || typeof e != "object") {
			t.push({
				path: r || "$",
				message: "spec must be an object"
			});
			return;
		}
		let i = e;
		if (typeof i.type != "string" || !yr.has(i.type)) {
			t.push({
				path: `${r}.type`,
				message: `unsupported type "${String(i.type)}". Expected one of: ${vr.join(", ")}`
			});
			return;
		}
		let a = i;
		switch (a.type) {
			case "kice-combo":
				Array.isArray(a.categories) && a.categories.length !== 0 || t.push({
					path: `${r}.categories`,
					message: "must be a non-empty string array"
				}), Array.isArray(a.bars) && Array.isArray(a.lines) || t.push({
					path: `${r}`,
					message: "bars and lines arrays are required"
				});
				break;
			case "kice-bar":
				pr(a, r, t);
				break;
			case "kice-line":
				hr(a, r, t);
				break;
			case "kice-scatter":
				_r(a, r, t);
				break;
			case "kice-ts-diagram":
			case "kice-area":
				Array.isArray(a.series) && a.series.length !== 0 || t.push({
					path: `${r}.series`,
					message: "must contain at least one series"
				});
				break;
			case "kice-pyramid":
				Array.isArray(a.rows) && a.rows.length !== 0 || Array.isArray(a.panels) && a.panels.length !== 0 || t.push({
					path: `${r}.rows`,
					message: "either rows or panels must be non-empty"
				});
				break;
			case "kice-pie":
				fr(a, r, t);
				break;
			case "kice-phase":
			case "kice-reaction-path":
				Array.isArray(a.curves) && a.curves.length !== 0 || t.push({
					path: `${r}.curves`,
					message: "must contain at least one curve"
				});
				break;
			case "kice-energy-level":
				Array.isArray(a.levels) && a.levels.length !== 0 || t.push({
					path: `${r}.levels`,
					message: "must contain at least one energy level"
				});
				break;
			case "kice-polar":
				(!Array.isArray(a.axes) || a.axes.length < 3) && t.push({
					path: `${r}.axes`,
					message: "must contain at least 3 radial axes"
				});
				break;
			case "kice-contour":
				Array.isArray(a.contours) && a.contours.length !== 0 || a.grid || t.push({
					path: `${r}`,
					message: "either contours or grid must be provided"
				});
				break;
			case "kice-wind-barb":
				Array.isArray(a.observations) && a.observations.length !== 0 || t.push({
					path: `${r}.observations`,
					message: "must contain at least one observation"
				});
				break;
			case "kice-spectrum":
				Array.isArray(a.strips) && a.strips.length !== 0 || t.push({
					path: `${r}.strips`,
					message: "must contain at least one spectrum strip"
				});
				break;
			case "kice-number-line":
				Array.isArray(a.bands) && a.bands.length !== 0 || t.push({
					path: `${r}.bands`,
					message: "must contain at least one interval band"
				});
				break;
			case "kice-ternary":
				Array.isArray(a.axes) && a.axes.length === 3 || t.push({
					path: `${r}.axes`,
					message: "must contain exactly 3 axis labels"
				});
				break;
			case "kice-energy-band":
				Array.isArray(a.columns) && a.columns.length !== 0 || t.push({
					path: `${r}.columns`,
					message: "must contain at least one band column"
				});
				break;
			case "kice-elevation-zone":
				Array.isArray(a.zones) && a.zones.length !== 0 || t.push({
					path: `${r}.zones`,
					message: "must contain at least one altitude zone"
				});
				break;
			case "kice-treemap":
				Array.isArray(a.items) && a.items.length !== 0 || Array.isArray(a.panels) && a.panels.length !== 0 || t.push({
					path: `${r}.items`,
					message: "either items or panels must be non-empty"
				});
				break;
			case "kice-polarity-strip":
				Array.isArray(a.polarity) && a.polarity.length !== 0 || t.push({
					path: `${r}.polarity`,
					message: "must contain at least one polarity interval"
				});
				break;
			case "kice-table":
				Array.isArray(a.headers) && a.headers.length !== 0 || t.push({
					path: `${r}.headers`,
					message: "must contain at least one header cell"
				});
				break;
			case "kice-panel": !Array.isArray(a.panels) || a.panels.length === 0 ? t.push({
				path: `${r}.panels`,
				message: "must contain at least one child panel"
			}) : a.panels.forEach((e, t) => n(e, `${r}.panels[${t}]`));
		}
	};
	return n(e, "$"), {
		valid: t.length === 0,
		errors: t
	};
}
function xr(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = (e) => ({
		...C(e),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	});
	return e.type === "kice-panel" ? {
		...e,
		theme: n(e.theme),
		panels: e.panels.map((t) => ({
			...t,
			theme: n(t.theme ?? e.theme)
		}))
	} : {
		...e,
		theme: n(e.theme)
	};
}
function Sr(e, t = {}) {
	if (!t.skipValidation) {
		let t = br(e);
		if (!t.valid) throw Error(`Invalid KICE chart spec: ${t.errors.map((e) => `${e.path}: ${e.message}`).join("; ")}`);
	}
	let n = new z(t.idPrefix ?? "kc"), r = xr(e, t), i = r.type === "kice-panel" ? lr(r, n) : cr(r, n, !1);
	return {
		svg: Xe(i.node),
		width: i.width,
		height: i.height,
		node: i.node
	};
}
// node_modules/.pnpm/kice-chart@file+vendor+kice-chart-0.1.0.tgz_react@19.3.1/node_modules/kice-chart/dist/index.js
var Cr = [
	{
		categoryKo: "시계열·계열 비교선",
		referenceCount: 196,
		chartType: "kice-line",
		status: "implemented",
		upstreamPrCandidate: "printTheme + direct curve labels + drop-lines"
	},
	{
		categoryKo: "두 변수의 함수·관계 곡선",
		referenceCount: 147,
		chartType: "kice-line",
		status: "implemented",
		upstreamPrCandidate: "arrow-axis frame + symbolic tick labels"
	},
	{
		categoryKo: "범주 비교 막대",
		referenceCount: 101,
		chartType: "kice-bar",
		status: "implemented",
		upstreamPrCandidate: "SVG hatch/pattern fills + crisp bar outlines"
	},
	{
		categoryKo: "산점도·좌표 표지",
		referenceCount: 96,
		chartType: "kice-scatter",
		status: "implemented",
		upstreamPrCandidate: "inverted Y-axis + leader callouts"
	},
	{
		categoryKo: "파형·주기 곡선",
		referenceCount: 65,
		chartType: "kice-line",
		status: "implemented"
	},
	{
		categoryKo: "누적 막대·구성비 띠",
		referenceCount: 54,
		chartType: "kice-bar",
		status: "implemented",
		upstreamPrCandidate: "B&W pattern fills for stacked bars"
	},
	{
		categoryKo: "구간별 직선·운동 그래프",
		referenceCount: 49,
		chartType: "kice-line",
		status: "implemented"
	},
	{
		categoryKo: "계단형 상태 변화",
		referenceCount: 39,
		chartType: "kice-line",
		status: "implemented",
		upstreamPrCandidate: "step-after / step-before curve mode in LineChart"
	},
	{
		categoryKo: "구성비 원·도넛 그래프",
		referenceCount: 34,
		chartType: "kice-pie",
		status: "implemented",
		upstreamPrCandidate: "dual-ring pie + pattern fills"
	},
	{
		categoryKo: "고도·수심별 연직 분포선",
		referenceCount: 27,
		chartType: "kice-line",
		status: "implemented",
		upstreamPrCandidate: "top X-axis + reversed Y-axis"
	},
	{
		categoryKo: "상태 경로·순환선",
		referenceCount: 16,
		chartType: "kice-scatter",
		status: "implemented"
	},
	{
		categoryKo: "상평형·상 경계",
		referenceCount: 16,
		chartType: "kice-phase",
		status: "implemented"
	},
	{
		categoryKo: "에너지 준위·전이",
		referenceCount: 13,
		chartType: "kice-energy-level",
		status: "implemented"
	},
	{
		categoryKo: "막대·점 복합 그래프",
		referenceCount: 12,
		chartType: "kice-combo",
		status: "implemented",
		upstreamPrCandidate: "dual Y-axis combo (y2) in BarChart"
	},
	{
		categoryKo: "좌표 평면의 범위·영역",
		referenceCount: 10,
		chartType: "kice-line",
		status: "implemented"
	},
	{
		categoryKo: "두 변수 좌표의 변화 경로",
		referenceCount: 9,
		chartType: "kice-scatter",
		status: "implemented",
		upstreamPrCandidate: "connected scatter with directional arrows"
	},
	{
		categoryKo: "방사축·극좌표 그래프",
		referenceCount: 9,
		chartType: "kice-polar",
		status: "implemented",
		upstreamPrCandidate: "polar / radar print style"
	},
	{
		categoryKo: "변수 평면의 등치선",
		referenceCount: 9,
		chartType: "kice-contour",
		status: "implemented",
		upstreamPrCandidate: "Marching Squares contour chart"
	},
	{
		categoryKo: "수온·염분도",
		referenceCount: 9,
		chartType: "kice-ts-diagram",
		status: "implemented"
	},
	{
		categoryKo: "풍향·풍속 관측 시계열",
		referenceCount: 9,
		chartType: "kice-wind-barb",
		status: "implemented"
	},
	{
		categoryKo: "분광 세기·파장 곡선",
		referenceCount: 8,
		chartType: "kice-line",
		status: "implemented"
	},
	{
		categoryKo: "스펙트럼선 위치",
		referenceCount: 8,
		chartType: "kice-spectrum",
		status: "implemented"
	},
	{
		categoryKo: "단일 수치축·구간 표지",
		referenceCount: 7,
		chartType: "kice-number-line",
		status: "implemented"
	},
	{
		categoryKo: "이종 그래프 병렬 패널",
		referenceCount: 7,
		chartType: "kice-panel",
		status: "implemented"
	},
	{
		categoryKo: "막대·선 복합 그래프",
		referenceCount: 6,
		chartType: "kice-combo",
		status: "implemented",
		upstreamPrCandidate: "dual Y-axis bar+line combo"
	},
	{
		categoryKo: "범주별 점 비교",
		referenceCount: 5,
		chartType: "kice-combo",
		status: "implemented"
	},
	{
		categoryKo: "반응 경로·에너지 장벽",
		referenceCount: 4,
		chartType: "kice-reaction-path",
		status: "implemented"
	},
	{
		categoryKo: "입체 좌표·세 지표 비교",
		referenceCount: 4,
		chartType: "kice-ternary",
		status: "implemented",
		upstreamPrCandidate: "ternary plot"
	},
	{
		categoryKo: "누적 면적 그래프",
		referenceCount: 3,
		chartType: "kice-area",
		status: "implemented",
		upstreamPrCandidate: "pattern fills in AreaChart"
	},
	{
		categoryKo: "에너지띠·띠 간격",
		referenceCount: 3,
		chartType: "kice-energy-band",
		status: "implemented"
	},
	{
		categoryKo: "크기 기호 산점도",
		referenceCount: 3,
		chartType: "kice-scatter",
		status: "implemented",
		upstreamPrCandidate: "nested concentric circle size legend in BubbleChart"
	},
	{
		categoryKo: "단면 위 고도별 분포대",
		referenceCount: 2,
		chartType: "kice-elevation-zone",
		status: "implemented"
	},
	{
		categoryKo: "비례 면적 분할도",
		referenceCount: 2,
		chartType: "kice-treemap",
		status: "implemented",
		upstreamPrCandidate: "B&W pattern fills in Treemap"
	},
	{
		categoryKo: "연령축 줄무늬 구간",
		referenceCount: 2,
		chartType: "kice-polarity-strip",
		status: "implemented"
	},
	{
		categoryKo: "좌우 대칭 막대·인구 피라미드",
		referenceCount: 2,
		chartType: "kice-pyramid",
		status: "implemented",
		upstreamPrCandidate: "symmetric population pyramid axis mode"
	}
], wr = {
	id: "diagram.kice-chart",
	title: "KICE 차트",
	version: "0.2.1",
	summary: "수능·평가원 스타일 22종(35/35 유형) 통계·과학 도표 — 엑셀 표·CSV 데이터 입력, 다크모드, 선택 속성 세부 그래픽 제어, 인터랙티브 애니메이션 및 순수 인쇄 SVG 지원",
	engine: "^0.1.1",
	dependencies: {},
	optionalDependencies: {},
	conflicts: [],
	provides: {
		services: [],
		hsmSlots: []
	},
	commands: [
		"insert-chart",
		"set-chart-type",
		"update-spec",
		"reset-preset",
		"toggle-render-mode",
		"toggle-color-scheme",
		"toggle-theme",
		"replay-animation"
	]
}, Tr = "\n.kc-root{position:relative;display:inline-block;line-height:0;-webkit-tap-highlight-color:transparent}\n.kc-root:focus{outline:none}\n.kc-root:focus-visible{outline:2px solid #0D0D0D;outline-offset:3px;border-radius:2px}\n.kc-svg{display:block;overflow:visible;user-select:none;-webkit-user-select:none}\n.kc-mark{transition:opacity .18s ease,fill .18s ease,stroke .18s ease,stroke-width .18s ease}\n.kc-pie-slice{transition:transform .2s cubic-bezier(.22,1,.36,1),opacity .18s ease,stroke-width .16s ease}\n.kc-legend-item{transition:opacity .16s ease;cursor:pointer}\n.kc-tip{animation:kc-fade .14s ease-out;transition:left .2s cubic-bezier(.22,1,.36,1),top .2s cubic-bezier(.22,1,.36,1)}\n.kc-guide{transition:transform .18s cubic-bezier(.22,1,.36,1)}\n.kc-still .kc-tip,.kc-still .kc-guide,.kc-still .kc-mark,.kc-still .kc-pie-slice,.kc-still .kc-legend-item{transition:none;animation:none}\n@media (prefers-reduced-motion: reduce){.kc-mark,.kc-pie-slice,.kc-tip,.kc-guide,.kc-legend-item{transition:none;animation:none}}\n@keyframes kc-fade{from{opacity:0}to{opacity:1}}\n", Er = !1;
function Dr() {
	if (Er || typeof document > "u" || (Er = !0, document.getElementById("kc-base"))) return;
	let e = document.createElement("style");
	e.id = "kc-base", e.textContent = Tr, document.head.appendChild(e);
}
var Or = typeof window < "u" && typeof document < "u", kr = Or ? c : o;
function Ar() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
var jr = n(void 0);
function Mr(e) {
	let t = a(jr);
	return e !== void 0 && t !== void 0 ? `${e}:${t}` : e ?? t;
}
function Nr(e) {
	return [...new Set([
		0,
		.01,
		.02,
		.05,
		.1,
		.15,
		.2,
		e
	].filter((t) => t <= e))].sort((e, t) => e - t);
}
function Pr(e, t, n = Infinity) {
	let r = e.rootBounds?.height ?? window.innerHeight;
	return e.isIntersecting && (e.intersectionRatio >= t || e.intersectionRect.height >= Math.min(r * .5, n));
}
var Fr = {
	threshold: .25,
	enoughPx: 96,
	rootMargin: "0px"
};
function Ir(e, t = !0) {
	let [n, r] = d({
		visible: !t,
		near: !t
	});
	return o(() => {
		if (!t) {
			r({
				visible: !0,
				near: !0
			});
			return;
		}
		if (!e) return;
		if (typeof IntersectionObserver > "u") {
			r({
				visible: !0,
				near: !0
			});
			return;
		}
		let n = new IntersectionObserver((e) => {
			let t = Pr(e[e.length - 1], Fr.threshold, Fr.enoughPx);
			r((e) => e.visible === t ? e : {
				...e,
				visible: t,
				near: e.near || t
			});
		}, {
			threshold: Nr(Fr.threshold),
			rootMargin: Fr.rootMargin
		}), i = new IntersectionObserver((e) => {
			let t = e[e.length - 1];
			r((e) => e.near === t.isIntersecting ? e : {
				...e,
				near: t.isIntersecting
			});
		}, {
			threshold: 0,
			rootMargin: "240px 0px 240px 0px"
		});
		return n.observe(e), i.observe(e), () => {
			n.disconnect(), i.disconnect();
		};
	}, [e, t]), n;
}
var Lr = "(prefers-reduced-motion: reduce)";
function Rr(e = "auto") {
	let [t, n] = d(() => Or && typeof window.matchMedia == "function" ? window.matchMedia(Lr).matches : !1);
	return o(() => {
		if (e !== "auto" || !Or || typeof window.matchMedia != "function") return;
		let t = window.matchMedia(Lr), r = () => n(t.matches);
		return r(), t.addEventListener?.("change", r), () => t.removeEventListener?.("change", r);
	}, [e]), e === !0 || e !== !1 && t;
}
function zr(e) {
	let t = Se(e);
	return t ? Ee(t.tex) : e.includes("$") ? e.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (e, t, n) => Ee((t ?? n ?? "").trim())) : e;
}
function Br(e, t) {
	if (e == null || e === !1) return null;
	if (typeof e == "string") return e;
	if (!N(e) || e.children.length === 1 && e.children[0] === "​") return null;
	let n = {}, r = e.attrs;
	typeof r["font-family"] == "string" && (n.fontFamily = r["font-family"]), typeof r["font-style"] == "string" && (n.fontStyle = r["font-style"]), typeof r["font-size"] == "number" && (n.fontSize = r["font-size"]), typeof r["letter-spacing"] == "string" && (n.letterSpacing = r["letter-spacing"]);
	let i = typeof r.dy == "number" ? r.dy : 0;
	i > 0 ? (n.verticalAlign = "-0.24em", n.lineHeight = 0) : i < 0 ? (n.verticalAlign = "0.34em", n.lineHeight = 0) : typeof r["baseline-shift"] == "string" && (n.verticalAlign = r["baseline-shift"]);
	let a = e.children.map((e, t) => Br(e, t));
	return /* @__PURE__ */ m("span", {
		style: n,
		children: a
	}, t);
}
function Vr({ text: e, theme: n, fontSize: r = 13, voice: i }) {
	let a = ge(zr(e), n, r, i);
	return /* @__PURE__ */ m(t, { children: a.map((e, t) => Br(e, t)) });
}
var Hr = {
	class: "className",
	"stroke-width": "strokeWidth",
	"stroke-dasharray": "strokeDasharray",
	"stroke-linejoin": "strokeLinejoin",
	"stroke-linecap": "strokeLinecap",
	"stroke-opacity": "strokeOpacity",
	"fill-opacity": "fillOpacity",
	"fill-rule": "fillRule",
	"clip-path": "clipPath",
	"clip-rule": "clipRule",
	"marker-end": "markerEnd",
	"marker-start": "markerStart",
	"marker-mid": "markerMid",
	"stop-color": "stopColor",
	"stop-opacity": "stopOpacity",
	"text-anchor": "textAnchor",
	"dominant-baseline": "dominantBaseline",
	"baseline-shift": "baselineShift",
	"font-family": "fontFamily",
	"font-size": "fontSize",
	"font-style": "fontStyle",
	"font-weight": "fontWeight",
	"letter-spacing": "letterSpacing",
	"paint-order": "paintOrder",
	"shape-rendering": "shapeRendering",
	"vector-effect": "vectorEffect",
	"pointer-events": "pointerEvents"
};
function Ur(e) {
	return e in Hr ? Hr[e] : e.startsWith("aria-") || e.startsWith("data-") ? e : e.includes("-") ? e.replace(/-([a-z])/g, (e, t) => t.toUpperCase()) : e;
}
function Wr(e, t) {
	let n = {};
	t !== void 0 && (n.key = t);
	for (let [t, r] of Object.entries(e)) {
		if (r == null || r === !1 || t === "xmlns") continue;
		let e = Ur(t);
		n[e] = typeof r == "number" ? P(r) : r;
	}
	return n;
}
function Gr(e, t) {
	if (e == null || e === !1) return null;
	if (typeof e == "string") return e;
	if ("raw" in e) return /* @__PURE__ */ m("g", { dangerouslySetInnerHTML: { __html: e.raw } }, t);
	let n = e, i = Wr(n.attrs, t);
	if (n.children.length === 0) return r(n.tag, i);
	let a = n.children.map((e, t) => Gr(e, t));
	return r(n.tag, i, ...a);
}
function Z({ nodes: e }) {
	return /* @__PURE__ */ m(t, { children: e.map((e, t) => Gr(e, t)) });
}
var Kr = 60, qr = 10, Jr = {
	position: "absolute",
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	whiteSpace: "nowrap",
	border: 0
};
function Yr({ row: e, theme: t }) {
	if (e.lineStyle || e.marker) {
		let n = e.marker && e.marker !== "none" ? te(e.marker, 7, 5, 2.5, t) : null;
		return /* @__PURE__ */ h("svg", {
			width: 14,
			height: 10,
			viewBox: "0 0 14 10",
			"aria-hidden": "true",
			style: {
				width: 14,
				height: 10,
				flexShrink: 0
			},
			children: [e.lineStyle ? /* @__PURE__ */ m("line", {
				x1: 0,
				y1: 5,
				x2: 14,
				y2: 5,
				stroke: t.ink,
				strokeWidth: 1.5,
				strokeDasharray: U(e.lineStyle)
			}) : null, n ? Gr(n, "mk") : null]
		});
	}
	return e.fill ? /* @__PURE__ */ m("svg", {
		width: 10,
		height: 10,
		viewBox: "0 0 10 10",
		"aria-hidden": "true",
		style: {
			width: 10,
			height: 10,
			flexShrink: 0
		},
		children: /* @__PURE__ */ m("rect", {
			x: .5,
			y: .5,
			width: 9,
			height: 9,
			fill: e.fill,
			stroke: t.ink,
			strokeWidth: .8
		})
	}) : null;
}
function Xr(e) {
	let { c: t, width: n, height: r, theme: i, events: a } = e, c = s().replace(/:/g, ""), d = `${c}t`, f = `${c}d`, g = u(null);
	t.events.current = a, kr(() => {
		Dr();
	}, []);
	let _ = a.length, v = _ > 0, y = e.ariaLabel ?? e.kind, b = l(() => v ? `${a.length}${a.slice(0, Kr).map((e) => `${e.label}${e.series ?? ""}${e.formatted}`).join("")}` : "", [a, v]), x = l(() => /* @__PURE__ */ m(Zr, {
		label: y,
		events: a
	}), [y, b]), S = (e) => {
		if (e.target !== e.currentTarget) return;
		let n = t.active, r;
		switch (e.key) {
			case "ArrowRight":
			case "ArrowDown":
				r = n === null ? 0 : (n + 1) % _;
				break;
			case "ArrowLeft":
			case "ArrowUp":
				r = n === null ? _ - 1 : (n - 1 + _) % _;
				break;
			case "Home":
				r = 0;
				break;
			case "End":
				r = _ - 1;
				break;
			case "Escape":
				if (n === null) return;
				r = null;
				break;
			case "Enter":
			case " ":
				n !== null && (e.preventDefault(), t.click(n));
				return;
			default: return;
		}
		e.preventDefault(), t.setActive(r, "keyboard");
	}, { via: C, node: w, setActive: T } = t;
	o(() => {
		if (C !== "touch" || !w) return;
		let e = (e) => {
			w.contains(e.target) || T(null);
		};
		return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
	}, [
		C,
		w,
		T
	]);
	let E = t.active === null ? null : a[t.active] ?? null, D = t.showTooltip && e.renderTip !== !1 ? e.tip : null, O = D && (t.node?.clientWidth || g.current?.clientWidth) || 0, k = D && O > 0 && n > 0 ? O / n : 1, A = typeof e.renderTip == "function" && E ? e.renderTip(E) : null, j = e.announce ?? (t.via === "keyboard" && E ? `${E.label}${E.series ? ` ${E.series}` : ""}: ${E.formatted} (${(t.active ?? 0) + 1}/${_})` : ""), M;
	if (D) {
		let e = D.x * k, t = D.y * k, r = n * k;
		M = {
			position: "absolute",
			left: e,
			top: t,
			transform: `translate(${`clamp(${(4 - e).toFixed(1)}px, -50%, calc(${(r - e - 4).toFixed(1)}px - 100%))`}, ${t < 64 ? "14px" : "calc(-100% - 12px)"})`,
			background: i.paper,
			color: i.ink,
			border: `1px solid ${i.ink}`,
			borderRadius: 4,
			padding: "7px 10px",
			pointerEvents: "none",
			whiteSpace: "nowrap",
			fontSize: 13,
			lineHeight: "19px",
			fontFamily: i.hangulSerifFont,
			zIndex: 5,
			boxShadow: "0 8px 22px -6px rgba(0, 0, 0, 0.22), 0 2px 5px rgba(0, 0, 0, 0.08)",
			fontVariantNumeric: "tabular-nums",
			minWidth: 104,
			maxWidth: Math.max(160, r - 8)
		};
	}
	let N = (e) => {
		e.pointerType !== "touch" && (t.setHoveredSeries(null), t.via !== "keyboard" && t.setActive(null));
	}, P = D && D.rows.length > qr ? [...D.rows.slice(0, qr), {
		label: `외 ${D.rows.length - qr}개`,
		value: ""
	}] : D?.rows ?? [];
	return /* @__PURE__ */ h("div", {
		ref: t.ref,
		className: `kc-root${t.reduced ? " kc-still" : ""}${e.className ? ` ${e.className}` : ""}`,
		role: "group",
		"aria-roledescription": "차트",
		"aria-label": y,
		"aria-describedby": f,
		tabIndex: v ? 0 : void 0,
		onKeyDown: v ? S : void 0,
		onBlur: (e) => {
			t.via === "keyboard" && !e.currentTarget.contains(e.relatedTarget) && t.setActive(null);
		},
		onPointerLeave: N,
		style: e.style,
		children: [
			/* @__PURE__ */ h("svg", {
				ref: g,
				className: "kc-svg",
				xmlns: "http://www.w3.org/2000/svg",
				role: "img",
				"aria-labelledby": `${d} ${f}`,
				width: n,
				height: r,
				viewBox: `0 0 ${n} ${r}`,
				style: {
					maxWidth: "100%",
					height: "auto",
					touchAction: "pan-y"
				},
				children: [
					/* @__PURE__ */ m("title", {
						id: d,
						children: y
					}),
					/* @__PURE__ */ m("desc", {
						id: f,
						children: e.description
					}),
					e.defs && e.defs.length > 0 ? /* @__PURE__ */ m("defs", { children: /* @__PURE__ */ m(Z, { nodes: e.defs }) }) : null,
					e.children
				]
			}),
			D ? /* @__PURE__ */ m("div", {
				className: "kc-tip",
				"aria-hidden": "true",
				style: M,
				children: A ?? /* @__PURE__ */ h(p, { children: [
					D.subtitle ? /* @__PURE__ */ m("div", {
						style: {
							fontSize: 11.5,
							color: i.inkMuted,
							lineHeight: "15px",
							marginBottom: 1
						},
						children: /* @__PURE__ */ m(Vr, {
							text: D.subtitle,
							theme: i,
							fontSize: 11.5,
							voice: D.subtitleVoice
						})
					}) : null,
					/* @__PURE__ */ m("div", {
						style: {
							fontWeight: 700,
							fontSize: 13,
							color: i.ink,
							marginBottom: P.length ? 4 : 0,
							overflow: "hidden",
							textOverflow: "ellipsis"
						},
						children: /* @__PURE__ */ m(Vr, {
							text: D.title,
							theme: i,
							fontSize: 13,
							voice: D.titleVoice
						})
					}),
					P.map((e, t) => /* @__PURE__ */ h("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: 14,
							justifyContent: "space-between"
						},
						children: [/* @__PURE__ */ h("span", {
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: 6,
								color: e.strong === !1 ? i.inkMuted : i.ink,
								fontWeight: e.strong ? 700 : 400
							},
							children: [/* @__PURE__ */ m(Yr, {
								row: e,
								theme: i
							}), e.label ? /* @__PURE__ */ m("span", { children: /* @__PURE__ */ m(Vr, {
								text: e.label,
								theme: i,
								fontSize: 13,
								voice: e.labelVoice ?? "gothic"
							}) }) : null]
						}), /* @__PURE__ */ m("span", {
							style: {
								fontWeight: e.strong === !1 ? 400 : 700,
								color: i.ink
							},
							children: typeof e.value == "string" ? /* @__PURE__ */ m(Vr, {
								text: e.value,
								theme: i,
								fontSize: 13,
								voice: e.valueVoice
							}) : e.value
						})]
					}, t))
				] })
			}) : null,
			/* @__PURE__ */ m("span", {
				className: "kc-sr",
				style: Jr,
				"aria-live": "polite",
				"aria-atomic": "true",
				children: j
			}),
			v ? x : null
		]
	});
}
function Zr({ label: e, events: t }) {
	return /* @__PURE__ */ m("div", {
		className: "kc-sr",
		style: Jr,
		children: /* @__PURE__ */ h("table", { children: [/* @__PURE__ */ h("caption", { children: [e, " 데이터"] }), /* @__PURE__ */ h("tbody", { children: [t.slice(0, Kr).map((e, t) => /* @__PURE__ */ h("tr", { children: [/* @__PURE__ */ m("th", {
			scope: "row",
			children: e.series ? `${e.label} · ${e.series}` : e.label
		}), /* @__PURE__ */ m("td", { children: e.formatted })] }, t)), t.length > Kr ? /* @__PURE__ */ m("tr", { children: /* @__PURE__ */ h("td", {
			colSpan: 2,
			children: [
				"외 ",
				t.length - Kr,
				"개 항목"
			]
		}) }) : null] })] })
	});
}
function Qr(e, t) {
	let [n, r] = d(null), a = i((e) => {
		r(e);
	}, []), o = Rr(e.reducedMotion ?? "auto"), s = e.animate !== !1 && !o && Or, c = Ir(n, e.animateOnView !== !1 && s), l = Mr(e.replayKey), [f, p] = d(null), [m, h] = d(null), [g, _] = d(null), v = u([]), y = u(e.onHover);
	y.current = e.onHover;
	let b = u(e.onClick);
	b.current = e.onClick;
	let x = u(null), S = i((e, t = "pointer") => {
		if (x.current !== e) {
			x.current = e;
			let t = e === null ? null : v.current[e] ?? null;
			queueMicrotask(() => y.current?.(t));
		}
		p(e), h(e === null ? null : t);
	}, []), C = i((e) => {
		let t = v.current[e];
		t && b.current?.(t);
	}, []);
	return {
		node: n,
		ref: a,
		motion: {
			enabled: s,
			active: c.visible,
			near: c.near,
			replayKey: l,
			dataKey: t.dataKey,
			easing: e.easing ?? "spring",
			duration: e.duration ?? t.duration ?? 750,
			stagger: e.stagger ?? t.stagger ?? 60
		},
		active: f,
		via: m,
		setActive: S,
		click: C,
		events: v,
		hoveredSeries: g,
		setHoveredSeries: _,
		showTooltip: e.tooltip !== !1,
		interactiveLegend: e.interactiveLegend !== !1,
		reduced: o
	};
}
function $r(e) {
	return 1 - (1 - e) ** 3;
}
function ei(e) {
	return e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
}
function ti(e) {
	return e === "easeInOut" ? ei : e === "linear" ? (e) => e : $r;
}
function ni(e, t) {
	return e === "linear" ? 1 : e === "easeInOut" ? t < .5 ? 12 * t * t : 3 * (-2 * t + 2) ** 2 : 3 * (1 - t) ** 2;
}
function ri(e, t) {
	if (e.length === t) return e.slice();
	if (!e.length) return Array(t).fill(0);
	if (e.length === 1 || t === 1) return Array(t).fill(e[0]);
	let n = Array(t);
	for (let r = 0; r < t; r++) {
		let i = r / (t - 1) * (e.length - 1), a = Math.floor(i), o = Math.min(e.length - 1, a + 1);
		n[r] = e[a] + (e[o] - e[a]) * (i - a);
	}
	return n;
}
function ii(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = t[n];
		if (Number.isNaN(r) !== Number.isNaN(i) || Math.abs(r - i) > 1e-6) return !1;
	}
	return !0;
}
function ai(e, t, n) {
	for (let r = 0; r < n.length; r++) Number.isFinite(e[r]) && Number.isFinite(n[r]) || (e[r] = n[r], t[r] = 0);
}
var oi = class {
	constructor() {
		this.tracks = /* @__PURE__ */ new Map(), this.seq = 0, this.easing = "spring", this.duration = 750, this.omega = 7.4 / .75, this.animating = !1, this.entranceStart = -1, this.maxDelay = 0;
	}
	configure(e, t) {
		this.easing = e, this.duration = Math.max(1, t), this.omega = 7.4 / (this.duration / 1e3);
	}
	sameTargets(e) {
		let t = 0;
		for (let e of this.tracks.values()) e.exiting || t++;
		if (t !== e.length) return !1;
		for (let t of e) {
			let e = this.tracks.get(t.key);
			if (!e || e.exiting || !ii(e.to, t.to)) return !1;
		}
		return !0;
	}
	refreshData(e) {
		for (let t of e) {
			let e = this.tracks.get(t.key);
			e && (e.data = t.data);
		}
	}
	make(e, t, n, r) {
		let i = e.from ?? e.to, a = e.enter ?? i;
		return {
			key: e.key,
			data: e.data,
			from: t.slice(),
			vel: Array(e.to.length).fill(0),
			to: e.to.slice(),
			appear: i.slice(),
			enter: a.slice(),
			exit: (e.exit ?? a).slice(),
			delay: r,
			t0: n,
			cur: t.slice(),
			curVel: Array(e.to.length).fill(0),
			done: !1,
			exiting: !1,
			order: this.seq++,
			progress: 0
		};
	}
	snap(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = this.tracks.get(n.key), r = this.make(n, n.to, 0, 0);
			e && (r.order = e.order), r.done = !0, r.progress = 1, t.set(n.key, r);
		}
		this.tracks = t, this.animating = !1, this.entranceStart = -1;
	}
	hold(e) {
		let t = /* @__PURE__ */ new Map(), n = 0;
		for (let r of e) {
			let e = this.tracks.get(r.key), i = this.make(r, r.from ?? r.to, Infinity, r.delay ?? 0);
			e && (i.order = e.order), n = Math.max(n, r.delay ?? 0), t.set(r.key, i);
		}
		this.maxDelay = n, this.tracks = t, this.animating = !1, this.entranceStart = -1;
	}
	start(e) {
		for (let t of this.tracks.values()) t.t0 = e + t.delay, t.from = t.appear.slice(), t.vel.fill(0), ai(t.from, t.vel, t.to), t.cur = t.from.slice(), t.curVel = t.vel.slice(), t.done = ii(t.from, t.to), t.done && (t.progress = 1);
		this.entranceStart = e, this.animating = !0;
	}
	update(e, t, n = 0) {
		this.step(t);
		let r = /* @__PURE__ */ new Set(), i = 0;
		for (let a of e) {
			r.add(a.key);
			let e = this.tracks.get(a.key), o = n > 0 ? Math.min(i * n, 240) : 0;
			if (e) {
				let n = a.to.length;
				e.from = ri(e.cur, n), e.vel = ri(e.curVel, n), e.to = a.to.slice(), ai(e.from, e.vel, e.to), e.cur = e.from.slice(), e.curVel = e.vel.slice(), e.appear = (a.from ?? a.to).slice(), e.enter = (a.enter ?? e.appear).slice(), e.exit = (a.exit ?? e.enter).slice(), e.data = a.data, e.exiting = !1, e.t0 = t + (e.t0 > t ? Math.max(0, e.t0 - t) : o), e.done = ii(e.from, e.to) && e.vel.every((e) => Math.abs(e) < 1e-6), e.progress = +!!e.done;
			} else {
				let e = this.make(a, a.enter ?? a.from ?? a.to, t + o, 0);
				e.done = ii(e.from, e.to), this.tracks.set(a.key, e);
			}
			i++;
		}
		for (let e of this.tracks.values()) r.has(e.key) || e.exiting || (e.from = e.cur.slice(), e.vel = e.curVel.slice(), e.to = ri(e.exit, e.cur.length), e.t0 = t, e.exiting = !0, e.done = !1, e.progress = 0);
		this.animating = !0;
	}
	step(e) {
		if (!this.animating) return !1;
		let t = !1, n = ti(this.easing), r = this.duration / 1e3, i = this.omega, a = [];
		for (let o of this.tracks.values()) {
			if (o.done) continue;
			let s = (e - o.t0) / 1e3, c = o.to.length;
			if (o.from.length !== c && (o.from = ri(o.from, c)), o.vel.length !== c && (o.vel = ri(o.vel, c)), o.cur.length !== c && (o.cur = Array(c).fill(0), o.curVel = Array(c).fill(0)), !(s > 0)) {
				for (let e = 0; e < c; e++) o.cur[e] = o.from[e], o.curVel[e] = 0;
				o.progress = 0, t = !0;
				continue;
			}
			let l;
			if (this.easing === "spring") {
				let e = Math.exp(-i * s), t = i * s >= 8 && i * s < 20, n = 0;
				for (let r = 0; r < c; r++) {
					let a = o.from[r] - o.to[r], c = o.vel[r] + i * a;
					o.cur[r] = o.to[r] + (a + c * s) * e, o.curVel[r] = (o.vel[r] - i * c * s) * e, t && n < .15 && (n = Math.max(n, Math.abs(o.cur[r] - o.to[r]), Math.abs(o.curVel[r] / i)));
				}
				l = i * s >= 20 || t && n < .15, o.progress = Math.min(1, 1 - (1 + i * s) * e);
			} else {
				let e = Math.min(1, s / r), t = n(e), i = ni(this.easing, e) / r;
				for (let e = 0; e < c; e++) o.cur[e] = o.from[e] + (o.to[e] - o.from[e]) * t, o.curVel[e] = (o.to[e] - o.from[e]) * i;
				l = e >= 1, o.progress = t;
			}
			if (l) {
				for (let e = 0; e < c; e++) o.cur[e] = o.to[e], o.curVel[e] = 0;
				o.done = !0, o.progress = 1, o.exiting && a.push(o.key);
			} else t = !0;
		}
		for (let e of a) this.tracks.delete(e);
		return this.animating = t, t || (this.entranceStart = -1), t;
	}
	elapsed(e) {
		return this.entranceStart < 0 ? Infinity : e - this.entranceStart;
	}
	get entranceLength() {
		return this.duration + this.maxDelay;
	}
	get(e) {
		return this.tracks.get(e)?.cur;
	}
	items() {
		return [...this.tracks.values()].sort((e, t) => e.order - t.order).map((e) => ({
			key: e.key,
			v: e.cur,
			data: e.data,
			exiting: e.exiting,
			progress: e.progress
		}));
	}
	get size() {
		return this.tracks.size;
	}
}, si = /* @__PURE__ */ new Set(), ci = 0;
function li(e) {
	ci = 0;
	let t = Array.from(si);
	for (let n of t) {
		let t;
		try {
			t = n(e);
		} catch {
			t = !1;
		}
		t || si.delete(n);
	}
	si.size && typeof requestAnimationFrame < "u" && (ci = requestAnimationFrame(li));
}
function ui(e) {
	return si.add(e), !ci && typeof requestAnimationFrame < "u" && (ci = requestAnimationFrame(li)), () => {
		si.delete(e);
	};
}
function di(e) {
	let t = /* @__PURE__ */ new Map(), n = !1;
	for (let r of e) {
		let e = (t.get(r.key) ?? 0) + 1;
		t.set(r.key, e), e > 1 && (n = !0);
	}
	return n ? (t.clear(), e.map((e) => {
		let n = (t.get(e.key) ?? 0) + 1;
		return t.set(e.key, n), n > 1 ? {
			...e,
			key: `${e.key}#${n}`
		} : e;
	})) : e;
}
function fi(e, t) {
	let n = l(() => di(e), [e]), { enabled: r, active: a, near: s = !0, replayKey: c, dataKey: f, easing: p = "spring", duration: m = 750, stagger: h = 0 } = t, g = u(null), _ = u("init"), v = u(null), y = u(f), b = u(c), x = u(!1), S = u(0), [, C] = d(0), w = u(null), T = u(!0);
	g.current || (g.current = new oi(), g.current.configure(p, m), g.current.snap(n), v.current = n);
	let E = g.current;
	if (E.configure(p, m), v.current !== n) {
		let e = _.current, t = !Object.is(y.current, f);
		E.sameTargets(n) ? E.refreshData(n) : !r || e === "init" ? E.snap(n) : e === "idle" ? E.hold(n) : e === "running" || t ? E.update(n, Ar(), h) : E.snap(n), v.current = n, y.current = f;
	}
	let D = u(() => !1);
	D.current = (e) => {
		if (!T.current) return !1;
		let t = E.step(e);
		return !t && _.current === "running" && (_.current = "done"), C((e) => (e + 1) % 1e9), t || (w.current = null), t;
	};
	let O = i(() => {
		Or && !w.current && E.animating && (w.current = ui((e) => D.current(e)));
	}, [E]);
	kr(() => {
		let e = !Object.is(b.current, c);
		b.current = c, r ? _.current === "init" || e && s ? (E.hold(v.current ?? n), _.current = "idle", x.current = !1, C((e) => e + 1)) : e && (x.current = !0) : (_.current !== "done" || E.animating) && (E.snap(v.current ?? n), _.current = "done", C((e) => e + 1));
	}, [r, c]), kr(() => {
		r && s && x.current && (x.current = !1, E.hold(v.current ?? n), _.current = "idle", C((e) => e + 1));
	}, [s, r]), o(() => {
		r && a && _.current === "idle" && (E.start(Ar()), S.current += 1, _.current = "running", O(), C((e) => e + 1));
	}, [
		r,
		a,
		c,
		E,
		O
	]), o(() => {
		E.animating && O();
	}), o(() => (T.current = !0, () => {
		T.current = !1, w.current?.(), w.current = null;
	}), []);
	let k = Ar(), A = E.elapsed(k), j = r && _.current === "idle";
	return {
		items: E.items(),
		get: (e) => E.get(e),
		elapsed: j ? 0 : A,
		fade: (e, t = 320) => j ? 0 : Number.isFinite(A) ? Math.max(0, Math.min(1, (A - e) / t)) : 1,
		waiting: j,
		animating: E.animating,
		generation: S.current
	};
}
function pi(e) {
	return JSON.stringify({
		c: e.categories,
		l: e.layout ?? "grouped",
		o: e.orientation ?? "vertical",
		s: e.series.map((e) => [e.label, e.values]),
		xd: e.xAxis?.domain,
		yd: e.yAxis?.domain,
		vb: e.valueBreak?.domain
	});
}
function mi(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function hi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 750,
		stagger: 60,
		dataKey: l(() => pi(t), [t])
	}), f = l(() => Ot(mi(t, {
		mathRenderer: r,
		axisTitleRenderer: i
	}), new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 60, g = fi(l(() => f.segments.map((e) => {
		let t = f.isStacked ? e.p0 : e.basePx;
		return {
			key: e.key,
			to: [
				e.pos,
				e.thickness,
				e.p0,
				e.p1
			],
			from: [
				e.pos,
				e.thickness,
				t,
				t
			],
			enter: [
				e.pos,
				e.thickness,
				t,
				t
			],
			exit: [
				e.pos,
				e.thickness,
				t,
				t
			],
			delay: e.ci * p + e.si * (f.isStacked ? 70 : 30),
			data: e
		};
	}), [f, p]), d.motion), _ = l(() => new Map(f.segments.map((e, t) => [e.key, t])), [f.segments]), v = l(() => f.segments.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.category,
		label: e.categoryLabel,
		series: f.seriesLabels.length > 1 ? e.seriesLabel : e.seriesLabel || void 0,
		seriesIndex: e.si,
		categoryIndex: e.ci,
		value: e.rawValue,
		displayValue: e.value,
		formatted: e.formatted
	})), [f]), y = d.active === null ? null : f.segments[d.active] ?? null, b = y ? y.ci : null, x = d.interactiveLegend ? d.hoveredSeries : null, S = f.seriesLabels.length > 1, C = null;
	if (y) {
		let e = f.horizontal ? t.yAxis?.labelVoice ?? "gothic" : t.xAxis?.labelVoice, n = t.legend?.voice ?? "gothic", r = (e, t) => {
			let n = f.percentTotals[t] || 0, r = f.isPercent && n > 0 ? e / n * 100 : e, i = W(e, void 0, f.groupThousands);
			if (f.isPercent) {
				let e = `${W(r, 1)}%`;
				return f.valueUnitRich ? `${i} ${f.valueUnitRich} (${e})` : `${i} (${e})`;
			}
			return f.valueUnitRich ? `${i} ${f.valueUnitRich}` : i;
		}, i = S ? f.seriesRichLabels.map((e, t) => {
			let i = f.values[t]?.[y.ci], a = f.segments.find((e) => e.ci === y.ci && e.si === t)?.fill ?? f.seriesFills[t], o = i != null && Number.isFinite(i) ? r(i, y.ci) : "−";
			return {
				label: e,
				labelVoice: n,
				value: o,
				fill: a,
				strong: t === y.si
			};
		}) : [{
			label: y.seriesRichLabel || "값",
			labelVoice: n,
			value: r(y.rawValue, y.ci),
			fill: y.fill,
			strong: !0
		}];
		C = {
			x: f.horizontal ? Math.max(y.p0, y.p1) : y.pos + y.thickness / 2,
			y: f.horizontal ? y.pos + y.thickness / 2 : Math.min(y.p0, y.p1),
			title: y.categoryRichLabel,
			titleVoice: e,
			rows: i
		};
	}
	let w = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "막대 차트", T = e.description ?? `막대 차트. ${f.categories.length}개 범주${S ? `, 계열 ${f.seriesLabels.length}개(${f.seriesLabels.join(", ")})` : ""}. ${f.segments.slice(0, 8).map((e) => `${e.categoryLabel}${S ? ` ${e.seriesLabel}` : ""} ${e.formatted}`).join(", ")}`, E = (e, t) => t ? .4 : x === null ? b === null || e.ci === b ? 1 : .38 : e.si === x ? 1 : .32;
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: w,
		ariaLabel: e.ariaLabel,
		description: T,
		events: v,
		tip: C,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			f.connectors.length > 0 ? /* @__PURE__ */ m("g", {
				className: "kc-stack-connectors",
				"aria-hidden": "true",
				children: f.connectors.map((e, t) => {
					let n = g.get(e.fromKey), r = g.get(e.toKey), i = n ? n[3] : f.horizontal ? e.x1 : e.y1, a = r ? r[3] : f.horizontal ? e.x2 : e.y2, o = x === null ? b === null ? 1 : b === e.fromCi || b === e.toCi ? .9 : .3 : e.si === x ? 1 : .25;
					return /* @__PURE__ */ m("line", {
						className: "kc-mark",
						x1: P(f.horizontal ? i : e.fromEdge),
						y1: P(f.horizontal ? e.fromEdge : i),
						x2: P(f.horizontal ? a : e.toPos),
						y2: P(f.horizontal ? e.toPos : a),
						stroke: e.stroke,
						strokeWidth: e.strokeWidth,
						strokeDasharray: e.dashArray,
						opacity: o
					}, `${e.fromKey}-${e.toKey}-${t}`);
				})
			}) : null,
			/* @__PURE__ */ m("g", {
				className: "kc-bars",
				children: g.items.map((t) => {
					let n = t.data, [r, i, a, o] = t.v, s = t.exiting ? void 0 : _.get(t.key), c = Math.abs(o - a), l = Math.min(a, o), u = f.horizontal ? l : r, v = f.horizontal ? r : l, y = f.horizontal ? c : i, b = f.horizontal ? i : c, x = s !== void 0 && d.active === s, S = E(n, t.exiting), C = t.exiting ? 0 : g.fade(n.ci * p + 320, 260), w = null;
					if (n.labelNodes.length > 0 && C > .001) {
						let e = n.insideLabel ? (a + o) / 2 - (n.p0 + n.p1) / 2 : o - n.p1, t = f.horizontal ? e : 0, r = f.horizontal ? 0 : e, i = Math.abs(t) > .05 || Math.abs(r) > .05 ? `translate(${P(t)}, ${P(r)})` : void 0;
						w = /* @__PURE__ */ m("g", {
							className: "kc-bar-label",
							opacity: P(C),
							transform: i,
							style: { pointerEvents: "none" },
							children: /* @__PURE__ */ m(Z, { nodes: n.labelNodes })
						});
					}
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: S,
						pointerEvents: t.exiting ? "none" : void 0,
						onPointerEnter: s === void 0 ? void 0 : (e) => d.setActive(s, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: s === void 0 ? void 0 : () => d.click(s),
						style: { cursor: e.onClick && s !== void 0 ? "pointer" : void 0 },
						children: [
							t.exiting ? null : /* @__PURE__ */ m("rect", {
								x: P(n.hitBox.x),
								y: P(n.hitBox.y),
								width: Math.max(0, P(n.hitBox.width)),
								height: Math.max(0, P(n.hitBox.height)),
								fill: "transparent"
							}),
							c > 0 ? /* @__PURE__ */ m("rect", {
								x: P(u),
								y: P(v),
								width: P(y),
								height: P(b),
								fill: n.fill,
								stroke: n.stroke,
								strokeWidth: x ? Math.max(n.strokeWidth + .6, 1.35) : n.strokeWidth
							}) : null,
							x && d.via === "keyboard" && c > 0 ? /* @__PURE__ */ m("rect", {
								x: P(u - 2),
								y: P(v - 2),
								width: P(y + 4),
								height: P(b + 4),
								fill: "none",
								stroke: f.theme.ink,
								strokeWidth: 1.8,
								style: { pointerEvents: "none" }
							}) : null,
							w
						]
					}, t.key);
				})
			}),
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			f.legend ? /* @__PURE__ */ h("g", {
				className: "kc-legend",
				children: [f.legend.frameNode ? /* @__PURE__ */ m(Z, { nodes: [f.legend.frameNode] }) : null, f.legend.items.map((e) => {
					let t = d.interactiveLegend && e.index < f.seriesLabels.length, n = x !== null && x !== e.index;
					return /* @__PURE__ */ h("g", {
						className: t ? "kc-legend-item" : void 0,
						opacity: n ? .42 : 1,
						onPointerEnter: t ? () => d.setHoveredSeries(e.index) : void 0,
						onPointerLeave: t ? () => d.setHoveredSeries(null) : void 0,
						children: [t ? /* @__PURE__ */ m("rect", {
							x: P(e.hitBox.x),
							y: P(e.hitBox.y),
							width: Math.max(0, P(e.hitBox.width)),
							height: Math.max(0, P(e.hitBox.height)),
							fill: "transparent"
						}) : null, /* @__PURE__ */ m(Z, { nodes: e.nodes })]
					}, e.index);
				})]
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function gi(e) {
	return JSON.stringify({
		c: e.categories,
		bl: e.barLayout ?? "grouped",
		b: e.bars.map((e) => [
			e.label,
			e.values,
			e.axis
		]),
		l: e.lines.map((e) => [
			e.label,
			e.values,
			e.axis
		]),
		y1: e.yAxis?.domain,
		y2: e.y2Axis?.domain
	});
}
function _i(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function vi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 750,
		stagger: 55,
		dataKey: l(() => gi(t), [t])
	}), f = l(() => Ft(_i(t, {
		mathRenderer: r,
		axisTitleRenderer: i
	}), new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 55, g = fi(l(() => f.barSegs.map((e) => {
		let t = f.stacked ? e.p0 : e.basePx;
		return {
			key: e.key,
			to: [
				e.x,
				e.width,
				e.p0,
				e.p1
			],
			from: [
				e.x,
				e.width,
				t,
				t
			],
			enter: [
				e.x,
				e.width,
				t,
				t
			],
			exit: [
				e.x,
				e.width,
				t,
				t
			],
			delay: e.ci * p + e.si * (f.stacked ? 70 : 30),
			data: e
		};
	}), [f, p]), d.motion), _ = l(() => new Map(f.barSegs.map((e, t) => [e.key, t])), [f.barSegs]), v = f.barSegs.length, y = l(() => {
		let e = f.barSegs.map((e, t) => ({
			index: t,
			key: e.key,
			category: e.category,
			label: e.categoryLabel,
			series: e.seriesLabel,
			seriesIndex: e.si,
			categoryIndex: e.ci,
			value: e.rawValue,
			formatted: e.formatted
		}));
		return f.linePoints.forEach((t, n) => {
			e.push({
				index: v + n,
				key: t.key,
				category: t.category,
				label: t.categoryLabel,
				series: t.seriesLabel,
				seriesIndex: t.li,
				categoryIndex: t.ci,
				value: t.value,
				formatted: t.formatted
			});
		}), e;
	}, [f, v]), b = d.active !== null && d.active < v ? f.barSegs[d.active] ?? null : null, x = d.active !== null && d.active >= v ? f.linePoints[d.active - v] ?? null : null, S = b ? b.ci : x ? x.ci : null, C = f.lineSeriesMeta.length, w = d.interactiveLegend ? d.hoveredSeries : null, T = w !== null && w < C ? w : null, E = w !== null && w >= C ? w - C : null, D = null;
	if (S !== null) {
		let e = t.legend?.voice ?? "gothic", n = [...f.barSeriesMeta.map((t, n) => {
			let r = f.barValues[n]?.[S], i = r != null && Number.isFinite(r) ? t.richUnit ? `${W(r)} ${t.richUnit}` : W(r) : "−";
			return {
				label: t.richLabel,
				labelVoice: e,
				value: i,
				fill: t.fill,
				strong: b?.si === n
			};
		}), ...f.lineSeriesMeta.map((t, n) => {
			let r = f.lineValues[n]?.[S], i = r != null && Number.isFinite(r) ? t.richUnit ? `${W(r)} ${t.richUnit}` : W(r) : "−";
			return {
				label: t.richLabel,
				labelVoice: e,
				value: i,
				lineStyle: t.lineStyle,
				marker: t.marker,
				strong: x?.li === n
			};
		})], r = [...f.barSegs.filter((e) => e.ci === S).map((e) => Math.min(e.p0, e.p1)), ...f.linePoints.filter((e) => e.ci === S).map((e) => e.y)];
		D = {
			x: f.categoryCenters[S] ?? f.plot.x,
			y: r.length ? Math.min(...r) : f.plot.y,
			title: f.categoryRichLabels[S] ?? "",
			titleVoice: t.xAxis?.labelVoice,
			rows: n
		};
	}
	let O = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "막대·선 복합 차트", k = e.description ?? `복합 차트. ${f.categories.length}개 범주, 막대 ${f.barSeriesMeta.length}개 계열, 선 ${f.lineSeriesMeta.length}개 계열.`, A = g.fade(Math.max(0, f.categories.length - 1) * p + 280, 320);
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: O,
		ariaLabel: e.ariaLabel,
		description: k,
		events: y,
		tip: D,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			/* @__PURE__ */ m("g", {
				className: "kc-bars",
				children: g.items.map((t) => {
					let n = t.data, [r, i, a, o] = t.v, s = t.exiting ? void 0 : _.get(t.key), c = Math.abs(o - a), l = Math.min(a, o), u = s !== void 0 && d.active === s, p = t.exiting ? .4 : E === null ? T === null ? S === null || n.ci === S ? 1 : .38 : .3 : n.si === E ? 1 : .3;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: p,
						pointerEvents: t.exiting ? "none" : void 0,
						onPointerEnter: s === void 0 ? void 0 : (e) => d.setActive(s, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: s === void 0 ? void 0 : () => d.click(s),
						style: { cursor: e.onClick && s !== void 0 ? "pointer" : void 0 },
						children: [
							t.exiting ? null : /* @__PURE__ */ m("rect", {
								x: P(n.hitBox.x),
								y: P(n.hitBox.y),
								width: Math.max(0, P(n.hitBox.width)),
								height: Math.max(0, P(n.hitBox.height)),
								fill: "transparent"
							}),
							c > 0 ? /* @__PURE__ */ m("rect", {
								x: P(r),
								y: P(l),
								width: P(i),
								height: P(c),
								fill: n.fill,
								stroke: n.stroke,
								strokeWidth: u ? Math.max(n.strokeWidth + .6, 1.35) : n.strokeWidth
							}) : null,
							u && d.via === "keyboard" && c > 0 ? /* @__PURE__ */ m("rect", {
								x: P(r - 2),
								y: P(l - 2),
								width: P(i + 4),
								height: P(c + 4),
								fill: "none",
								stroke: f.theme.ink,
								strokeWidth: 1.8,
								style: { pointerEvents: "none" }
							}) : null
						]
					}, t.key);
				})
			}),
			f.zeroLineNode ? /* @__PURE__ */ m(Z, { nodes: [f.zeroLineNode] }) : null,
			/* @__PURE__ */ m("g", {
				className: "kc-lines",
				opacity: P(A),
				children: f.lineSeries.map((t) => {
					let n = T === null ? E === null ? 1 : .28 : t.li === T ? 1 : .25;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: n,
						children: [t.pathD ? /* @__PURE__ */ m("path", {
							d: t.pathD,
							fill: "none",
							stroke: f.theme.ink,
							strokeWidth: f.theme.stroke.dataLine,
							strokeDasharray: U(t.lineStyle),
							strokeLinejoin: "round",
							style: { pointerEvents: "none" }
						}) : null, t.points.map((n) => {
							let r = v + f.linePoints.indexOf(n), i = d.active === r, a = S === n.ci, o = S !== null && !a ? .38 : 1, s = i ? n.markerRadius + 1.3 : n.markerRadius, c = t.marker === "none" ? null : te(t.marker, n.x, n.y, s, f.theme);
							return /* @__PURE__ */ h("g", {
								className: "kc-mark",
								opacity: o,
								onPointerEnter: (e) => d.setActive(r, e.pointerType === "touch" ? "touch" : "pointer"),
								onClick: () => d.click(r),
								style: { cursor: e.onClick ? "pointer" : void 0 },
								children: [
									/* @__PURE__ */ m("circle", {
										cx: P(n.x),
										cy: P(n.y),
										r: 9,
										fill: "transparent"
									}),
									c ? Gr(c, "mk") : null,
									i && d.via === "keyboard" ? /* @__PURE__ */ m("circle", {
										cx: P(n.x),
										cy: P(n.y),
										r: s + 4,
										fill: "none",
										stroke: f.theme.ink,
										strokeWidth: 1.8,
										style: { pointerEvents: "none" }
									}) : null
								]
							}, n.key);
						})]
					}, `ls-${t.li}`);
				})
			}),
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			f.legend ? /* @__PURE__ */ h("g", {
				className: "kc-legend",
				children: [f.legend.frameNode ? /* @__PURE__ */ m(Z, { nodes: [f.legend.frameNode] }) : null, f.legend.items.map((e) => {
					let n = f.lineSeriesMeta.length + f.barSeriesMeta.length, r = d.interactiveLegend && !t.legend?.items && e.index < n, i = w !== null && w !== e.index;
					return /* @__PURE__ */ h("g", {
						className: r ? "kc-legend-item" : void 0,
						opacity: i ? .42 : 1,
						onPointerEnter: r ? () => d.setHoveredSeries(e.index) : void 0,
						onPointerLeave: r ? () => d.setHoveredSeries(null) : void 0,
						children: [r ? /* @__PURE__ */ m("rect", {
							x: P(e.hitBox.x),
							y: P(e.hitBox.y),
							width: Math.max(0, P(e.hitBox.width)),
							height: Math.max(0, P(e.hitBox.height)),
							fill: "transparent"
						}) : null, /* @__PURE__ */ m(Z, { nodes: e.nodes })]
					}, e.index);
				})]
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function yi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 960,
		stagger: 55,
		dataKey: l(() => JSON.stringify({
			c: t.contours,
			g: t.grid?.levels
		}), [t])
	}), f = l(() => zt(r || i ? {
		...t,
		theme: {
			...C(t.theme),
			...r ? { mathRenderer: r } : {},
			...i ? { axisTitleRenderer: i } : {}
		}
	} : t, new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 55, g = fi(l(() => f.levels.map((e) => ({
		key: e.key,
		to: [1],
		from: [0],
		enter: [0],
		exit: [0],
		delay: e.li * p,
		data: e
	})), [f, p]), d.motion), _ = l(() => f.levels.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.label,
		label: `등치선 ${e.label}`,
		value: e.level,
		formatted: f.unit ? `${e.label} ${f.unit}` : e.label
	})), [f]), v = d.active === null ? null : f.levels[d.active] ?? null, y = null;
	if (v && v.branches.length > 0) {
		let e = v.branches[0], t = v.level > 0 ? "양(+)" : v.level < 0 ? "음(−)" : "기준선(0)";
		y = {
			x: e.midX,
			y: e.midY,
			title: f.unit ? `${v.label} ${f.unit}` : `등치선 ${v.label}`,
			rows: [{
				label: "구분",
				labelVoice: "gothic",
				value: t,
				lineStyle: v.lineStyle,
				strong: !0
			}, {
				label: "분지 수",
				labelVoice: "gothic",
				value: `${v.branches.length}개`,
				strong: !1
			}]
		};
	}
	let b = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "등치선도", x = e.description ?? `등치선도. ${f.levels.length}개 등치선 준위.`;
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: b,
		ariaLabel: e.ariaLabel,
		description: x,
		events: _,
		tip: y,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			/* @__PURE__ */ m("g", {
				className: "kc-contours",
				clipPath: `url(#${f.clipId})`,
				children: g.items.map((t) => {
					let n = t.data, r = Math.max(0, Math.min(1, t.v[0] ?? 1)), i = d.active === n.li, a = t.exiting ? .3 : v !== null && !i ? .26 : 1, o = i ? n.strokeWidth + 1 : n.strokeWidth;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(a),
						onPointerEnter: (e) => d.setActive(n.li, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: () => d.click(n.li),
						style: { cursor: e.onClick ? "pointer" : void 0 },
						children: [n.branches.map((e, t) => {
							let i = e.length * r;
							if (i <= .01 && r < .999) return null;
							let a = r >= .999 ? n.dashArray : Kt(n.dashArray, i, e.length);
							return /* @__PURE__ */ h("g", { children: [/* @__PURE__ */ m("path", {
								d: e.d,
								fill: "none",
								stroke: "transparent",
								strokeWidth: 10
							}), /* @__PURE__ */ m("path", {
								d: e.d,
								fill: "none",
								stroke: f.theme.ink,
								strokeWidth: o,
								strokeDasharray: a
							})] }, t);
						}), n.labelNodes.length > 0 && r > .65 ? /* @__PURE__ */ m("g", {
							opacity: P(Math.min(1, (r - .65) / .35)),
							style: { pointerEvents: "none" },
							children: /* @__PURE__ */ m(Z, { nodes: n.labelNodes })
						}) : null]
					}, t.key);
				})
			}),
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function bi(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function xi(e) {
	let t = [], n = [];
	for (let r of e.children) if (N(r) && r.tag === "defs") for (let e of r.children) N(e) && t.push(e);
	else n.push(r);
	return {
		defs: t,
		body: n
	};
}
function Si(e) {
	let t = e.match(/-?d*.?d+/g)?.map(Number) ?? [];
	if (t.length < 4) return 100;
	let n = 0;
	for (let e = 2; e < t.length - 1; e += 2) n += Math.hypot(t[e] - t[e - 2], t[e + 1] - t[e - 1]);
	return Math.max(10, n);
}
function Ci(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 760,
		stagger: 100,
		dataKey: l(() => JSON.stringify(t.columns), [t.columns])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = bi(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = Ht(e, new z(u), !1), a = xi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = l(() => {
		let e = [];
		for (let t of v) if (N(t) && t.attrs.class === "kc-band-column") {
			let n = t.children.filter((e) => N(e) && e.tag === "rect"), r = n.map((e) => Number(e.attrs.x ?? 0)), i = n.map((e) => Number(e.attrs.y ?? 0)), a = n.map((e) => Number(e.attrs.y ?? 0) + Number(e.attrs.height ?? 0)), o = Number(n[0]?.attrs.width ?? 80);
			e.push({
				x: Math.min(...r),
				y: Math.min(...i),
				w: o,
				h: Math.max(...a) - Math.min(...i)
			});
		}
		return e;
	}, [v]), b = fi(l(() => t.columns.map((e, t) => ({
		key: `eb-${t}`,
		to: [1],
		from: [0],
		delay: t * (d.motion.stagger ?? 100),
		data: t
	})), [t.columns, d.motion.stagger]), d.motion), x = l(() => t.columns.map((e, t) => {
		let n = e.conduction[0] - e.valence[1];
		return {
			index: t,
			key: `eb-${t}`,
			category: J(e.label),
			label: J(e.label),
			value: n,
			formatted: `띠 간격 ${W(n)}`
		};
	}), [t.columns]), S = d.active === null ? null : t.columns[d.active] ?? null, w = null;
	if (S && d.active !== null) {
		let e = y[d.active] ?? {
			x: f / 2,
			y: p / 3,
			w: 0
		}, t = S.conduction[0] - S.valence[1];
		w = {
			x: e.x + e.w / 2,
			y: e.y,
			title: S.label,
			rows: [
				{
					label: "띠 간격 (E_g)",
					labelVoice: "gothic",
					value: W(t),
					strong: !0
				},
				{
					label: "전도띠",
					labelVoice: "gothic",
					value: `${W(S.conduction[0])} ~ ${W(S.conduction[1])}`,
					strong: !1
				},
				{
					label: "원자가 띠",
					labelVoice: "gothic",
					value: `${W(S.valence[0])} ~ ${W(S.valence[1])}`,
					strong: !1
				}
			]
		};
	}
	let T = 0;
	return /* @__PURE__ */ m(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "에너지띠·띠 간격",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `에너지띠 구조 ${t.columns.length}종.`,
		events: x,
		tip: w,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: v.map((t, n) => {
			if (N(t) && t.attrs.class === "kc-band-column") {
				let r = T++, i = Math.max(0, b.get(`eb-${r}`)?.[0] ?? 1), a = d.active === r, o = d.active !== null && !a ? .34 : 1, s = y[r] ?? {
					x: 0,
					y: 0,
					w: 80,
					h: 120
				};
				return /* @__PURE__ */ h("g", {
					className: "kc-mark",
					opacity: P(o * i),
					onPointerEnter: (e) => d.setActive(r, e.pointerType === "touch" ? "touch" : "pointer"),
					onClick: () => d.click(r),
					style: { cursor: e.onClick ? "pointer" : "default" },
					children: [/* @__PURE__ */ m("rect", {
						x: P(s.x - 4),
						y: P(s.y - 4),
						width: P(s.w + 8),
						height: P(s.h + 8),
						fill: "transparent"
					}), Gr(t, "col")]
				}, n);
			}
			return Gr(t, n);
		})
	});
}
function wi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 920,
		stagger: 100,
		dataKey: l(() => JSON.stringify(t.series), [t.series])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = bi(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = ht(e, new z(u), !1), a = xi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = fi(l(() => t.series.map((e, t) => ({
		key: `ar-${t}`,
		to: [1],
		from: [0],
		delay: t * (d.motion.stagger ?? 100),
		data: t
	})), [t.series, d.motion.stagger]), d.motion), b = l(() => t.series.map((e) => ({
		...e,
		pts: e.points.map((e) => Array.isArray(e) ? {
			x: e[0],
			y: e[1]
		} : e)
	})), [t.series]), x = l(() => b[0]?.pts.map((e) => e.x) ?? [], [b]), S = l(() => x.map((e, t) => ({
		index: t,
		key: `ax-${t}`,
		category: W(e),
		label: W(e),
		value: b[0]?.pts[t]?.y ?? null,
		formatted: b.map((e) => `${J(e.label)} ${W(e.pts[t]?.y ?? 0)}`).join(", ")
	})), [x, b]), w = l(() => {
		let e = v.find((e) => N(e) && e.tag === "rect" && e.attrs.fill === "none");
		return {
			x: Number(e?.attrs.x ?? 40),
			y: Number(e?.attrs.y ?? 16),
			w: Number(e?.attrs.width ?? f - 60),
			h: Number(e?.attrs.height ?? p - 60)
		};
	}, [
		v,
		f,
		p
	]), T = d.active === null ? void 0 : x[d.active], E = x[0] ?? 0, D = x[x.length - 1] ?? 1, O = T === void 0 ? null : w.x + (T - E) / Math.max(1e-6, D - E) * w.w, k = null;
	return T !== void 0 && O !== null && d.active !== null && (k = {
		x: O,
		y: w.y + 20,
		title: W(T),
		rows: b.map((e) => ({
			label: e.label,
			labelVoice: "gothic",
			value: `${W(e.pts[d.active]?.y ?? 0)}${t.percent ? "%" : ""}`,
			strong: !0
		}))
	}), /* @__PURE__ */ h(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "누적 면적 그래프",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `면적 그래프 ${t.series.length}개 계열.`,
		events: S,
		tip: k,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: [
			v.map((e, t) => {
				if (N(e) && e.attrs.class === "kc-areas") {
					let n = e.children.filter(N), r = 0;
					return /* @__PURE__ */ m("g", {
						className: "kc-areas",
						children: n.map((e, t) => {
							if (e.tag === "path" && e.attrs.fill === "none") {
								let n = r++, i = String(e.attrs.d ?? ""), a = Si(i), o = Math.max(0, Math.min(1, y.get(`ar-${n}`)?.[0] ?? 1)), s = typeof e.attrs["stroke-dasharray"] == "string" ? e.attrs["stroke-dasharray"] : void 0, c = o >= .999 ? s : Kt(s, a * o, a);
								return /* @__PURE__ */ m("path", {
									d: i,
									fill: "none",
									stroke: String(e.attrs.stroke ?? g.ink),
									strokeWidth: Number(e.attrs["stroke-width"] ?? g.stroke.dataLine),
									strokeDasharray: c
								}, t);
							}
							return /* @__PURE__ */ m("g", {
								opacity: P(y.fade(140, 340)),
								children: Gr(e, t)
							}, t);
						})
					}, t);
				}
				return Gr(e, t);
			}),
			O === null ? null : /* @__PURE__ */ m("line", {
				className: "kc-guide",
				x1: 0,
				y1: F(w.y),
				x2: 0,
				y2: F(w.y + w.h),
				stroke: g.inkMuted,
				strokeWidth: .85,
				strokeDasharray: "3 2.5",
				style: {
					transform: `translateX(${F(O)}px)`,
					pointerEvents: "none"
				}
			}),
			x.map((t, n) => {
				let r = w.x + (t - E) / Math.max(1e-6, D - E) * w.w, i = w.w / Math.max(1, x.length);
				return /* @__PURE__ */ m("rect", {
					x: P(r - i / 2),
					y: P(w.y),
					width: P(Math.max(8, i)),
					height: P(w.h),
					fill: "transparent",
					onPointerEnter: (e) => d.setActive(n, e.pointerType === "touch" ? "touch" : "pointer"),
					onClick: () => d.click(n),
					style: { cursor: e.onClick ? "pointer" : "default" }
				}, n);
			})
		]
	});
}
function Ti(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 860,
		stagger: 50,
		dataKey: l(() => JSON.stringify({
			s: t.series,
			p: t.polarity
		}), [t.series, t.polarity])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = bi(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = Pn(e, new z(u), !1), a = xi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = fi(l(() => [...t.series.map((e, t) => ({
		key: `pc-${t}`,
		to: [1],
		from: [0],
		delay: t * 100,
		data: t
	})), ...t.polarity.map((e, t) => ({
		key: `pp-${t}`,
		to: [1],
		from: [0],
		delay: t * 40,
		data: t
	}))], [t.series, t.polarity]), d.motion), b = l(() => {
		let e = (v.find((e) => N(e) && e.attrs.class === "kc-polarity-strip")?.children ?? []).filter((e) => N(e) && e.tag === "rect" && e.attrs.fill !== "none");
		return t.polarity.map((t, n) => ({
			i: n,
			iv: t,
			x: Number(e[n]?.attrs.x ?? f - 40),
			y: Number(e[n]?.attrs.y ?? 20),
			w: Number(e[n]?.attrs.width ?? 14),
			h: Number(e[n]?.attrs.height ?? 14)
		}));
	}, [
		v,
		t.polarity,
		f
	]), x = l(() => t.polarity.map((e, t) => ({
		index: t,
		key: `pp-${t}`,
		category: e.normal ? "정자극기" : "역자극기",
		label: `${W(e.from)}~ ${W(e.to)}`,
		value: e.to - e.from,
		formatted: e.normal ? "정자극기" : "역자극기"
	})), [t.polarity]), S = d.active === null ? null : b[d.active] ?? null, w = null;
	return S && (w = {
		x: S.x,
		y: S.y + S.h / 2,
		title: S.iv.normal ? "정자극기" : "역자극기",
		titleVoice: "gothic",
		rows: [{
			label: "연령 구간",
			labelVoice: "gothic",
			value: `${W(S.iv.from)} ~ ${W(S.iv.to)} 백만 년`,
			fill: S.iv.normal ? g.ink : g.paper,
			strong: !0
		}]
	}), /* @__PURE__ */ h(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "연령축 줄무늬 구간",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `고지자기 극성 구간 ${t.polarity.length}개.`,
		events: x,
		tip: w,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: [v.map((e, t) => {
			if (N(e) && e.attrs.class === "kc-polarity-curves") {
				let n = e.children.filter(N), r = 0;
				return /* @__PURE__ */ m("g", {
					className: "kc-polarity-curves",
					children: n.map((e, t) => {
						if (e.tag === "path") {
							let n = r++, i = String(e.attrs.d ?? ""), a = Si(i), o = Math.max(0, Math.min(1, y.get(`pc-${n}`)?.[0] ?? 1)), s = typeof e.attrs["stroke-dasharray"] == "string" ? e.attrs["stroke-dasharray"] : void 0, c = o >= .999 ? s : Kt(s, a * o, a);
							return /* @__PURE__ */ m("path", {
								d: i,
								fill: "none",
								stroke: g.ink,
								strokeWidth: Number(e.attrs["stroke-width"] ?? g.stroke.dataLine),
								strokeDasharray: c
							}, t);
						}
						return /* @__PURE__ */ m("g", {
							opacity: P(y.fade(220, 260)),
							children: Gr(e, t)
						}, t);
					})
				}, t);
			}
			return Gr(e, t);
		}), b.map((t) => {
			let n = d.active === t.i;
			return /* @__PURE__ */ m("rect", {
				x: P(t.x - 2),
				y: P(t.y),
				width: P(t.w + 4),
				height: P(Math.max(4, t.h)),
				fill: "transparent",
				stroke: n ? g.ink : "none",
				strokeWidth: 1.6,
				onPointerEnter: (e) => d.setActive(t.i, e.pointerType === "touch" ? "touch" : "pointer"),
				onClick: () => d.click(t.i),
				style: { cursor: e.onClick ? "pointer" : "default" }
			}, t.i);
		})]
	});
}
function Ei(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 760,
		stagger: 35,
		dataKey: l(() => JSON.stringify({
			i: t.items,
			p: t.panels
		}), [t.items, t.panels])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = bi(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = er(e, new z(u), !1), a = xi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = l(() => t.panels && t.panels.length > 0 ? t.panels : [{ items: t.items ?? [] }], [t.panels, t.items]), b = l(() => {
		let e = [], t = 0;
		for (let n of v) if (N(n) && n.attrs.class === "kc-treemap-panel") {
			let r = y[t];
			if (!r) continue;
			let i = r.items.filter((e) => e.value > 0), a = i.reduce((e, t) => e + t.value, 0) || 1, o = n.children.filter((e) => N(e) && e.tag === "rect" && e.attrs.fill !== "none");
			i.forEach((n, i) => {
				let s = o[i];
				s && e.push({
					index: e.length,
					key: `tm-${t}-${i}`,
					pi: t,
					panelTitle: r.title ?? "",
					label: J(n.label.replace(/\n/g, " ")),
					value: n.value,
					pct: n.value / a * 100,
					fill: String(s.attrs.fill ?? g.fills.light),
					x: Number(s.attrs.x ?? 0),
					y: Number(s.attrs.y ?? 0),
					w: Number(s.attrs.width ?? 0),
					h: Number(s.attrs.height ?? 0)
				});
			}), t++;
		}
		return e;
	}, [
		v,
		y,
		g.fills.light
	]), x = fi(l(() => b.map((e) => ({
		key: e.key,
		to: [1],
		from: [0],
		delay: e.index * Math.min(35, 360 / Math.max(1, b.length)),
		data: e.index
	})), [b]), d.motion), S = l(() => b.map((e) => ({
		index: e.index,
		key: e.key,
		category: e.panelTitle || e.label,
		label: e.panelTitle ? `${e.panelTitle} · ${e.label}` : e.label,
		value: e.value,
		displayValue: e.pct,
		formatted: `${W(e.pct, 1)}% (${W(e.value)})`
	})), [b]), w = d.active === null ? null : b[d.active] ?? null, T = null;
	return w && (T = {
		x: w.x + w.w / 2,
		y: w.y,
		subtitle: w.panelTitle || void 0,
		title: w.label,
		titleVoice: "gothic",
		rows: [{
			label: "비중",
			labelVoice: "gothic",
			value: `${W(w.pct, 1)}%`,
			fill: w.fill,
			strong: !0
		}, {
			label: "값",
			labelVoice: "gothic",
			value: W(w.value),
			strong: !1
		}]
	}), /* @__PURE__ */ h(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "비례 면적 분할도",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `비례 면적 분할도 ${y.length}개 패널, ${b.length}개 항목.`,
		events: S,
		tip: T,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: [/* @__PURE__ */ m("g", {
			opacity: P(x.fade(0, 260)),
			children: /* @__PURE__ */ m(Z, { nodes: v })
		}), b.map((t) => {
			let n = d.active === t.index, r = w !== null && t.label === w.label, i = w !== null && !r;
			return /* @__PURE__ */ m("rect", {
				className: "kc-mark",
				x: P(t.x),
				y: P(t.y),
				width: P(Math.max(1, t.w)),
				height: P(Math.max(1, t.h)),
				fill: i ? "rgba(255,255,255,0.58)" : n ? "rgba(13,13,13,0.08)" : "transparent",
				stroke: n ? g.ink : "none",
				strokeWidth: n ? 1.8 : 0,
				onPointerEnter: (e) => d.setActive(t.index, e.pointerType === "touch" ? "touch" : "pointer"),
				onClick: () => d.click(t.index),
				style: { cursor: e.onClick ? "pointer" : "default" }
			}, t.key);
		})]
	});
}
function Di(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 820,
		stagger: 90,
		dataKey: l(() => JSON.stringify(t.zones), [t.zones])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = bi(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = Vt(e, new z(u), !1), a = xi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = fi(l(() => t.zones.map((e, t) => ({
		key: `ez-${t}`,
		to: [1],
		from: [0],
		delay: t * (d.motion.stagger ?? 90),
		data: t
	})), [t.zones, d.motion.stagger]), d.motion), b = t.leftEndLabel ?? "북", x = t.rightEndLabel ?? "남", S = l(() => t.zones.map((e, t) => ({
		index: t,
		key: `ez-${t}`,
		category: J(e.label),
		label: J(e.label),
		value: (e.leftTop + e.rightTop) / 2,
		formatted: `${b} ~${W(e.leftTop)} · ${x} ~${W(e.rightTop)}`
	})), [
		t.zones,
		b,
		x
	]), w = l(() => {
		let e = v.find((e) => N(e) && e.attrs.class === "kc-elevation-bands"), t = String(e?.attrs["clip-path"] ?? ""), n = /url\(#([^)]+)\)/.exec(t);
		return n ? n[1] : null;
	}, [v]), T = l(() => {
		let e = (v.find((e) => N(e) && e.attrs.class === "kc-elevation-bands")?.children ?? []).filter((e) => N(e) && e.tag === "line"), n = Number(e[0]?.attrs.x1 ?? 40), r = Number(e[0]?.attrs.x2 ?? f - 60), i = p - 32, a = (e) => i - (i - 26) * e / 100, o = 0, s = 0;
		return t.zones.map((e, t) => {
			let i = a(o), c = a(s), l = a(e.leftTop), u = a(e.rightTop);
			return o = e.leftTop, s = e.rightTop, {
				i: t,
				z: e,
				points: `${P(n)},${P(i)} ${P(r)},${P(c)} ${P(r)},${P(u)} ${P(n)},${P(l)}`,
				midX: (n + r) / 2,
				midY: (i + c + l + u) / 4
			};
		});
	}, [
		v,
		t.zones,
		f,
		p
	]), E = d.active === null ? null : T[d.active] ?? null, D = null;
	return E && (D = {
		x: E.midX,
		y: E.midY,
		title: E.z.label,
		titleVoice: "gothic",
		rows: [{
			label: `${b}사면 상한`,
			labelVoice: "gothic",
			value: W(E.z.leftTop),
			strong: !0
		}, {
			label: `${x}사면 상한`,
			labelVoice: "gothic",
			value: W(E.z.rightTop),
			strong: !0
		}]
	}), /* @__PURE__ */ h(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "고도별 분포대",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `고도별 분포대 ${t.zones.length}개 구간.`,
		events: S,
		tip: D,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: [/* @__PURE__ */ m("g", {
			opacity: P(y.fade(0, 300)),
			children: /* @__PURE__ */ m(Z, { nodes: v })
		}), /* @__PURE__ */ m("g", {
			clipPath: w ? `url(#${w})` : void 0,
			children: T.map((t) => {
				let n = d.active === t.i;
				return /* @__PURE__ */ m("polygon", {
					className: "kc-mark",
					points: t.points,
					fill: n ? "rgba(13,13,13,0.14)" : "transparent",
					onPointerEnter: (e) => d.setActive(t.i, e.pointerType === "touch" ? "touch" : "pointer"),
					onClick: () => d.click(t.i),
					style: { cursor: e.onClick ? "pointer" : "default" }
				}, t.i);
			})
		})]
	});
}
function Oi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 860,
		stagger: 75,
		dataKey: l(() => JSON.stringify({
			l: t.levels,
			t: t.transitions,
			s: t.spacing
		}), [t])
	}), f = l(() => Wt(r || i ? {
		...t,
		theme: {
			...C(t.theme),
			...r ? { mathRenderer: r } : {},
			...i ? { axisTitleRenderer: i } : {}
		}
	} : t, new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 75, g = fi(l(() => {
		let e = f.levels.map((e, t) => ({
			key: `lv-${e.id}`,
			to: [1],
			from: [0],
			enter: [0],
			exit: [0],
			delay: t * p,
			data: {
				kind: "level",
				level: e
			}
		})), t = Math.min(260, f.levels.length * p);
		return f.transitions.forEach((n, r) => {
			e.push({
				key: n.key,
				to: [1],
				from: [0],
				enter: [0],
				exit: [0],
				delay: t + r * (p + 25),
				data: {
					kind: "transition",
					transition: n
				}
			});
		}), e;
	}, [f, p]), d.motion), _ = f.transitions.length, v = l(() => {
		let e = f.transitions.map((e, t) => {
			let n = W(Math.round(e.deltaEnergy * 1e3) / 1e3);
			return {
				index: t,
				key: e.key,
				category: e.label,
				label: e.label,
				series: e.direction === "emission" ? "방출" : "흡수",
				value: e.deltaEnergy,
				formatted: `ΔE = ${n}${f.energyUnit ? ` ${f.energyUnit}` : ""}`
			};
		});
		return f.levels.forEach((t, n) => {
			e.push({
				index: _ + n,
				key: `lv-${t.id}`,
				category: t.rightLabel,
				label: t.rightLabel,
				value: t.energy,
				formatted: t.leftRichLabel
			});
		}), e;
	}, [f, _]), y = d.active !== null && d.active < _ ? f.transitions[d.active] ?? null : null, b = d.active !== null && d.active >= _ ? f.levels[d.active - _] ?? null : null, x = null;
	if (y) {
		let e = W(Math.round(y.deltaEnergy * 1e3) / 1e3);
		x = {
			x: y.x,
			y: Math.min(y.y1, y.y2),
			subtitle: y.direction === "emission" ? "광자 방출 (↓)" : "광자 흡수 (↑)",
			subtitleVoice: "gothic",
			title: y.richLabel,
			rows: [{
				label: "전이",
				labelVoice: "gothic",
				value: `${y.fromLabel} → ${y.toLabel}`,
				strong: !0
			}, {
				label: "에너지 차",
				labelVoice: "gothic",
				value: f.energyUnit ? `${e} ${f.energyUnit}` : e,
				strong: !0
			}]
		};
	} else b && (x = {
		x: (b.barX0 + b.barX1) / 2,
		y: b.y,
		title: b.rightRichLabel,
		rows: [{
			label: "에너지",
			labelVoice: "gothic",
			value: b.leftRichLabel,
			strong: !0
		}]
	});
	let S = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "에너지 준위·전이", w = e.description ?? `에너지 준위 ${f.levels.length}개, 전이 ${f.transitions.length}개.`, T = Math.max(1.9, f.theme.stroke.dataLine * .8), E = Math.max(1.1, f.theme.stroke.axis * .9);
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: S,
		ariaLabel: e.ariaLabel,
		description: w,
		events: v,
		tip: x,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.axisNodes }),
			/* @__PURE__ */ m("g", {
				className: "kc-energy-levels",
				children: g.items.map((t) => {
					if (t.data.kind !== "level") return null;
					let n = t.data.level, r = Math.max(0, Math.min(1, t.v[0] ?? 1)), i = n.barX0 + (n.barX1 - n.barX0) * r, a = _ + f.levels.indexOf(n), o = y !== null && (y.from === n.id || y.to === n.id) || b?.id === n.id, s = t.exiting ? .35 : d.active !== null && !o ? .3 : 1;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(s),
						onPointerEnter: (e) => d.setActive(a, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: () => d.click(a),
						style: { cursor: e.onClick ? "pointer" : void 0 },
						children: [
							/* @__PURE__ */ m("line", {
								x1: n.barX0,
								y1: F(n.y),
								x2: n.barX1,
								y2: F(n.y),
								stroke: "transparent",
								strokeWidth: 12
							}),
							/* @__PURE__ */ m("line", {
								x1: n.barX0,
								y1: F(n.y),
								x2: P(i),
								y2: F(n.y),
								stroke: f.theme.ink,
								strokeWidth: o ? T + .9 : T
							}),
							n.rightLabelNode && r > .6 ? /* @__PURE__ */ m("g", {
								opacity: P(Math.min(1, (r - .6) / .4)),
								children: Gr(n.rightLabelNode, "rl")
							}) : null
						]
					}, t.key);
				})
			}),
			/* @__PURE__ */ m("g", {
				className: "kc-energy-left-labels",
				style: { pointerEvents: "none" },
				children: f.levels.map((e) => {
					let t = y !== null && (y.from === e.id || y.to === e.id) || b?.id === e.id, n = d.active !== null && !t ? .32 : 1;
					return /* @__PURE__ */ m("g", {
						className: "kc-mark",
						opacity: P(n * g.fade(100, 260)),
						children: /* @__PURE__ */ m(Z, { nodes: e.leftLabelNodes })
					}, `ll-${e.id}`);
				})
			}),
			/* @__PURE__ */ m("g", {
				className: "kc-energy-transitions",
				children: g.items.map((t) => {
					if (t.data.kind !== "transition") return null;
					let n = t.data.transition, r = Math.max(0, Math.min(1, t.v[0] ?? 1)), i = n.length * r;
					if (i <= .01 && r < .999) return null;
					let a = r >= .999 ? void 0 : Kt(void 0, i, n.length), o = r >= .999 || i >= n.length - .5, s = y?.key === n.key || b !== null && (n.from === b.id || n.to === b.id), c = t.exiting ? .35 : d.active !== null && !s ? .28 : 1;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(c),
						onPointerEnter: (e) => d.setActive(n.ti, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: () => d.click(n.ti),
						style: { cursor: e.onClick ? "pointer" : void 0 },
						children: [
							/* @__PURE__ */ m("line", {
								x1: n.x,
								y1: n.y1,
								x2: n.x,
								y2: n.y2,
								stroke: "transparent",
								strokeWidth: 14
							}),
							/* @__PURE__ */ m("line", {
								x1: n.x,
								y1: n.y1,
								x2: n.x,
								y2: n.y2,
								stroke: f.theme.ink,
								strokeWidth: s ? E + .85 : E,
								strokeDasharray: a,
								markerEnd: o ? `url(#${f.arrowId})` : void 0
							}),
							o && n.wavyNode ? Gr(n.wavyNode, "wv") : null,
							o && n.labelNode ? Gr(n.labelNode, "lbl") : null
						]
					}, t.key);
				})
			}),
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function ki(e) {
	return JSON.stringify({
		s: e.series.map((e) => [
			e.label,
			e.curve,
			e.points,
			e.wave
		]),
		xd: e.xAxis?.domain,
		yd: e.yAxis?.domain
	});
}
function Ai(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function ji(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 1e3,
		stagger: 130,
		dataKey: l(() => ki(t), [t])
	}), f = l(() => pn(Ai(t, {
		mathRenderer: r,
		axisTitleRenderer: i
	}), new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 130, g = fi(l(() => f.series.map((e) => ({
		key: e.key,
		to: [1],
		from: [0],
		enter: [0],
		exit: [0],
		delay: e.si * p,
		data: e
	})), [f, p]), d.motion), _ = l(() => f.stops.map((e) => {
		let t = e.entries[0];
		return {
			index: e.index,
			key: e.key,
			category: e.formattedX,
			label: e.formattedX,
			series: e.entries.length === 1 && t?.seriesLabel || void 0,
			seriesIndex: t?.si,
			categoryIndex: e.index,
			value: t?.dataY ?? null,
			formatted: e.entries.length === 1 ? t.formattedY : e.entries.map((e) => e.seriesLabel ? `${e.seriesLabel} ${e.formattedY}` : e.formattedY).join(", ")
		};
	}), [f.stops]), v = d.active === null ? null : f.stops[d.active] ?? null, y = d.interactiveLegend ? d.hoveredSeries : null, b = f.series.length > 1, x = null;
	if (v) {
		let e = t.legend?.voice ?? "gothic", n = v.entries.map((n) => ({
			label: n.seriesRichLabel || (t.yAxis?.label ? t.yAxis.label.replace(/[\t\n]+/g, " ").trim() : "값"),
			labelVoice: e,
			value: n.richY,
			lineStyle: n.lineStyle,
			marker: n.marker === "none" ? "circle" : n.marker,
			strong: y === null ? !b || n.si === 0 : y === n.si
		})), r = Math.min(...v.entries.map((e) => e.py));
		x = {
			x: v.px,
			y: Math.max(f.plot.y, r),
			title: v.richX,
			titleVoice: t.xAxis?.labelVoice,
			rows: n
		};
	}
	let S = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "선·운동 그래프", C = e.description ?? `선 그래프. ${f.series.length}개 계열, ${f.stops.length}개 주요 지점. ${f.stops.slice(0, 6).map((e) => `${e.formattedX}: ${e.entries.map((e) => e.formattedY).join("/")}`).join(", ")}`, w = f.hoverAxis === "y", T = l(() => {
		let e = f.stops, { x: t, y: n, w: r, h: i } = f.plot;
		if (w) {
			let a = [...e].sort((e, t) => e.py - t.py);
			return a.map((e, o) => {
				let s = o === 0 ? n - 6 : (a[o - 1].py + e.py) / 2, c = o === a.length - 1 ? n + i + 6 : (e.py + a[o + 1].py) / 2;
				return {
					index: e.index,
					x: t,
					y: s,
					width: r,
					height: Math.max(4, c - s)
				};
			});
		}
		let a = [...e].sort((e, t) => e.px - t.px);
		return a.map((e, o) => {
			let s = o === 0 ? t - 6 : (a[o - 1].px + e.px) / 2, c = o === a.length - 1 ? t + r + 6 : (e.px + a[o + 1].px) / 2;
			return {
				index: e.index,
				x: s,
				y: n,
				width: Math.max(4, c - s),
				height: i
			};
		});
	}, [
		f.stops,
		f.plot,
		w
	]), E = (e) => {
		if (f.stops.length === 0) return;
		let t = e.currentTarget.getBoundingClientRect();
		if (!t.width || !t.height) return;
		let n = w ? f.plot.y + (e.clientY - t.top) / t.height * f.plot.h : f.plot.x + (e.clientX - t.left) / t.width * f.plot.w, r = 0, i = Infinity;
		for (let e = 0; e < f.stops.length; e++) {
			let t = Math.abs((w ? f.stops[e].py : f.stops[e].px) - n);
			t < i && (i = t, r = e);
		}
		r !== d.active && d.setActive(r, e.pointerType === "touch" ? "touch" : "pointer");
	}, D = (e, t) => t ? .35 : y === null || e === y ? 1 : .25;
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: S,
		ariaLabel: e.ariaLabel,
		description: C,
		events: _,
		tip: x,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			f.series.some((e) => e.areaFill) ? /* @__PURE__ */ m("g", {
				className: "kc-areas",
				children: g.items.map((e) => {
					let t = e.data;
					if (!t.areaFill) return null;
					let n = Math.max(0, Math.min(1, e.v[0] ?? 1)), r = n <= .05 ? 0 : Math.min(1, (n - .05) / .85), i = D(t.si, e.exiting) * t.areaOpacity * r;
					return /* @__PURE__ */ m("g", {
						className: "kc-mark",
						opacity: P(i),
						children: t.geometry.runs.map((e, n) => e.areaD ? /* @__PURE__ */ m("path", {
							d: e.areaD,
							fill: t.areaFill,
							stroke: "none"
						}, n) : null)
					}, `area-${e.key}`);
				})
			}) : null,
			v ? w ? /* @__PURE__ */ m("line", {
				className: "kc-guide",
				x1: F(f.plot.x),
				y1: 0,
				x2: F(f.plot.x + f.plot.w),
				y2: 0,
				stroke: f.theme.inkMuted,
				strokeWidth: .85,
				strokeDasharray: "3 2.5",
				opacity: .75,
				style: {
					transform: `translateY(${F(v.py)}px)`,
					pointerEvents: "none"
				}
			}) : /* @__PURE__ */ m("line", {
				className: "kc-guide",
				x1: 0,
				y1: F(f.plot.y),
				x2: 0,
				y2: F(f.plot.y + f.plot.h),
				stroke: f.theme.inkMuted,
				strokeWidth: .85,
				strokeDasharray: "3 2.5",
				opacity: .75,
				style: {
					transform: `translateX(${F(v.px)}px)`,
					pointerEvents: "none"
				}
			}) : null,
			/* @__PURE__ */ m("g", {
				className: "kc-lines",
				children: g.items.map((e) => {
					let t = e.data, n = Math.max(0, Math.min(1, e.v[0] ?? 1)), r = t.geometry.totalLength * n, i = y === t.si, a = D(t.si, e.exiting), o = i ? t.strokeWidth + .65 : t.strokeWidth, s = g.fade(t.si * p + 260, 260), c = t.geometry.runs.length - 1;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(a),
						children: [
							t.geometry.runs.map((e, i) => {
								if (e.points.length <= 1) return null;
								let a = Math.max(0, Math.min(e.length, r - e.startOffset));
								if (a <= .01 && n < .999) return null;
								let s = n >= .999 ? t.dashArray : Kt(t.dashArray, a, e.length), l = !!t.arrowEndId && i === c && (n >= .999 || a >= e.length - .5);
								return /* @__PURE__ */ m("path", {
									d: e.pathD,
									fill: "none",
									stroke: t.strokeColor,
									strokeWidth: o,
									strokeDasharray: s,
									strokeLinejoin: t.lineJoin,
									strokeLinecap: t.lineJoin === "round" ? "round" : "butt",
									markerEnd: l ? `url(#${t.arrowEndId})` : void 0
								}, i);
							}),
							t.geometry.jumps.map((e, i) => {
								let a = Math.max(0, Math.min(e.length, r - e.startOffset));
								if (a <= .01 && n < .999) return null;
								let s = e.style === "dashed" ? f.theme.gridDash : void 0, c = n >= .999 ? s : Kt(s, a, e.length);
								return /* @__PURE__ */ m("line", {
									x1: P(e.x1),
									y1: P(e.y1),
									x2: P(e.x2),
									y2: P(e.y2),
									stroke: e.style === "solid" ? t.strokeColor : f.theme.ink,
									strokeWidth: e.style === "solid" ? o : f.theme.stroke.dropLine,
									strokeDasharray: c
								}, `j-${i}`);
							}),
							t.milestoneNodes.length > 0 ? /* @__PURE__ */ m("g", {
								opacity: P(s),
								children: /* @__PURE__ */ m(Z, { nodes: t.milestoneNodes })
							}) : null,
							t.timedMarkers.length > 0 ? /* @__PURE__ */ m("g", { children: t.timedMarkers.map((e, t) => n >= .999 || n > .005 && r >= e.arcOffset - .5 ? Gr(e.node, `tm-${t}`) : null) }) : null
						]
					}, e.key);
				})
			}),
			f.series.some((e) => e.areaLabelNodes.length > 0 || e.directLabelNodes.length > 0) ? /* @__PURE__ */ m("g", {
				className: "kc-direct-labels",
				children: f.series.map((e) => {
					let t = D(e.si, !1) * g.fade(e.si * p + 320, 260), n = d.interactiveLegend && b;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(t),
						onPointerEnter: n ? () => d.setHoveredSeries(e.si) : void 0,
						onPointerLeave: n ? () => d.setHoveredSeries(null) : void 0,
						style: { cursor: n ? "pointer" : void 0 },
						children: [/* @__PURE__ */ m(Z, { nodes: e.areaLabelNodes }), /* @__PURE__ */ m(Z, { nodes: e.directLabelNodes })]
					}, `dl-${e.si}`);
				})
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			v ? /* @__PURE__ */ m("g", {
				className: "kc-line-active-dots",
				style: { pointerEvents: "none" },
				children: v.entries.map((e) => {
					let t = y !== null && y !== e.si ? .3 : 1;
					return /* @__PURE__ */ h("g", {
						opacity: t,
						children: [/* @__PURE__ */ m("circle", {
							cx: P(e.px),
							cy: P(e.py),
							r: 4.2,
							fill: e.strokeColor,
							stroke: f.theme.paper,
							strokeWidth: 1.8
						}), d.via === "keyboard" ? /* @__PURE__ */ m("circle", {
							cx: P(e.px),
							cy: P(e.py),
							r: 7.5,
							fill: "none",
							stroke: f.theme.ink,
							strokeWidth: 1.6
						}) : null]
					}, e.si);
				})
			}) : null,
			f.stops.length > 0 ? /* @__PURE__ */ h("g", {
				className: "kc-line-hits",
				children: [T.map((t) => /* @__PURE__ */ m("rect", {
					className: "kc-line-hit",
					x: P(t.x),
					y: P(t.y),
					width: P(t.width),
					height: P(t.height),
					fill: "transparent",
					onPointerEnter: (e) => d.setActive(t.index, e.pointerType === "touch" ? "touch" : "pointer"),
					onClick: () => d.click(t.index),
					style: { cursor: e.onClick ? "pointer" : void 0 }
				}, t.index)), /* @__PURE__ */ m("rect", {
					x: P(f.plot.x),
					y: P(f.plot.y),
					width: P(f.plot.w),
					height: P(f.plot.h),
					fill: "transparent",
					pointerEvents: "none",
					onPointerMove: E
				})]
			}) : null,
			f.legend ? /* @__PURE__ */ h("g", {
				className: "kc-legend",
				children: [f.legend.frameNode ? /* @__PURE__ */ m(Z, { nodes: [f.legend.frameNode] }) : null, f.legend.items.map((e) => {
					let t = d.interactiveLegend && e.index < f.series.length, n = y !== null && y !== e.index;
					return /* @__PURE__ */ h("g", {
						className: t ? "kc-legend-item" : void 0,
						opacity: n ? .42 : 1,
						onPointerEnter: t ? () => d.setHoveredSeries(e.index) : void 0,
						onPointerLeave: t ? () => d.setHoveredSeries(null) : void 0,
						children: [t ? /* @__PURE__ */ m("rect", {
							x: P(e.hitBox.x),
							y: P(e.hitBox.y),
							width: Math.max(0, P(e.hitBox.width)),
							height: Math.max(0, P(e.hitBox.height)),
							fill: "transparent"
						}) : null, /* @__PURE__ */ m(Z, { nodes: e.nodes })]
					}, e.index);
				})]
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function Mi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 920,
		stagger: 120,
		dataKey: l(() => JSON.stringify({
			c: t.curves,
			p: t.points,
			r: t.regions
		}), [t])
	}), f = l(() => _n(r || i ? {
		...t,
		theme: {
			...C(t.theme),
			...r ? { mathRenderer: r } : {},
			...i ? { axisTitleRenderer: i } : {}
		}
	} : t, new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 120, g = fi(l(() => {
		let e = f.curves.map((e) => ({
			key: e.key,
			to: [1],
			from: [0],
			enter: [0],
			exit: [0],
			delay: e.ci * p,
			data: {
				kind: "curve",
				curve: e
			}
		}));
		return f.points.forEach((t, n) => {
			e.push({
				key: t.key,
				to: [1],
				from: [0],
				enter: [0],
				exit: [0],
				delay: f.curves.length * p + n * 70,
				data: {
					kind: "point",
					point: t
				}
			});
		}), e;
	}, [f, p]), d.motion), _ = f.points.length, v = l(() => {
		let e = f.points.map((e, t) => ({
			index: t,
			key: e.key,
			category: e.formattedX,
			label: e.label,
			value: e.dataY,
			formatted: `(${e.formattedX}, ${e.formattedY})`
		}));
		return f.curves.forEach((t, n) => {
			e.push({
				index: _ + n,
				key: t.key,
				category: t.label,
				label: t.label,
				value: null,
				formatted: t.label
			});
		}), e;
	}, [f, _]), y = d.active !== null && d.active < _ ? f.points[d.active] ?? null : null, b = d.active !== null && d.active >= _ ? f.curves[d.active - _] ?? null : null, x = null;
	y ? x = {
		x: y.px,
		y: y.py - 6,
		title: y.richLabel,
		rows: [{
			label: f.xAxisTitle,
			labelVoice: "gothic",
			value: y.richX,
			marker: y.shape,
			strong: !0
		}, {
			label: f.yAxisTitle,
			labelVoice: "gothic",
			value: y.richY,
			strong: !0
		}]
	} : b && (x = {
		x: b.midX,
		y: b.midY,
		title: b.richLabel,
		titleVoice: "gothic",
		rows: [{
			label: "상 경계",
			labelVoice: "gothic",
			value: b.richLabel,
			lineStyle: b.lineStyle,
			strong: !0
		}]
	});
	let S = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "상평형 그림", w = e.description ?? `상평형 그림. 상 경계 곡선 ${f.curves.length}개, 상태점 ${f.points.length}개.`;
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: S,
		ariaLabel: e.ariaLabel,
		description: w,
		events: v,
		tip: x,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			y ? /* @__PURE__ */ h("g", {
				className: "kc-phase-crosshair",
				style: { pointerEvents: "none" },
				children: [/* @__PURE__ */ m("line", {
					x1: F(f.plot.x),
					y1: F(y.py),
					x2: F(y.px),
					y2: F(y.py),
					stroke: f.theme.inkMuted,
					strokeWidth: .8,
					strokeDasharray: "3 2.5",
					opacity: .75
				}), /* @__PURE__ */ m("line", {
					x1: F(y.px),
					y1: F(y.py),
					x2: F(y.px),
					y2: F(f.plot.y + f.plot.h),
					stroke: f.theme.inkMuted,
					strokeWidth: .8,
					strokeDasharray: "3 2.5",
					opacity: .75
				})]
			}) : null,
			/* @__PURE__ */ m("g", {
				className: "kc-phase-curves",
				children: g.items.map((t) => {
					if (t.data.kind !== "curve") return null;
					let n = t.data.curve, r = Math.max(0, Math.min(1, t.v[0] ?? 1)), i = n.length * r;
					if (i <= .01 && r < .999) return null;
					let a = r >= .999 ? n.dashArray : Kt(n.dashArray, i, n.length), o = _ + n.ci, s = d.active === o, c = t.exiting || b !== null && !s ? .35 : 1;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(c),
						onPointerEnter: (e) => d.setActive(o, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: () => d.click(o),
						style: { cursor: e.onClick ? "pointer" : void 0 },
						children: [/* @__PURE__ */ m("path", {
							d: n.pathD,
							fill: "none",
							stroke: "transparent",
							strokeWidth: 12
						}), /* @__PURE__ */ m("path", {
							d: n.pathD,
							fill: "none",
							stroke: f.theme.ink,
							strokeWidth: s ? n.strokeWidth + .85 : n.strokeWidth,
							strokeDasharray: a,
							strokeLinecap: "round"
						})]
					}, t.key);
				})
			}),
			f.regions.length > 0 ? /* @__PURE__ */ m("g", {
				className: "kc-phase-regions",
				opacity: P(g.fade(220, 280)),
				style: { pointerEvents: "none" },
				children: f.regions.map((e) => Gr(e.node, e.key))
			}) : null,
			f.points.length > 0 ? /* @__PURE__ */ m("g", {
				className: "kc-phase-points",
				children: g.items.map((t) => {
					if (t.data.kind !== "point") return null;
					let n = t.data.point, r = Math.max(0, t.v[0] ?? 1);
					if (r <= .01) return null;
					let i = d.active === n.pi, a = r * (i ? 1.3 : 1), o = t.exiting || y !== null && !i ? .35 : 1, s = `translate(${P(n.px)}, ${P(n.py)}) scale(${P(a)}) translate(${P(-n.px)}, ${P(-n.py)})`;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(o),
						onPointerEnter: (e) => d.setActive(n.pi, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: () => d.click(n.pi),
						style: { cursor: e.onClick ? "pointer" : void 0 },
						children: [
							/* @__PURE__ */ m("circle", {
								cx: P(n.px),
								cy: P(n.py),
								r: 11,
								fill: "transparent"
							}),
							/* @__PURE__ */ m("g", {
								transform: s,
								children: n.markerNode ? Gr(n.markerNode, "mk") : null
							}),
							n.labelNode ? Gr(n.labelNode, "lbl") : null,
							i ? /* @__PURE__ */ m("circle", {
								cx: P(n.px),
								cy: P(n.py),
								r: d.via === "keyboard" ? 8 : 6.5,
								fill: "none",
								stroke: f.theme.ink,
								strokeWidth: d.via === "keyboard" ? 1.8 : 1.1,
								style: { pointerEvents: "none" }
							}) : null
						]
					}, t.key);
				})
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function Ni(e) {
	let t = "plots" in e ? e.plots : [e];
	return JSON.stringify(t.map((e) => ({
		s: e.slices.map((e) => [
			e.label,
			e.value,
			e.explode
		]),
		o: e.outerSlices?.map((e) => [
			e.label,
			e.value,
			e.explode
		]),
		sa: e.startAngle,
		ir: e.innerRadiusRatio,
		rb: e.ringBoundaryRatio
	})));
}
function Pi(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function Fi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 950,
		stagger: 0,
		dataKey: l(() => Ni(t), [t])
	}), f = l(() => An(Pi(t, {
		mathRenderer: r,
		axisTitleRenderer: i
	}), new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = fi(l(() => {
		let e = f.allSlices.map((e) => ({
			key: e.key,
			to: [e.relStartDeg, e.relEndDeg],
			from: [e.relStartDeg, e.relEndDeg],
			enter: [e.relStartDeg, e.relStartDeg],
			exit: [e.relMidDeg, e.relMidDeg],
			data: e
		}));
		return f.plots.forEach((t) => {
			e.push({
				key: `__sweep:${t.pi}`,
				to: [360],
				from: [0],
				delay: t.pi * 90,
				data: null
			});
		}), e;
	}, [f]), {
		...d.motion,
		stagger: 0
	}), g = d.motion.duration ?? 950, _ = l(() => new Map(f.allSlices.map((e, t) => [e.key, t])), [f.allSlices]), v = l(() => f.allSlices.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.plotTitle || e.label,
		label: e.plotTitle ? `${e.plotTitle} · ${e.label}` : e.label,
		series: e.outer ? "바깥 고리" : void 0,
		seriesIndex: e.legendIndex ?? e.sliceIndex,
		categoryIndex: e.pi,
		value: e.value,
		displayValue: e.pct,
		formatted: `${W(e.pct, 1)}% (${W(e.value)}${f.unit ? ` ${f.unit}` : ""})`
	})), [f]), y = d.active === null ? null : f.allSlices[d.active] ?? null, b = d.interactiveLegend ? d.hoveredSeries : null, x = f.plots.length > 1 && f.legend !== null, S = null;
	if (y) {
		let { x: e, y: t } = yn(y.cx, y.cy, y.explode, y.midDeg), n = yn(e, t, y.outer ? y.rOut * .92 : y.rOut * .84, y.midDeg), r = Math.abs(y.ringTotal - 100) < .05 && f.unit === "%" ? [{
			label: "비중",
			value: `${W(y.value)}%`,
			fill: y.fill,
			strong: !0
		}] : [{
			label: "값",
			value: f.unit ? `${W(y.value)} ${f.unit}` : W(y.value),
			fill: y.fill,
			strong: !0
		}, {
			label: "비중",
			value: `${W(y.pct, 1)}%`,
			strong: !1
		}];
		S = {
			x: n.x,
			y: n.y,
			subtitle: y.plotRichTitle || void 0,
			subtitleVoice: y.plotTitleVoice,
			title: y.richLabel,
			titleVoice: y.labelVoice,
			rows: r
		};
	}
	let C = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "원·도넛 차트", w = e.description ?? `원·도넛 차트. ${f.plots.length}개 도판, ${f.allSlices.length}개 항목. ${f.allSlices.slice(0, 8).map((e) => `${e.label} ${W(e.pct, 1)}%`).join(", ")}`, T = /* @__PURE__ */ new Map();
	for (let e of p.items) {
		if (!e.data) continue;
		let t = T.get(e.data.pi) ?? [];
		t.push(e), T.set(e.data.pi, t);
	}
	let E = (e, t, n) => t ? .45 : b === null ? y === null || n !== void 0 && d.active === n ? 1 : e.pi === y.pi ? .38 : x && y.legendIndex !== null ? e.legendIndex === y.legendIndex ? 1 : .48 : 1 : e.legendIndex === b ? 1 : .32, D = (e, t, n) => {
		if (t) return 0;
		let r = Math.min(5, Math.max(2.5, e.rOut * .065));
		return b !== null && e.legendIndex === b ? r * .85 : n !== void 0 && d.active === n ? r : 0;
	};
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: C,
		ariaLabel: e.ariaLabel,
		description: w,
		events: v,
		tip: S,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.ruleNodes }),
			f.plots.map((t) => {
				let n = p.get(`__sweep:${t.pi}`)?.[0] ?? 360, r = T.get(t.pi) ?? [], i = p.fade(t.pi * 90, 240);
				return /* @__PURE__ */ h("g", {
					className: "kc-pie-plot",
					children: [
						t.depth > 0 ? /* @__PURE__ */ m("g", {
							className: "kc-pie-walls",
							"aria-hidden": "true",
							children: r.map((e) => {
								let t = e.data, r = t.plotStartDeg + Math.min(e.v[0], n), i = t.plotStartDeg + Math.min(e.v[1], n);
								if (i - r <= .05) return null;
								let a = e.exiting ? void 0 : _.get(e.key), { x: o, y: s } = yn(t.cx, t.cy, t.explode, (r + i) / 2), c = D(t, e.exiting, a), l = ((r + i) / 2 - 90) * Math.PI / 180, u = Math.cos(l) * c, d = Math.sin(l) * c, f = E(t, e.exiting, a), p = [];
								return t.hasOuterWall && p.push(...Sn(o, s, t.rOut, r, i, t.depth, !1)), t.hasInnerWall && p.push(...Sn(o, s, t.rIn, r, i, t.depth, !0)), p.length === 0 ? null : /* @__PURE__ */ m("g", {
									className: "kc-pie-slice",
									opacity: f,
									style: {
										transform: c ? `translate(${P(u)}px, ${P(d)}px)` : void 0,
										pointerEvents: "none"
									},
									children: p.map((e, n) => /* @__PURE__ */ m("path", {
										d: e,
										fill: t.fill,
										stroke: t.stroke,
										strokeWidth: t.strokeWidth,
										strokeLinejoin: "round"
									}, n))
								}, `w-${e.key}`);
							})
						}) : null,
						/* @__PURE__ */ h("g", {
							className: "kc-pie-slices",
							children: [
								r.map((t) => {
									let r = t.data, i = r.plotStartDeg + Math.min(t.v[0], n), a = r.plotStartDeg + Math.min(t.v[1], n);
									if (a - i <= .05) return null;
									let o = t.exiting ? void 0 : _.get(t.key), s = (i + a) / 2, { x: c, y: l } = yn(r.cx, r.cy, r.explode, s), u = bn(c, l, r.rIn, r.rOut, i, a), f = o !== void 0 && d.active === o, p = D(r, t.exiting, o), h = (s - 90) * Math.PI / 180, g = Math.cos(h) * p, v = Math.sin(h) * p, y = E(r, t.exiting, o);
									return /* @__PURE__ */ m("path", {
										className: "kc-mark kc-pie-slice",
										d: u,
										fill: r.fill,
										stroke: r.stroke,
										strokeWidth: f ? Math.max(r.strokeWidth + .65, 1.5) : r.strokeWidth,
										strokeLinejoin: "round",
										opacity: y,
										pointerEvents: t.exiting ? "none" : void 0,
										style: {
											transform: p ? `translate(${P(g)}px, ${P(v)}px)` : void 0,
											cursor: e.onClick && o !== void 0 ? "pointer" : void 0
										},
										onPointerEnter: o === void 0 ? void 0 : (e) => d.setActive(o, e.pointerType === "touch" ? "touch" : "pointer"),
										onClick: o === void 0 ? void 0 : () => d.click(o)
									}, t.key);
								}),
								y && y.pi === t.pi && d.via === "keyboard" ? (() => {
									let { x: e, y: t } = yn(y.cx, y.cy, y.explode, y.midDeg), n = D(y, !1, d.active ?? void 0), r = (y.midDeg - 90) * Math.PI / 180, i = Math.cos(r) * n, a = Math.sin(r) * n;
									return /* @__PURE__ */ m("path", {
										className: "kc-pie-slice",
										d: bn(e, t, Math.max(0, y.rIn - 2), y.rOut + 3, y.startDeg, y.endDeg),
										fill: "none",
										stroke: f.theme.ink,
										strokeWidth: 2,
										strokeLinejoin: "round",
										style: {
											transform: n ? `translate(${P(i)}px, ${P(a)}px)` : void 0,
											pointerEvents: "none"
										}
									});
								})() : null,
								t.rimNodes.length > 0 ? /* @__PURE__ */ m("g", {
									opacity: P(i),
									style: { pointerEvents: "none" },
									children: /* @__PURE__ */ m(Z, { nodes: t.rimNodes })
								}) : null
							]
						}),
						/* @__PURE__ */ h("g", {
							className: "kc-pie-labels",
							style: { pointerEvents: "none" },
							children: [t.slices.map((e) => {
								if (e.labelNodes.length === 0) return null;
								let n = _.get(e.key), r = p.fade(t.pi * 90 + g * .28 + e.relStartDeg / 360 * g * .48, 240);
								if (r <= .001) return null;
								let i = r * E(e, !1, n), a = e.outside ? 0 : D(e, !1, n), o = (e.midDeg - 90) * Math.PI / 180, s = Math.cos(o) * a, c = Math.sin(o) * a;
								return /* @__PURE__ */ m("g", {
									className: "kc-pie-slice",
									opacity: P(i),
									style: { transform: a ? `translate(${P(s)}px, ${P(c)}px)` : void 0 },
									children: /* @__PURE__ */ m(Z, { nodes: e.labelNodes })
								}, `lbl-${e.key}`);
							}), t.chromeLabelNodes.length > 0 ? /* @__PURE__ */ m("g", {
								opacity: P(i),
								children: /* @__PURE__ */ m(Z, { nodes: t.chromeLabelNodes })
							}) : null]
						})
					]
				}, t.pi);
			}),
			f.unitBoxNode ? /* @__PURE__ */ m(Z, { nodes: [f.unitBoxNode] }) : null,
			f.legend ? /* @__PURE__ */ h("g", {
				className: "kc-legend",
				children: [f.legend.frameNode ? /* @__PURE__ */ m(Z, { nodes: [f.legend.frameNode] }) : null, f.legend.items.map((e) => {
					let t = d.interactiveLegend && e.index < f.legendFills.length, n = b !== null && b !== e.index;
					return /* @__PURE__ */ h("g", {
						className: t ? "kc-legend-item" : void 0,
						opacity: n ? .42 : 1,
						onPointerEnter: t ? () => d.setHoveredSeries(e.index) : void 0,
						onPointerLeave: t ? () => d.setHoveredSeries(null) : void 0,
						children: [t ? /* @__PURE__ */ m("rect", {
							x: P(e.hitBox.x),
							y: P(e.hitBox.y),
							width: Math.max(0, P(e.hitBox.width)),
							height: Math.max(0, P(e.hitBox.height)),
							fill: "transparent"
						}) : null, /* @__PURE__ */ m(Z, { nodes: e.nodes })]
					}, e.index);
				})]
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function Ii(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 850,
		stagger: 70,
		dataKey: l(() => JSON.stringify({
			a: t.axes,
			s: t.series,
			p: t.panels
		}), [t])
	}), f = l(() => Mn(r || i ? {
		...t,
		theme: {
			...C(t.theme),
			...r ? { mathRenderer: r } : {},
			...i ? { axisTitleRenderer: i } : {}
		}
	} : t, new z(u), !1), [
		t,
		u,
		r,
		i
	]), g = d.motion.stagger ?? 70, _ = fi(l(() => f.allSeries.map((e) => ({
		key: e.key,
		to: [1],
		from: [0],
		enter: [0],
		exit: [0],
		delay: e.pi * 80 + e.si * g,
		data: e
	})), [f, g]), d.motion), v = l(() => new Map(f.allSeries.map((e, t) => [e.key, t])), [f.allSeries]), y = l(() => f.allSeries.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.panelBadge || e.label,
		label: e.panelBadge ? `${e.panelBadge} · ${e.label}` : e.label,
		series: e.label,
		seriesIndex: e.si,
		categoryIndex: e.pi,
		value: e.points[0]?.value ?? null,
		formatted: e.points.map((e) => `${e.axisLabel} ${W(e.value)}`).join(", ")
	})), [f.allSeries]), b = d.active === null ? null : f.allSeries[d.active] ?? null, x = d.interactiveLegend ? d.hoveredSeries : null, S = null;
	if (b) {
		let e = b.points.reduce((e, t) => t.y < e.y ? t : e, b.points[0]);
		S = {
			x: e ? e.x : b.cx,
			y: e ? e.y : b.cy,
			subtitle: b.panelBadge || void 0,
			title: b.richLabel,
			rows: b.points.map((e) => ({
				label: e.axisLabel,
				labelVoice: "gothic",
				value: W(e.value),
				lineStyle: b.lineStyle,
				strong: !0
			}))
		};
	}
	let w = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "방사축·극좌표 그래프", T = e.description ?? `방사축 그래프. ${f.panels.length}개 패널, ${f.axes.length}개 축(${f.axes.join(", ")}).`, E = /* @__PURE__ */ new Map();
	for (let e of _.items) {
		let t = E.get(e.data.pi) ?? [];
		t.push(e), E.set(e.data.pi, t);
	}
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: w,
		ariaLabel: e.ariaLabel,
		description: T,
		events: y,
		tip: S,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			f.panels.map((t) => {
				let n = E.get(t.pi) ?? [];
				return /* @__PURE__ */ h("g", {
					className: "kc-polar-panel",
					children: [/* @__PURE__ */ m(Z, { nodes: t.frameNodes }), n.map((t) => {
						let n = t.data, r = Math.max(0, t.v[0] ?? 1);
						if (r <= .01) return null;
						let i = t.exiting ? void 0 : v.get(t.key), a = i !== void 0 && d.active === i, o = x !== null && n.si === x, s = t.exiting ? .35 : x === null ? b !== null && b.pi === n.pi ? a ? 1 : .32 : 1 : o ? 1 : .25, c = `translate(${P(n.cx)}, ${P(n.cy)}) scale(${P(r)}) translate(${P(-n.cx)}, ${P(-n.cy)})`, l = a || o ? f.theme.stroke.dataLine + .9 : f.theme.stroke.dataLine;
						return /* @__PURE__ */ h("g", {
							className: "kc-mark",
							opacity: P(s),
							transform: c,
							pointerEvents: t.exiting ? "none" : void 0,
							onPointerEnter: i === void 0 ? void 0 : (e) => d.setActive(i, e.pointerType === "touch" ? "touch" : "pointer"),
							onClick: i === void 0 ? void 0 : () => d.click(i),
							style: { cursor: e.onClick && i !== void 0 ? "pointer" : void 0 },
							children: [n.shape === "circle" ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("circle", {
								cx: P(n.cx),
								cy: P(n.cy),
								r: P(n.circleR),
								fill: "none",
								stroke: "transparent",
								strokeWidth: 12
							}), /* @__PURE__ */ m("circle", {
								cx: P(n.cx),
								cy: P(n.cy),
								r: P(n.circleR),
								fill: n.fill,
								fillOpacity: n.fill === "none" ? void 0 : n.fillOpacity,
								stroke: f.theme.ink,
								strokeWidth: l,
								strokeDasharray: n.dashArray
							})] }) : n.pathD ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("path", {
								d: n.pathD,
								fill: "none",
								stroke: "transparent",
								strokeWidth: 12
							}), /* @__PURE__ */ m("path", {
								d: n.pathD,
								fill: n.fill,
								fillOpacity: n.fill === "none" ? void 0 : n.fillOpacity,
								stroke: f.theme.ink,
								strokeWidth: l,
								strokeDasharray: n.dashArray,
								strokeLinejoin: "round"
							})] }) : null, n.markerNodes.length > 0 ? /* @__PURE__ */ m(Z, { nodes: n.markerNodes }) : null]
						}, t.key);
					})]
				}, t.pi);
			}),
			f.legend ? /* @__PURE__ */ h("g", {
				className: "kc-legend",
				children: [f.legend.frameNode ? /* @__PURE__ */ m(Z, { nodes: [f.legend.frameNode] }) : null, f.legend.items.map((e) => {
					let t = d.interactiveLegend, n = x !== null && x !== e.index;
					return /* @__PURE__ */ h("g", {
						className: t ? "kc-legend-item" : void 0,
						opacity: n ? .42 : 1,
						onPointerEnter: t ? () => d.setHoveredSeries(e.index) : void 0,
						onPointerLeave: t ? () => d.setHoveredSeries(null) : void 0,
						children: [/* @__PURE__ */ m("rect", {
							x: P(e.hitBox.x),
							y: P(e.hitBox.y),
							width: Math.max(0, P(e.hitBox.width)),
							height: Math.max(0, P(e.hitBox.height)),
							fill: "transparent"
						}), /* @__PURE__ */ m(Z, { nodes: e.nodes })]
					}, e.index);
				})]
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function Li(e) {
	return JSON.stringify({
		l: e.layout ?? "pyramid",
		r: e.rows,
		p: e.panels,
		m: e.maxValue
	});
}
function Ri(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function zi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 750,
		stagger: 35,
		dataKey: l(() => Li(t), [t])
	}), f = l(() => Rn(Ri(t, {
		mathRenderer: r,
		axisTitleRenderer: i
	}), new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 35, g = fi(l(() => f.bars.map((e) => ({
		key: e.key,
		to: [
			e.y,
			e.height,
			e.origin,
			e.tip
		],
		from: [
			e.y,
			e.height,
			e.origin,
			e.origin
		],
		enter: [
			e.y,
			e.height,
			e.origin,
			e.origin
		],
		exit: [
			e.y,
			e.height,
			e.origin,
			e.origin
		],
		delay: e.ri * p + e.pi * 80,
		data: e
	})), [f, p]), d.motion), _ = l(() => new Map(f.bars.map((e, t) => [e.key, t])), [f.bars]), v = l(() => f.bars.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.rowLabel,
		label: e.panelTitle ? `${e.panelTitle} · ${e.rowLabel}` : e.rowLabel,
		series: e.sideLabel,
		seriesIndex: e.side < 0 ? 0 : 1,
		categoryIndex: e.ri,
		value: e.value,
		formatted: e.formatted
	})), [f]), y = d.active === null ? null : f.bars[d.active] ?? null, b = null;
	if (y) {
		let e = f.panels.length > 1 && y.panelRichTitle ? y.panelRichTitle : void 0, t = e && /^\([가-힣A-Za-z0-9]+\)$/.test(e.trim()) ? "serif" : "gothic", n = f.categorical ? f.theme.defaultVoice : "gothic";
		b = {
			x: y.tip,
			y: y.y + y.height / 2,
			subtitle: e,
			subtitleVoice: t,
			title: y.rowRichLabel,
			titleVoice: f.theme.defaultVoice,
			rows: [{
				label: y.leftRichLabel,
				labelVoice: n,
				value: y.leftFormatted,
				fill: y.leftFill,
				strong: y.side < 0
			}, {
				label: y.rightRichLabel,
				labelVoice: n,
				value: y.rightFormatted,
				fill: y.rightFill,
				strong: y.side > 0
			}]
		};
	}
	let x = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "피라미드 막대 차트", S = e.description ?? `좌우 대칭 막대 차트. ${f.panels.length}개 패널, ${f.bars.length}개 막대. ${f.bars.slice(0, 8).map((e) => `${e.rowLabel} ${e.sideLabel} ${e.formatted}`).join(", ")}`, C = /* @__PURE__ */ new Map();
	for (let e of g.items) {
		let t = e.data.pi, n = C.get(t) ?? [];
		n.push(e), C.set(t, n);
	}
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: x,
		ariaLabel: e.ariaLabel,
		description: S,
		events: v,
		tip: b,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			f.panels.map((t) => {
				let n = C.get(t.pi) ?? [];
				return /* @__PURE__ */ h("g", {
					className: t.className,
					children: [
						/* @__PURE__ */ m(Z, { nodes: t.underlayNodes }),
						t.rowLabelNodes.map((e, t) => e ? /* @__PURE__ */ m(Z, { nodes: [e] }, `rl-${t}`) : null),
						n.map((t) => {
							let n = t.data, [r, i, a, o] = t.v, s = t.exiting ? void 0 : _.get(t.key), c = Math.abs(o - a), l = Math.min(a, o), u = s !== void 0 && d.active === s, v = y !== null && y.pi === n.pi && y.ri === n.ri, b = t.exiting ? .4 : y === null || v ? 1 : .38, x = t.exiting ? 0 : g.fade(n.ri * p + 260, 260), S = null;
							if (n.labelNodes.length > 0 && x > .001) {
								let e = o - n.tip, t = Math.abs(e) > .05 ? `translate(${P(e)}, 0)` : void 0;
								S = /* @__PURE__ */ m("g", {
									opacity: P(x),
									transform: t,
									style: { pointerEvents: "none" },
									children: /* @__PURE__ */ m(Z, { nodes: n.labelNodes })
								});
							}
							return /* @__PURE__ */ h("g", {
								className: "kc-mark",
								opacity: b,
								pointerEvents: t.exiting ? "none" : void 0,
								onPointerEnter: s === void 0 ? void 0 : (e) => d.setActive(s, e.pointerType === "touch" ? "touch" : "pointer"),
								onClick: s === void 0 ? void 0 : () => d.click(s),
								style: { cursor: e.onClick && s !== void 0 ? "pointer" : void 0 },
								children: [
									t.exiting ? null : /* @__PURE__ */ m("rect", {
										x: P(n.hitBox.x),
										y: P(n.hitBox.y),
										width: Math.max(0, P(n.hitBox.width)),
										height: Math.max(0, P(n.hitBox.height)),
										fill: "transparent"
									}),
									c > 0 ? /* @__PURE__ */ m("rect", {
										x: P(l),
										y: P(r),
										width: P(c),
										height: P(i),
										fill: n.fill,
										stroke: n.stroke,
										strokeWidth: u ? Math.max(n.strokeWidth + .6, 1.35) : n.strokeWidth
									}) : null,
									u && d.via === "keyboard" && c > 0 ? /* @__PURE__ */ m("rect", {
										x: P(l - 2),
										y: P(r - 2),
										width: P(c + 4),
										height: P(i + 4),
										fill: "none",
										stroke: f.theme.ink,
										strokeWidth: 1.8,
										style: { pointerEvents: "none" }
									}) : null,
									S
								]
							}, t.key);
						}),
						/* @__PURE__ */ m(Z, { nodes: t.overlayNodes })
					]
				}, t.pi);
			}),
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function Bi(e) {
	return JSON.stringify({
		s: e.series.map((e) => [
			e.label,
			e.connect,
			e.closed,
			e.points.map((e) => [
				e.x,
				e.y,
				e.size,
				e.label
			])
		]),
		xd: e.xAxis?.domain,
		yd: e.yAxis?.domain
	});
}
function Vi(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function Hi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 820,
		stagger: 45,
		dataKey: l(() => Bi(t), [t])
	}), f = l(() => Jn(Vi(t, {
		mathRenderer: r,
		axisTitleRenderer: i
	}), new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = d.motion.stagger ?? 45, g = fi(l(() => {
		let e = [], t = Math.max(1, f.interactivePoints.length), n = Math.min(p, Math.max(8, 360 / t));
		return f.series.forEach((t) => {
			t.trajectory && e.push({
				key: `path:${t.key}`,
				to: [1],
				from: [0],
				enter: [0],
				exit: [0],
				delay: t.si * 120,
				data: {
					kind: "path",
					series: t
				}
			}), t.interactive || e.push({
				key: `cloud:${t.key}`,
				to: [1],
				from: [0],
				enter: [0],
				exit: [0],
				delay: t.si * 60,
				data: {
					kind: "cloud",
					series: t
				}
			});
		}), f.interactivePoints.forEach((t, r) => {
			e.push({
				key: t.key,
				to: [
					t.px,
					t.py,
					1
				],
				from: [
					t.px,
					t.py,
					0
				],
				enter: [
					t.px,
					t.py,
					0
				],
				exit: [
					t.px,
					t.py,
					0
				],
				delay: r * n,
				data: {
					kind: "point",
					point: t
				}
			});
		}), e;
	}, [f, p]), d.motion), _ = l(() => new Map(f.interactivePoints.map((e, t) => [e.key, t])), [f.interactivePoints]), v = l(() => f.interactivePoints.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.formattedX,
		label: e.label,
		series: e.seriesLabel || void 0,
		seriesIndex: e.si,
		categoryIndex: e.pi,
		value: e.dataY,
		formatted: `(${e.formattedX}, ${e.formattedY})${e.formattedSize ? ` · ${e.formattedSize}` : ""}`
	})), [f.interactivePoints]), y = d.active === null ? null : f.interactivePoints[d.active] ?? null, b = d.interactiveLegend ? d.hoveredSeries : null, x = f.series.filter((e) => e.label).length > 1, S = l(() => f.series.filter((e) => e.label).map((e) => e.si), [f.series]), C = b === null ? null : S[b] ?? b, w = null;
	if (y) {
		let e = [{
			label: f.xAxisTitle,
			labelVoice: t.xAxis?.labelVoice ?? "gothic",
			value: y.richX,
			marker: y.shape,
			strong: !0
		}, {
			label: f.yAxisTitle,
			labelVoice: t.yAxis?.labelVoice ?? "gothic",
			value: y.richY,
			strong: !0
		}];
		y.formattedSize !== void 0 && e.push({
			label: f.sizeTitle,
			labelVoice: "gothic",
			value: y.formattedSize,
			strong: !1
		}), w = {
			x: y.px,
			y: y.py - y.radius,
			subtitle: x && y.seriesRichLabel ? y.seriesRichLabel : void 0,
			subtitleVoice: t.legend?.voice ?? "gothic",
			title: y.richLabel,
			titleVoice: y.labelVoice,
			rows: e
		};
	}
	let T = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "산점도", E = e.description ?? `산점도. 점 ${f.interactivePoints.length}개. ${f.interactivePoints.slice(0, 6).map((e) => `${e.label} (${e.formattedX}, ${e.formattedY})`).join(", ")}`, D = (e, t, n) => n ? .35 : C === null ? d.active === null || t !== void 0 && d.active === t ? 1 : .34 : e === C ? 1 : .25;
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: T,
		ariaLabel: e.ariaLabel,
		description: E,
		events: v,
		tip: w,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			y ? /* @__PURE__ */ h("g", {
				className: "kc-scatter-crosshair",
				style: { pointerEvents: "none" },
				children: [/* @__PURE__ */ m("line", {
					x1: F(f.yAxisX),
					y1: F(y.py),
					x2: F(y.px),
					y2: F(y.py),
					stroke: f.theme.inkMuted,
					strokeWidth: .8,
					strokeDasharray: "3 2.5",
					opacity: .75
				}), /* @__PURE__ */ m("line", {
					x1: F(y.px),
					y1: F(y.py),
					x2: F(y.px),
					y2: F(f.xAxisY),
					stroke: f.theme.inkMuted,
					strokeWidth: .8,
					strokeDasharray: "3 2.5",
					opacity: .75
				})]
			}) : null,
			f.series.some((e) => e.trajectory) ? /* @__PURE__ */ m("g", {
				className: "kc-paths",
				children: g.items.map((e) => {
					if (e.data.kind !== "path") return null;
					let t = e.data.series;
					if (!t.trajectory) return null;
					let n = Math.max(0, Math.min(1, e.v[0] ?? 1)), r = t.trajectory.totalLength * n, i = e.exiting ? .35 : C === null || t.si === C ? 1 : .25, a = C === t.si ? t.strokeWidth + .6 : t.strokeWidth;
					return /* @__PURE__ */ m("g", {
						className: "kc-mark",
						opacity: P(i),
						children: t.trajectory.pieces.map((e, i) => {
							let o = Math.max(0, Math.min(e.length, r - e.startOffset));
							if (o <= .01 && n < .999) return null;
							let s = n >= .999 ? t.dashArray : Kt(t.dashArray, o, e.length), c = e.hasEndArrow && !!t.arrowId && (n >= .999 || o >= e.length - .5);
							return /* @__PURE__ */ m("path", {
								d: e.d,
								fill: "none",
								stroke: t.strokeColor,
								strokeWidth: a,
								strokeDasharray: s,
								markerEnd: c ? `url(#${t.arrowId})` : void 0
							}, i);
						})
					}, e.key);
				})
			}) : null,
			f.series.some((e) => !e.interactive) ? /* @__PURE__ */ m("g", {
				className: "kc-point-clouds",
				style: { pointerEvents: "none" },
				children: g.items.map((e) => {
					if (e.data.kind !== "cloud") return null;
					let t = e.data.series, n = Math.max(0, Math.min(1, e.v[0] ?? 1)), r = Math.round(t.points.length * n), i = C === null || t.si === C ? 1 : .28;
					return /* @__PURE__ */ m("g", {
						className: "kc-mark",
						opacity: P(i),
						children: t.points.slice(0, r).map((e) => e.markerNode ? Gr(e.markerNode, e.key) : null)
					}, e.key);
				})
			}) : null,
			/* @__PURE__ */ m("g", {
				className: "kc-points",
				children: g.items.map((t) => {
					if (t.data.kind !== "point") return null;
					let n = t.data.point, [r, i, a] = t.v, o = Math.max(0, a);
					if (o <= .01) return null;
					let s = t.exiting ? void 0 : _.get(t.key), c = s !== void 0 && d.active === s, l = c ? n.size === void 0 ? 1.32 : 1.12 : 1, u = o * l, p = D(n.si, s, t.exiting), g = r - n.px, v = i - n.py, y = Math.abs(u - 1) > .005 || Math.abs(g) > .05 || Math.abs(v) > .05 ? `translate(${P(r)}, ${P(i)}) scale(${P(u)}) translate(${P(-n.px)}, ${P(-n.py)})` : void 0;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(p),
						pointerEvents: t.exiting ? "none" : void 0,
						onPointerEnter: s === void 0 ? void 0 : (e) => d.setActive(s, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: s === void 0 ? void 0 : () => d.click(s),
						style: { cursor: e.onClick && s !== void 0 ? "pointer" : void 0 },
						children: [
							t.exiting ? null : /* @__PURE__ */ m("circle", {
								cx: P(r),
								cy: P(i),
								r: Math.max(10, n.radius + 4),
								fill: "transparent"
							}),
							/* @__PURE__ */ m("g", {
								transform: y,
								children: n.markerNode ? Gr(n.markerNode, "mk") : null
							}),
							c ? /* @__PURE__ */ m("circle", {
								cx: P(r),
								cy: P(i),
								r: P(n.radius * l + (d.via === "keyboard" ? 4.5 : 3)),
								fill: "none",
								stroke: f.theme.ink,
								strokeWidth: d.via === "keyboard" ? 1.8 : 1.1,
								opacity: d.via === "keyboard" ? 1 : .7,
								style: { pointerEvents: "none" }
							}) : null
						]
					}, t.key);
				})
			}),
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			/* @__PURE__ */ m("g", {
				className: "kc-point-labels",
				style: { pointerEvents: "none" },
				children: f.interactivePoints.map((e, t) => {
					if (e.labelNodes.length === 0) return null;
					let n = g.get(e.key), r = n ? Math.max(0, n[2]) : 1, i = Math.min(1, r * 1.4);
					if (i <= .01) return null;
					let a = i * D(e.si, t, !1);
					return /* @__PURE__ */ m("g", {
						className: "kc-mark",
						opacity: P(a),
						children: /* @__PURE__ */ m(Z, { nodes: e.labelNodes })
					}, `lbl-${e.key}`);
				})
			}),
			f.sizeLegendNode ? /* @__PURE__ */ m(Z, { nodes: [f.sizeLegendNode] }) : null,
			f.legend ? /* @__PURE__ */ h("g", {
				className: "kc-legend",
				children: [f.legend.frameNode ? /* @__PURE__ */ m(Z, { nodes: [f.legend.frameNode] }) : null, f.legend.items.map((e) => {
					let t = d.interactiveLegend && e.index < S.length, n = b !== null && b !== e.index;
					return /* @__PURE__ */ h("g", {
						className: t ? "kc-legend-item" : void 0,
						opacity: n ? .42 : 1,
						onPointerEnter: t ? () => d.setHoveredSeries(e.index) : void 0,
						onPointerLeave: t ? () => d.setHoveredSeries(null) : void 0,
						children: [t ? /* @__PURE__ */ m("rect", {
							x: P(e.hitBox.x),
							y: P(e.hitBox.y),
							width: Math.max(0, P(e.hitBox.width)),
							height: Math.max(0, P(e.hitBox.height)),
							fill: "transparent"
						}) : null, /* @__PURE__ */ m(Z, { nodes: e.nodes })]
					}, e.index);
				})]
			}) : null,
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function Ui(e, t) {
	if (!t.mathRenderer && !t.axisTitleRenderer) return e;
	let n = {
		...C(e.theme),
		...t.mathRenderer ? { mathRenderer: t.mathRenderer } : {},
		...t.axisTitleRenderer ? { axisTitleRenderer: t.axisTitleRenderer } : {}
	};
	return {
		...e,
		theme: n
	};
}
function Wi(e) {
	let t = [], n = [];
	for (let r of e.children) if (N(r) && r.tag === "defs") for (let e of r.children) N(e) && t.push(e);
	else n.push(r);
	return {
		defs: t,
		body: n
	};
}
function Gi(e) {
	return [
		"북풍(N)",
		"북동풍(NE)",
		"동풍(E)",
		"남동풍(SE)",
		"남풍(S)",
		"남서풍(SW)",
		"서풍(W)",
		"북서풍(NW)"
	][Math.round((e % 360 + 360) % 360 / 45) % 8];
}
function Ki(e) {
	let t = e.match(/-?d*.?d+/g)?.map(Number) ?? [];
	if (t.length < 4) return 100;
	let n = 0;
	for (let e = 2; e < t.length - 1; e += 2) n += Math.hypot(t[e] - t[e - 2], t[e + 1] - t[e - 1]);
	return Math.max(10, n);
}
function qi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 720,
		stagger: 90,
		dataKey: l(() => JSON.stringify(t.observations), [t.observations])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = Ui(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = sr(e, new z(u), !1), a = Wi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = fi(l(() => t.observations.map((e, t) => ({
		key: `wb-${t}-${e.time}`,
		to: [1],
		from: [0],
		delay: t * (d.motion.stagger ?? 90),
		data: t
	})), [t.observations, d.motion.stagger]), d.motion), b = t.speedUnit ?? "m/s", x = l(() => t.observations.map((e, t) => ({
		index: t,
		key: `wb-${t}`,
		category: e.time,
		label: e.time,
		value: e.speed,
		formatted: `${Gi(e.directionDeg)} ${W(e.speed)} ${b}`
	})), [t.observations, b]), S = l(() => {
		let e = [];
		for (let t of v) if (N(t) && t.attrs.class === "kc-wind-card") {
			let n = t.children.find((e) => N(e) && e.tag === "rect");
			e.push({
				x: Number(n?.attrs.x ?? 0),
				y: Number(n?.attrs.y ?? 0),
				w: Number(n?.attrs.width ?? 100),
				h: Number(n?.attrs.height ?? 90)
			});
		}
		return e;
	}, [v]), w = d.active === null ? null : t.observations[d.active] ?? null, T = null;
	if (w && d.active !== null) {
		let e = S[d.active] ?? {
			x: f / 2,
			y: p / 2,
			w: 0
		}, t = Math.round((w.cloudCover ?? 1) * 100);
		T = {
			x: e.x + e.w / 2,
			y: e.y,
			title: w.time,
			titleVoice: "gothic",
			rows: [
				{
					label: "풍향",
					labelVoice: "gothic",
					value: `${Gi(w.directionDeg)} (${Math.round(w.directionDeg)}°)`,
					strong: !0
				},
				{
					label: "풍속",
					labelVoice: "gothic",
					value: `${W(w.speed)} ${b}`,
					strong: !0
				},
				{
					label: "운량",
					labelVoice: "gothic",
					value: `${t}%`,
					strong: !1
				}
			]
		};
	}
	let E = 0;
	return /* @__PURE__ */ m(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "풍향·풍속 관측",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `풍향·풍속 관측 카드 ${t.observations.length}개.`,
		events: x,
		tip: T,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: v.map((n, r) => {
			if (N(n) && n.attrs.class === "kc-wind-card") {
				let i = E++, a = t.observations[i], o = Math.max(0, y.get(`wb-${i}-${a?.time ?? ""}`)?.[0] ?? 1), s = S[i] ?? {
					x: 0,
					y: 0,
					w: 100,
					h: 90
				}, c = s.x + s.w / 2, l = s.y + s.h / 2, u = d.active === i, f = d.active !== null && !u ? .36 : 1, p = .88 + .12 * o, _ = p < .999 ? `translate(${P(c)}, ${P(l)}) scale(${P(p)}) translate(${P(-c)}, ${P(-l)})` : void 0;
				return /* @__PURE__ */ h("g", {
					className: "kc-mark",
					opacity: P(f * o),
					transform: _,
					onPointerEnter: (e) => d.setActive(i, e.pointerType === "touch" ? "touch" : "pointer"),
					onClick: () => d.click(i),
					style: { cursor: e.onClick ? "pointer" : "default" },
					children: [Gr(n, "card"), u ? /* @__PURE__ */ m("rect", {
						x: P(s.x - 1.5),
						y: P(s.y - 1.5),
						width: P(s.w + 3),
						height: P(s.h + 3),
						fill: "none",
						stroke: g.ink,
						strokeWidth: 1.8,
						style: { pointerEvents: "none" }
					}) : null]
				}, r);
			}
			return Gr(n, r);
		})
	});
}
function Ji(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 760,
		stagger: 55,
		dataKey: l(() => JSON.stringify({
			d: t.domain,
			s: t.strips
		}), [t.domain, t.strips])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = Ui(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = Xn(e, new z(u), !1), a = Wi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = l(() => {
		let e = [], n = 0;
		for (let r of v) if (N(r) && r.attrs.class === "kc-spectrum-strip") {
			let i = t.strips[n], a = r.children.find((e) => N(e) && e.tag === "rect"), o = Number(a?.attrs.x ?? 0), s = Number(a?.attrs.y ?? 0), c = Number(a?.attrs.width ?? 200), l = Number(a?.attrs.height ?? 26), u = D(t.domain, [o, o + c]);
			i && i.lines.forEach((t, r) => {
				e.push({
					key: `sp-${n}-${r}`,
					si: n,
					li: r,
					stripLabel: i.label ?? (i.kind === "emission" ? "방출 스펙트럼" : "흡수 스펙트럼"),
					kind: i.kind,
					value: t.value,
					label: t.badge ?? t.label ?? `${W(t.value)}`,
					x: u(t.value),
					y: s,
					h: l
				});
			}), n++;
		}
		return e;
	}, [v, t]), b = fi(l(() => y.map((e, t) => ({
		key: e.key,
		to: [1],
		from: [0],
		delay: t * (d.motion.stagger ?? 55),
		data: t
	})), [y, d.motion.stagger]), d.motion), x = t.axisLabel?.includes("nm") ? "nm" : "", S = l(() => y.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.stripLabel,
		label: J(e.label),
		series: e.stripLabel,
		value: e.value,
		formatted: `${W(e.value)}${x ? ` ${x}` : ""}`
	})), [y, x]), w = d.active === null ? null : y[d.active] ?? null, T = null;
	return w && (T = {
		x: w.x,
		y: w.y,
		subtitle: w.stripLabel,
		subtitleVoice: "gothic",
		title: w.label,
		rows: [{
			label: "파장",
			labelVoice: "gothic",
			value: `${W(w.value)}${x ? ` ${x}` : ""}`,
			strong: !0
		}, {
			label: "종류",
			labelVoice: "gothic",
			value: w.kind === "emission" ? "방출선" : "흡수선",
			strong: !1
		}]
	}), /* @__PURE__ */ h(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "스펙트럼선",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `스펙트럼 띠 ${t.strips.length}개, 선 ${y.length}개.`,
		events: S,
		tip: T,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: [/* @__PURE__ */ m("g", {
			opacity: P(b.fade(0, 260)),
			children: /* @__PURE__ */ m(Z, { nodes: v })
		}), y.map((t, n) => {
			let r = Math.max(0, b.get(t.key)?.[0] ?? 1), i = d.active === n;
			return /* @__PURE__ */ h("g", {
				className: "kc-mark",
				opacity: P(r),
				onPointerEnter: (e) => d.setActive(n, e.pointerType === "touch" ? "touch" : "pointer"),
				onClick: () => d.click(n),
				style: { cursor: e.onClick ? "pointer" : "default" },
				children: [/* @__PURE__ */ m("rect", {
					x: P(t.x - 8),
					y: P(t.y - 4),
					width: 16,
					height: P(t.h + 8),
					fill: "transparent"
				}), i ? /* @__PURE__ */ m("line", {
					x1: P(t.x),
					y1: P(t.y - 5),
					x2: P(t.x),
					y2: P(t.y + t.h + 5),
					stroke: g.ink,
					strokeWidth: 2.2,
					strokeDasharray: "2.5 2",
					style: { pointerEvents: "none" }
				}) : null]
			}, t.key);
		})]
	});
}
function Yi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 760,
		stagger: 60,
		dataKey: l(() => JSON.stringify({
			d: t.domain,
			b: t.bands
		}), [t.domain, t.bands])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = Ui(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = hn(e, new z(u), !1), a = Wi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = l(() => {
		let e = t.padding ?? 8, n = e + 12, r = f - e - 12, i = t.scale === "log" ? O(t.domain, [n, r]) : D(t.domain, [n, r]), a = v.find((e) => N(e) && e.attrs.class === "kc-number-line-axis")?.children.find((e) => N(e) && e.tag === "line"), o = Number(a?.attrs.y1 ?? p - 48);
		return t.bands.map((e, t) => {
			let n = i(e.from), r = i(e.to), a = e.row ?? 0, s = o - 14 - a * 34 - 24;
			return {
				i: t,
				key: `nl-${t}`,
				band: e,
				x: Math.min(n, r),
				y: s,
				w: Math.max(8, Math.abs(r - n)),
				h: 24
			};
		});
	}, [
		t,
		f,
		p,
		v
	]), b = fi(l(() => y.map((e) => ({
		key: e.key,
		to: [1],
		from: [0],
		delay: e.i * (d.motion.stagger ?? 60),
		data: e.i
	})), [y, d.motion.stagger]), d.motion), x = (e) => {
		if (t.scale === "log" && e > 0) {
			let t = Math.log10(e);
			if (Math.abs(t - Math.round(t)) < 1e-6) return `10^{${Math.round(t)}}`;
		}
		return W(e);
	}, S = l(() => y.map((e) => ({
		index: e.i,
		key: e.key,
		category: J(e.band.label),
		label: J(e.band.label),
		value: e.band.from,
		formatted: `${J(x(e.band.from))} ~ ${J(x(e.band.to))}`
	})), [y]), w = d.active === null ? null : y[d.active] ?? null, T = null;
	return w && (T = {
		x: w.x + w.w / 2,
		y: w.y,
		title: w.band.label,
		titleVoice: "gothic",
		rows: [{
			label: "구간",
			labelVoice: "gothic",
			value: `${x(w.band.from)} ~ ${x(w.band.to)}`,
			strong: !0
		}]
	}), /* @__PURE__ */ h(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "단일 수치축·구간 표지",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `구간 ${t.bands.length}개.`,
		events: S,
		tip: T,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: [/* @__PURE__ */ m("g", {
			opacity: P(b.fade(0, 280)),
			children: /* @__PURE__ */ m(Z, { nodes: v })
		}), y.map((t) => {
			let n = d.active === t.i;
			return /* @__PURE__ */ m("g", {
				className: "kc-mark",
				onPointerEnter: (e) => d.setActive(t.i, e.pointerType === "touch" ? "touch" : "pointer"),
				onClick: () => d.click(t.i),
				style: { cursor: e.onClick ? "pointer" : "default" },
				children: /* @__PURE__ */ m("rect", {
					x: P(t.x),
					y: P(t.y),
					width: P(t.w),
					height: P(t.h),
					fill: n ? "rgba(13,13,13,0.08)" : "transparent",
					stroke: n ? g.ink : "none",
					strokeWidth: 1.4
				})
			}, t.key);
		})]
	});
}
function Xi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 780,
		stagger: 70,
		dataKey: l(() => JSON.stringify({
			m: t.mode,
			a: t.axes,
			p: t.points
		}), [
			t.mode,
			t.axes,
			t.points
		])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = Ui(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = Qn(e, new z(u), !1), a = Wi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = l(() => {
		let e = (v.find((e) => N(e) && (e.attrs.class === "kc-cube-points" || e.attrs.class === "kc-ternary-points"))?.children ?? []).filter((e) => N(e) && e.tag === "circle");
		return t.points.map((t, n) => ({
			i: n,
			key: `ter-${n}`,
			pt: t,
			cx: Number(e[n]?.attrs.cx ?? f / 2),
			cy: Number(e[n]?.attrs.cy ?? p / 2),
			r: Number(e[n]?.attrs.r ?? 5)
		}));
	}, [
		v,
		t.points,
		f,
		p
	]), b = fi(l(() => y.map((e) => ({
		key: e.key,
		to: [1],
		from: [0],
		delay: e.i * (d.motion.stagger ?? 70),
		data: e.i
	})), [y, d.motion.stagger]), d.motion), x = l(() => t.points.map((e, n) => ({
		index: n,
		key: `ter-${n}`,
		category: J(e.label),
		label: J(e.label),
		value: e.coords[0],
		formatted: t.axes.map((t, n) => `${J(t)} ${W(e.coords[n])}`).join(", ")
	})), [t.points, t.axes]), S = d.active === null ? null : y[d.active] ?? null, w = null;
	return S && (w = {
		x: S.cx,
		y: S.cy - S.r - 2,
		title: S.pt.label,
		rows: t.axes.map((e, t) => ({
			label: e,
			labelVoice: "gothic",
			value: W(S.pt.coords[t]),
			strong: !0
		}))
	}), /* @__PURE__ */ m(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "입체 좌표·세 지표 비교",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `세 지표 비교 (${t.axes.join(", ")}), 점 ${t.points.length}개.`,
		events: x,
		tip: w,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: v.map((t, n) => {
			if (N(t) && (t.attrs.class === "kc-cube-points" || t.attrs.class === "kc-ternary-points")) {
				let r = t.children.filter(N), i = r.filter((e) => e.tag === "circle"), a = r.filter((e) => e.tag !== "circle");
				return /* @__PURE__ */ m("g", {
					className: String(t.attrs.class),
					children: y.map((t) => {
						let n = Math.max(0, b.get(t.key)?.[0] ?? 1);
						if (n <= .01) return null;
						let r = d.active === t.i, o = d.active !== null && !r ? .32 : 1, s = n * (r ? 1.28 : 1), c = `translate(${P(t.cx)}, ${P(t.cy)}) scale(${P(s)}) translate(${P(-t.cx)}, ${P(-t.cy)})`;
						return /* @__PURE__ */ h("g", {
							className: "kc-mark",
							opacity: P(o),
							onPointerEnter: (e) => d.setActive(t.i, e.pointerType === "touch" ? "touch" : "pointer"),
							onClick: () => d.click(t.i),
							style: { cursor: e.onClick ? "pointer" : "default" },
							children: [
								/* @__PURE__ */ m("circle", {
									cx: P(t.cx),
									cy: P(t.cy),
									r: 12,
									fill: "transparent"
								}),
								/* @__PURE__ */ m("g", {
									transform: c,
									children: i[t.i] ? Gr(i[t.i], "c") : null
								}),
								a[t.i] ? Gr(a[t.i], "l") : null,
								r ? /* @__PURE__ */ m("circle", {
									cx: P(t.cx),
									cy: P(t.cy),
									r: t.r * 1.45 + 3,
									fill: "none",
									stroke: g.ink,
									strokeWidth: 1.5,
									style: { pointerEvents: "none" }
								}) : null
							]
						}, t.key);
					})
				}, n);
			}
			return Gr(t, n);
		})
	});
}
function Zi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 920,
		stagger: 120,
		dataKey: l(() => JSON.stringify({
			c: t.curves,
			d: t.dimensions
		}), [t.curves, t.dimensions])
	}), { width: f, height: p, theme: g, defs: _, body: v } = l(() => {
		let e = Ui(t, {
			mathRenderer: r,
			axisTitleRenderer: i
		}), n = Bn(e, new z(u), !1), a = Wi(n.node);
		return {
			width: n.width,
			height: n.height,
			theme: C(e.theme),
			...a
		};
	}, [
		t,
		u,
		r,
		i
	]), y = fi(l(() => t.curves.map((e, t) => ({
		key: `rxn-${t}`,
		to: [1],
		from: [0],
		delay: t * (d.motion.stagger ?? 120),
		data: t
	})), [t.curves, d.motion.stagger]), d.motion), b = l(() => t.curves.map((e, n) => {
		let r = e.peakEnergy - e.reactantEnergy, i = e.productEnergy - e.reactantEnergy;
		return {
			index: n,
			key: `rxn-${n}`,
			category: e.label ?? `반응 경로 ${n + 1}`,
			label: J(e.label ?? `${t.reactantLabel} → ${t.productLabel}`),
			value: i,
			formatted: `Ea ${W(r)} · ΔH ${W(i)}`
		};
	}), [t]), x = d.active === null ? null : t.curves[d.active] ?? null, S = null;
	if (x) {
		let e = x.peakEnergy - x.reactantEnergy, n = x.productEnergy - x.reactantEnergy, r = n < 0 ? "발열 반응 (ΔH < 0)" : n > 0 ? "흡열 반응 (ΔH > 0)" : "등엔탈피";
		S = {
			x: f * .52,
			y: p * .25,
			subtitle: r,
			subtitleVoice: "gothic",
			title: x.label ?? `${t.reactantLabel} → ${t.productLabel}`,
			rows: [{
				label: "활성화 에너지 (E_a)",
				labelVoice: "gothic",
				value: W(e),
				strong: !0
			}, {
				label: "반응 엔탈피 (ΔH)",
				labelVoice: "gothic",
				value: `${n > 0 ? "+" : ""}${W(n)}`,
				strong: !0
			}]
		};
	}
	return /* @__PURE__ */ m(Xr, {
		c: d,
		width: f,
		height: p,
		theme: g,
		kind: t.title ?? "반응 경로·에너지 장벽",
		ariaLabel: e.ariaLabel,
		description: e.description ?? `반응 경로 ${t.curves.length}개 (${t.reactantLabel} → ${t.productLabel}).`,
		events: b,
		tip: S,
		renderTip: e.tooltip,
		defs: _,
		className: a,
		style: o,
		children: v.map((t, n) => {
			if (N(t) && t.attrs.class === "kc-reaction-curves") {
				let r = t.children.filter(N), i = 0;
				return /* @__PURE__ */ m("g", {
					className: "kc-reaction-curves",
					children: r.map((t, n) => {
						if (t.tag === "path") {
							let r = i++, a = String(t.attrs.d ?? ""), o = Ki(a), s = Math.max(0, Math.min(1, y.get(`rxn-${r}`)?.[0] ?? 1)), c = typeof t.attrs["stroke-dasharray"] == "string" ? t.attrs["stroke-dasharray"] : void 0, l = s >= .999 ? c : Kt(c, o * s, o), u = d.active === r, f = d.active !== null && !u ? .3 : 1, p = Number(t.attrs["stroke-width"] ?? g.stroke.dataLine);
							return /* @__PURE__ */ h("g", {
								className: "kc-mark",
								opacity: P(f),
								onPointerEnter: (e) => d.setActive(r, e.pointerType === "touch" ? "touch" : "pointer"),
								onClick: () => d.click(r),
								style: { cursor: e.onClick ? "pointer" : "default" },
								children: [/* @__PURE__ */ m("path", {
									d: a,
									fill: "none",
									stroke: "transparent",
									strokeWidth: 14
								}), /* @__PURE__ */ m("path", {
									d: a,
									fill: "none",
									stroke: String(t.attrs.stroke ?? g.ink),
									strokeWidth: u ? p + .9 : p,
									strokeDasharray: l,
									strokeLinecap: "round"
								})]
							}, n);
						}
						return /* @__PURE__ */ m("g", {
							opacity: P(y.fade(240, 260)),
							children: Gr(t, n)
						}, n);
					})
				}, n);
			}
			return N(t) && t.attrs.class === "kc-reaction-dimensions" ? /* @__PURE__ */ m("g", {
				opacity: P(y.fade(300, 260)),
				children: Gr(t, n)
			}, n) : Gr(t, n);
		})
	});
}
function Qi(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o } = e, c = s().replace(/[^a-zA-Z0-9_-]/g, ""), u = n ?? `kc-${c}`, d = Qr(e, {
		duration: 920,
		stagger: 40,
		dataKey: l(() => JSON.stringify({
			s: t.series,
			i: t.isopycnals
		}), [t])
	}), f = l(() => rr(r || i ? {
		...t,
		theme: {
			...C(t.theme),
			...r ? { mathRenderer: r } : {},
			...i ? { axisTitleRenderer: i } : {}
		}
	} : t, new z(u), !1), [
		t,
		u,
		r,
		i
	]), p = fi(l(() => {
		let e = [];
		f.series.forEach((t) => {
			t.pathD && e.push({
				key: t.key,
				to: [1],
				from: [0],
				enter: [0],
				exit: [0],
				delay: t.si * 120,
				data: {
					kind: "track",
					series: t
				}
			});
		});
		let t = Math.min(40, Math.max(8, 360 / Math.max(1, f.allPoints.length)));
		return f.allPoints.forEach((n, r) => {
			e.push({
				key: n.key,
				to: [1],
				from: [0],
				enter: [0],
				exit: [0],
				delay: r * t,
				data: {
					kind: "point",
					point: n
				}
			});
		}), e;
	}, [f]), d.motion), g = l(() => new Map(f.allPoints.map((e, t) => [e.key, t])), [f.allPoints]), _ = l(() => f.allPoints.map((e, t) => ({
		index: t,
		key: e.key,
		category: e.seriesLabel,
		label: e.label,
		series: e.seriesLabel,
		seriesIndex: e.si,
		categoryIndex: e.pi,
		value: e.sigmaT,
		formatted: `${W(e.salinity, 1)} psu · ${W(e.temp, 1)} ℃ · σt ${W(e.sigmaT, 2)}`
	})), [f.allPoints]), v = d.active === null ? null : f.allPoints[d.active] ?? null, y = null;
	if (v) {
		let e = 1e3 + v.sigmaT;
		y = {
			x: v.px,
			y: v.py - v.radius,
			subtitle: f.series.length > 1 ? v.seriesLabel : void 0,
			subtitleVoice: "gothic",
			title: v.richLabel,
			rows: [
				{
					label: "염분",
					labelVoice: "gothic",
					value: `${W(v.salinity, 1)} psu`,
					marker: v.shape,
					strong: !0
				},
				{
					label: "수온",
					labelVoice: "gothic",
					value: `${W(v.temp, 1)} ℃`,
					strong: !0
				},
				{
					label: "밀도 (σ_t)",
					labelVoice: "gothic",
					value: `${W(e, 2)} kg/m^3 (${W(v.sigmaT, 2)})`,
					strong: !1
				}
			]
		};
	}
	let b = f.spec.title ? f.spec.title.replace(/[〈〉]/g, "").trim() : "수온·염분도", x = e.description ?? `수온·염분도. 관측점 ${f.allPoints.length}개, 등밀도선 ${f.isopycnalPaths.length}개.`;
	return /* @__PURE__ */ h(Xr, {
		c: d,
		width: f.width,
		height: f.height,
		theme: f.theme,
		kind: b,
		ariaLabel: e.ariaLabel,
		description: x,
		events: _,
		tip: y,
		renderTip: e.tooltip,
		defs: f.defsNodes,
		className: a,
		style: o,
		children: [
			/* @__PURE__ */ m(Z, { nodes: f.headerNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.underlayNodes }),
			/* @__PURE__ */ m("g", {
				className: "kc-ts-isopycnals",
				clipPath: `url(#${f.clipId})`,
				opacity: P(p.fade(0, 320)),
				children: f.isopycnalPaths.map((e) => /* @__PURE__ */ m("path", {
					d: e.d,
					fill: "none",
					stroke: f.theme.ink,
					strokeWidth: .75,
					strokeDasharray: "3 2.2"
				}, e.sigma))
			}),
			/* @__PURE__ */ m("g", {
				opacity: P(p.fade(120, 260)),
				children: /* @__PURE__ */ m(Z, { nodes: f.isopycnalLabelNodes })
			}),
			v ? /* @__PURE__ */ h("g", {
				className: "kc-ts-crosshair",
				style: { pointerEvents: "none" },
				children: [/* @__PURE__ */ m("line", {
					x1: F(f.plot.x),
					y1: F(v.py),
					x2: F(v.px),
					y2: F(v.py),
					stroke: f.theme.inkMuted,
					strokeWidth: .8,
					strokeDasharray: "3 2.5",
					opacity: .75
				}), /* @__PURE__ */ m("line", {
					x1: F(v.px),
					y1: F(v.py),
					x2: F(v.px),
					y2: F(f.plot.y + f.plot.h),
					stroke: f.theme.inkMuted,
					strokeWidth: .8,
					strokeDasharray: "3 2.5",
					opacity: .75
				})]
			}) : null,
			/* @__PURE__ */ m("g", {
				className: "kc-ts-points",
				children: p.items.map((t) => {
					if (t.data.kind === "track") {
						let e = t.data.series;
						if (!e.pathD) return null;
						let n = Math.max(0, Math.min(1, t.v[0] ?? 1)), r = e.pathLength * n;
						if (r <= .01 && n < .999) return null;
						let i = n >= .999 ? e.dashArray : Kt(e.dashArray, r, e.pathLength), a = v !== null && v.si !== e.si ? .35 : 1;
						return /* @__PURE__ */ m("path", {
							className: "kc-mark",
							d: e.pathD,
							fill: "none",
							stroke: f.theme.ink,
							strokeWidth: 1.5,
							strokeDasharray: i,
							opacity: P(a)
						}, t.key);
					}
					let n = t.data.point, r = Math.max(0, t.v[0] ?? 1);
					if (r <= .01) return null;
					let i = t.exiting ? void 0 : g.get(t.key), a = i !== void 0 && d.active === i, o = t.exiting || v !== null && !a ? .35 : 1, s = r * (a ? 1.35 : 1), c = `translate(${P(n.px)}, ${P(n.py)}) scale(${P(s)}) translate(${P(-n.px)}, ${P(-n.py)})`;
					return /* @__PURE__ */ h("g", {
						className: "kc-mark",
						opacity: P(o),
						onPointerEnter: i === void 0 ? void 0 : (e) => d.setActive(i, e.pointerType === "touch" ? "touch" : "pointer"),
						onClick: i === void 0 ? void 0 : () => d.click(i),
						style: { cursor: e.onClick && i !== void 0 ? "pointer" : void 0 },
						children: [
							/* @__PURE__ */ m("circle", {
								cx: P(n.px),
								cy: P(n.py),
								r: 9,
								fill: "transparent"
							}),
							/* @__PURE__ */ m("g", {
								transform: c,
								children: n.markerNode ? Gr(n.markerNode, "mk") : null
							}),
							a ? /* @__PURE__ */ m("circle", {
								cx: P(n.px),
								cy: P(n.py),
								r: n.radius * 1.4 + 3,
								fill: "none",
								stroke: f.theme.ink,
								strokeWidth: 1.4,
								style: { pointerEvents: "none" }
							}) : null
						]
					}, t.key);
				})
			}),
			/* @__PURE__ */ m("g", {
				className: "kc-ts-labels",
				opacity: P(p.fade(220, 260)),
				style: { pointerEvents: "none" },
				children: f.allPoints.map((e) => e.labelNodes.length ? /* @__PURE__ */ m(Z, { nodes: e.labelNodes }, `l-${e.key}`) : null)
			}),
			/* @__PURE__ */ m(Z, { nodes: f.overlayNodes }),
			/* @__PURE__ */ m(Z, { nodes: f.footerNodes })
		]
	});
}
function $i(e) {
	return e.panels.some((e) => e.type !== "kice-table");
}
function ea(e, t) {
	switch (e.type) {
		case "kice-bar": return /* @__PURE__ */ m(hi, {
			spec: e,
			...t
		});
		case "kice-pyramid": return /* @__PURE__ */ m(zi, {
			spec: e,
			...t
		});
		case "kice-combo": return /* @__PURE__ */ m(vi, {
			spec: e,
			...t
		});
		case "kice-pie": return /* @__PURE__ */ m(Fi, {
			spec: e,
			...t
		});
		case "kice-line": return /* @__PURE__ */ m(ji, {
			spec: e,
			...t
		});
		case "kice-scatter": return /* @__PURE__ */ m(Hi, {
			spec: e,
			...t
		});
		case "kice-phase": return /* @__PURE__ */ m(Mi, {
			spec: e,
			...t
		});
		case "kice-energy-level": return /* @__PURE__ */ m(Oi, {
			spec: e,
			...t
		});
		case "kice-polar": return /* @__PURE__ */ m(Ii, {
			spec: e,
			...t
		});
		case "kice-ts-diagram": return /* @__PURE__ */ m(Qi, {
			spec: e,
			...t
		});
		case "kice-contour": return /* @__PURE__ */ m(yi, {
			spec: e,
			...t
		});
		case "kice-wind-barb": return /* @__PURE__ */ m(qi, {
			spec: e,
			...t
		});
		case "kice-spectrum": return /* @__PURE__ */ m(Ji, {
			spec: e,
			...t
		});
		case "kice-number-line": return /* @__PURE__ */ m(Yi, {
			spec: e,
			...t
		});
		case "kice-ternary": return /* @__PURE__ */ m(Xi, {
			spec: e,
			...t
		});
		case "kice-reaction-path": return /* @__PURE__ */ m(Zi, {
			spec: e,
			...t
		});
		case "kice-energy-band": return /* @__PURE__ */ m(Ci, {
			spec: e,
			...t
		});
		case "kice-area": return /* @__PURE__ */ m(wi, {
			spec: e,
			...t
		});
		case "kice-polarity-strip": return /* @__PURE__ */ m(Ti, {
			spec: e,
			...t
		});
		case "kice-treemap": return /* @__PURE__ */ m(Ei, {
			spec: e,
			...t
		});
		case "kice-elevation-zone": return /* @__PURE__ */ m(Di, {
			spec: e,
			...t
		});
		case "kice-table": return null;
	}
}
function ta(e) {
	let { spec: t, idPrefix: n, mathRenderer: r, axisTitleRenderer: i, className: a, style: o, ...c } = e, u = s().replace(/[^a-zA-Z0-9_-]/g, ""), d = n ?? `kc-${u}`, f = l(() => {
		let e = C(t.theme), n = t.padding ?? 10, a = t.gap ?? 20, o = Math.max(1, t.columns ?? t.panels.length), s = ze(t, e), c = t.panels.map((e, n) => {
			let a = r || i ? {
				...C(e.theme ?? t.theme),
				...r ? { mathRenderer: r } : {},
				...i ? { axisTitleRenderer: i } : {}
			} : e.theme ?? t.theme, o = {
				...e,
				theme: a,
				padding: e.padding ?? 8
			}, s = cr(o, new z(`${d}-m${n}`), !0);
			return {
				spec: o,
				width: s.width,
				height: s.height,
				idx: n
			};
		}), l = Math.ceil(c.length / o), u = Array(o).fill(0), f = Array(l).fill(0);
		c.forEach((e, t) => {
			let n = t % o, r = Math.floor(t / o);
			u[n] = Math.max(u[n], e.width), f[r] = Math.max(f[r], e.height);
		});
		let p = t.width ?? n * 2 + u.reduce((e, t) => e + t, 0) + a * Math.max(0, o - 1), m = f.reduce((e, t) => e + t, 0) + a * Math.max(0, l - 1), h = t.height ?? n * 2 + s.topTitleH + m + s.bottomFooterH, g = [], _ = n + s.topTitleH;
		for (let e = 0; e < l; e++) {
			let t = n;
			for (let n = 0; n < o; n++) {
				let r = c[e * o + n];
				if (r) {
					let e = t + (u[n] - r.width) / 2, i = _;
					g.push({
						...r,
						dx: e,
						dy: i
					});
				}
				t += u[n] + a;
			}
			_ += f[e] + a;
		}
		return {
			theme: e,
			totalW: p,
			totalH: h,
			placed: g,
			chromeNodes: Je({
				width: p,
				height: h,
				spec: t,
				theme: e,
				embedded: !1
			})
		};
	}, [
		t,
		d,
		r,
		i
	]);
	return /* @__PURE__ */ h("div", {
		className: `kc-root kc-panel${a ? ` ${a}` : ""}`,
		style: {
			position: "relative",
			display: "inline-block",
			width: f.totalW,
			maxWidth: "100%",
			aspectRatio: `${f.totalW} / ${f.totalH}`,
			background: f.theme.paper,
			...o
		},
		children: [/* @__PURE__ */ h("svg", {
			className: "kc-svg",
			xmlns: "http://www.w3.org/2000/svg",
			width: f.totalW,
			height: f.totalH,
			viewBox: `0 0 ${f.totalW} ${f.totalH}`,
			"aria-hidden": "true",
			style: {
				width: "100%",
				height: "100%",
				display: "block",
				pointerEvents: "none"
			},
			children: [/* @__PURE__ */ m(Z, { nodes: f.chromeNodes.header }), /* @__PURE__ */ m(Z, { nodes: f.chromeNodes.footer })]
		}), f.placed.map((e) => {
			let t = `${d}-p${e.idx}`, n = {
				position: "absolute",
				left: `${e.dx / f.totalW * 100}%`,
				top: `${e.dy / f.totalH * 100}%`,
				width: `${e.width / f.totalW * 100}%`,
				height: `${e.height / f.totalH * 100}%`
			}, a = {
				...c,
				idPrefix: t,
				mathRenderer: r,
				axisTitleRenderer: i,
				style: {
					width: "100%",
					height: "100%"
				}
			}, o = ea(e.spec, a);
			if (o) return /* @__PURE__ */ m("div", {
				style: n,
				children: o
			}, e.idx);
			let s = new z(t), l = cr(e.spec, s, !0), u = s.toElement()?.children ?? [];
			return /* @__PURE__ */ m("div", {
				style: n,
				children: /* @__PURE__ */ h("svg", {
					className: "kc-svg",
					xmlns: "http://www.w3.org/2000/svg",
					width: l.width,
					height: l.height,
					viewBox: `0 0 ${l.width} ${l.height}`,
					style: {
						width: "100%",
						height: "100%",
						display: "block"
					},
					children: [u.length > 0 ? /* @__PURE__ */ m("defs", { children: /* @__PURE__ */ m(Z, { nodes: u }) }) : null, /* @__PURE__ */ m(Z, { nodes: [l.node] })]
				})
			}, e.idx);
		})]
	});
}
function na({ spec: e, idPrefix: t, mathRenderer: n, axisTitleRenderer: r, className: i, style: a }) {
	let o = l(() => Sr(e, {
		idPrefix: t,
		mathRenderer: n,
		axisTitleRenderer: r
	}), [
		e,
		t,
		n,
		r
	]);
	return /* @__PURE__ */ m("div", {
		className: i,
		style: {
			display: "inline-block",
			lineHeight: 0,
			...a
		},
		dangerouslySetInnerHTML: { __html: o.svg }
	});
}
function ra(e) {
	let { spec: t, ...n } = e;
	switch (t.type) {
		case "kice-bar": return /* @__PURE__ */ m(hi, {
			spec: t,
			...n
		});
		case "kice-pyramid": return /* @__PURE__ */ m(zi, {
			spec: t,
			...n
		});
		case "kice-combo": return /* @__PURE__ */ m(vi, {
			spec: t,
			...n
		});
		case "kice-pie": return /* @__PURE__ */ m(Fi, {
			spec: t,
			...n
		});
		case "kice-line": return /* @__PURE__ */ m(ji, {
			spec: t,
			...n
		});
		case "kice-scatter": return /* @__PURE__ */ m(Hi, {
			spec: t,
			...n
		});
		case "kice-phase": return /* @__PURE__ */ m(Mi, {
			spec: t,
			...n
		});
		case "kice-energy-level": return /* @__PURE__ */ m(Oi, {
			spec: t,
			...n
		});
		case "kice-polar": return /* @__PURE__ */ m(Ii, {
			spec: t,
			...n
		});
		case "kice-ts-diagram": return /* @__PURE__ */ m(Qi, {
			spec: t,
			...n
		});
		case "kice-contour": return /* @__PURE__ */ m(yi, {
			spec: t,
			...n
		});
		case "kice-wind-barb": return /* @__PURE__ */ m(qi, {
			spec: t,
			...n
		});
		case "kice-spectrum": return /* @__PURE__ */ m(Ji, {
			spec: t,
			...n
		});
		case "kice-number-line": return /* @__PURE__ */ m(Yi, {
			spec: t,
			...n
		});
		case "kice-ternary": return /* @__PURE__ */ m(Xi, {
			spec: t,
			...n
		});
		case "kice-reaction-path": return /* @__PURE__ */ m(Zi, {
			spec: t,
			...n
		});
		case "kice-energy-band": return /* @__PURE__ */ m(Ci, {
			spec: t,
			...n
		});
		case "kice-area": return /* @__PURE__ */ m(wi, {
			spec: t,
			...n
		});
		case "kice-polarity-strip": return /* @__PURE__ */ m(Ti, {
			spec: t,
			...n
		});
		case "kice-treemap": return /* @__PURE__ */ m(Ei, {
			spec: t,
			...n
		});
		case "kice-elevation-zone": return /* @__PURE__ */ m(Di, {
			spec: t,
			...n
		});
		case "kice-panel": return $i(t) ? /* @__PURE__ */ m(ta, {
			spec: t,
			...n
		}) : /* @__PURE__ */ m(na, { ...e });
		case "kice-table": return /* @__PURE__ */ m(na, { ...e });
	}
}
// src/presets.ts
var ia = Object.freeze([
	{
		id: "all",
		label: "전체"
	},
	{
		id: "bar",
		label: "막대·복합"
	},
	{
		id: "pie",
		label: "원·도넛"
	},
	{
		id: "line",
		label: "선·파형·연직"
	},
	{
		id: "scatter",
		label: "산점도·경로"
	},
	{
		id: "science",
		label: "과학 특화"
	},
	{
		id: "diagram",
		label: "도해·분할"
	}
]), aa = Object.freeze([
	{
		id: "bar-stacked-crops",
		type: "kice-bar",
		family: "bar",
		name: "누적·비교 막대",
		summary: "가로/세로 그룹·누적·100% 구성비 막대 및 SVG 빗금 패턴",
		defaultWidth: 480,
		defaultHeight: 270,
		spec: {
			type: "kice-bar",
			width: 480,
			height: 270,
			orientation: "horizontal",
			layout: "stacked",
			title: "〈작물별 재배 면적〉",
			categories: [
				"경북",
				"전남",
				"경기"
			],
			series: [
				{
					label: "벼",
					values: [
						97,
						156,
						75
					],
					fill: "solid-mid"
				},
				{
					label: "A",
					values: [
						2,
						18,
						0
					],
					fill: "solid-dark"
				},
				{
					label: "B",
					values: [
						54,
						17,
						8
					],
					fill: "hatch-45"
				},
				{
					label: "C",
					values: [
						38,
						45,
						25
					],
					fill: "solid-white"
				}
			],
			xAxis: {
				domain: [0, 250],
				step: 50,
				grid: !0,
				unit: "(천 ha)"
			},
			legend: {
				position: "bottom",
				layout: "row"
			},
			leftNote: "(2020)",
			source: "(통계청)"
		}
	},
	{
		id: "combo-climate",
		type: "kice-combo",
		family: "bar",
		name: "막대·선 이중축 복합",
		summary: "강수량(막대)과 기온(꺾은선) 이중 Y축 기후 그래프",
		defaultWidth: 520,
		defaultHeight: 290,
		spec: {
			type: "kice-combo",
			width: 520,
			height: 290,
			title: "〈월별 기온 및 강수량〉",
			categories: [
				"1",
				"3",
				"5",
				"7",
				"9",
				"11"
			],
			bars: [{
				label: "강수량",
				axis: "y2",
				fill: "solid-light",
				values: [
					32,
					58,
					102,
					298,
					145,
					48
				]
			}],
			lines: [{
				label: "기온",
				axis: "y",
				marker: "circle",
				values: [
					-2.1,
					6.2,
					17.8,
					25.4,
					21.1,
					7.5
				]
			}],
			xAxis: { unit: "(월)" },
			yAxis: {
				domain: [-10, 30],
				step: 10,
				grid: !0,
				unit: "(℃)",
				label: "기온"
			},
			y2Axis: {
				domain: [0, 350],
				step: 50,
				unit: "(mm)",
				label: "강수량"
			},
			legend: {
				position: "top-right",
				layout: "column",
				framed: !0
			},
			source: "(기상청)"
		}
	},
	{
		id: "pyramid-population",
		type: "kice-pyramid",
		family: "bar",
		name: "좌우 대칭 피라미드",
		summary: "연령별 남·여 인구 피라미드 및 대칭 비교 막대",
		defaultWidth: 340,
		defaultHeight: 290,
		spec: {
			type: "kice-pyramid",
			width: 340,
			height: 290,
			title: "〈연령별 인구 구조〉",
			leftLabel: "남",
			rightLabel: "여",
			xUnit: "(%)",
			yUnit: "(세)",
			maxValue: 12,
			xStep: 4,
			rows: [
				{
					label: "0~14",
					yValue: 0,
					left: 6.2,
					right: 5.9
				},
				{
					label: "15~29",
					yValue: 15,
					left: 9.1,
					right: 8.6
				},
				{
					label: "30~44",
					yValue: 30,
					left: 10.4,
					right: 10
				},
				{
					label: "45~59",
					yValue: 45,
					left: 11.2,
					right: 11
				},
				{
					label: "60~74",
					yValue: 60,
					left: 8.5,
					right: 9.2
				},
				{
					label: "75+",
					yValue: 75,
					left: 3.4,
					right: 5.5
				}
			]
		}
	},
	{
		id: "pie-donut",
		type: "kice-pie",
		family: "pie",
		name: "원·도넛 구성비",
		summary: "단일/이중 링 원·도넛 그래프, 패턴 채움 및 다중 비교 도판",
		defaultWidth: 420,
		defaultHeight: 280,
		spec: {
			type: "kice-pie",
			width: 420,
			height: 280,
			title: "〈1차 에너지 소비 비중〉",
			innerRadiusRatio: .45,
			centerLabel: "에너지\n구성비",
			slices: [
				{
					label: "석유",
					value: 38,
					fill: "solid-mid",
					displayValue: "석유\n38%"
				},
				{
					label: "석탄",
					value: 26,
					fill: "hatch-45",
					displayValue: "석탄\n26%"
				},
				{
					label: "천연가스",
					value: 22,
					fill: "dots",
					displayValue: "천연가스\n22%"
				},
				{
					label: "기타",
					value: 14,
					fill: "solid-white",
					displayValue: "기타\n14%"
				}
			],
			source: "(통계청)"
		}
	},
	{
		id: "line-piecewise-motion",
		type: "kice-line",
		family: "line",
		name: "구간별 직선·운동 그래프",
		summary: "구간별 직선·충돌 S곡선·계단형·주기 파형·연직 분포선 통합 엔진",
		defaultWidth: 400,
		defaultHeight: 260,
		spec: {
			type: "kice-line",
			width: 400,
			height: 260,
			frame: "axes",
			caption: "(나)",
			series: [{
				label: "*x*",
				strokeWidth: 2.6,
				points: [
					[0, 0],
					[1.5, 1],
					[2.5, 1],
					[3.5, 0]
				]
			}],
			xAxis: {
				domain: [0, 3.9],
				ticks: [
					{
						value: .75,
						label: "*t*_1"
					},
					{
						value: 2,
						label: "*t*_2"
					},
					{
						value: 3,
						label: "*t*_3"
					}
				],
				showOrigin: !0,
				label: "*t*",
				tickDir: "none"
			},
			yAxis: {
				domain: [0, 1.35],
				ticks: [{
					value: 1,
					label: "*d*"
				}],
				label: "*x*",
				labelLayout: {
					orientation: "horizontal",
					align: "top"
				},
				tickDir: "none"
			},
			annotations: [
				{
					kind: "dropline",
					x: .75,
					y: .5,
					toY: !1
				},
				{
					kind: "dropline",
					x: 1.5,
					y: 1,
					toX: !1
				},
				{
					kind: "dropline",
					x: 2,
					y: 1,
					toY: !1
				},
				{
					kind: "dropline",
					x: 3,
					y: .5,
					toY: !1
				}
			]
		}
	},
	{
		id: "line-step-state",
		type: "kice-line",
		family: "line",
		name: "계단형 상태 변화",
		summary: "불연속 수직 점선 도약(step-open) 및 전후 상태 전이 표시",
		defaultWidth: 410,
		defaultHeight: 270,
		spec: {
			type: "kice-line",
			width: 410,
			height: 270,
			frame: "axes",
			caption: "(나)",
			series: [{
				label: "B의 운동량",
				curve: "step-open",
				strokeWidth: 2.8,
				points: [
					[0, 0],
					[1, 3],
					[6, 2],
					[10.5, 2]
				]
			}],
			xAxis: {
				domain: [0, 11.8],
				ticks: [
					{
						value: 1,
						label: "*t*_0"
					},
					{
						value: 6,
						label: "6*t*_0"
					},
					{
						value: 9,
						label: "9*t*_0"
					}
				],
				showOrigin: !0,
				label: "*t*",
				tickDir: "none"
			},
			yAxis: {
				domain: [0, 4.1],
				ticks: [{
					value: 2,
					label: "2*p*"
				}, {
					value: 3,
					label: "3*p*"
				}],
				label: "B의 운동량",
				labelLayout: {
					orientation: "horizontal",
					align: "top"
				},
				tickDir: "none"
			},
			annotations: [
				{
					kind: "dropline",
					x: 1,
					y: 3,
					toX: !1
				},
				{
					kind: "dropline",
					x: 6,
					y: 2
				},
				{
					kind: "dropline",
					x: 9,
					y: 2,
					toY: !1
				}
			]
		}
	},
	{
		id: "line-wave-periodic",
		type: "kice-line",
		family: "line",
		name: "파형·주기 곡선",
		summary: "진폭·주기·위상차·맥놀이를 선언적으로 생성하는 파동 그래프",
		defaultWidth: 460,
		defaultHeight: 270,
		spec: {
			type: "kice-line",
			width: 460,
			height: 270,
			frame: "axes",
			caption: "(나)",
			series: [{
				label: "P",
				lineStyle: "solid",
				strokeWidth: 2.5,
				wave: {
					from: 0,
					to: 4.1,
					amplitude: 4,
					period: 2,
					kind: "sin",
					samples: 120
				}
			}, {
				label: "Q",
				lineStyle: "dashed",
				strokeWidth: 2.2,
				wave: {
					from: 0,
					to: 4.1,
					amplitude: 1,
					period: 4,
					kind: "sin",
					samples: 120
				}
			}],
			xAxis: {
				domain: [0, 4.8],
				ticks: [
					{
						value: 1,
						label: "*t*_0"
					},
					{
						value: 2,
						label: "2*t*_0"
					},
					{
						value: 3,
						label: "3*t*_0"
					},
					{
						value: 4,
						label: "4*t*_0"
					}
				],
				crossZero: !0,
				showOrigin: !0,
				label: "*t*",
				tickDir: "none"
			},
			yAxis: {
				domain: [-4.8, 5.2],
				ticks: [
					{
						value: -4,
						label: "−4*v*_0"
					},
					{
						value: -1,
						label: "−*v*_0"
					},
					{
						value: 1,
						label: "*v*_0"
					},
					{
						value: 4,
						label: "4*v*_0"
					}
				],
				label: "*v*_x",
				labelLayout: {
					orientation: "horizontal",
					align: "top"
				},
				tickDir: "none"
			},
			legend: {
				position: "top-right",
				framed: !0
			}
		}
	},
	{
		id: "line-vertical-ocean",
		type: "kice-line",
		family: "line",
		name: "고도·수심별 연직 분포선",
		summary: "수심 반전축·상단 X축·수평 깊이 크로스헤어 해양/대기 연직 단면",
		defaultWidth: 340,
		defaultHeight: 360,
		spec: {
			type: "kice-line",
			width: 340,
			height: 360,
			frame: "box",
			hoverAxis: "y",
			series: [{
				label: "A",
				curve: "smooth",
				lineStyle: "solid",
				strokeWidth: 2.4,
				points: [
					[12, 0],
					[12, 85],
					[10.5, 112],
					[6, 138],
					[3, 175],
					[2.5, 200]
				]
			}, {
				label: "B",
				curve: "smooth",
				lineStyle: "dashed",
				strokeWidth: 2.2,
				points: [
					[26, 0],
					[26, 30],
					[20, 48],
					[16.5, 95],
					[12, 135],
					[6, 170],
					[3.5, 200]
				]
			}],
			xAxis: {
				domain: [0, 30],
				ticks: [
					0,
					10,
					20,
					30
				],
				position: "top",
				label: "수온(℃)",
				tickDir: "in"
			},
			yAxis: {
				domain: [0, 200],
				reverse: !0,
				ticks: [
					0,
					50,
					100,
					150,
					200
				],
				label: "깊이",
				unit: "(m)",
				labelLayout: {
					orientation: "vertical",
					align: "center"
				},
				tickDir: "in"
			},
			legend: {
				position: "bottom-right",
				framed: !0,
				layout: "column"
			}
		}
	},
	{
		id: "scatter-coords",
		type: "kice-scatter",
		family: "scatter",
		name: "산점도·좌표 표지",
		summary: "독립 좌표점, 수선 점선, 기호 눈금, 추세선 및 크기 버블",
		defaultWidth: 390,
		defaultHeight: 310,
		spec: {
			type: "kice-scatter",
			width: 390,
			height: 310,
			frame: "box",
			leftNote: "(2021)",
			source: "(통계청)",
			series: [{
				label: "지역",
				marker: "circle",
				markerRadius: 3.8,
				points: [
					{
						x: 3.8,
						y: 17.5,
						label: "(가)",
						labelOffset: [0, 14]
					},
					{
						x: 21.3,
						y: 14.8,
						label: "(나)",
						labelOffset: [0, 14]
					},
					{
						x: 18.6,
						y: 1.5,
						label: "(다)",
						labelOffset: [0, -14]
					},
					{
						x: 8.6,
						y: .5,
						label: "(라)",
						labelOffset: [0, -14]
					}
				]
			}],
			xAxis: {
				domain: [0, 25],
				ticks: [
					0,
					5,
					10,
					15,
					20,
					25
				],
				grid: !0,
				unit: "(%)",
				label: "2차 산업",
				tickDir: "in"
			},
			yAxis: {
				domain: [0, 20],
				ticks: [
					0,
					5,
					10,
					15,
					20
				],
				grid: !0,
				unit: "(%)",
				label: "1차 산업",
				labelLayout: {
					orientation: "vertical",
					align: "center"
				},
				tickDir: "in"
			}
		}
	},
	{
		id: "scatter-pv-cycle",
		type: "kice-scatter",
		family: "scatter",
		name: "열역학 순환선 (P–V)",
		summary: "닫힌 상태 경로, 쌍곡선 등온/단열 곡선 및 진행 방향 화살표",
		defaultWidth: 340,
		defaultHeight: 280,
		spec: {
			type: "kice-scatter",
			width: 340,
			height: 280,
			frame: "axes",
			series: [{
				label: "순환 과정",
				connect: !0,
				closed: !0,
				connectArrows: !0,
				strokeWidth: 2.4,
				marker: "circle",
				markerRadius: 4,
				points: [
					{
						x: 1,
						y: 1.8,
						label: "A",
						labelOffset: [-14, 0]
					},
					{
						x: 1,
						y: 3.4,
						label: "B",
						labelOffset: [-14, 0],
						curveBulge: 22
					},
					{
						x: 3,
						y: 1.6,
						label: "C",
						labelOffset: [14, 0]
					},
					{
						x: 3,
						y: .9,
						label: "D",
						labelOffset: [14, 0],
						curveBulge: -18
					}
				]
			}],
			xAxis: {
				domain: [0, 3.8],
				ticks: [{
					value: 1,
					label: "*V*_1"
				}, {
					value: 3,
					label: "*V*_2"
				}],
				axisBreak: !0,
				showOrigin: !0,
				label: "부피",
				tickDir: "none"
			},
			yAxis: {
				domain: [0, 4],
				ticks: [],
				axisBreak: !0,
				label: "압력",
				labelLayout: {
					orientation: "horizontal",
					align: "top"
				},
				tickDir: "none"
			},
			annotations: [{
				kind: "dropline",
				x: 1,
				y: 1.8,
				toY: !1
			}, {
				kind: "dropline",
				x: 3,
				y: .9,
				toY: !1
			}]
		}
	},
	{
		id: "phase-diagram",
		type: "kice-phase",
		family: "science",
		name: "상평형·상 경계",
		summary: "온도–압력 평면의 승화·융해·증기 압력 곡선 및 삼중점",
		defaultWidth: 360,
		defaultHeight: 270,
		spec: {
			type: "kice-phase",
			width: 360,
			height: 270,
			frame: "axes",
			xAxis: {
				domain: [0, 10],
				ticks: [{
					value: 4.3,
					label: "−56.6"
				}],
				label: "온도(℃)",
				tickDir: "none"
			},
			yAxis: {
				domain: [0, 10],
				ticks: [{
					value: 5.1,
					label: "5.1"
				}],
				label: "압력\n(atm)",
				labelLayout: {
					orientation: "horizontal",
					align: "top"
				},
				tickDir: "none"
			},
			curves: [
				{
					label: "승화 곡선",
					strokeWidth: 2.4,
					points: [
						[0, 1.5],
						[2.4, 2.7],
						[4.3, 5.1]
					]
				},
				{
					label: "융해 곡선",
					strokeWidth: 2.4,
					points: [
						[4.3, 5.1],
						[4.9, 7.5],
						[5.4, 9.8]
					]
				},
				{
					label: "증기 압력 곡선",
					strokeWidth: 2.4,
					points: [
						[4.3, 5.1],
						[7.2, 6.2],
						[9.3, 9.2]
					]
				}
			],
			regions: [
				{
					text: "고체",
					x: 2.1,
					y: 7.4
				},
				{
					text: "액체",
					x: 6.7,
					y: 8.3
				},
				{
					text: "기체",
					x: 7.3,
					y: 3
				}
			],
			points: [{
				x: 4.3,
				y: 5.1
			}],
			annotations: [{
				kind: "dropline",
				x: 4.3,
				y: 5.1
			}]
		}
	},
	{
		id: "energy-level-bohr",
		type: "kice-energy-level",
		family: "science",
		name: "에너지 준위·전이",
		summary: "수소 원자 에너지 준위, 수직 분수 수식 및 방출·흡수 전이 화살표",
		defaultWidth: 340,
		defaultHeight: 360,
		spec: {
			type: "kice-energy-level",
			width: 340,
			height: 360,
			spacing: "compressed",
			energyUnit: "*E*_0",
			levels: [
				{
					id: "4",
					energy: -.0625,
					rightLabel: "*n*=4",
					leftLabel: {
						sign: "−",
						num: "1",
						den: "16",
						suffix: "*E*_0"
					}
				},
				{
					id: "3",
					energy: -.1111,
					rightLabel: "*n*=3",
					leftLabel: {
						sign: "−",
						num: "1",
						den: "9",
						suffix: "*E*_0"
					}
				},
				{
					id: "2",
					energy: -.25,
					rightLabel: "*n*=2",
					leftLabel: {
						sign: "−",
						num: "1",
						den: "4",
						suffix: "*E*_0"
					}
				},
				{
					id: "1",
					energy: -1,
					rightLabel: "*n*=1",
					leftLabel: "−*E*_0"
				}
			],
			transitions: [
				{
					from: "2",
					to: "1",
					label: "a",
					xPos: .25,
					labelSide: "right"
				},
				{
					from: "3",
					to: "2",
					label: "b",
					xPos: .56,
					labelSide: "right"
				},
				{
					from: "4",
					to: "3",
					label: "c",
					xPos: .82,
					labelSide: "right"
				}
			]
		}
	},
	{
		id: "polar-radar",
		type: "kice-polar",
		family: "science",
		name: "방사축·극좌표 그래프",
		summary: "다중 지표 레이더 다각형 및 동심원 방사 비교 도표",
		defaultWidth: 440,
		defaultHeight: 310,
		spec: {
			type: "kice-polar",
			width: 440,
			height: 310,
			axes: [
				"1차 산업 종사자 비율",
				"국내 총생산",
				"국토 면적"
			],
			maxValue: 100,
			rings: 2,
			axisArrows: !1,
			legend: {
				position: "top-right",
				framed: !0,
				layout: "column"
			},
			series: [
				{
					label: "(가)",
					values: [
						100,
						18,
						22
					],
					lineStyle: "solid",
					shape: "polygon"
				},
				{
					label: "(나)",
					values: [
						16,
						42,
						100
					],
					lineStyle: "solid",
					shape: "polygon"
				},
				{
					label: "(다)",
					values: [
						32,
						100,
						48
					],
					lineStyle: "dashed",
					shape: "polygon"
				}
			]
		}
	},
	{
		id: "ts-diagram",
		type: "kice-ts-diagram",
		family: "science",
		name: "수온·염분도 (T–S)",
		summary: "UNESCO EOS-80 해수 등밀도선 자동 계산 및 실시간 밀도(σ_t) 툴팁",
		defaultWidth: 380,
		defaultHeight: 320,
		spec: {
			type: "kice-ts-diagram",
			width: 380,
			height: 320,
			xAxis: {
				domain: [27, 35],
				ticks: [
					27,
					29,
					31,
					33,
					35
				],
				label: "염분(psu)"
			},
			yAxis: {
				domain: [6, 24],
				ticks: [
					6,
					10,
					14,
					18,
					22
				],
				label: "수온\n(℃)"
			},
			isopycnalLabel: {
				x: 28.2,
				y: 12.8,
				dx: 18,
				dy: 18,
				text: "등밀도선"
			},
			series: [{
				label: "A 해역",
				connect: !0,
				marker: "circle-open",
				markerRadius: 3.2,
				points: [
					{
						x: 31.2,
						y: 21.8,
						label: "0 m",
						labelOffset: [-24, 0]
					},
					{
						x: 31.5,
						y: 17.5,
						label: "A",
						labelOffset: [-14, 4]
					},
					{
						x: 32,
						y: 13
					},
					{
						x: 32.4,
						y: 7.4,
						label: "50 m",
						labelOffset: [-26, 2]
					}
				]
			}, {
				label: "B 해역",
				connect: !0,
				marker: "circle",
				markerRadius: 3,
				points: [{
					x: 33.9,
					y: 14.3,
					label: "0 m",
					labelOffset: [-8, -16]
				}, {
					x: 34.5,
					y: 14.1,
					label: "50 m",
					labelOffset: [-6, 18]
				}]
			}]
		}
	},
	{
		id: "contour-isolines",
		type: "kice-contour",
		family: "science",
		name: "변수 평면 등치선도",
		summary: "Marching Squares 2D 스칼라장 등치선(양 실선·음 점선)",
		defaultWidth: 480,
		defaultHeight: 290,
		spec: (() => {
			let e = Array.from({ length: 17 }, (e, t) => 1 + 11 * t / 16), t = Array.from({ length: 17 }, (e, t) => -60 + 120 * t / 16);
			return {
				type: "kice-contour",
				width: 480,
				height: 290,
				unitBox: "단위: 10^{15} W",
				xAxis: {
					domain: [1, 12],
					ticks: [
						1,
						3,
						5,
						7,
						9,
						11
					],
					label: "시간(월)"
				},
				yAxis: {
					domain: [-60, 60],
					ticks: [
						-60,
						-30,
						0,
						30,
						60
					],
					label: "위도"
				},
				grid: {
					xValues: e,
					yValues: t,
					z: t.map((t) => e.map((e) => +(6 * Math.exp(-(((t - 30) / 24) ** 2)) - 6.5 * Math.exp(-(((t + 30) / 24) ** 2)) + Math.sin(e / 12 * Math.PI * 2)).toFixed(2))),
					levels: [
						-6,
						-4,
						-2,
						0,
						2,
						4,
						6
					]
				}
			};
		})()
	},
	{
		id: "wind-barb-kma",
		type: "kice-wind-barb",
		family: "science",
		name: "풍향·풍속 관측 카드",
		summary: "WMO/기상청 풍향 깃·운량·방위 표지 관측 시계열",
		defaultWidth: 400,
		defaultHeight: 175,
		spec: {
			type: "kice-wind-barb",
			width: 400,
			height: 175,
			speedUnit: "m/s",
			observations: [
				{
					time: "05 시",
					directionDeg: 112,
					speed: 12.5,
					cloudCover: 1
				},
				{
					time: "08 시",
					directionDeg: 145,
					speed: 17.5,
					cloudCover: 1
				},
				{
					time: "11 시",
					directionDeg: 225,
					speed: 22.5,
					cloudCover: 1
				}
			]
		}
	},
	{
		id: "spectrum-lines",
		type: "kice-spectrum",
		family: "science",
		name: "스펙트럼선 위치",
		summary: "원자 방출·흡수 선 스펙트럼 띠 및 파장 비교 점선",
		defaultWidth: 400,
		defaultHeight: 240,
		spec: {
			type: "kice-spectrum",
			width: 400,
			height: 240,
			caption: "(나)",
			domain: [400, 700],
			ticks: [
				400,
				500,
				600,
				700
			],
			axisLabel: "파장(nm)",
			connectors: [{
				value: 486,
				fromStrip: 0,
				toStrip: 1
			}],
			strips: [{
				kind: "emission",
				lines: [{
					value: 434,
					badge: "㉠"
				}, { value: 486 }]
			}, {
				kind: "absorption",
				lines: [{ value: 486 }, { value: 656 }]
			}]
		}
	},
	{
		id: "number-line-em",
		type: "kice-number-line",
		family: "diagram",
		name: "단일 수치축·구간 표지",
		summary: "로그/선형 1차원 축 및 다단 전자기파 구간 띠",
		defaultWidth: 500,
		defaultHeight: 210,
		spec: {
			type: "kice-number-line",
			width: 500,
			height: 210,
			scale: "log",
			domain: [1e-13, 1e4],
			ticks: [
				{
					value: 1e-12,
					label: "10^{-12}"
				},
				{
					value: 1e-9,
					label: "10^{-9}"
				},
				{
					value: 1e-6,
					label: "10^{-6}"
				},
				{
					value: .001,
					label: "10^{-3}"
				},
				{
					value: 1,
					label: "1"
				},
				{
					value: 1e3,
					label: "10^3"
				}
			],
			axisLabel: "파장(m)",
			bands: [
				{
					from: 1e-13,
					to: 1e-10,
					label: "감마선",
					row: 0
				},
				{
					from: 1e-11,
					to: 1e-8,
					label: "X선",
					row: 1
				},
				{
					from: 1e-9,
					to: 4e-7,
					label: "자외선",
					row: 0
				},
				{
					from: 4e-7,
					to: 7e-7,
					label: "가시광선",
					row: 1,
					zoomRange: [3e-7, 8e-7]
				},
				{
					from: 7e-7,
					to: .001,
					label: "적외선",
					row: 0
				},
				{
					from: 1,
					to: 1e4,
					label: "라디오파",
					row: 0
				}
			]
		}
	},
	{
		id: "reaction-path-barrier",
		type: "kice-reaction-path",
		family: "science",
		name: "반응 경로·에너지 장벽",
		summary: "엔탈피 변화(ΔH) 및 활성화 에너지(E_a) 반응 진행 곡선",
		defaultWidth: 320,
		defaultHeight: 240,
		spec: {
			type: "kice-reaction-path",
			width: 320,
			height: 240,
			yLabel: "엔탈피",
			xLabel: "반응의 진행",
			reactantLabel: "A(*g*)",
			productLabel: "B(*g*)",
			curves: [{
				label: "반응 경로",
				reactantEnergy: 20,
				peakEnergy: 85,
				productEnergy: 48
			}]
		}
	},
	{
		id: "ternary-cube",
		type: "kice-ternary",
		family: "diagram",
		name: "입체 좌표·세 지표 비교",
		summary: "3D 사투영 입방체 및 정삼각 도표 세 지표 비교",
		defaultWidth: 460,
		defaultHeight: 330,
		spec: {
			type: "kice-ternary",
			width: 460,
			height: 330,
			mode: "cube",
			axes: [
				"자본 투입 규모",
				"건물 평균 층수",
				"기존 건물 활용도"
			],
			points: [
				{
					label: "A",
					coords: [
						0,
						1,
						1
					],
					labelOffset: [-14, -10]
				},
				{
					label: "B",
					coords: [
						1,
						1,
						1
					],
					labelOffset: [12, -12]
				},
				{
					label: "C",
					coords: [
						1,
						1,
						0
					],
					labelOffset: [12, -12]
				},
				{
					label: "D",
					coords: [
						0,
						0,
						1
					],
					labelOffset: [-16, 4]
				},
				{
					label: "E",
					coords: [
						1,
						0,
						1
					],
					labelOffset: [10, 14]
				}
			]
		}
	},
	{
		id: "energy-band-gap",
		type: "kice-energy-band",
		family: "science",
		name: "에너지띠·띠 간격",
		summary: "전도띠·원자가 띠·전자/양공·재결합 광자 화살표",
		defaultWidth: 460,
		defaultHeight: 240,
		spec: {
			type: "kice-energy-band",
			width: 460,
			height: 240,
			conductionLabel: "전도띠",
			valenceLabel: "원자가 띠",
			electronLabel: "전자",
			holeLabel: "양공",
			levels: [
				{
					value: 10,
					label: "*E*_1"
				},
				{
					value: 28,
					label: "*E*_2"
				},
				{
					value: 52,
					label: "*E*_3"
				}
			],
			columns: [{
				label: "A",
				valence: [0, 10],
				conduction: [28, 52],
				electrons: 3,
				holes: 3,
				transition: {
					direction: "down",
					photonLabel: "빛"
				}
			}, {
				label: "B",
				valence: [0, 10],
				conduction: [52, 74],
				electrons: 2,
				holes: 2,
				transition: {
					direction: "down",
					photonLabel: "빛"
				}
			}]
		}
	},
	{
		id: "area-composition",
		type: "kice-area",
		family: "diagram",
		name: "누적 면적 그래프",
		summary: "단일·누적·100% 질량비 면적 곡선 및 강조 표지점",
		defaultWidth: 400,
		defaultHeight: 250,
		spec: {
			type: "kice-area",
			width: 400,
			height: 250,
			frame: "box",
			stacked: !1,
			xAxis: {
				domain: [0, 10],
				ticks: [],
				hideLabels: !0,
				label: "시간",
				arrow: !0
			},
			yAxis: {
				domain: [0, 112],
				ticks: [
					0,
					50,
					100
				],
				label: "질량비\n(%)"
			},
			annotations: [{
				kind: "hline",
				value: 100,
				lineStyle: "dashed"
			}],
			series: [{
				label: "질량비",
				points: [
					[0, 86],
					[1, 90],
					[2.5, 97],
					[8.5, 98.5],
					[9.2, 50],
					[9.4, 0]
				],
				markers: [
					{
						x: 1,
						y: 90,
						label: "A",
						labelOffset: [0, 16]
					},
					{
						x: 8.5,
						y: 98.5,
						label: "B",
						labelOffset: [0, 16]
					},
					{
						x: 9.2,
						y: 50,
						label: "C",
						labelOffset: [-16, 0]
					}
				]
			}]
		}
	},
	{
		id: "polarity-strip",
		type: "kice-polarity-strip",
		family: "science",
		name: "연령축 줄무늬 구간",
		summary: "해양 지각 거리–연령 곡선 + 동기화된 고지자기 흑백 줄무늬",
		defaultWidth: 440,
		defaultHeight: 300,
		spec: {
			type: "kice-polarity-strip",
			width: 440,
			height: 300,
			frame: "box",
			stripLabel: "고지자기 줄무늬 분포",
			xAxis: {
				domain: [0, 160],
				ticks: [
					0,
					50,
					100,
					150
				],
				label: "거리(km)"
			},
			yAxis: {
				domain: [0, 3.4],
				ticks: [
					0,
					1,
					2,
					3
				],
				label: "연령\n(백만 년)"
			},
			highlights: [{
				x: 16,
				badge: "㉠"
			}, {
				x: 138,
				badge: "㉡"
			}],
			ageSpan: {
				x: 108,
				fromAge: 1,
				toAge: 1.9,
				label: "ⓐ"
			},
			polarity: [
				{
					from: 0,
					to: .78,
					normal: !0
				},
				{
					from: .78,
					to: .99,
					normal: !1
				},
				{
					from: .99,
					to: 1.07,
					normal: !0
				},
				{
					from: 1.07,
					to: 1.77,
					normal: !1
				},
				{
					from: 1.77,
					to: 1.95,
					normal: !0
				},
				{
					from: 1.95,
					to: 2.58,
					normal: !1
				},
				{
					from: 2.58,
					to: 3.4,
					normal: !0
				}
			],
			series: [{
				label: "A",
				directLabel: "end",
				points: [
					[0, 0],
					[18, 1.8],
					[32, 3.4]
				]
			}, {
				label: "B",
				directLabel: "end",
				points: [
					[0, 0],
					[45, .9],
					[78, 1.9],
					[116, 2.6],
					[156, 3.4]
				]
			}]
		}
	},
	{
		id: "treemap-subdivision",
		type: "kice-treemap",
		family: "diagram",
		name: "비례 면적 분할도",
		summary: "Squarified 비례 면적 분할도 및 다중 국가 비교 패널",
		defaultWidth: 520,
		defaultHeight: 270,
		spec: {
			type: "kice-treemap",
			width: 520,
			height: 270,
			source: "(2022)",
			panels: [{
				title: "(가)",
				items: [
					{
						label: "중국",
						value: 49,
						fill: "solid-light"
					},
					{
						label: "인도",
						value: 11,
						fill: "solid-light"
					},
					{
						label: "미국",
						value: 13,
						fill: "solid-light"
					},
					{
						label: "기타",
						value: 27,
						fill: "solid-white"
					}
				]
			}, {
				title: "(나)",
				items: [
					{
						label: "미국",
						value: 24,
						fill: "solid-light"
					},
					{
						label: "러시아",
						value: 18,
						fill: "solid-light"
					},
					{
						label: "사우디아라비아",
						value: 14,
						fill: "solid-light"
					},
					{
						label: "기타",
						value: 44,
						fill: "solid-white"
					}
				]
			}]
		}
	},
	{
		id: "elevation-zone",
		type: "kice-elevation-zone",
		family: "diagram",
		name: "단면 위 고도별 분포대",
		summary: "산악 사면 단면 위 고도별 경사 식생 분포대",
		defaultWidth: 280,
		defaultHeight: 245,
		spec: {
			type: "kice-elevation-zone",
			width: 280,
			height: 245,
			yLabel: "고도(상댓값)",
			leftEndLabel: "북",
			rightEndLabel: "남",
			zones: [
				{
					label: "활엽수림",
					leftTop: 26,
					rightTop: 34
				},
				{
					label: "혼합림",
					leftTop: 54,
					rightTop: 64
				},
				{
					label: "침엽수림",
					leftTop: 78,
					rightTop: 86,
					outside: !0
				},
				{
					label: "관목림",
					leftTop: 100,
					rightTop: 100,
					outside: !0
				}
			]
		}
	},
	{
		id: "panel-mixed",
		type: "kice-panel",
		family: "diagram",
		name: "이종 그래프 병렬 패널",
		summary: "산점도 + 막대 등 서로 다른 KICE 차트를 한 도판에 병렬 배치",
		defaultWidth: 640,
		defaultHeight: 300,
		spec: {
			type: "kice-panel",
			width: 640,
			height: 300,
			columns: 2,
			gap: 16,
			panels: [{
				type: "kice-bar",
				width: 300,
				height: 270,
				title: "(가)",
				categories: [
					"A",
					"B",
					"C"
				],
				series: [{
					label: "값",
					values: [
						30,
						55,
						42
					],
					fill: "solid-mid"
				}],
				yAxis: {
					domain: [0, 70],
					grid: !0
				},
				legend: { position: "none" }
			}, {
				type: "kice-pie",
				width: 300,
				height: 270,
				title: "(나)",
				slices: [
					{
						label: "A",
						value: 35,
						fill: "solid-mid",
						displayValue: "A 35%"
					},
					{
						label: "B",
						value: 45,
						fill: "hatch-45",
						displayValue: "B 45%"
					},
					{
						label: "C",
						value: 20,
						fill: "solid-white",
						displayValue: "C 20%"
					}
				]
			}]
		}
	}
]);
function oa(e) {
	if (e) return aa.find((t) => t.id === e);
}
function sa(e) {
	return aa.find((t) => t.type === e) ?? aa[0];
}
var ca = new Set(vr), la = Object.freeze([
	{
		label: "막대",
		value: "kice-bar"
	},
	{
		label: "원·도넛",
		value: "kice-pie"
	},
	{
		label: "선·운동",
		value: "kice-line"
	},
	{
		label: "산점도",
		value: "kice-scatter"
	},
	{
		label: "상평형",
		value: "kice-phase"
	},
	{
		label: "준위",
		value: "kice-energy-level"
	}
]), ua = Object.freeze({
	paper: "#151619",
	ink: "#F4F4F5",
	inkMuted: "#A1A1AA",
	grid: "#52525B",
	fills: {
		white: "#1B1C20",
		light: "#2E3038",
		mid: "#525663",
		dark: "#A1A1AA",
		black: "#F4F4F5"
	}
}), da = {
	fine: "2.5 2",
	medium: "4 3",
	wide: "6 4",
	solid: "none"
};
function fa(e, t = {}) {
	let n = e.spec, r = t.colorScheme ?? "light";
	return {
		chartType: e.type,
		presetId: e.id,
		title: n.title ?? "",
		caption: n.caption ?? "",
		source: n.source ?? "",
		xAxisLabel: n.xAxis?.label ?? "",
		yAxisLabel: n.yAxis?.label ?? "",
		xUnit: n.xAxis?.unit ?? "",
		yUnit: n.yAxis?.unit ?? "",
		colorScheme: r,
		themePreset: t.themePreset ?? "kice-print",
		renderMode: t.renderMode ?? "interactive",
		backgroundColor: t.backgroundColor ?? (r === "dark" ? "#151619" : "#FFFFFF"),
		frameStyle: "auto",
		showGrid: "auto",
		gridDash: "auto",
		tickDir: "auto",
		legendPosition: "auto",
		fontScale: 1,
		dataStrokeWidth: 0,
		frameStrokeWidth: 0,
		barOrientation: "auto",
		barLayout: "auto",
		showValues: !!n.showValues,
		barWidthRatio: n.barWidthRatio ?? .85,
		lineCurve: "auto",
		markerShape: "auto",
		animate: t.animate ?? !0,
		tooltip: t.tooltip ?? !0,
		animationDuration: t.animationDuration ?? 800,
		animationEasing: t.animationEasing ?? "spring",
		specJson: JSON.stringify(e.spec, null, 2)
	};
}
var pa = Object.freeze(fa(aa[0]));
function ma(e) {
	return typeof e == "string" && ca.has(e) ? e : "kice-bar";
}
function ha(e) {
	return e === "kice-gothic" ? "kice-gothic" : "kice-print";
}
function ga(e) {
	return e === "print" ? "print" : "interactive";
}
function _a(e) {
	return e === "dark" ? "dark" : "light";
}
function va(e) {
	return e === "easeOut" || e === "easeInOut" || e === "linear" ? e : "spring";
}
var ya = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
function ba(e, t = "light") {
	let n = t === "dark" ? ua.paper : "#FFFFFF";
	if (typeof e != "string") return n;
	let r = e.trim();
	return r === "" ? n : r === "transparent" ? "transparent" : ya.test(r) ? r : n;
}
function xa(e, t) {
	return typeof e == "number" && Number.isFinite(e) ? e : t;
}
function Sa(e, t) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : t;
}
function Ca(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function wa(e, t, n) {
	let r = n.getCanonical(t, "core.transform") ?? {}, i = n.getCanonical(t, "core.bounds") ?? {}, a = oa(e?.presetId) ?? sa(ma(e?.chartType));
	return {
		x: xa(r.x, 0),
		y: xa(r.y, 0),
		width: Math.max(160, Sa(i.width, a.defaultWidth)),
		height: Math.max(120, Sa(i.height, a.defaultHeight)),
		rotation: xa(r.rotation, 0)
	};
}
function Ta(e, t) {
	if (Math.abs(t - 1) < .005) return e;
	let n = (e) => Math.round(e * t * 10) / 10;
	return {
		title: n(e.title),
		axisLabel: n(e.axisLabel),
		unit: n(e.unit),
		tick: n(e.tick),
		dataLabel: n(e.dataLabel),
		legend: n(e.legend),
		footnote: n(e.footnote),
		caption: n(e.caption)
	};
}
function Ea(e, t) {
	if (t.label === void 0 && t.unit === void 0 && t.showGrid === "auto" && t.tickDir === "auto") return e;
	let n = { ...e ?? {} };
	return t.label !== void 0 && t.label !== (e?.label ?? "") && (n.label = t.label || void 0), t.unit !== void 0 && t.unit !== (e?.unit ?? "") && (n.unit = t.unit || void 0), t.showGrid === "on" ? n.grid = !0 : t.showGrid === "off" && (n.grid = !1), t.tickDir !== "auto" && (n.tickDir = t.tickDir), n;
}
function Da(e, t) {
	let n = e ?? {}, r = ma(n.chartType), i = oa(n.presetId) ?? sa(r), a = _a(n.colorScheme), o = ha(n.themePreset), s = ga(n.renderMode), c = n.animate !== !1, l = n.tooltip !== !1, u = Ca(Math.round(xa(n.animationDuration, 800)), 150, 2500), d = va(n.animationEasing), f = n.backgroundColor, p = ba(a === "dark" && (f === void 0 || f === "#FFFFFF" || f === "#ffffff") ? ua.paper : a === "light" && f === ua.paper ? "#FFFFFF" : f, a), m = i.spec, h = !0, g = [];
	if (typeof n.specJson == "string" && n.specJson.trim().length > 0) try {
		let e = JSON.parse(n.specJson), t = br(e);
		if (t.valid) {
			let t = e;
			t.type === r ? (m = t, h = !1) : m = sa(r).spec;
		} else g = t.errors;
	} catch (e) {
		g = [{
			path: "$",
			message: e instanceof Error ? e.message : "Invalid JSON"
		}];
	}
	let _ = C(m.theme ?? o), v = Ca(xa(n.fontScale, 1), .65, 1.6), y = xa(n.dataStrokeWidth, 0), b = xa(n.frameStrokeWidth, 0), S = n.gridDash === "fine" || n.gridDash === "medium" || n.gridDash === "wide" || n.gridDash === "solid" ? n.gridDash : "auto", w = {
		..._,
		...a === "dark" ? {
			paper: p === "transparent" ? "none" : p,
			ink: ua.ink,
			inkMuted: ua.inkMuted,
			grid: ua.grid,
			fills: { ...ua.fills }
		} : {
			paper: p === "transparent" ? "none" : p,
			ink: _.ink || x.ink,
			fills: { ..._.fills }
		},
		...o === "kice-gothic" ? { defaultVoice: "gothic" } : {},
		...S === "auto" ? {} : { gridDash: da[S] },
		fontSize: Ta(_.fontSize, v),
		stroke: {
			..._.stroke,
			...y > 0 ? { dataLine: y } : {},
			...b > 0 ? {
				frame: b,
				axis: Math.round((b + .05) * 100) / 100,
				barOutline: Math.round(b * .8 * 100) / 100
			} : {}
		}
	}, T = n.frameStyle === "box" || n.frameStyle === "axes" || n.frameStyle === "u" || n.frameStyle === "none" ? n.frameStyle : "auto", E = n.showGrid === "on" || n.showGrid === "off" ? n.showGrid : "auto", D = n.tickDir === "in" || n.tickDir === "out" || n.tickDir === "cross" || n.tickDir === "none" ? n.tickDir : "auto", O = n.legendPosition && n.legendPosition !== "auto" ? n.legendPosition : "auto", k = t && Number.isFinite(t.width) && t.width > 0 ? Math.max(160, Math.round(t.width)) : void 0, A = t && Number.isFinite(t.height) && t.height > 0 ? Math.max(120, Math.round(t.height)) : void 0, j = m.width ?? i.defaultWidth, M = m.height ?? i.defaultHeight, N = {
		...m,
		theme: w,
		...k === void 0 ? {} : { width: k },
		...A === void 0 ? {} : { height: A },
		...typeof n.title == "string" ? { title: n.title || void 0 } : {},
		...typeof n.caption == "string" ? { caption: n.caption || void 0 } : {},
		...typeof n.source == "string" ? { source: n.source || void 0 } : {},
		...T === "auto" ? {} : { frame: T }
	}, P = m.plotRect;
	if (P && k !== void 0 && A !== void 0 && j > 0 && M > 0) {
		let e = k / j, t = A / M;
		N.plotRect = {
			x: Math.round(P.x * e * 10) / 10,
			y: Math.round(P.y * t * 10) / 10,
			w: Math.max(40, Math.round(P.w * e * 10) / 10),
			h: Math.max(40, Math.round(P.h * t * 10) / 10)
		};
	}
	if (O !== "auto" && (N.legend = {
		...m.legend ?? {},
		position: O
	}), "xAxis" in m || "yAxis" in m || [
		"kice-bar",
		"kice-line",
		"kice-scatter",
		"kice-combo",
		"kice-phase",
		"kice-area",
		"kice-ts-diagram",
		"kice-contour",
		"kice-polarity-strip"
	].includes(m.type)) {
		let e = m.xAxis, t = m.yAxis, r = Ea(e, {
			label: typeof n.xAxisLabel == "string" ? n.xAxisLabel : void 0,
			unit: typeof n.xUnit == "string" ? n.xUnit : void 0,
			showGrid: E,
			tickDir: D
		}), i = Ea(t, {
			label: typeof n.yAxisLabel == "string" ? n.yAxisLabel : void 0,
			unit: typeof n.yUnit == "string" ? n.yUnit : void 0,
			showGrid: E,
			tickDir: D
		});
		r !== void 0 && (N.xAxis = r), i !== void 0 && (N.yAxis = i);
	}
	if (m.type === "kice-bar") (n.barOrientation === "vertical" || n.barOrientation === "horizontal") && (N.orientation = n.barOrientation), (n.barLayout === "grouped" || n.barLayout === "stacked" || n.barLayout === "percent") && (N.layout = n.barLayout), typeof n.showValues == "boolean" && (N.showValues = n.showValues), typeof n.barWidthRatio == "number" && Number.isFinite(n.barWidthRatio) && n.barWidthRatio > 0 && (N.barWidthRatio = Ca(n.barWidthRatio, .25, 1));
	else if (m.type === "kice-line") {
		let e = n.lineCurve && n.lineCurve !== "auto" ? n.lineCurve : void 0, t = n.markerShape && n.markerShape !== "auto" ? n.markerShape : void 0;
		(e || t || y > 0) && (N.series = m.series.map((n) => ({
			...n,
			...e && !n.wave ? { curve: e } : {},
			...t ? { marker: t } : {},
			...y > 0 ? { strokeWidth: y } : {}
		})));
	} else if (m.type === "kice-scatter") {
		let e = n.markerShape && n.markerShape !== "auto" ? n.markerShape : void 0;
		(e || y > 0) && (N.series = m.series.map((t) => ({
			...t,
			...e && t.interactive !== !1 ? { marker: e } : {},
			...y > 0 && t.connect ? { strokeWidth: y } : {}
		})));
	} else if (m.type === "kice-pie") typeof n.showValues == "boolean" && (N.showValues = n.showValues);
	else if (m.type === "kice-panel") {
		let e = k !== void 0 && j > 0 ? k / j : 1, t = A !== void 0 && M > 0 ? A / M : 1, n = m.columns ?? Math.max(1, m.panels.length), r = Math.max(1, Math.ceil(m.panels.length / n)), i = m.gap ?? 14, s = k === void 0 ? void 0 : Math.max(110, Math.floor((k - 32 - i * Math.max(0, n - 1)) / n)), c = A === void 0 ? void 0 : Math.max(90, Math.floor((A - 32 - 28 - i * Math.max(0, r - 1)) / r));
		N.panels = m.panels.map((n) => {
			let r = n, i = r.width === void 0 ? s : Math.max(110, Math.round(r.width * e)), l = r.height === void 0 ? c : Math.max(90, Math.round(r.height * t));
			return {
				...n,
				...k !== void 0 && i !== void 0 ? { width: i } : {},
				...A !== void 0 && l !== void 0 ? { height: l } : {},
				theme: {
					...C(n.theme ?? m.theme ?? o),
					...a === "dark" ? {
						paper: p === "transparent" ? "none" : p,
						ink: ua.ink,
						inkMuted: ua.inkMuted,
						grid: ua.grid,
						fills: { ...ua.fills }
					} : {}
				}
			};
		});
	}
	return {
		spec: N,
		baseSpec: m,
		chartType: m.type,
		preset: i,
		colorScheme: a,
		themePreset: o,
		renderMode: s,
		animate: c,
		tooltip: l,
		animationDuration: u,
		animationEasing: d,
		backgroundColor: p,
		usingFallback: h,
		validationErrors: g
	};
}
// src/svg-renderer.ts
function Oa(e) {
	return `kc_${String(e || "chart").replace(/[^a-zA-Z0-9_-]/g, "_")}`;
}
function ka(e, t, n = "chart") {
	let r = t ?? {
		x: 0,
		y: 0,
		width: 480,
		height: 290,
		rotation: 0
	}, i = Number.isFinite(r.x) ? r.x : 0, a = Number.isFinite(r.y) ? r.y : 0, o = Math.max(160, Math.round(Number.isFinite(r.width) ? r.width : 480)), s = Math.max(120, Math.round(Number.isFinite(r.height) ? r.height : 290)), c = Number.isFinite(r.rotation) ? r.rotation * 180 / Math.PI : 0, l = Da(e, {
		width: o,
		height: s
	}), u = Oa(n), d = Sr(l.spec, {
		idPrefix: u,
		skipValidation: !0
	}), f = /^<svg[^>]*>([\s\S]*)<\/svg>$/.exec(d.svg.trim()), p = f ? f[1] : "", m = `0 0 ${d.width} ${d.height}`, h = Math.abs(c) > 1e-6 ? `translate(${i},${a}) rotate(${c},${o / 2},${s / 2})` : `translate(${i},${a})`, g = l.backgroundColor === "transparent" ? "none" : l.backgroundColor, _ = g === "none" ? "" : `<rect width="${o}" height="${s}" fill="${I(g)}"/>`;
	return { svg: `<g transform="${h}" data-kice-chart-type="${I(l.chartType)}" data-kice-color-scheme="${I(l.colorScheme)}">` + _ + `<svg width="${o}" height="${s}" viewBox="${I(m)}" preserveAspectRatio="xMidYMid meet">` + p + "</svg></g>" };
}
// src/dom-renderer.ts
var Aa = /* @__PURE__ */ new WeakMap(), ja = /* @__PURE__ */ new WeakSet(), Ma = 0, Na = /* @__PURE__ */ new Set();
function Pa() {
	Ma += 1;
	for (let e of Na) e();
	return Ma;
}
function Fa(e) {
	if (e && typeof e.createElement == "function" && !ja.has(e)) try {
		if (!e.getElementById?.("kice-chart-extension-css")) {
			let t = e.createElement("style");
			t.id = "kice-chart-extension-css", t.textContent = [
				Tr,
				"[data-role=\"kice-chart-mount\"] .kc-root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }",
				"[data-role=\"kice-chart-mount\"] .kc-svg { width: 100%; height: 100%; max-width: 100%; max-height: 100%; display: block; }"
			].join("\n"), (e.head ?? e.documentElement)?.appendChild?.(t);
		}
		ja.add(e);
	} catch {}
}
function Ia({ resolved: t, entityId: n }) {
	let [r, i] = e.useState(Ma);
	e.useEffect(() => {
		let e = () => i(Ma);
		return Na.add(e), () => {
			Na.delete(e);
		};
	}, []);
	let a = `kc_${String(n).replace(/[^a-zA-Z0-9_-]/g, "_")}`;
	return e.createElement(ra, {
		spec: t.spec,
		idPrefix: a,
		animate: t.animate,
		tooltip: t.tooltip,
		duration: t.animationDuration,
		easing: t.animationEasing,
		animateOnView: !1,
		replayKey: r,
		style: {
			width: "100%",
			height: "100%"
		}
	});
}
function La(t, n, r, i = "chart") {
	if (!t) return () => {};
	let a = r ?? {
		x: 0,
		y: 0,
		width: 480,
		height: 290,
		rotation: 0
	}, o = Math.max(160, Math.round(Number.isFinite(a.width) ? a.width : 480)), s = Math.max(120, Math.round(Number.isFinite(a.height) ? a.height : 290)), c = Da(n, {
		width: o,
		height: s
	}), l = t;
	l.dataset && (l.dataset.kiceChartType = c.chartType, l.dataset.kiceRenderMode = c.renderMode, l.dataset.kiceColorScheme = c.colorScheme, l.dataset.kiceThemePreset = c.themePreset);
	let u = l.ownerDocument;
	if (c.renderMode === "print" || !u || typeof u.createElement != "function") {
		let e = Aa.get(l);
		if (e) {
			try {
				e.root.unmount();
			} catch {}
			Aa.delete(l);
		}
		let { svg: t } = ka(n, {
			...a,
			x: 0,
			y: 0,
			rotation: 0
		}, i), r = `<svg width="${o}" height="${s}" viewBox="0 0 ${o} ${s}" xmlns="http://www.w3.org/2000/svg">${t}</svg>`;
		return l.innerHTML = r, () => {
			l.innerHTML === r && (l.innerHTML = "");
		};
	}
	Fa(u);
	let d = Aa.get(l);
	if (!d || !l.contains?.(d.mountNode)) {
		let e = u.createElement("div");
		e.dataset.role = "kice-chart-mount", l.replaceChildren(e), d = {
			root: f(e),
			mountNode: e,
			gen: 0
		}, Aa.set(l, d);
	}
	let p = c.backgroundColor === "transparent" ? "transparent" : c.backgroundColor;
	d.mountNode.style.cssText = `width:${o}px;height:${s}px;box-sizing:border-box;position:relative;overflow:visible;display:flex;align-items:center;justify-content:center;background:${p};user-select:none;`;
	let m = ++d.gen;
	return d.root.render(e.createElement(Ia, {
		resolved: c,
		entityId: i
	})), () => {
		let e = d;
		queueMicrotask(() => {
			if (e && (e.gen === m || !l.contains?.(e.mountNode))) {
				try {
					Aa.get(l) === e && e.root.unmount();
				} catch {}
				Aa.get(l) === e && Aa.delete(l);
			}
		});
	};
}
// src/manifest.ts
var Ra = wr.id, za = `${Ra}.chart`, Ba = `${Ra}.studio`, Va = Object.freeze([...wr.commands]), Ha = Object.freeze([
	{
		key: "defaultColorScheme",
		label: "기본 색상 모드",
		kind: "select",
		defaultValue: "light",
		options: [{
			value: "light",
			label: "라이트 (시험지 인쇄)"
		}, {
			value: "dark",
			label: "다크 (화면 프레젠테이션)"
		}]
	},
	{
		key: "defaultThemePreset",
		label: "기본 KICE 서체",
		kind: "select",
		defaultValue: "kice-print",
		options: [{
			value: "kice-print",
			label: "평가원 인쇄 (고딕 + 수식 세리프)"
		}, {
			value: "kice-gothic",
			label: "고딕 워크시트"
		}]
	},
	{
		key: "defaultRenderMode",
		label: "기본 캔버스 표시 방식",
		kind: "select",
		defaultValue: "interactive",
		options: [{
			value: "interactive",
			label: "인터랙티브 (애니메이션·툴팁)"
		}, {
			value: "print",
			label: "정적 인쇄 SVG"
		}]
	}
]);
function Ua(e = wr) {
	return {
		id: e.id,
		settingsSchema: Ha,
		version: e.version,
		engine: e.engine,
		dependencies: { ...e.dependencies },
		optionalDependencies: { ...e.optionalDependencies },
		conflicts: [...e.conflicts],
		provides: {
			services: [...e.provides.services],
			aspects: [`${e.id}.chart`],
			hsmSlots: [...e.provides.hsmSlots]
		}
	};
}
Object.freeze(Ua(wr));
// src/data-bridge.ts
function Q(e) {
	return e == null || !Number.isFinite(e) ? "" : String(e);
}
function $(e, t = 0) {
	let n = String(e ?? "").replace(/,/g, "").trim();
	if (!n) return t;
	let r = Number(n);
	return Number.isFinite(r) ? r : t;
}
function Wa(e) {
	let t = String(e ?? "").replace(/,/g, "").trim();
	if (!t) return null;
	let n = Number(t);
	return Number.isFinite(n) ? n : null;
}
function Ga(e) {
	switch (e.type) {
		case "kice-bar": return {
			columns: ["범주", ...e.series.map((e) => e.label || "계열")],
			rows: e.categories.map((t, n) => [t, ...e.series.map((e) => Q(e.values[n]))]),
			editable: !0,
			canAddColumns: !0,
			hint: "첫 열은 범주, 나머지 열은 계열 수치입니다."
		};
		case "kice-combo": {
			let t = e.bars.map((e) => `막대:${e.label}`), n = e.lines.map((e) => `선:${e.label}`);
			return {
				columns: [
					"범주",
					...t,
					...n
				],
				rows: e.categories.map((t, n) => [
					t,
					...e.bars.map((e) => Q(e.values[n])),
					...e.lines.map((e) => Q(e.values[n]))
				]),
				editable: !0,
				canAddColumns: !1,
				hint: "막대: / 선: 접두사로 계열 종류를 구분합니다."
			};
		}
		case "kice-pyramid": {
			let t = e.panels?.[0]?.rows ?? e.rows ?? [];
			return {
				columns: [
					"구간",
					e.leftLabel || "좌(남)",
					e.rightLabel || "우(여)"
				],
				rows: t.map((e) => [
					e.label,
					Q(e.left),
					Q(e.right)
				]),
				editable: !0,
				canAddColumns: !1,
				hint: "행별 구간 이름과 좌·우 수치를 편집합니다."
			};
		}
		case "kice-pie": return {
			columns: [
				"항목",
				"값",
				"표기",
				"무늬"
			],
			rows: ("plots" in e ? e.plots[0]?.slices ?? [] : e.slices).map((e) => [
				e.label,
				Q(e.value),
				e.displayValue ?? "",
				e.fill ?? ""
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "항목·값·표기(displayValue)·무늬(solid-mid, hatch-45, dots 등)를 편집합니다."
		};
		case "kice-line": {
			if (e.series.some((e) => !!e.wave)) return {
				columns: [
					"계열",
					"시작",
					"끝",
					"진폭",
					"주기",
					"위상",
					"기준(offset)",
					"종류(sin/cos/sin2)"
				],
				rows: e.series.map((e) => [
					e.label,
					Q(e.wave?.from ?? 0),
					Q(e.wave?.to ?? 4),
					Q(e.wave?.amplitude ?? 1),
					Q(e.wave?.period ?? 2),
					Q(e.wave?.phase ?? 0),
					Q(e.wave?.offset ?? 0),
					e.wave?.kind ?? "sin"
				]),
				editable: !0,
				canAddColumns: !1,
				hint: "파형 계열의 진폭·주기·위상·종류(sin/cos/sin2)를 직접 편집합니다."
			};
			let t = [];
			for (let n of e.series) for (let e of n.points ?? []) {
				if (e === null) continue;
				let r = Array.isArray(e) ? {
					x: e[0],
					y: e[1],
					segment: ""
				} : {
					x: e.x,
					y: e.y,
					segment: e.segment ?? ""
				};
				t.push([
					n.label,
					Q(r.x),
					Q(r.y),
					r.segment
				]);
			}
			return {
				columns: [
					"계열",
					"x",
					"y",
					"구간(linear/smooth/sigmoid)"
				],
				rows: t,
				editable: !0,
				canAddColumns: !1,
				hint: "계열 이름별로 선언된 순서대로 점이 연결됩니다."
			};
		}
		case "kice-scatter": {
			let t = [];
			for (let n of e.series) for (let e of n.points) t.push([
				n.label ?? "점",
				e.label ?? "",
				Q(e.x),
				Q(e.y),
				e.size === void 0 ? "" : Q(e.size)
			]);
			return {
				columns: [
					"계열",
					"라벨",
					"x",
					"y",
					"크기(선택)"
				],
				rows: t,
				editable: !0,
				canAddColumns: !1,
				hint: "각 행이 하나의 좌표점이며, 크기 열을 채우면 버블 산점도로 표시됩니다."
			};
		}
		case "kice-energy-level": return {
			columns: [
				"id",
				"에너지",
				"우측 라벨",
				"좌측 라벨"
			],
			rows: e.levels.map((e) => [
				e.id,
				Q(e.energy),
				e.rightLabel ?? "",
				typeof e.leftLabel == "string" ? e.leftLabel : e.leftLabel ? `${e.leftLabel.sign ?? ""}${e.leftLabel.num}/${e.leftLabel.den}` : ""
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "에너지 준위의 값과 좌·우 라벨을 편집합니다."
		};
		case "kice-polar": {
			let t = e.panels?.[0]?.series ?? e.series ?? [];
			return {
				columns: ["계열", ...e.axes],
				rows: t.map((t) => [t.label, ...e.axes.map((e, n) => Q(t.values[n]))]),
				editable: !0,
				canAddColumns: !0,
				hint: "첫 열은 계열 이름, 나머지 열은 방사축 수치입니다."
			};
		}
		case "kice-ts-diagram": {
			let t = [];
			for (let n of e.series) for (let e of n.points) t.push([
				n.label ?? "해역",
				e.label ?? "",
				Q(e.x),
				Q(e.y)
			]);
			return {
				columns: [
					"해역",
					"라벨",
					"염분(psu)",
					"수온(℃)"
				],
				rows: t,
				editable: !0,
				canAddColumns: !1,
				hint: "수온·염분 관측점(T–S)을 편집합니다."
			};
		}
		case "kice-wind-barb": return {
			columns: [
				"시각",
				"풍향(°)",
				"풍속",
				"운량(0~1)"
			],
			rows: e.observations.map((e) => [
				e.time,
				Q(e.directionDeg),
				Q(e.speed),
				Q(e.cloudCover ?? 1)
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "풍향(0°=북, 90°=동, 180°=남, 270°=서)과 풍속·운량을 편집합니다."
		};
		case "kice-spectrum": {
			let t = [];
			return e.strips.forEach((e, n) => {
				for (let r of e.lines) t.push([
					String(n + 1),
					Q(r.value),
					r.badge ?? r.label ?? ""
				]);
			}), {
				columns: [
					"띠 번호",
					"파장",
					"표지"
				],
				rows: t,
				editable: !0,
				canAddColumns: !1,
				hint: "스펙트럼 띠 번호(1, 2, …)별 선 파장과 기호 표지를 편집합니다."
			};
		}
		case "kice-number-line": return {
			columns: [
				"라벨",
				"시작",
				"끝",
				"행(0/1)"
			],
			rows: e.bands.map((e) => [
				e.label,
				Q(e.from),
				Q(e.to),
				Q(e.row ?? 0)
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "수치축 위 구간 띠의 시작·끝 값과 단(row)을 편집합니다."
		};
		case "kice-reaction-path": return {
			columns: [
				"경로",
				"반응물 에너지",
				"꼭대기 에너지",
				"생성물 에너지"
			],
			rows: e.curves.map((e) => [
				e.label ?? "반응 경로",
				Q(e.reactantEnergy),
				Q(e.peakEnergy),
				Q(e.productEnergy)
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "반응물·전이 상태 꼭대기·생성물의 에너지를 편집합니다."
		};
		case "kice-ternary": return {
			columns: [
				"라벨",
				e.axes[0],
				e.axes[1],
				e.axes[2]
			],
			rows: e.points.map((e) => [
				e.label,
				Q(e.coords[0]),
				Q(e.coords[1]),
				Q(e.coords[2])
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "세 지표 좌표를 행 단위로 편집합니다."
		};
		case "kice-energy-band": return {
			columns: [
				"기둥",
				"원자가하한",
				"원자가상한",
				"전도하한",
				"전도상한",
				"전자",
				"양공"
			],
			rows: e.columns.map((e) => [
				e.label,
				Q(e.valence[0]),
				Q(e.valence[1]),
				Q(e.conduction[0]),
				Q(e.conduction[1]),
				Q(e.electrons ?? 0),
				Q(e.holes ?? 0)
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "반도체 기둥별 원자가 띠·전도띠 범위와 전자/양공 수를 편집합니다."
		};
		case "kice-area": {
			let t = e.series[0]?.points.map((e) => Array.isArray(e) ? e[0] : e.x) ?? [];
			return {
				columns: ["x", ...e.series.map((e) => e.label)],
				rows: t.map((t, n) => [Q(t), ...e.series.map((e) => {
					let t = e.points[n];
					return Q(t ? Array.isArray(t) ? t[1] : t.y : null);
				})]),
				editable: !0,
				canAddColumns: !0,
				hint: "첫 열은 x 좌표, 나머지 열은 계열별 면적 수치입니다."
			};
		}
		case "kice-treemap": {
			let t = e.panels && e.panels.length > 0 ? e.panels : [{
				title: "(가)",
				items: e.items ?? []
			}], n = [];
			return t.forEach((e, t) => {
				for (let r of e.items) n.push([
					e.title ?? `패널${t + 1}`,
					r.label,
					Q(r.value)
				]);
			}), {
				columns: [
					"패널",
					"항목",
					"값"
				],
				rows: n,
				editable: !0,
				canAddColumns: !1,
				hint: "패널별 항목과 비례 면적 값을 편집합니다."
			};
		}
		case "kice-elevation-zone": return {
			columns: [
				"분포대",
				"좌사면 상한",
				"우사면 상한"
			],
			rows: e.zones.map((e) => [
				e.label,
				Q(e.leftTop),
				Q(e.rightTop)
			]),
			editable: !0,
			canAddColumns: !1,
			hint: "아래에서 위 순서로 각 식생 분포대의 좌·우 상한 고도(0~100)를 편집합니다."
		};
		case "kice-table": return {
			columns: [...e.headers],
			rows: e.rows.map((e) => [...e]),
			editable: !0,
			canAddColumns: !0,
			hint: "표 헤더와 셀 내용을 직접 편집합니다."
		};
		default: return {
			columns: ["항목", "안내"],
			rows: [[e.type, "복합 구조(상평형·등치선·고지자기·다중 패널)는 JSON 탭에서 정밀 편집하세요."]],
			editable: !1,
			canAddColumns: !1,
			hint: "이 유형은 JSON 탭에서 세부 구조 전체를 편집할 수 있습니다."
		};
	}
}
function Ka(e, t) {
	let n = t.rows.filter((e) => e.some((e) => e.trim() !== ""));
	if (!t.editable || n.length === 0) return e;
	switch (e.type) {
		case "kice-bar": {
			let r = Math.max(1, t.columns.length - 1), i = n.map((e, t) => e[0]?.trim() || `항목 ${t + 1}`), a = Array.from({ length: r }, (r, i) => {
				let a = e.series[i];
				return {
					...a ?? {},
					label: t.columns[i + 1]?.trim() || a?.label || `계열 ${i + 1}`,
					values: n.map((e) => Wa(e[i + 1]))
				};
			});
			return {
				...e,
				categories: i,
				series: a
			};
		}
		case "kice-combo": {
			let r = n.map((e, t) => e[0]?.trim() || `${t + 1}`), i = e.bars.length, a = e.bars.map((e, r) => ({
				...e,
				label: (t.columns[1 + r] ?? e.label).replace(/^막대:/, "").trim() || e.label,
				values: n.map((e) => Wa(e[1 + r]))
			})), o = e.lines.map((e, r) => ({
				...e,
				label: (t.columns[1 + i + r] ?? e.label).replace(/^선:/, "").trim() || e.label,
				values: n.map((e) => Wa(e[1 + i + r]))
			}));
			return {
				...e,
				categories: r,
				bars: a,
				lines: o
			};
		}
		case "kice-pyramid": {
			let r = e.panels?.[0]?.rows ?? e.rows ?? [], i = n.map((e, t) => ({
				...r[t] ?? {},
				label: e[0]?.trim() || `${t}`,
				left: Math.max(0, $(e[1], 0)),
				right: Math.max(0, $(e[2], 0))
			}));
			return e.panels && e.panels.length > 0 ? {
				...e,
				panels: [{
					...e.panels[0],
					rows: i
				}, ...e.panels.slice(1)]
			} : {
				...e,
				leftLabel: t.columns[1]?.trim() || e.leftLabel,
				rightLabel: t.columns[2]?.trim() || e.rightLabel,
				rows: i
			};
		}
		case "kice-pie": {
			let t = "plots" in e ? e.plots[0]?.slices ?? [] : e.slices, r = n.map((e, n) => {
				let r = t[n], i = e[0]?.trim() || `항목 ${n + 1}`, a = Math.max(.01, $(e[1], 1)), o = e[2]?.trim(), s = e[3]?.trim();
				return {
					...r ?? {},
					label: i,
					value: a,
					...o ? { displayValue: o } : { displayValue: void 0 },
					...s ? { fill: s } : {}
				};
			});
			return "plots" in e ? {
				...e,
				plots: [{
					...e.plots[0],
					slices: r
				}, ...e.plots.slice(1)]
			} : {
				...e,
				slices: r
			};
		}
		case "kice-line": {
			if (e.series.some((e) => !!e.wave)) {
				let t = n.map((t, n) => {
					let r = e.series[n] ?? e.series[0], i = t[7]?.trim(), a = i === "cos" || i === "sin2" ? i : "sin";
					return {
						...r,
						label: t[0]?.trim() || r.label,
						wave: {
							...r.wave ?? {
								from: 0,
								to: 4,
								amplitude: 1,
								period: 2
							},
							from: $(t[1], 0),
							to: $(t[2], 4),
							amplitude: $(t[3], 1),
							period: Math.max(.05, $(t[4], 2)),
							phase: $(t[5], 0),
							offset: $(t[6], 0),
							kind: a
						}
					};
				});
				return {
					...e,
					series: t
				};
			}
			let t = /* @__PURE__ */ new Map();
			for (let e of n) {
				let n = e[0]?.trim() || "계열 1", r = t.get(n) ?? [], i = e[3]?.trim();
				r.push({
					x: $(e[1], 0),
					y: $(e[2], 0),
					...i ? { segment: i } : {}
				}), t.set(n, r);
			}
			let r = new Map(e.series.map((e) => [e.label, e])), i = [...t.entries()].map(([t, n], i) => ({
				...r.get(t) ?? e.series[i] ?? {},
				label: t,
				points: n.map((e) => e.segment ? {
					x: e.x,
					y: e.y,
					segment: e.segment
				} : [e.x, e.y])
			}));
			return {
				...e,
				series: i
			};
		}
		case "kice-scatter": {
			let t = /* @__PURE__ */ new Map();
			for (let e of n) {
				let n = e[0]?.trim() || "점", r = t.get(n) ?? [], i = e[1]?.trim() || void 0, a = Wa(e[4]);
				r.push({
					x: $(e[2], 0),
					y: $(e[3], 0),
					...i ? { label: i } : {},
					...a !== null && a >= 0 ? { size: a } : {}
				}), t.set(n, r);
			}
			let r = new Map(e.series.map((e) => [e.label ?? "점", e])), i = [...t.entries()].map(([t, n], i) => {
				let a = r.get(t) ?? e.series[i];
				return {
					...a ?? {},
					label: t,
					points: n.map((e, t) => ({
						...a?.points[t] ?? {},
						...e
					}))
				};
			});
			return {
				...e,
				series: i
			};
		}
		case "kice-energy-level": {
			let t = n.map((t, n) => {
				let r = e.levels[n];
				return {
					...r ?? {},
					id: t[0]?.trim() || String(n + 1),
					energy: $(t[1], -1),
					rightLabel: t[2]?.trim() || void 0,
					leftLabel: t[3]?.trim() || r?.leftLabel
				};
			});
			return {
				...e,
				levels: t
			};
		}
		case "kice-polar": {
			let r = t.columns.slice(1).map((e, t) => e.trim() || `축 ${t + 1}`), i = e.panels?.[0]?.series ?? e.series ?? [], a = n.map((e, t) => ({
				...i[t] ?? {},
				label: e[0]?.trim() || `계열 ${t + 1}`,
				values: r.map((t, n) => Math.max(0, $(e[n + 1], 0)))
			}));
			return e.panels && e.panels.length > 0 ? {
				...e,
				axes: r,
				panels: [{
					...e.panels[0],
					series: a
				}, ...e.panels.slice(1)]
			} : {
				...e,
				axes: r,
				series: a
			};
		}
		case "kice-ts-diagram": {
			let t = /* @__PURE__ */ new Map();
			for (let e of n) {
				let n = e[0]?.trim() || "해역", r = t.get(n) ?? [], i = e[1]?.trim() || void 0;
				r.push({
					x: $(e[2], 32),
					y: $(e[3], 15),
					...i ? { label: i } : {}
				}), t.set(n, r);
			}
			let r = [...t.entries()].map(([t, n], r) => ({
				...e.series[r] ?? {},
				label: t,
				points: n
			}));
			return {
				...e,
				series: r
			};
		}
		case "kice-wind-barb": return {
			...e,
			observations: n.map((t, n) => ({
				...e.observations[n] ?? {},
				time: t[0]?.trim() || `${n + 1}시`,
				directionDeg: $(t[1], 0),
				speed: Math.max(0, $(t[2], 5)),
				cloudCover: Math.max(0, Math.min(1, $(t[3], 1)))
			}))
		};
		case "kice-spectrum": {
			let t = /* @__PURE__ */ new Map();
			for (let r of n) {
				let n = Math.max(0, Math.min(e.strips.length - 1, Math.round($(r[0], 1)) - 1)), i = t.get(n) ?? [], a = r[2]?.trim() || void 0;
				i.push({
					value: $(r[1], 500),
					...a ? { badge: a } : {}
				}), t.set(n, i);
			}
			return {
				...e,
				strips: e.strips.map((e, n) => ({
					...e,
					lines: t.get(n) ?? e.lines
				}))
			};
		}
		case "kice-number-line": return {
			...e,
			bands: n.map((t, n) => ({
				...e.bands[n] ?? {},
				label: t[0]?.trim() || `구간 ${n + 1}`,
				from: $(t[1], 0),
				to: $(t[2], 1),
				row: Math.max(0, Math.round($(t[3], 0)))
			}))
		};
		case "kice-reaction-path": return {
			...e,
			curves: n.map((t, n) => ({
				...e.curves[n] ?? {},
				label: t[0]?.trim() || void 0,
				reactantEnergy: $(t[1], 20),
				peakEnergy: $(t[2], 80),
				productEnergy: $(t[3], 40)
			}))
		};
		case "kice-ternary": {
			let r = [
				t.columns[1]?.trim() || e.axes[0],
				t.columns[2]?.trim() || e.axes[1],
				t.columns[3]?.trim() || e.axes[2]
			];
			return {
				...e,
				axes: r,
				points: n.map((t, n) => ({
					...e.points[n] ?? {},
					label: t[0]?.trim() || String.fromCharCode(65 + n),
					coords: [
						$(t[1], 0),
						$(t[2], 0),
						$(t[3], 0)
					]
				}))
			};
		}
		case "kice-energy-band": return {
			...e,
			columns: n.map((t, n) => ({
				...e.columns[n] ?? {},
				label: t[0]?.trim() || String.fromCharCode(65 + n),
				valence: [$(t[1], 0), $(t[2], 10)],
				conduction: [$(t[3], 30), $(t[4], 50)],
				electrons: Math.max(0, Math.round($(t[5], 0))),
				holes: Math.max(0, Math.round($(t[6], 0)))
			}))
		};
		case "kice-area": {
			let r = Math.max(1, t.columns.length - 1);
			return {
				...e,
				series: Array.from({ length: r }, (r, i) => {
					let a = e.series[i];
					return {
						...a ?? {},
						label: t.columns[i + 1]?.trim() || a?.label || `계열 ${i + 1}`,
						points: n.map((e) => [$(e[0], 0), $(e[i + 1], 0)])
					};
				})
			};
		}
		case "kice-treemap": {
			let t = /* @__PURE__ */ new Map();
			for (let e of n) {
				let n = e[0]?.trim() || "(가)", r = t.get(n) ?? [], i = e[1]?.trim() || "항목";
				r.push({
					label: i,
					value: Math.max(.1, $(e[2], 1)),
					fill: i === "기타" ? "solid-white" : "solid-light"
				}), t.set(n, r);
			}
			let r = [...t.entries()].map(([e, t]) => ({
				title: e,
				items: t
			}));
			return r.length === 1 && !e.panels ? {
				...e,
				items: r[0].items
			} : {
				...e,
				panels: r
			};
		}
		case "kice-elevation-zone": return {
			...e,
			zones: n.map((t, n) => ({
				...e.zones[n] ?? {},
				label: t[0]?.trim() || `분포대 ${n + 1}`,
				leftTop: $(t[1], 25 * (n + 1)),
				rightTop: $(t[2], 25 * (n + 1))
			}))
		};
		case "kice-table": return {
			...e,
			headers: t.columns.map((e, t) => e.trim() || `열 ${t + 1}`),
			rows: n.map((e) => t.columns.map((t, n) => e[n] ?? ""))
		};
		default: return e;
	}
}
function qa(e) {
	return /[",\n\r]/.test(e) ? `"${e.replace(/"/g, "\"\"")}"` : e;
}
function Ja(e) {
	let t = [e.columns.map(qa).join(",")];
	for (let n of e.rows) t.push(e.columns.map((e, t) => qa(n[t] ?? "")).join(","));
	return t.join("\n");
}
function Ya(e) {
	let t = e.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
	if (!t) return {
		ok: !1,
		error: "입력된 데이터가 비어 있습니다."
	};
	let n = t.split("\n")[0] ?? "", r = n.includes("	") && !n.includes(",") || n.includes("	") && n.split("	").length > n.split(",").length ? "	" : ",", i = [], a = [], o = "", s = !1;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		s ? n === "\"" ? t[e + 1] === "\"" ? (o += "\"", e++) : s = !1 : o += n : n === "\"" ? s = !0 : n === r ? (a.push(o.trim()), o = "") : n === "\n" ? (a.push(o.trim()), a.some((e) => e !== "") && i.push(a), a = [], o = "") : o += n;
	}
	if (a.push(o.trim()), a.some((e) => e !== "") && i.push(a), i.length < 2) return {
		ok: !1,
		error: "헤더 행과 최소 1개 이상의 데이터 행이 필요합니다."
	};
	let c = Math.max(...i.map((e) => e.length));
	return c < 2 ? {
		ok: !1,
		error: "최소 2개 이상의 열(쉼표 또는 탭 구분)이 필요합니다."
	} : {
		ok: !0,
		columns: Array.from({ length: c }, (e, t) => i[0][t]?.trim() || `열 ${t + 1}`),
		rows: i.slice(1).map((e) => Array.from({ length: c }, (t, n) => e[n] ?? ""))
	};
}
function Xa(e) {
	let t = e.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n+$/, "");
	if (!t) return [];
	let n = t.includes("	") ? "	" : ",";
	return t.split("\n").map((e) => e.split(n).map((e) => e.trim()));
}
// src/panel.tsx
var Za = Object.freeze({ paths: Object.freeze(["M3 3v14h14", "M6 13l3-4 3 2 4-6"]) });
function Qa(e, t) {
	if (!e || !Array.isArray(t)) return null;
	for (let n of t) {
		let t = e.getCanonical(n, za);
		if (t) return {
			id: n,
			props: t
		};
	}
	return null;
}
var $a = {
	root: {
		display: "flex",
		flexDirection: "column",
		gap: "12px",
		padding: "12px",
		fontSize: "12px",
		lineHeight: 1.45,
		fontFamily: "var(--alid-font, Inter, Pretendard, -apple-system, sans-serif)",
		color: "var(--alid-text, #18181b)",
		background: "var(--alid-bg-surface, transparent)",
		boxSizing: "border-box"
	},
	card: {
		background: "var(--alid-bg-elevated, var(--alid-bg-surface, #ffffff))",
		border: "1px solid var(--alid-border-subtle, #e4e4e7)",
		borderRadius: "var(--alid-radius-small, 6px)",
		padding: "10px",
		display: "flex",
		flexDirection: "column",
		gap: "8px"
	},
	btnGhost: {
		padding: "4px 8px",
		borderRadius: "var(--alid-control-radius, 4px)",
		border: "1px solid var(--alid-border-strong, #d4d4d8)",
		background: "var(--alid-bg-muted, transparent)",
		color: "var(--alid-text, inherit)",
		cursor: "pointer",
		fontSize: "11px",
		fontWeight: 500,
		lineHeight: 1.3
	},
	btnPrimary: {
		padding: "4px 10px",
		borderRadius: "var(--alid-control-radius, 4px)",
		border: "1px solid var(--alid-accent, #008FF0)",
		background: "var(--alid-accent, #008FF0)",
		color: "var(--alid-accent-contrast, #ffffff)",
		cursor: "pointer",
		fontSize: "11px",
		fontWeight: 600,
		lineHeight: 1.3
	},
	input: {
		width: "100%",
		boxSizing: "border-box",
		padding: "6px 8px",
		borderRadius: "var(--alid-control-radius, 4px)",
		border: "1px solid var(--alid-border-strong, #d4d4d8)",
		background: "var(--alid-bg-surface, transparent)",
		color: "var(--alid-text, inherit)",
		fontSize: "12px",
		outline: "none"
	},
	textarea: {
		width: "100%",
		boxSizing: "border-box",
		fontFamily: "var(--alid-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)",
		fontSize: "11px",
		lineHeight: 1.45,
		padding: "8px",
		borderRadius: "var(--alid-control-radius, 4px)",
		border: "1px solid var(--alid-border-strong, #d4d4d8)",
		background: "var(--alid-bg-surface, transparent)",
		color: "var(--alid-text, inherit)",
		resize: "vertical",
		outline: "none"
	}
};
function eo({ context: t }) {
	let [n, r] = d(0), [i, a] = d("all"), [s, c] = d(""), [f, p] = d(!0), [m, h] = d("table"), [g, _] = d(null), [v, y] = d(""), [b, x] = d(""), [S, C] = d(null), w = u(null), T = u(/* @__PURE__ */ new Map());
	o(() => {
		let e = () => r((e) => e + 1), n = t.onSelectionChange?.(e), i = t.onWorldMutated?.(e);
		return () => {
			n?.(), i?.();
		};
	}, [t]);
	let E = l(() => Qa(t.world, t.getSelectedIds?.()), [t, n]), D = l(() => E ? Da(E.props) : null, [E]), O = l(() => !E || !D ? "" : E.props.specJson?.trim() ? E.props.specJson : JSON.stringify(D.baseSpec, null, 2), [E, D]);
	o(() => {
		if (!D) {
			_(null), y(""), x(""), C(null);
			return;
		}
		let e = Ga(D.baseSpec);
		_(e), y(Ja(e)), x(O), C(null), !e.editable && m !== "json" && h("json");
	}, [E?.id, O]);
	let k = l(() => {
		let e = s.trim().toLowerCase();
		return aa.filter((t) => i !== "all" && t.family !== i ? !1 : !e || t.name.toLowerCase().includes(e) || t.type.toLowerCase().includes(e) || t.summary.toLowerCase().includes(e));
	}, [i, s]), A = (e, n) => {
		if (!E) return;
		let r = br(e);
		if (!r.valid) {
			C({
				ok: !1,
				message: r.errors.map((e) => `${e.path}: ${e.message}`).join("; ")
			});
			return;
		}
		let i = JSON.stringify(e, null, 2);
		C({
			ok: !0,
			message: n
		}), t.executeCommand(`${Ra}:update-spec`, {
			entityId: E.id,
			specJson: i
		});
	}, j = (e) => {
		E ? t.executeCommand(`${Ra}:set-chart-type`, {
			entityId: E.id,
			chartType: e.type,
			presetId: e.id
		}) : t.executeCommand(`${Ra}:insert-chart`, {
			chartType: e.type,
			presetId: e.id
		});
	}, M = (e, t, n) => {
		_((r) => {
			if (!r) return r;
			let i = r.rows.map((r, i) => i === e ? r.map((e, r) => r === t ? n : e) : r), a = {
				...r,
				rows: i
			};
			return y(Ja(a)), a;
		});
	}, N = (e, t) => {
		_((n) => {
			if (!n) return n;
			let r = n.columns.map((n, r) => r === e ? t : n), i = {
				...n,
				columns: r
			};
			return y(Ja(i)), i;
		});
	}, P = () => {
		_((e) => {
			if (!e) return e;
			let t = e.columns.map((t, n) => n === 0 ? `항목 ${e.rows.length + 1}` : "0"), n = {
				...e,
				rows: [...e.rows, t]
			};
			return y(Ja(n)), n;
		});
	}, F = (e) => {
		_((t) => {
			if (!t || t.rows.length <= 1) return t;
			let n = {
				...t,
				rows: t.rows.filter((t, n) => n !== e)
			};
			return y(Ja(n)), n;
		});
	}, I = () => {
		_((e) => {
			if (!e || !e.canAddColumns) return e;
			let t = `계열 ${e.columns.length}`, n = {
				...e,
				columns: [...e.columns, t],
				rows: e.rows.map((e) => [...e, "0"])
			};
			return y(Ja(n)), n;
		});
	}, L = (e, t, n) => {
		let r = n.clipboardData?.getData("text") ?? "";
		if (!r.includes("	") && !r.includes("\n")) return;
		n.preventDefault();
		let i = Xa(r);
		i.length !== 0 && _((n) => {
			if (!n) return n;
			let r = n.canAddColumns ? Math.max(n.columns.length, t + Math.max(...i.map((e) => e.length))) : n.columns.length, a = Array.from({ length: r }, (e, t) => n.columns[t] ?? `계열 ${t}`), o = n.rows.map((e) => Array.from({ length: r }, (t, n) => e[n] ?? ""));
			for (let n = 0; n < i.length; n++) {
				let a = e + n;
				for (; o.length <= a;) o.push(Array(r).fill(""));
				for (let e = 0; e < i[n].length; e++) {
					let s = t + e;
					s < r && (o[a][s] = i[n][e]);
				}
			}
			let s = {
				...n,
				columns: a,
				rows: o
			};
			return y(Ja(s)), C({
				ok: !0,
				message: `엑셀 블록(${i.length}×${i[0]?.length ?? 1})을 붙여넣었습니다. '표 반영'을 눌러 적용하세요.`
			}), s;
		});
	}, R = (e, t, n) => {
		n.nativeEvent.isComposing || g && (n.key === "Enter" || n.key === "ArrowDown" ? (n.preventDefault(), e + 1 >= g.rows.length && n.key === "Enter" ? (P(), setTimeout(() => T.current.get(`${e + 1}:${t}`)?.focus(), 0)) : T.current.get(`${Math.min(g.rows.length - 1, e + 1)}:${t}`)?.focus()) : n.key === "ArrowUp" && (n.preventDefault(), T.current.get(`${Math.max(0, e - 1)}:${t}`)?.focus()));
	}, z = () => {
		if (!D || !g) return;
		let e = Ka(D.baseSpec, g);
		A(e, `표 데이터(${g.rows.length}행)를 반영했습니다.`);
	}, B = () => {
		if (!D || !g) return;
		let e = Ya(v);
		if (!e.ok) {
			C({
				ok: !1,
				message: e.error
			});
			return;
		}
		let t = {
			...g,
			columns: e.columns,
			rows: e.rows
		};
		_(t);
		let n = Ka(D.baseSpec, t);
		A(n, `CSV 데이터(${e.rows.length}행 × ${e.columns.length}열)를 반영했습니다.`);
	}, V = (e) => {
		let t = e.target.files?.[0];
		if (!t) return;
		let n = new FileReader();
		n.onload = () => {
			let e = typeof n.result == "string" ? n.result : "";
			y(e);
			let r = Ya(e);
			if (r.ok && D && g) {
				let e = {
					...g,
					columns: r.columns,
					rows: r.rows
				};
				_(e), A(Ka(D.baseSpec, e), `${t.name} (${r.rows.length}행) 불러오기 완료`);
			} else r.ok || C({
				ok: !1,
				message: r.error
			});
		}, n.readAsText(t, "utf-8"), e.target.value = "";
	}, H = async () => {
		try {
			await navigator.clipboard?.writeText(v), C({
				ok: !0,
				message: "CSV를 클립보드에 복사했습니다."
			});
		} catch {
			C({
				ok: !1,
				message: "클립보드 복사에 실패했습니다."
			});
		}
	}, U = () => {
		try {
			let e = JSON.parse(b);
			A(e, "JSON 스펙을 적용했습니다.");
		} catch (e) {
			C({
				ok: !1,
				message: e instanceof Error ? e.message : "JSON 구문 오류"
			});
		}
	};
	return e.createElement("div", { style: $a.root }, e.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "8px"
	} }, e.createElement("div", { style: { minWidth: 0 } }, e.createElement("div", { style: {
		fontWeight: 700,
		fontSize: "13px"
	} }, `KICE 차트 스튜디오 (${aa.length}종)`), e.createElement("div", { style: {
		color: "var(--alid-text-muted, #71717a)",
		fontSize: "11px",
		whiteSpace: "nowrap",
		overflow: "hidden",
		textOverflow: "ellipsis"
	} }, E ? `선택됨: ${D?.spec.title || D?.preset.name} (${D?.chartType})` : "프리셋을 클릭해 캔버스에 KICE 도판을 추가하세요")), e.createElement("div", { style: {
		display: "flex",
		gap: "4px",
		flexShrink: 0
	} }, e.createElement("button", {
		type: "button",
		onClick: () => void t.executeCommand(`${Ra}:replay-animation`, {}),
		style: $a.btnGhost,
		title: "화면 내 KICE 차트 애니메이션 다시 재생"
	}, "↻ 재생"), e.createElement("button", {
		type: "button",
		onClick: () => void t.executeCommand(`${Ra}:insert-chart`, {
			chartType: D?.chartType ?? "kice-bar",
			presetId: D?.preset.id
		}),
		style: $a.btnPrimary
	}, "+ 추가"))), E && D ? e.createElement("section", { style: $a.card }, e.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "6px"
	} }, e.createElement("strong", { style: { fontSize: "12px" } }, "데이터 입력·편집"), e.createElement("div", {
		role: "tablist",
		style: {
			display: "inline-flex",
			padding: "2px",
			borderRadius: "5px",
			background: "var(--alid-bg-muted, rgba(128,128,128,0.12))",
			border: "1px solid var(--alid-border-subtle, #e4e4e7)",
			gap: "2px"
		}
	}, ...[
		{
			id: "table",
			label: "표 (엑셀)"
		},
		{
			id: "csv",
			label: "CSV"
		},
		{
			id: "json",
			label: "JSON"
		}
	].map((t) => {
		let n = m === t.id, r = t.id !== "json" && !g?.editable;
		return e.createElement("button", {
			key: t.id,
			type: "button",
			role: "tab",
			"aria-selected": n,
			disabled: r,
			onClick: () => h(t.id),
			style: {
				padding: "3px 8px",
				border: "none",
				borderRadius: "4px",
				fontSize: "11px",
				fontWeight: n ? 600 : 500,
				cursor: r ? "not-allowed" : "pointer",
				opacity: r ? .45 : 1,
				background: n ? "var(--alid-accent, #008FF0)" : "transparent",
				color: n ? "var(--alid-accent-contrast, #ffffff)" : "var(--alid-text-secondary, inherit)"
			}
		}, t.label);
	}))), m === "table" && g?.editable ? e.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "8px"
	} }, e.createElement("div", { style: {
		fontSize: "11px",
		color: "var(--alid-text-muted, #71717a)"
	} }, `${g.hint} 엑셀·구글시트 범위를 그대로 붙여넣기(⌘V/Ctrl+V)할 수 있습니다.`), e.createElement("div", { style: {
		overflowX: "auto",
		maxHeight: "260px",
		overflowY: "auto",
		border: "1px solid var(--alid-border-strong, #d4d4d8)",
		borderRadius: "var(--alid-control-radius, 4px)",
		background: "var(--alid-bg-surface, transparent)"
	} }, e.createElement("table", { style: {
		width: "100%",
		borderCollapse: "collapse",
		fontSize: "11.5px",
		tableLayout: "auto"
	} }, e.createElement("thead", null, e.createElement("tr", { style: { background: "var(--alid-bg-muted, rgba(128,128,128,0.1))" } }, e.createElement("th", { style: {
		width: "24px",
		padding: "4px",
		fontSize: "10px",
		color: "var(--alid-text-muted, #71717a)",
		borderBottom: "1px solid var(--alid-border-subtle, #e4e4e7)",
		borderRight: "1px solid var(--alid-border-subtle, #e4e4e7)"
	} }, "#"), ...g.columns.map((t, n) => e.createElement("th", {
		key: n,
		style: {
			padding: "2px",
			borderBottom: "1px solid var(--alid-border-subtle, #e4e4e7)",
			borderRight: "1px solid var(--alid-border-subtle, #e4e4e7)",
			minWidth: n === 0 ? "72px" : "58px"
		}
	}, e.createElement("input", {
		type: "text",
		value: t,
		"aria-label": `열 ${n + 1} 헤더`,
		onChange: (e) => N(n, e.target.value),
		style: {
			width: "100%",
			boxSizing: "border-box",
			border: "none",
			background: "transparent",
			color: "var(--alid-text, inherit)",
			fontWeight: 700,
			fontSize: "11px",
			padding: "3px 4px",
			outline: "none"
		}
	}))), e.createElement("th", { style: {
		width: "24px",
		borderBottom: "1px solid var(--alid-border-subtle, #e4e4e7)"
	} }))), e.createElement("tbody", null, ...g.rows.map((t, n) => e.createElement("tr", { key: n }, e.createElement("td", { style: {
		textAlign: "center",
		fontSize: "10px",
		color: "var(--alid-text-muted, #71717a)",
		background: "var(--alid-bg-muted, rgba(128,128,128,0.06))",
		borderBottom: "1px solid var(--alid-border-subtle, #e4e4e7)",
		borderRight: "1px solid var(--alid-border-subtle, #e4e4e7)",
		userSelect: "none"
	} }, String(n + 1)), ...g.columns.map((r, i) => e.createElement("td", {
		key: i,
		style: {
			padding: 0,
			borderBottom: "1px solid var(--alid-border-subtle, #e4e4e7)",
			borderRight: "1px solid var(--alid-border-subtle, #e4e4e7)"
		}
	}, e.createElement("input", {
		ref: (e) => {
			let t = `${n}:${i}`;
			e ? T.current.set(t, e) : T.current.delete(t);
		},
		type: "text",
		value: t[i] ?? "",
		"aria-label": `행 ${n + 1} 열 ${i + 1}`,
		onChange: (e) => M(n, i, e.target.value),
		onPaste: (e) => L(n, i, e),
		onKeyDown: (e) => R(n, i, e),
		style: {
			width: "100%",
			boxSizing: "border-box",
			border: "none",
			background: "transparent",
			color: "var(--alid-text, inherit)",
			fontFamily: i > 0 ? "var(--alid-font-mono, ui-monospace, monospace)" : "inherit",
			fontSize: "11.5px",
			padding: "4px 6px",
			outline: "none"
		}
	}))), e.createElement("td", { style: {
		textAlign: "center",
		borderBottom: "1px solid var(--alid-border-subtle, #e4e4e7)"
	} }, e.createElement("button", {
		type: "button",
		title: "행 삭제",
		disabled: g.rows.length <= 1,
		onClick: () => F(n),
		style: {
			border: "none",
			background: "transparent",
			color: "var(--alid-text-muted, #71717a)",
			cursor: g.rows.length <= 1 ? "not-allowed" : "pointer",
			opacity: g.rows.length <= 1 ? .35 : .85,
			padding: "2px 4px",
			fontSize: "12px"
		}
	}, "×"))))))), e.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "6px",
		flexWrap: "wrap"
	} }, e.createElement("div", { style: {
		display: "flex",
		gap: "4px"
	} }, e.createElement("button", {
		type: "button",
		onClick: P,
		style: $a.btnGhost
	}, "+ 행 추가"), g.canAddColumns ? e.createElement("button", {
		type: "button",
		onClick: I,
		style: $a.btnGhost
	}, "+ 열 추가") : null), e.createElement("div", { style: {
		display: "flex",
		gap: "4px"
	} }, e.createElement("button", {
		type: "button",
		onClick: () => void t.executeCommand(`${Ra}:reset-preset`, { entityId: E.id }),
		style: $a.btnGhost
	}, "초기화"), e.createElement("button", {
		type: "button",
		onClick: z,
		style: $a.btnPrimary
	}, "표 반영")))) : null, m === "csv" && g?.editable ? e.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "8px"
	} }, e.createElement("div", { style: {
		fontSize: "11px",
		color: "var(--alid-text-muted, #71717a)"
	} }, "CSV(쉼표) 또는 엑셀 TSV(탭) 데이터를 붙여넣거나 .csv 파일을 불러와 적용할 수 있습니다."), e.createElement("input", {
		ref: w,
		type: "file",
		accept: ".csv,.tsv,.txt,text/csv,text/tab-separated-values",
		onChange: V,
		style: { display: "none" }
	}), e.createElement("textarea", {
		value: v,
		spellCheck: !1,
		rows: 8,
		onChange: (e) => y(e.target.value),
		style: $a.textarea
	}), e.createElement("div", { style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "6px",
		flexWrap: "wrap"
	} }, e.createElement("div", { style: {
		display: "flex",
		gap: "4px"
	} }, e.createElement("button", {
		type: "button",
		onClick: () => w.current?.click(),
		style: $a.btnGhost
	}, "파일 열기(.csv)"), e.createElement("button", {
		type: "button",
		onClick: H,
		style: $a.btnGhost
	}, "CSV 복사")), e.createElement("button", {
		type: "button",
		onClick: B,
		style: $a.btnPrimary
	}, "CSV 반영"))) : null, m === "json" ? e.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "8px"
	} }, e.createElement("div", { style: {
		fontSize: "11px",
		color: "var(--alid-text-muted, #71717a)"
	} }, "주석(dropline, span, event), 축 범위, 파형, 패턴 등 전체 KiceChartSpec JSON을 직접 편집합니다."), e.createElement("textarea", {
		value: b,
		spellCheck: !1,
		rows: 10,
		onChange: (e) => x(e.target.value),
		style: $a.textarea
	}), e.createElement("div", { style: {
		display: "flex",
		justifyContent: "flex-end",
		gap: "4px"
	} }, e.createElement("button", {
		type: "button",
		onClick: () => void t.executeCommand(`${Ra}:reset-preset`, { entityId: E.id }),
		style: $a.btnGhost
	}, "프리셋 초기화"), e.createElement("button", {
		type: "button",
		onClick: U,
		style: $a.btnPrimary
	}, "JSON 적용"))) : null, S ? e.createElement("div", { style: {
		fontSize: "11px",
		padding: "5px 8px",
		borderRadius: "4px",
		background: "var(--alid-bg-muted, rgba(128,128,128,0.1))",
		color: S.ok ? "var(--alid-success, #18794e)" : "var(--alid-danger, #b42335)"
	} }, S.message) : null) : null, e.createElement("section", { style: $a.card }, e.createElement("button", {
		type: "button",
		onClick: () => p((e) => !e),
		style: {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			width: "100%",
			border: "none",
			background: "transparent",
			color: "var(--alid-text, inherit)",
			padding: 0,
			cursor: "pointer",
			fontWeight: 600,
			fontSize: "12px"
		}
	}, e.createElement("span", null, `차트 프리셋 갤러리 (${k.length}/${aa.length})`), e.createElement("span", { style: {
		color: "var(--alid-text-muted, #71717a)",
		fontSize: "11px"
	} }, f ? "▾" : "▸")), f ? e.createElement("div", { style: {
		display: "flex",
		flexDirection: "column",
		gap: "8px"
	} }, e.createElement("div", { style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "4px"
	} }, ...ia.map((t) => {
		let n = i === t.id;
		return e.createElement("button", {
			key: t.id,
			type: "button",
			onClick: () => a(t.id),
			style: {
				padding: "3px 8px",
				borderRadius: "var(--alid-control-radius, 4px)",
				border: `1px solid ${n ? "var(--alid-accent, #008FF0)" : "var(--alid-border-subtle, #e4e4e7)"}`,
				background: n ? "var(--alid-accent, #008FF0)" : "var(--alid-bg-muted, transparent)",
				color: n ? "var(--alid-accent-contrast, #ffffff)" : "var(--alid-text-secondary, inherit)",
				cursor: "pointer",
				fontSize: "11px"
			}
		}, t.label);
	})), e.createElement("input", {
		type: "search",
		value: s,
		placeholder: "프리셋·차트 유형 검색 (예: 파형, 상평형, kice-bar)",
		onChange: (e) => c(e.target.value),
		style: $a.input
	}), e.createElement("div", { style: {
		display: "grid",
		gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
		gap: "6px",
		maxHeight: "220px",
		overflowY: "auto"
	} }, ...k.map((t) => {
		let n = D?.preset.id === t.id;
		return e.createElement("button", {
			key: t.id,
			type: "button",
			onClick: () => j(t),
			style: {
				textAlign: "left",
				padding: "7px 8px",
				borderRadius: "var(--alid-radius-small, 6px)",
				border: `1px solid ${n ? "var(--alid-accent, #008FF0)" : "var(--alid-border-subtle, #e4e4e7)"}`,
				background: n ? "var(--alid-accent-soft, rgba(0, 143, 240, 0.12))" : "var(--alid-bg-surface, transparent)",
				color: "var(--alid-text, inherit)",
				cursor: "pointer"
			}
		}, e.createElement("div", { style: {
			fontWeight: 600,
			fontSize: "11.5px"
		} }, t.name), e.createElement("div", { style: {
			fontSize: "10px",
			color: "var(--alid-text-muted, #71717a)",
			marginTop: "2px"
		} }, t.type));
	}))) : null));
}
function to() {
	return {
		panelId: Ba,
		title: "KICE 차트 스튜디오",
		icon: Za,
		defaultZone: "right",
		isolation: "container",
		navigation: {
			group: "document",
			order: 46
		},
		mount(t, n) {
			if (!t) return () => {};
			let r = t.ownerDocument;
			if (!r || typeof r.createElement != "function") return t.textContent = "KICE 차트 스튜디오", () => {
				t.textContent = "";
			};
			let i = f(t);
			return i.render(e.createElement(eo, { context: n })), () => {
				try {
					i.unmount();
				} catch {}
			};
		}
	};
}
// src/tools.ts
function no(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ro(e, t = pa) {
	if (!no(e)) throw Error("INVALID_INPUT: patch must be a JSON object");
	let n = {};
	if (e.presetId !== void 0) {
		if (typeof e.presetId != "string") throw Error("INVALID_INPUT: presetId must be a string");
		let t = oa(e.presetId);
		if (!t) throw Error(`INVALID_INPUT: unknown presetId "${e.presetId}"`);
		Object.assign(n, fa(t));
	}
	if (e.chartType !== void 0) {
		if (typeof e.chartType != "string" || !ca.has(e.chartType)) throw Error(`INVALID_INPUT: unsupported chartType "${String(e.chartType)}"`);
		n.chartType = e.chartType;
	}
	if (e.spec !== void 0 || e.specJson !== void 0) {
		let t = e.spec === void 0 ? JSON.parse(String(e.specJson)) : e.spec, r = br(t);
		if (!r.valid) throw Error(`INVALID_INPUT: invalid KiceChartSpec (${r.errors.map((e) => `${e.path}: ${e.message}`).join("; ")})`);
		let i = t;
		n.chartType = i.type, n.specJson = JSON.stringify(i, null, 2), i.title !== void 0 && e.title === void 0 && (n.title = i.title), i.caption !== void 0 && e.caption === void 0 && (n.caption = i.caption), i.source !== void 0 && e.source === void 0 && (n.source = i.source);
	}
	for (let t of [
		"title",
		"caption",
		"source",
		"xAxisLabel",
		"yAxisLabel",
		"xUnit",
		"yUnit"
	]) if (e[t] !== void 0) {
		if (typeof e[t] != "string" || e[t].length > 400) throw Error(`INVALID_INPUT: ${t} must be a string <= 400 chars`);
		n[t] = e[t];
	}
	if (e.colorScheme !== void 0) {
		if (e.colorScheme !== "light" && e.colorScheme !== "dark") throw Error("INVALID_INPUT: colorScheme must be \"light\" or \"dark\"");
		n.colorScheme = _a(e.colorScheme);
	}
	if (e.themePreset !== void 0) {
		if (e.themePreset !== "kice-print" && e.themePreset !== "kice-gothic") throw Error("INVALID_INPUT: themePreset must be \"kice-print\" or \"kice-gothic\"");
		n.themePreset = ha(e.themePreset);
	}
	if (e.renderMode !== void 0) {
		if (e.renderMode !== "interactive" && e.renderMode !== "print") throw Error("INVALID_INPUT: renderMode must be \"interactive\" or \"print\"");
		n.renderMode = ga(e.renderMode);
	}
	if (e.animate !== void 0) {
		if (typeof e.animate != "boolean") throw Error("INVALID_INPUT: animate must be boolean");
		n.animate = e.animate;
	}
	if (e.tooltip !== void 0) {
		if (typeof e.tooltip != "boolean") throw Error("INVALID_INPUT: tooltip must be boolean");
		n.tooltip = e.tooltip;
	}
	if (e.showValues !== void 0) {
		if (typeof e.showValues != "boolean") throw Error("INVALID_INPUT: showValues must be boolean");
		n.showValues = e.showValues;
	}
	e.backgroundColor !== void 0 && (n.backgroundColor = ba(e.backgroundColor, n.colorScheme ?? t.colorScheme));
	for (let t of [
		"fontScale",
		"dataStrokeWidth",
		"frameStrokeWidth",
		"barWidthRatio",
		"animationDuration"
	]) if (e[t] !== void 0) {
		if (typeof e[t] != "number" || !Number.isFinite(e[t])) throw Error(`INVALID_INPUT: ${t} must be a finite number`);
		n[t] = e[t];
	}
	e.animationEasing !== void 0 && (n.animationEasing = va(e.animationEasing));
	for (let t of [
		"frameStyle",
		"showGrid",
		"gridDash",
		"tickDir",
		"legendPosition",
		"barOrientation",
		"barLayout",
		"lineCurve",
		"markerShape"
	]) e[t] !== void 0 && typeof e[t] == "string" && (n[t] = e[t]);
	if (n.chartType && n.chartType !== t.chartType && n.specJson === void 0) {
		let e = sa(n.chartType);
		n.presetId = e.id, n.specJson = JSON.stringify(e.spec, null, 2);
	}
	return n;
}
function io(e, t) {
	if (!Array.isArray(t) || t.length === 0 || t.length > 50) throw Error("INVALID_INPUT: actions must be a non-empty array of at most 50 items");
	let n = e.exportCanonicalSnapshot?.() ?? {}, r = /* @__PURE__ */ new Map(), i = [];
	for (let e of t) {
		if (!no(e)) throw Error("INVALID_INPUT: each action must be an object");
		if (e.action === "create") {
			if (e.id !== void 0 && (typeof e.id != "string" || !e.id.trim() || r.has(e.id) || Object.hasOwn(n, e.id))) throw Error("INVALID_INPUT: duplicate or invalid create alias");
			let t = `kice-chart-${globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
			r.set(e.id ?? t, t);
		}
	}
	let a = 0, o = [...r.values()], s = (e) => {
		if (typeof e != "string" || !e.trim()) throw Error("INVALID_INPUT: entity id is required");
		return r.get(e) ?? e;
	};
	for (let n of t) {
		let t = n.action;
		if (t === "delete") {
			let t = s(n.id);
			if (!e.getCanonical(t, za) && !o.includes(t)) throw Error(`INVALID_INPUT: unknown KICE chart entity "${t}"`);
			i.push({
				id: t,
				delete: !0
			});
		} else if (t === "move") {
			let t = s(n.id);
			if (!e.getCanonical(t, za) && !o.includes(t)) throw Error(`INVALID_INPUT: unknown KICE chart entity "${t}"`);
			if (n.x !== void 0 || n.y !== void 0) {
				let r = e.getCanonical(t, "core.transform") ?? {
					x: 0,
					y: 0,
					rotation: 0
				}, a = n.x ?? r.x ?? 0, o = n.y ?? r.y ?? 0;
				if (!Number.isFinite(a) || !Number.isFinite(o)) throw Error("INVALID_INPUT: invalid x/y");
				i.push({
					id: t,
					aspect: "core.transform",
					patch: {
						x: a,
						y: o,
						rotation: r.rotation ?? 0
					}
				});
			}
			if (n.width !== void 0 || n.height !== void 0) {
				let r = e.getCanonical(t, "core.bounds") ?? {
					width: 480,
					height: 290
				}, a = n.width ?? r.width ?? 480, o = n.height ?? r.height ?? 290;
				if (!Number.isFinite(a) || !Number.isFinite(o) || a < 160 || o < 120) throw Error("INVALID_INPUT: invalid width/height");
				i.push({
					id: t,
					aspect: "core.bounds",
					patch: {
						width: Math.round(a),
						height: Math.round(o)
					}
				});
			}
		} else if (t === "create") {
			let e = n.id ? s(n.id) : o[a++], t = ro(n.patch ?? {}, pa), r = oa(t.presetId) ?? sa(ma(t.chartType)), c = {
				...fa(r),
				...t
			}, l = n.x ?? 80, u = n.y ?? 80, d = n.width ?? r.defaultWidth, f = n.height ?? r.defaultHeight;
			if (!Number.isFinite(l) || !Number.isFinite(u) || !Number.isFinite(d) || !Number.isFinite(f)) throw Error("INVALID_INPUT: invalid create geometry");
			i.push({
				id: e,
				aspect: "core.transform",
				patch: {
					x: l,
					y: u,
					rotation: 0
				}
			}), i.push({
				id: e,
				aspect: "core.bounds",
				patch: {
					width: Math.max(160, Math.round(d)),
					height: Math.max(120, Math.round(f))
				}
			}), i.push({
				id: e,
				aspect: za,
				patch: c
			});
		} else if (t === "update") {
			let t = s(n.id), r = e.getCanonical(t, za);
			if (!r && !o.includes(t)) throw Error(`INVALID_INPUT: unknown KICE chart entity "${t}"`);
			let a = ro(n.patch ?? {}, r ?? pa);
			i.push({
				id: t,
				aspect: za,
				patch: a
			});
		} else throw Error(`INVALID_INPUT: unsupported action "${String(t)}"`);
	}
	if (i.length > 150) throw Error("INVALID_INPUT: operation budget exceeded");
	return i;
}
function ao(e) {
	let t = e.services?.get("workspace.tools");
	if (!t) return () => {};
	let { world: n } = e, r = [], i = (e, n, i, a, o) => {
		r.push(t.register({
			id: `${Ra}:${e}`,
			description: n,
			inputSchema: {
				type: "object",
				properties: i,
				required: a
			},
			execute: async (e, t) => (t?.signal?.throwIfAborted?.(), o(e ?? {}))
		}));
	};
	try {
		typeof t.registerDescriptor == "function" && r.push(t.registerDescriptor({
			aspect: za,
			description: `수능·평가원 22종(35/35 유형) 통계·과학 도표(KICE Chart). 생성·수정은 반드시 ${Ra}:plan-changes 도구로 제안(prepareChange)하세요.`,
			fields: {
				chartType: `Allowed (${vr.length} types): ${vr.join(", ")}`,
				presetId: `Optional preset id (${aa.map((e) => e.id).join(", ")})`,
				title: "string: 도판 상단 제목 (예: 〈작물별 재배 면적〉)",
				caption: "string: 도판 하단 부제 (예: (가), (나))",
				source: "string: 출처 (예: (기상청), (통계청))",
				themePreset: "Allowed: kice-print, kice-gothic",
				renderMode: "Allowed: interactive, print",
				animate: "boolean: 입장/전환 애니메이션 활성화 여부",
				tooltip: "boolean: 호버/키보드 툴팁 활성화 여부",
				backgroundColor: "string: #rrggbb 또는 transparent",
				specJson: "string: 전체 KiceChartSpec JSON 문자열"
			}
		})), i("catalog", "KICE 차트 22종 프리셋 및 평가원 35개 분류 체계 조회 (읽기 전용).", {
			family: { type: "string" },
			query: { type: "string" }
		}, [], ({ family: e = "all", query: t = "" }) => {
			let n = String(t ?? "").trim().toLowerCase(), r = aa.filter((t) => e && e !== "all" && t.family !== e ? !1 : !n || t.name.toLowerCase().includes(n) || t.type.toLowerCase().includes(n) || t.summary.toLowerCase().includes(n));
			return {
				totalTypes: vr.length,
				families: ia,
				presets: r.map((e) => ({
					id: e.id,
					type: e.type,
					family: e.family,
					name: e.name,
					summary: e.summary,
					defaultWidth: e.defaultWidth,
					defaultHeight: e.defaultHeight
				})),
				taxonomyCount: Cr.length
			};
		}), i("validate", "KiceChartSpec JSON 문자열을 검증하고 오류 경로를 반환합니다 (읽기 전용).", { specJson: { type: "string" } }, ["specJson"], ({ specJson: e }) => {
			try {
				return br(JSON.parse(String(e ?? "")));
			} catch (e) {
				return {
					valid: !1,
					errors: [{
						path: "$",
						message: e instanceof Error ? e.message : "Invalid JSON"
					}]
				};
			}
		}), i("search", "현재 캔버스에 배치된 KICE 차트 엔티티 목록과 스펙 요약 조회 (읽기 전용).", { query: { type: "string" } }, [], ({ query: e = "" }) => {
			let t = String(e ?? "").trim().toLowerCase(), r = [];
			for (let e of n.listEntityIds?.() ?? []) {
				if (n.isAlive && !n.isAlive(e)) continue;
				let i = n.getCanonical(e, za);
				if (!i) continue;
				let a = Da(i), o = `${e} ${a.chartType} ${a.spec.title ?? ""} ${a.spec.caption ?? ""}`.toLowerCase();
				(!t || o.includes(t)) && r.push({
					id: e,
					chartType: a.chartType,
					presetId: a.preset.id,
					title: a.spec.title ?? "",
					caption: a.spec.caption ?? "",
					renderMode: a.renderMode,
					themePreset: a.themePreset,
					transform: n.getCanonical(e, "core.transform"),
					bounds: n.getCanonical(e, "core.bounds")
				});
			}
			return {
				total: r.length,
				entities: r
			};
		}), i("plan-changes", "KICE 차트 생성·수정·이동·삭제 승인 제안 생성. actions는 JSON 배열 문자열입니다.", { actions: { type: "string" } }, ["actions"], ({ actions: e }) => {
			if (typeof t.prepareChange != "function") throw Error("Host update required: workspace.tools.prepareChange is unavailable");
			let r;
			try {
				r = JSON.parse(String(e ?? ""));
			} catch (e) {
				throw Error(`INVALID_INPUT: actions must be valid JSON (${e instanceof Error ? e.message : String(e)})`);
			}
			let i = io(n, r);
			return t.prepareChange(i);
		});
	} catch (e) {
		for (let e of r.reverse()) try {
			e();
		} catch {}
		throw e;
	}
	return () => {
		for (let e of r.splice(0).reverse()) try {
			e();
		} catch {}
	};
}
// src/index.ts
var oo = Object.freeze({ paths: Object.freeze(["M3 3v14h14", "M6 13l3-4 3 2 4-6"]) }), so = Object.freeze({
	"insert-chart": "KICE 차트 추가",
	"set-chart-type": "KICE 차트 유형 변경",
	"update-spec": "KICE 차트 JSON 스펙 업데이트",
	"reset-preset": "KICE 프리셋 초기화",
	"toggle-render-mode": "인터랙티브 / 인쇄 SVG 전환",
	"toggle-color-scheme": "라이트 / 다크 색상 모드 전환",
	"toggle-theme": "KICE 인쇄 / 고딕 테마 전환",
	"replay-animation": "KICE 차트 애니메이션 다시 재생"
}), co = Object.freeze({
	id: za,
	label: "KICE 차트",
	summary: "수능·평가원 스타일 22종(35/35 유형) 인터랙티브·인쇄 통계·과학 도표",
	layout: !0,
	dependsOnCanonical: [
		"core.transform",
		"core.bounds",
		za
	],
	dependsOnComputed: [],
	defaults: pa,
	textFields: [
		"title",
		"caption",
		"source",
		"xAxisLabel",
		"yAxisLabel",
		"xUnit",
		"yUnit"
	],
	textSearchFields: [
		"title",
		"caption",
		"source",
		"xAxisLabel",
		"yAxisLabel"
	],
	derive: wa,
	renderDom: La,
	renderSvg: ka,
	ui: {
		controls: [
			{
				id: "kice-chart.type.selection",
				kind: "segmented",
				field: "chartType",
				label: "차트 유형",
				placement: "selection-bar",
				options: la
			},
			{
				id: "kice-chart.scheme.selection",
				kind: "segmented",
				field: "colorScheme",
				label: "색상",
				placement: "selection-bar",
				options: [{
					label: "라이트",
					value: "light"
				}, {
					label: "다크",
					value: "dark"
				}]
			},
			{
				id: "kice-chart.mode.selection",
				kind: "segmented",
				field: "renderMode",
				label: "표시",
				placement: "selection-bar",
				options: [{
					label: "인터랙티브",
					value: "interactive"
				}, {
					label: "인쇄 SVG",
					value: "print"
				}]
			},
			{
				id: "kice-chart.type.inspector",
				kind: "segmented",
				field: "chartType",
				label: "빠른 차트 전환",
				section: "도판 기본",
				placement: "inspector",
				options: la
			},
			{
				id: "kice-chart.title.inspector",
				kind: "text",
				field: "title",
				label: "도판 제목",
				section: "도판 기본",
				placement: "inspector"
			},
			{
				id: "kice-chart.caption.inspector",
				kind: "text",
				field: "caption",
				label: "하단 부제 ((가)/(나))",
				section: "도판 기본",
				placement: "inspector"
			},
			{
				id: "kice-chart.source.inspector",
				kind: "text",
				field: "source",
				label: "출처",
				section: "도판 기본",
				placement: "inspector"
			},
			{
				id: "kice-chart.scheme.inspector",
				kind: "segmented",
				field: "colorScheme",
				label: "색상 모드",
				description: "시험지 인쇄(라이트) 또는 다크 화면 모드로 전환합니다.",
				section: "테마 및 표시",
				placement: "inspector",
				options: [{
					label: "라이트",
					value: "light"
				}, {
					label: "다크",
					value: "dark"
				}]
			},
			{
				id: "kice-chart.theme.inspector",
				kind: "segmented",
				field: "themePreset",
				label: "서체 프리셋",
				section: "테마 및 표시",
				placement: "inspector",
				options: [{
					label: "평가원 인쇄",
					value: "kice-print"
				}, {
					label: "고딕",
					value: "kice-gothic"
				}]
			},
			{
				id: "kice-chart.mode.inspector",
				kind: "segmented",
				field: "renderMode",
				label: "렌더 방식",
				section: "테마 및 표시",
				placement: "inspector",
				options: [{
					label: "인터랙티브",
					value: "interactive"
				}, {
					label: "인쇄 SVG",
					value: "print"
				}]
			},
			{
				id: "kice-chart.background.inspector",
				kind: "color",
				field: "backgroundColor",
				label: "배경색",
				section: "테마 및 표시",
				placement: "inspector"
			},
			{
				id: "kice-chart.xaxis-label.inspector",
				kind: "text",
				field: "xAxisLabel",
				label: "X축 제목",
				section: "축 및 단위",
				placement: "inspector"
			},
			{
				id: "kice-chart.xaxis-unit.inspector",
				kind: "text",
				field: "xUnit",
				label: "X축 단위",
				section: "축 및 단위",
				placement: "inspector"
			},
			{
				id: "kice-chart.yaxis-label.inspector",
				kind: "text",
				field: "yAxisLabel",
				label: "Y축 제목",
				section: "축 및 단위",
				placement: "inspector"
			},
			{
				id: "kice-chart.yaxis-unit.inspector",
				kind: "text",
				field: "yUnit",
				label: "Y축 단위",
				section: "축 및 단위",
				placement: "inspector"
			},
			{
				id: "kice-chart.frame-style.inspector",
				kind: "segmented",
				field: "frameStyle",
				label: "프레임 형태",
				section: "프레임·격자·범례",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "박스",
						value: "box"
					},
					{
						label: "화살축",
						value: "axes"
					},
					{
						label: "U자",
						value: "u"
					},
					{
						label: "없음",
						value: "none"
					}
				]
			},
			{
				id: "kice-chart.grid.inspector",
				kind: "segmented",
				field: "showGrid",
				label: "격자선",
				section: "프레임·격자·범례",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "켜기",
						value: "on"
					},
					{
						label: "끄기",
						value: "off"
					}
				]
			},
			{
				id: "kice-chart.grid-dash.inspector",
				kind: "segmented",
				field: "gridDash",
				label: "격자 점선",
				section: "프레임·격자·범례",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "조밀",
						value: "fine"
					},
					{
						label: "보통",
						value: "medium"
					},
					{
						label: "성김",
						value: "wide"
					},
					{
						label: "실선",
						value: "solid"
					}
				]
			},
			{
				id: "kice-chart.tick-dir.inspector",
				kind: "segmented",
				field: "tickDir",
				label: "눈금 방향",
				section: "프레임·격자·범례",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "안쪽",
						value: "in"
					},
					{
						label: "바깥",
						value: "out"
					},
					{
						label: "십자",
						value: "cross"
					},
					{
						label: "없음",
						value: "none"
					}
				]
			},
			{
				id: "kice-chart.legend-pos.inspector",
				kind: "segmented",
				field: "legendPosition",
				label: "범례 위치",
				section: "프레임·격자·범례",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "우상",
						value: "top-right"
					},
					{
						label: "좌상",
						value: "top-left"
					},
					{
						label: "아래",
						value: "bottom"
					},
					{
						label: "숨김",
						value: "none"
					}
				]
			},
			{
				id: "kice-chart.font-scale.inspector",
				kind: "slider",
				field: "fontScale",
				label: "글꼴 배율",
				description: "제목·축·눈금·데이터 라벨 크기를 일괄 조절합니다.",
				section: "세부 그래픽",
				placement: "inspector",
				min: .65,
				max: 1.6,
				step: .05
			},
			{
				id: "kice-chart.data-stroke.inspector",
				kind: "slider",
				field: "dataStrokeWidth",
				label: "데이터 선 두께",
				description: "0이면 차트 기본 두께를 사용합니다.",
				section: "세부 그래픽",
				placement: "inspector",
				min: 0,
				max: 4.5,
				step: .1
			},
			{
				id: "kice-chart.frame-stroke.inspector",
				kind: "slider",
				field: "frameStrokeWidth",
				label: "축·테두리 두께",
				description: "0이면 평가원 기본 두께를 사용합니다.",
				section: "세부 그래픽",
				placement: "inspector",
				min: 0,
				max: 2.5,
				step: .1
			},
			{
				id: "kice-chart.bar-orient.inspector",
				kind: "segmented",
				field: "barOrientation",
				label: "막대 방향",
				section: "세부 그래픽",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "세로",
						value: "vertical"
					},
					{
						label: "가로",
						value: "horizontal"
					}
				]
			},
			{
				id: "kice-chart.bar-layout.inspector",
				kind: "segmented",
				field: "barLayout",
				label: "막대 배치",
				section: "세부 그래픽",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "묶음",
						value: "grouped"
					},
					{
						label: "누적",
						value: "stacked"
					},
					{
						label: "100%",
						value: "percent"
					}
				]
			},
			{
				id: "kice-chart.bar-width.inspector",
				kind: "slider",
				field: "barWidthRatio",
				label: "막대 폭 비율",
				section: "세부 그래픽",
				placement: "inspector",
				min: .25,
				max: 1,
				step: .05
			},
			{
				id: "kice-chart.show-values.inspector",
				kind: "toggle",
				field: "showValues",
				label: "값 라벨 표시",
				section: "세부 그래픽",
				placement: "inspector"
			},
			{
				id: "kice-chart.line-curve.inspector",
				kind: "segmented",
				field: "lineCurve",
				label: "선 연결",
				section: "세부 그래픽",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "직선",
						value: "linear"
					},
					{
						label: "곡선",
						value: "smooth"
					},
					{
						label: "계단",
						value: "step-open"
					}
				]
			},
			{
				id: "kice-chart.marker-shape.inspector",
				kind: "segmented",
				field: "markerShape",
				label: "표지 모양",
				section: "세부 그래픽",
				placement: "inspector",
				options: [
					{
						label: "자동",
						value: "auto"
					},
					{
						label: "없음",
						value: "none"
					},
					{
						label: "●",
						value: "circle-solid"
					},
					{
						label: "○",
						value: "circle-hollow"
					},
					{
						label: "■",
						value: "square-solid"
					},
					{
						label: "▲",
						value: "triangle-solid"
					}
				]
			},
			{
				id: "kice-chart.animate.inspector",
				kind: "toggle",
				field: "animate",
				label: "입장·전환 애니메이션",
				section: "애니메이션 및 인터랙션",
				sectionCollapsed: !0,
				placement: "inspector"
			},
			{
				id: "kice-chart.tooltip.inspector",
				kind: "toggle",
				field: "tooltip",
				label: "호버·키보드 툴팁",
				section: "애니메이션 및 인터랙션",
				sectionCollapsed: !0,
				placement: "inspector"
			},
			{
				id: "kice-chart.anim-duration.inspector",
				kind: "slider",
				field: "animationDuration",
				label: "재생 시간(ms)",
				section: "애니메이션 및 인터랙션",
				sectionCollapsed: !0,
				placement: "inspector",
				min: 200,
				max: 2e3,
				step: 50
			},
			{
				id: "kice-chart.anim-easing.inspector",
				kind: "segmented",
				field: "animationEasing",
				label: "가속 곡선",
				section: "애니메이션 및 인터랙션",
				sectionCollapsed: !0,
				placement: "inspector",
				options: [
					{
						label: "스프링",
						value: "spring"
					},
					{
						label: "부드럽게",
						value: "easeOut"
					},
					{
						label: "완만",
						value: "easeInOut"
					},
					{
						label: "선형",
						value: "linear"
					}
				]
			}
		],
		panels: [to()]
	}
});
function lo(e) {
	return e.services?.get("canvas.active-tool-surface")?.get?.() ?? null;
}
function uo(e, t) {
	return typeof t == "string" && t ? e.world?.getCanonical?.(t, za) ? [t] : [] : (lo(e)?.selection?.getSelection?.() ?? []).filter((t) => !!e.world?.getCanonical?.(t, za));
}
function fo(e, t) {
	let n = lo(e)?.host?.history;
	n?.begin?.();
	try {
		let e = t();
		return n?.commit?.(), e;
	} catch (e) {
		throw n?.abort?.(), e;
	}
}
function po(e, t, n, r) {
	let i = e.world;
	if (typeof i.applyCanonicalTransaction == "function") i.applyCanonicalTransaction(t, [{
		id: n,
		aspect: za,
		patch: r
	}]);
	else if (typeof i.patchCanonical == "function") i.patchCanonical(n, za, r);
	else if (typeof i.setCanonical == "function") {
		let e = i.getCanonical(n, za) ?? pa;
		i.setCanonical(n, za, {
			...e,
			...r
		});
	}
}
function mo(e, t, n) {
	try {
		let r = e.services?.get("extensions.preferences")?.get?.(t);
		return typeof r == "string" && r ? r : n;
	} catch {
		return n;
	}
}
var ho = {
	...Ua(wr),
	title: wr.title,
	summary: wr.summary,
	aspects: [co],
	ui: {
		controls: [{
			id: "kice-chart.insert.shelf",
			kind: "action",
			label: "KICE 차트 추가",
			icon: oo,
			commandSymbol: `${Ra}:insert-chart`,
			placement: "tool-shelf",
			requiresSelection: !1
		}, {
			id: "kice-chart.replay.selection",
			kind: "action",
			label: "↻ 재생",
			commandSymbol: `${Ra}:replay-animation`,
			placement: "selection-bar",
			requiresSelection: !0
		}],
		panels: [to()]
	},
	activate(e) {
		let t = !0, n = [], r = () => {
			if (!t) throw Error("비활성화된 KICE 차트 확장 API입니다.");
		}, i = (t = {}) => {
			r();
			let n = e.services?.get("canvas.creation");
			if (!n || typeof n.create != "function") throw Error("canvas.creation 서비스를 찾을 수 없습니다.");
			let i = oa(typeof t.presetId == "string" ? t.presetId : void 0) ?? sa(ma(t.chartType ?? "kice-bar")), a = _a(t.colorScheme ?? mo(e, "defaultColorScheme", "light")), o = fa(i, {
				colorScheme: a,
				themePreset: ha(t.themePreset ?? mo(e, "defaultThemePreset", "kice-print")),
				renderMode: ga(t.renderMode ?? mo(e, "defaultRenderMode", "interactive")),
				animate: typeof t.animate != "boolean" || t.animate,
				tooltip: typeof t.tooltip != "boolean" || t.tooltip,
				backgroundColor: ba(t.backgroundColor, a)
			});
			if (typeof t.specJson == "string" && t.specJson.trim()) {
				let e = JSON.parse(t.specJson), n = br(e);
				if (!n.valid) throw Error(`Invalid KICE spec: ${n.errors[0]?.message ?? "unknown error"}`);
				let r = e;
				o.chartType = r.type, o.specJson = JSON.stringify(r, null, 2), o.title = r.title ?? "", o.caption = r.caption ?? "", o.source = r.source ?? "", o.xAxisLabel = r.xAxis?.label ?? "", o.yAxisLabel = r.yAxis?.label ?? "", o.xUnit = r.xAxis?.unit ?? "", o.yUnit = r.yAxis?.unit ?? "";
			}
			typeof t.title == "string" && (o.title = t.title), typeof t.caption == "string" && (o.caption = t.caption), typeof t.source == "string" && (o.source = t.source);
			let s = typeof t.x == "number" && Number.isFinite(t.x), c = typeof t.y == "number" && Number.isFinite(t.y), l = typeof t.width == "number" && Number.isFinite(t.width) && t.width > 0 ? Math.round(t.width) : i.defaultWidth || 480, u = typeof t.height == "number" && Number.isFinite(t.height) && t.height > 0 ? Math.round(t.height) : i.defaultHeight || 290;
			return n.create({
				caller: `${Ra}:insert-chart`,
				aspects: { [za]: o },
				...s ? { x: t.x } : {},
				...c ? { y: t.y } : {},
				width: l,
				height: u
			});
		}, a = (t = {}) => {
			r();
			let n = uo(e, t.entityId);
			if (n.length === 0) return [];
			let i = oa(typeof t.presetId == "string" ? t.presetId : void 0) ?? sa(ma(t.chartType));
			return fo(e, () => {
				for (let t of n) {
					let n = e.world.getCanonical(t, za) ?? pa, r = _a(n.colorScheme), a = fa(i, {
						colorScheme: r,
						themePreset: ha(n.themePreset),
						renderMode: ga(n.renderMode),
						animate: n.animate !== !1,
						tooltip: n.tooltip !== !1,
						backgroundColor: ba(n.backgroundColor, r),
						animationDuration: n.animationDuration,
						animationEasing: n.animationEasing
					});
					po(e, `${Ra}:set-chart-type`, t, a);
				}
				return n;
			});
		}, o = (t = {}) => {
			r();
			let n = uo(e, t.entityId);
			if (n.length === 0 || typeof t.specJson != "string") return [];
			let i = JSON.parse(t.specJson), a = br(i);
			if (!a.valid) throw Error(`Invalid KICE spec: ${a.errors.map((e) => `${e.path}: ${e.message}`).join("; ")}`);
			let o = i, s = JSON.stringify(o, null, 2);
			return fo(e, () => {
				for (let t of n) po(e, `${Ra}:update-spec`, t, {
					chartType: o.type,
					specJson: s,
					title: o.title ?? "",
					caption: o.caption ?? "",
					source: o.source ?? "",
					xAxisLabel: o.xAxis?.label ?? "",
					yAxisLabel: o.yAxis?.label ?? "",
					xUnit: o.xAxis?.unit ?? "",
					yUnit: o.yAxis?.unit ?? ""
				});
				return n;
			});
		}, s = (t = {}) => {
			r();
			let n = uo(e, t.entityId);
			return n.length === 0 ? [] : fo(e, () => {
				for (let t of n) {
					let n = e.world.getCanonical(t, za) ?? pa, r = oa(n.presetId) ?? sa(ma(n.chartType)), i = _a(n.colorScheme);
					po(e, `${Ra}:reset-preset`, t, fa(r, { colorScheme: i }));
				}
				return n;
			});
		}, c = (t = {}) => {
			r();
			let n = uo(e, t.entityId);
			return n.length === 0 ? [] : fo(e, () => {
				for (let t of n) {
					let n = e.world.getCanonical(t, za) ?? pa;
					po(e, `${Ra}:toggle-render-mode`, t, { renderMode: n.renderMode === "print" ? "interactive" : "print" });
				}
				return n;
			});
		}, l = (t = {}) => {
			r();
			let n = uo(e, t.entityId);
			return n.length === 0 ? [] : fo(e, () => {
				for (let t of n) {
					let n = _a((e.world.getCanonical(t, za) ?? pa).colorScheme) === "dark" ? "light" : "dark";
					po(e, `${Ra}:toggle-color-scheme`, t, {
						colorScheme: n,
						backgroundColor: n === "dark" ? "#151619" : "#FFFFFF"
					});
				}
				return n;
			});
		}, u = (t = {}) => {
			r();
			let n = uo(e, t.entityId);
			return n.length === 0 ? [] : fo(e, () => {
				for (let t of n) {
					let n = e.world.getCanonical(t, za) ?? pa;
					po(e, `${Ra}:toggle-theme`, t, { themePreset: n.themePreset === "kice-gothic" ? "kice-print" : "kice-gothic" });
				}
				return n;
			});
		}, d = () => (r(), Pa()), f = {
			"insert-chart": i,
			"set-chart-type": a,
			"update-spec": o,
			"reset-preset": s,
			"toggle-render-mode": c,
			"toggle-color-scheme": l,
			"toggle-theme": u,
			"replay-animation": d
		};
		try {
			for (let t of Va) {
				let r = f[t];
				if (!r) continue;
				let i = so[t] ?? t;
				n.push(e.commands.register({
					id: `${Ra}:${t}`,
					title: i,
					summary: i,
					shortcutScope: "canvas",
					run: r
				}));
			}
			n.push(ao(e));
		} catch (e) {
			t = !1;
			for (let e of n.reverse()) try {
				e();
			} catch {}
			throw e;
		}
		return {
			api: {
				insertChart: i,
				setChartType: a,
				updateSpec: o,
				resetPreset: s,
				toggleRenderMode: c,
				toggleColorScheme: l,
				toggleTheme: u,
				replayAnimation: d
			},
			dispose: () => {
				if (t) {
					t = !1;
					for (let e of n.splice(0).reverse()) try {
						e();
					} catch {}
				}
			}
		};
	}
};
export { za as CHART_ASPECT_ID, pa as CHART_DEFAULTS, Va as COMMAND_NAMES, Ra as EXTENSION_ID, aa as KICE_PRESETS, Ba as STUDIO_PANEL_ID, Ua as createPackageManifest, ho as default, co as kiceChartAspect, Ya as parseDelimitedText, Xa as parsePasteGrid, io as planKiceChartChanges, Da as resolveKiceChartProps, Ha as settingsSchema, Ga as specToTable, Ja as tableToCsv, Ka as tableToSpec };
