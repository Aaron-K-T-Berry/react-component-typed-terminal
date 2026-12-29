import { n as __esmMin, t as __commonJSMin } from "./runtime-XrdeG17s.js";
//#region ../../node_modules/@ngard/tiny-isequal/index.js
var require_tiny_isequal = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: !0 }), exports.isEqual = function() {
		var e = Object.prototype.toString, r = Object.getPrototypeOf, t = Object.getOwnPropertySymbols ? function(e) {
			return Object.keys(e).concat(Object.getOwnPropertySymbols(e));
		} : Object.keys;
		return function(n, a) {
			return function n(a, c, u) {
				var i, s, l, o = e.call(a), f = e.call(c);
				if (a === c) return !0;
				if (null == a || null == c) return !1;
				if (u.indexOf(a) > -1 && u.indexOf(c) > -1) return !0;
				if (u.push(a, c), o != f) return !1;
				if (i = t(a), s = t(c), i.length != s.length || i.some(function(e) {
					return !n(a[e], c[e], u);
				})) return !1;
				switch (o.slice(8, -1)) {
					case "Symbol": return a.valueOf() == c.valueOf();
					case "Date":
					case "Number": return +a == +c || +a != +a && +c != +c;
					case "RegExp":
					case "Function":
					case "String":
					case "Boolean": return "" + a == "" + c;
					case "Set":
					case "Map":
						i = a.entries(), s = c.entries();
						do
							if (!n((l = i.next()).value, s.next().value, u)) return !1;
						while (!l.done);
						return !0;
					case "ArrayBuffer": a = new Uint8Array(a), c = new Uint8Array(c);
					case "DataView": a = new Uint8Array(a.buffer), c = new Uint8Array(c.buffer);
					case "Float32Array":
					case "Float64Array":
					case "Int8Array":
					case "Int16Array":
					case "Int32Array":
					case "Uint8Array":
					case "Uint16Array":
					case "Uint32Array":
					case "Uint8ClampedArray":
					case "Arguments":
					case "Array":
						if (a.length != c.length) return !1;
						for (l = 0; l < a.length; l++) if ((l in a || l in c) && (l in a != l in c || !n(a[l], c[l], u))) return !1;
						return !0;
					case "Object": return n(r(a), r(c), u);
					default: return !1;
				}
			}(n, a, []);
		};
	}();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js
function _objectWithoutPropertiesLoose(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
var init_objectWithoutPropertiesLoose = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@adobe/css-tools/dist/index.mjs
function $parcel$defineInteropFlag(a) {
	Object.defineProperty(a, "__esModule", {
		value: true,
		configurable: true
	});
}
function $parcel$export(e, n, v, s) {
	Object.defineProperty(e, n, {
		get: v,
		set: s,
		enumerable: true,
		configurable: true
	});
}
/**
* Trim `str`.
*/ function $d708735ed1303b43$var$trim(str) {
	return str ? str.trim() : "";
}
/**
* Adds non-enumerable parent node reference to each node.
*/ function $d708735ed1303b43$var$addParent(obj, parent) {
	const isNode = obj && typeof obj.type === "string";
	const childParent = isNode ? obj : parent;
	for (const k in obj) {
		const value = obj[k];
		if (Array.isArray(value)) value.forEach((v) => {
			$d708735ed1303b43$var$addParent(v, childParent);
		});
		else if (value && typeof value === "object") $d708735ed1303b43$var$addParent(value, childParent);
	}
	if (isNode) Object.defineProperty(obj, "parent", {
		configurable: true,
		writable: true,
		enumerable: false,
		value: parent || null
	});
	return obj;
}
var $009ddb00d3ec72b8$exports, $009ddb00d3ec72b8$export$2e2bcd8739ae039, $0865a9fb4cc365fe$exports, $0865a9fb4cc365fe$export$2e2bcd8739ae039, $b2e137848b48cf4f$export$9be5dd6e61d5d73a, $d708735ed1303b43$var$commentre, $d708735ed1303b43$export$98e6a39c04603d36, $d708735ed1303b43$export$2e2bcd8739ae039, $149c1bd638913645$export$98e6a39c04603d36;
var init_dist = __esmMin((() => {
	$009ddb00d3ec72b8$exports = {};
	$parcel$defineInteropFlag($009ddb00d3ec72b8$exports);
	$parcel$export($009ddb00d3ec72b8$exports, "default", () => $009ddb00d3ec72b8$export$2e2bcd8739ae039);
	$009ddb00d3ec72b8$export$2e2bcd8739ae039 = class extends Error {
		constructor(filename, msg, lineno, column, css) {
			super(filename + ":" + lineno + ":" + column + ": " + msg);
			this.reason = msg;
			this.filename = filename;
			this.line = lineno;
			this.column = column;
			this.source = css;
		}
	};
	$0865a9fb4cc365fe$exports = {};
	$parcel$defineInteropFlag($0865a9fb4cc365fe$exports);
	$parcel$export($0865a9fb4cc365fe$exports, "default", () => $0865a9fb4cc365fe$export$2e2bcd8739ae039);
	$0865a9fb4cc365fe$export$2e2bcd8739ae039 = class {
		constructor(start, end, source) {
			this.start = start;
			this.end = end;
			this.source = source;
		}
	};
	$parcel$export({}, "CssTypes", () => $b2e137848b48cf4f$export$9be5dd6e61d5d73a);
	(function(CssTypes) {
		CssTypes["stylesheet"] = "stylesheet";
		CssTypes["rule"] = "rule";
		CssTypes["declaration"] = "declaration";
		CssTypes["comment"] = "comment";
		CssTypes["container"] = "container";
		CssTypes["charset"] = "charset";
		CssTypes["document"] = "document";
		CssTypes["customMedia"] = "custom-media";
		CssTypes["fontFace"] = "font-face";
		CssTypes["host"] = "host";
		CssTypes["import"] = "import";
		CssTypes["keyframes"] = "keyframes";
		CssTypes["keyframe"] = "keyframe";
		CssTypes["layer"] = "layer";
		CssTypes["media"] = "media";
		CssTypes["namespace"] = "namespace";
		CssTypes["page"] = "page";
		CssTypes["startingStyle"] = "starting-style";
		CssTypes["supports"] = "supports";
	})($b2e137848b48cf4f$export$9be5dd6e61d5d73a || ($b2e137848b48cf4f$export$9be5dd6e61d5d73a = {}));
	$d708735ed1303b43$var$commentre = /\/\*[^]*?(?:\*\/|$)/g;
	$d708735ed1303b43$export$98e6a39c04603d36 = (css, options) => {
		options = options || {};
		/**
		* Positional.
		*/ let lineno = 1;
		let column = 1;
		/**
		* Update lineno and column based on `str`.
		*/ function updatePosition(str) {
			const lines = str.match(/\n/g);
			if (lines) lineno += lines.length;
			const i = str.lastIndexOf("\n");
			column = ~i ? str.length - i : column + str.length;
		}
		/**
		* Mark position and patch `node.position`.
		*/ function position() {
			const start = {
				line: lineno,
				column
			};
			return function(node) {
				node.position = new $0865a9fb4cc365fe$export$2e2bcd8739ae039(start, {
					line: lineno,
					column
				}, options?.source || "");
				whitespace();
				return node;
			};
		}
		/**
		* Error `msg`.
		*/ const errorsList = [];
		function error(msg) {
			const err = new $009ddb00d3ec72b8$export$2e2bcd8739ae039(options?.source || "", msg, lineno, column, css);
			if (options?.silent) errorsList.push(err);
			else throw err;
		}
		/**
		* Parse stylesheet.
		*/ function stylesheet() {
			const rulesList = rules();
			return {
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.stylesheet,
				stylesheet: {
					source: options?.source,
					rules: rulesList,
					parsingErrors: errorsList
				}
			};
		}
		/**
		* Opening brace.
		*/ function open() {
			return match(/^{\s*/);
		}
		/**
		* Closing brace.
		*/ function close() {
			return match(/^}/);
		}
		/**
		* Parse ruleset.
		*/ function rules() {
			let node;
			const rules = [];
			whitespace();
			comments(rules);
			while (css.length && css.charAt(0) !== "}" && (node = atrule() || rule())) if (node) {
				rules.push(node);
				comments(rules);
			}
			return rules;
		}
		/**
		* Match `re` and return captures.
		*/ function match(re) {
			const m = re.exec(css);
			if (!m) return;
			const str = m[0];
			updatePosition(str);
			css = css.slice(str.length);
			return m;
		}
		/**
		* Parse whitespace.
		*/ function whitespace() {
			match(/^\s*/);
		}
		/**
		* Parse comments;
		*/ function comments(rules) {
			let c;
			rules = rules || [];
			while (c = comment()) if (c) rules.push(c);
			return rules;
		}
		/**
		* Parse comment.
		*/ function comment() {
			const pos = position();
			if ("/" !== css.charAt(0) || "*" !== css.charAt(1)) return;
			const m = match(/^\/\*[^]*?\*\//);
			if (!m) return error("End of comment missing");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.comment,
				comment: m[0].slice(2, -2)
			});
		}
		function findClosingParenthese(str, start, depth) {
			let ptr = start + 1;
			let found = false;
			let closeParentheses = str.indexOf(")", ptr);
			while (!found && closeParentheses !== -1) {
				const nextParentheses = str.indexOf("(", ptr);
				if (nextParentheses !== -1 && nextParentheses < closeParentheses) {
					ptr = findClosingParenthese(str, nextParentheses + 1, depth + 1) + 1;
					closeParentheses = str.indexOf(")", ptr);
				} else found = true;
			}
			if (found && closeParentheses !== -1) return closeParentheses;
			else return -1;
		}
		/**
		* Parse selector.
		*/ function selector() {
			const m = match(/^([^{]+)/);
			if (!m) return;
			let res = $d708735ed1303b43$var$trim(m[0]).replace($d708735ed1303b43$var$commentre, "");
			if (res.indexOf(",") === -1) return [res];
			let ptr = 0;
			let startParentheses = res.indexOf("(", ptr);
			while (startParentheses !== -1) {
				const closeParentheses = findClosingParenthese(res, startParentheses, 0);
				if (closeParentheses === -1) break;
				ptr = closeParentheses + 1;
				res = res.substring(0, startParentheses) + res.substring(startParentheses, closeParentheses).replace(/,/g, "‌") + res.substring(closeParentheses);
				startParentheses = res.indexOf("(", ptr);
			}
			res = res.replace(/("|')(?:\\\1|.)*?\1/g, (m) => m.replace(/,/g, "‌"));
			return res.split(",").map((s) => {
				return $d708735ed1303b43$var$trim(s.replace(/\u200C/g, ","));
			});
		}
		/**
		* Parse declaration.
		*/ function declaration() {
			const pos = position();
			const propMatch = match(/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/);
			if (!propMatch) return;
			const propValue = $d708735ed1303b43$var$trim(propMatch[0]);
			if (!match(/^:\s*/)) return error("property missing ':'");
			const val = match(/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/);
			const ret = pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.declaration,
				property: propValue.replace($d708735ed1303b43$var$commentre, ""),
				value: val ? $d708735ed1303b43$var$trim(val[0]).replace($d708735ed1303b43$var$commentre, "") : ""
			});
			match(/^[;\s]*/);
			return ret;
		}
		/**
		* Parse declarations.
		*/ function declarations() {
			const decls = [];
			if (!open()) return error("missing '{'");
			comments(decls);
			let decl;
			while (decl = declaration()) if (decl) {
				decls.push(decl);
				comments(decls);
			}
			if (!close()) return error("missing '}'");
			return decls;
		}
		/**
		* Parse keyframe.
		*/ function keyframe() {
			let m;
			const vals = [];
			const pos = position();
			while (m = match(/^((\d+\.\d+|\.\d+|\d+)%?|[a-z]+)\s*/)) {
				vals.push(m[1]);
				match(/^,\s*/);
			}
			if (!vals.length) return;
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.keyframe,
				values: vals,
				declarations: declarations() || []
			});
		}
		/**
		* Parse keyframes.
		*/ function atkeyframes() {
			const pos = position();
			const m1 = match(/^@([-\w]+)?keyframes\s*/);
			if (!m1) return;
			const vendor = m1[1];
			const m2 = match(/^([-\w]+)\s*/);
			if (!m2) return error("@keyframes missing name");
			const name = m2[1];
			if (!open()) return error("@keyframes missing '{'");
			let frame;
			let frames = comments();
			while (frame = keyframe()) {
				frames.push(frame);
				frames = frames.concat(comments());
			}
			if (!close()) return error("@keyframes missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.keyframes,
				name,
				vendor,
				keyframes: frames
			});
		}
		/**
		* Parse supports.
		*/ function atsupports() {
			const pos = position();
			const m = match(/^@supports *([^{]+)/);
			if (!m) return;
			const supports = $d708735ed1303b43$var$trim(m[1]);
			if (!open()) return error("@supports missing '{'");
			const style = comments().concat(rules());
			if (!close()) return error("@supports missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.supports,
				supports,
				rules: style
			});
		}
		/**
		* Parse host.
		*/ function athost() {
			const pos = position();
			if (!match(/^@host\s*/)) return;
			if (!open()) return error("@host missing '{'");
			const style = comments().concat(rules());
			if (!close()) return error("@host missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.host,
				rules: style
			});
		}
		/**
		* Parse container.
		*/ function atcontainer() {
			const pos = position();
			const m = match(/^@container *([^{]+)/);
			if (!m) return;
			const container = $d708735ed1303b43$var$trim(m[1]);
			if (!open()) return error("@container missing '{'");
			const style = comments().concat(rules());
			if (!close()) return error("@container missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.container,
				container,
				rules: style
			});
		}
		/**
		* Parse container.
		*/ function atlayer() {
			const pos = position();
			const m = match(/^@layer *([^{;@]+)/);
			if (!m) return;
			const layer = $d708735ed1303b43$var$trim(m[1]);
			if (!open()) {
				match(/^[;\s]*/);
				return pos({
					type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.layer,
					layer
				});
			}
			const style = comments().concat(rules());
			if (!close()) return error("@layer missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.layer,
				layer,
				rules: style
			});
		}
		/**
		* Parse media.
		*/ function atmedia() {
			const pos = position();
			const m = match(/^@media *([^{]+)/);
			if (!m) return;
			const media = $d708735ed1303b43$var$trim(m[1]);
			if (!open()) return error("@media missing '{'");
			const style = comments().concat(rules());
			if (!close()) return error("@media missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.media,
				media,
				rules: style
			});
		}
		/**
		* Parse custom-media.
		*/ function atcustommedia() {
			const pos = position();
			const m = match(/^@custom-media\s+(--\S+)\s*([^{;\s][^{;]*);/);
			if (!m) return;
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.customMedia,
				name: $d708735ed1303b43$var$trim(m[1]),
				media: $d708735ed1303b43$var$trim(m[2])
			});
		}
		/**
		* Parse paged media.
		*/ function atpage() {
			const pos = position();
			if (!match(/^@page */)) return;
			const sel = selector() || [];
			if (!open()) return error("@page missing '{'");
			let decls = comments();
			let decl;
			while (decl = declaration()) {
				decls.push(decl);
				decls = decls.concat(comments());
			}
			if (!close()) return error("@page missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.page,
				selectors: sel,
				declarations: decls
			});
		}
		/**
		* Parse document.
		*/ function atdocument() {
			const pos = position();
			const m = match(/^@([-\w]+)?document *([^{]+)/);
			if (!m) return;
			const vendor = $d708735ed1303b43$var$trim(m[1]);
			const doc = $d708735ed1303b43$var$trim(m[2]);
			if (!open()) return error("@document missing '{'");
			const style = comments().concat(rules());
			if (!close()) return error("@document missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.document,
				document: doc,
				vendor,
				rules: style
			});
		}
		/**
		* Parse font-face.
		*/ function atfontface() {
			const pos = position();
			if (!match(/^@font-face\s*/)) return;
			if (!open()) return error("@font-face missing '{'");
			let decls = comments();
			let decl;
			while (decl = declaration()) {
				decls.push(decl);
				decls = decls.concat(comments());
			}
			if (!close()) return error("@font-face missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.fontFace,
				declarations: decls
			});
		}
		/**
		* Parse starting style.
		*/ function atstartingstyle() {
			const pos = position();
			if (!match(/^@starting-style\s*/)) return;
			if (!open()) return error("@starting-style missing '{'");
			const style = comments().concat(rules());
			if (!close()) return error("@starting-style missing '}'");
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.startingStyle,
				rules: style
			});
		}
		/**
		* Parse import
		*/ const atimport = _compileAtrule("import");
		/**
		* Parse charset
		*/ const atcharset = _compileAtrule("charset");
		/**
		* Parse namespace
		*/ const atnamespace = _compileAtrule("namespace");
		/**
		* Parse non-block at-rules
		*/ function _compileAtrule(name) {
			const re = new RegExp("^@" + name + "\\s*((?::?[^;'\"]|\"(?:\\\\\"|[^\"])*?\"|'(?:\\\\'|[^'])*?')+)(?:;|$)");
			return function() {
				const pos = position();
				const m = match(re);
				if (!m) return;
				const ret = { type: name };
				ret[name] = m[1].trim();
				return pos(ret);
			};
		}
		/**
		* Parse at rule.
		*/ function atrule() {
			if (css[0] !== "@") return;
			return atkeyframes() || atmedia() || atcustommedia() || atsupports() || atimport() || atcharset() || atnamespace() || atdocument() || atpage() || athost() || atfontface() || atcontainer() || atstartingstyle() || atlayer();
		}
		/**
		* Parse rule.
		*/ function rule() {
			const pos = position();
			const sel = selector();
			if (!sel) return error("selector missing");
			comments();
			return pos({
				type: $b2e137848b48cf4f$export$9be5dd6e61d5d73a.rule,
				selectors: sel,
				declarations: declarations() || []
			});
		}
		return $d708735ed1303b43$var$addParent(stylesheet());
	};
	$d708735ed1303b43$export$2e2bcd8739ae039 = $d708735ed1303b43$export$98e6a39c04603d36;
	$149c1bd638913645$export$98e6a39c04603d36 = $d708735ed1303b43$export$2e2bcd8739ae039;
}));
//#endregion
export { require_tiny_isequal as a, init_objectWithoutPropertiesLoose as i, init_dist as n, _objectWithoutPropertiesLoose as r, $149c1bd638913645$export$98e6a39c04603d36 as t };
