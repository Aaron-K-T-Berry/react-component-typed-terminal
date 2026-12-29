import { a as __toESM, n as __esmMin, r as __exportAll } from "./runtime-XrdeG17s.js";
import { E as init_dist$1, T as $ } from "./runtime-ASpZ_Zfq.js";
import { C as computeAccessibleDescription, L as require_picocolors_browser, T as require_build, _ as require_redent, b as init_dist$2, g as require_css_escape, x as computeAccessibleName, y as require_lz_string } from "./runtime-waZwIUOQ.js";
import { i as init_objectWithoutPropertiesLoose, n as init_dist$3, r as _objectWithoutPropertiesLoose, t as $149c1bd638913645$export$98e6a39c04603d36 } from "./runtime-uyUK6Yp-.js";
import { _ as init_display, c as diff, d as assertTypes, f as getType, g as ordinal, h as noop, i as isMockFunction, l as init_diff, m as isObject, o as init_error, p as init_helpers, r as init_dist$4, s as processError, u as printDiffOrStringify, v as inspect, y as stringify } from "./runtime-C3do131-.js";
import { a as use, i as init_chai, o as utils_exports } from "./runtime-Ccjv7Z41.js";
import { r as require_lib } from "./runtime-B5w-DKVn.js";
//#region ../../node_modules/@testing-library/dom/dist/@testing-library/dom.esm.js
var dom_esm_exports = /* @__PURE__ */ __exportAll({
	buildQueries: () => buildQueries,
	configure: () => configure,
	createEvent: () => createEvent$1,
	findAllByAltText: () => findAllByAltText,
	findAllByDisplayValue: () => findAllByDisplayValue,
	findAllByLabelText: () => findAllByLabelText,
	findAllByPlaceholderText: () => findAllByPlaceholderText,
	findAllByRole: () => findAllByRole,
	findAllByTestId: () => findAllByTestId,
	findAllByText: () => findAllByText,
	findAllByTitle: () => findAllByTitle,
	findByAltText: () => findByAltText,
	findByDisplayValue: () => findByDisplayValue,
	findByLabelText: () => findByLabelText,
	findByPlaceholderText: () => findByPlaceholderText,
	findByRole: () => findByRole,
	findByTestId: () => findByTestId,
	findByText: () => findByText,
	findByTitle: () => findByTitle,
	fireEvent: () => fireEvent,
	getAllByAltText: () => getAllByAltText,
	getAllByDisplayValue: () => getAllByDisplayValue,
	getAllByLabelText: () => getAllByLabelTextWithSuggestions,
	getAllByPlaceholderText: () => getAllByPlaceholderText,
	getAllByRole: () => getAllByRole,
	getAllByTestId: () => getAllByTestId,
	getAllByText: () => getAllByText,
	getAllByTitle: () => getAllByTitle,
	getByAltText: () => getByAltText,
	getByDisplayValue: () => getByDisplayValue,
	getByLabelText: () => getByLabelTextWithSuggestions,
	getByPlaceholderText: () => getByPlaceholderText,
	getByRole: () => getByRole,
	getByTestId: () => getByTestId,
	getByText: () => getByText,
	getByTitle: () => getByTitle,
	getConfig: () => getConfig,
	getDefaultNormalizer: () => getDefaultNormalizer,
	getElementError: () => getElementError,
	getMultipleElementsFoundError: () => getMultipleElementsFoundError,
	getNodeText: () => getNodeText,
	getQueriesForElement: () => getQueriesForElement,
	getRoles: () => getRoles,
	getSuggestedQuery: () => getSuggestedQuery,
	isInaccessible: () => isInaccessible,
	logDOM: () => logDOM,
	logRoles: () => logRoles,
	makeFindQuery: () => makeFindQuery,
	makeGetAllQuery: () => makeGetAllQuery,
	makeSingleQuery: () => makeSingleQuery,
	prettyDOM: () => prettyDOM,
	prettyFormat: () => import_build,
	queries: () => queries,
	queryAllByAltText: () => queryAllByAltTextWithSuggestions,
	queryAllByAttribute: () => queryAllByAttribute,
	queryAllByDisplayValue: () => queryAllByDisplayValueWithSuggestions,
	queryAllByLabelText: () => queryAllByLabelTextWithSuggestions,
	queryAllByPlaceholderText: () => queryAllByPlaceholderTextWithSuggestions,
	queryAllByRole: () => queryAllByRoleWithSuggestions,
	queryAllByTestId: () => queryAllByTestIdWithSuggestions,
	queryAllByText: () => queryAllByTextWithSuggestions,
	queryAllByTitle: () => queryAllByTitleWithSuggestions,
	queryByAltText: () => queryByAltText,
	queryByAttribute: () => queryByAttribute,
	queryByDisplayValue: () => queryByDisplayValue,
	queryByLabelText: () => queryByLabelText,
	queryByPlaceholderText: () => queryByPlaceholderText,
	queryByRole: () => queryByRole,
	queryByTestId: () => queryByTestId,
	queryByText: () => queryByText,
	queryByTitle: () => queryByTitle,
	queryHelpers: () => queryHelpers,
	screen: () => screen,
	waitFor: () => waitForWrapper,
	waitForElementToBeRemoved: () => waitForElementToBeRemoved,
	within: () => getQueriesForElement,
	wrapAllByQueryWithSuggestion: () => wrapAllByQueryWithSuggestion,
	wrapSingleQueryWithSuggestion: () => wrapSingleQueryWithSuggestion
});
/**
* Source: https://github.com/facebook/jest/blob/e7bb6a1e26ffab90611b2593912df15b69315611/packages/pretty-format/src/plugins/DOMElement.ts
*/
/* istanbul ignore file */
function escapeHTML(str) {
	return str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function nodeIsText(node) {
	return node.nodeType === TEXT_NODE$1;
}
function nodeIsComment(node) {
	return node.nodeType === COMMENT_NODE$1;
}
function nodeIsFragment(node) {
	return node.nodeType === FRAGMENT_NODE;
}
function createDOMElementFilter(filterNode) {
	return {
		test: (val) => {
			var _val$constructor2;
			return ((val == null || (_val$constructor2 = val.constructor) == null ? void 0 : _val$constructor2.name) || isCustomElement$1(val)) && testNode(val);
		},
		serialize: (node, config, indentation, depth, refs, printer) => {
			if (nodeIsText(node)) return printText(node.data, config);
			if (nodeIsComment(node)) return printComment(node.data, config);
			const type = nodeIsFragment(node) ? "DocumentFragment" : node.tagName.toLowerCase();
			if (++depth > config.maxDepth) return printElementAsLeaf(type, config);
			return printElement(type, printProps(nodeIsFragment(node) ? [] : Array.from(node.attributes).map((attr) => attr.name).sort(), nodeIsFragment(node) ? {} : Array.from(node.attributes).reduce((props, attribute) => {
				props[attribute.name] = attribute.value;
				return props;
			}, {}), config, indentation + config.indent, depth, refs, printer), printChildren(Array.prototype.slice.call(node.childNodes || node.children).filter(filterNode), config, indentation + config.indent, depth, refs, printer), config, indentation);
		}
	};
}
function getCodeFrame(frame) {
	const locationStart = frame.indexOf("(") + 1;
	const locationEnd = frame.indexOf(")");
	const frameLocation = frame.slice(locationStart, locationEnd);
	const frameLocationElements = frameLocation.split(":");
	const _ref = [
		frameLocationElements[0],
		parseInt(frameLocationElements[1], 10),
		parseInt(frameLocationElements[2], 10)
	], filename = _ref[0], line = _ref[1], column = _ref[2];
	let rawFileContents = "";
	try {
		rawFileContents = readFileSync(filename, "utf-8");
	} catch {
		return "";
	}
	const codeFrame = codeFrameColumns(rawFileContents, { start: {
		line,
		column
	} }, {
		highlightCode: true,
		linesBelow: 0
	});
	return picocolors.dim(frameLocation) + "\n" + codeFrame + "\n";
}
function getUserCodeFrame() {
	/* istanbul ignore next */
	if (!readFileSync || !codeFrameColumns) return "";
	return getCodeFrame((/* @__PURE__ */ new Error()).stack.split("\n").slice(1).find((frame) => !frame.includes("node_modules/")));
}
function jestFakeTimersAreEnabled() {
	/* istanbul ignore else */
	if (typeof jest !== "undefined" && jest !== null) return setTimeout._isMockFunction === true || Object.prototype.hasOwnProperty.call(setTimeout, "clock");
	// istanbul ignore next
	return false;
}
function getDocument$1() {
	/* istanbul ignore if */
	if (typeof window === "undefined") throw new Error("Could not find default container");
	return window.document;
}
function getWindowFromNode(node) {
	if (node.defaultView) return node.defaultView;
	else if (node.ownerDocument && node.ownerDocument.defaultView) return node.ownerDocument.defaultView;
	else if (node.window) return node.window;
	else if (node.ownerDocument && node.ownerDocument.defaultView === null) throw new Error("It looks like the window object is not available for the provided node.");
	else if (node.then instanceof Function) throw new Error("It looks like you passed a Promise object instead of a DOM node. Did you do something like `fireEvent.click(screen.findBy...` when you meant to use a `getBy` query `fireEvent.click(screen.getBy...`, or await the findBy query `fireEvent.click(await screen.findBy...`?");
	else if (Array.isArray(node)) throw new Error("It looks like you passed an Array instead of a DOM node. Did you do something like `fireEvent.click(screen.getAllBy...` when you meant to use a `getBy` query `fireEvent.click(screen.getBy...`?");
	else if (typeof node.debug === "function" && typeof node.logTestingPlaygroundURL === "function") throw new Error("It looks like you passed a `screen` object. Did you do something like `fireEvent.click(screen, ...` when you meant to use a query, e.g. `fireEvent.click(screen.getBy..., `?");
	else throw new Error("The given node is not an Element, the node type is: " + typeof node + ".");
}
function checkContainerType(container) {
	if (!container || !(typeof container.querySelector === "function") || !(typeof container.querySelectorAll === "function")) throw new TypeError("Expected container to be an Element, a Document or a DocumentFragment but got " + getTypeName(container) + ".");
	function getTypeName(object) {
		if (typeof object === "object") return object === null ? "null" : object.constructor.name;
		return typeof object;
	}
}
function filterCommentsAndDefaultIgnoreTagsTags(value) {
	return value.nodeType !== COMMENT_NODE && (value.nodeType !== ELEMENT_NODE || !value.matches(getConfig().defaultIgnore));
}
function prettyDOM(dom, maxLength, options) {
	if (options === void 0) options = {};
	if (!dom) dom = getDocument$1().body;
	if (typeof maxLength !== "number") maxLength = typeof process !== "undefined" && typeof process.env !== "undefined" && process.env.DEBUG_PRINT_LIMIT || 7e3;
	if (maxLength === 0) return "";
	if (dom.documentElement) dom = dom.documentElement;
	let domTypeName = typeof dom;
	if (domTypeName === "object") domTypeName = dom.constructor.name;
	else dom = {};
	if (!("outerHTML" in dom)) throw new TypeError("Expected an element or document but got " + domTypeName);
	const _options = options, _options$filterNode = _options.filterNode, filterNode = _options$filterNode === void 0 ? filterCommentsAndDefaultIgnoreTagsTags : _options$filterNode, prettyFormatOptions = _objectWithoutPropertiesLoose(_options, _excluded$1);
	const debugContent = import_build.format(dom, {
		plugins: [createDOMElementFilter(filterNode), DOMCollection],
		printFunctionName: false,
		highlight: shouldHighlight(),
		...prettyFormatOptions
	});
	return maxLength !== void 0 && dom.outerHTML.length > maxLength ? debugContent.slice(0, maxLength) + "..." : debugContent;
}
function runWithExpensiveErrorDiagnosticsDisabled(callback) {
	try {
		config._disableExpensiveErrorDiagnostics = true;
		return callback();
	} finally {
		config._disableExpensiveErrorDiagnostics = false;
	}
}
function configure(newConfig) {
	if (typeof newConfig === "function") newConfig = newConfig(config);
	config = {
		...config,
		...newConfig
	};
}
function getConfig() {
	return config;
}
function getTextContent(node) {
	if (labelledNodeNames.includes(node.nodeName.toLowerCase())) return "";
	if (node.nodeType === TEXT_NODE) return node.textContent;
	return Array.from(node.childNodes).map((childNode) => getTextContent(childNode)).join("");
}
function getLabelContent(element) {
	let textContent;
	if (element.tagName.toLowerCase() === "label") textContent = getTextContent(element);
	else textContent = element.value || element.textContent;
	return textContent;
}
function getRealLabels(element) {
	if (element.labels !== void 0) {
		var _labels;
		return (_labels = element.labels) != null ? _labels : [];
	}
	if (!isLabelable(element)) return [];
	const labels = element.ownerDocument.querySelectorAll("label");
	return Array.from(labels).filter((label) => label.control === element);
}
function isLabelable(element) {
	return /BUTTON|METER|OUTPUT|PROGRESS|SELECT|TEXTAREA/.test(element.tagName) || element.tagName === "INPUT" && element.getAttribute("type") !== "hidden";
}
function getLabels(container, element, _temp) {
	let _ref$selector = (_temp === void 0 ? {} : _temp).selector, selector = _ref$selector === void 0 ? "*" : _ref$selector;
	const ariaLabelledBy = element.getAttribute("aria-labelledby");
	const labelsId = ariaLabelledBy ? ariaLabelledBy.split(" ") : [];
	return labelsId.length ? labelsId.map((labelId) => {
		const labellingElement = container.querySelector("[id=\"" + labelId + "\"]");
		return labellingElement ? {
			content: getLabelContent(labellingElement),
			formControl: null
		} : {
			content: "",
			formControl: null
		};
	}) : Array.from(getRealLabels(element)).map((label) => {
		return {
			content: getLabelContent(label),
			formControl: Array.from(label.querySelectorAll("button, input, meter, output, progress, select, textarea")).filter((formControlElement) => formControlElement.matches(selector))[0]
		};
	});
}
function assertNotNullOrUndefined(matcher) {
	if (matcher === null || matcher === void 0) throw new Error("It looks like " + matcher + " was passed instead of a matcher. Did you do something like getByText(" + matcher + ")?");
}
function fuzzyMatches(textToMatch, node, matcher, normalizer) {
	if (typeof textToMatch !== "string") return false;
	assertNotNullOrUndefined(matcher);
	const normalizedText = normalizer(textToMatch);
	if (typeof matcher === "string" || typeof matcher === "number") return normalizedText.toLowerCase().includes(matcher.toString().toLowerCase());
	else if (typeof matcher === "function") return matcher(normalizedText, node);
	else return matchRegExp(matcher, normalizedText);
}
function matches$1(textToMatch, node, matcher, normalizer) {
	if (typeof textToMatch !== "string") return false;
	assertNotNullOrUndefined(matcher);
	const normalizedText = normalizer(textToMatch);
	if (matcher instanceof Function) return matcher(normalizedText, node);
	else if (matcher instanceof RegExp) return matchRegExp(matcher, normalizedText);
	else return normalizedText === String(matcher);
}
function getDefaultNormalizer(_temp) {
	let _ref = _temp === void 0 ? {} : _temp, _ref$trim = _ref.trim, trim = _ref$trim === void 0 ? true : _ref$trim, _ref$collapseWhitespa = _ref.collapseWhitespace, collapseWhitespace = _ref$collapseWhitespa === void 0 ? true : _ref$collapseWhitespa;
	return (text) => {
		let normalizedText = text;
		normalizedText = trim ? normalizedText.trim() : normalizedText;
		normalizedText = collapseWhitespace ? normalizedText.replace(/\s+/g, " ") : normalizedText;
		return normalizedText;
	};
}
/**
* Constructs a normalizer to pass to functions in matches.js
* @param {boolean|undefined} trim The user-specified value for `trim`, without
* any defaulting having been applied
* @param {boolean|undefined} collapseWhitespace The user-specified value for
* `collapseWhitespace`, without any defaulting having been applied
* @param {Function|undefined} normalizer The user-specified normalizer
* @returns {Function} A normalizer
*/
function makeNormalizer(_ref2) {
	let trim = _ref2.trim, collapseWhitespace = _ref2.collapseWhitespace, normalizer = _ref2.normalizer;
	if (!normalizer) return getDefaultNormalizer({
		trim,
		collapseWhitespace
	});
	if (typeof trim !== "undefined" || typeof collapseWhitespace !== "undefined") throw new Error("trim and collapseWhitespace are not supported with a normalizer. If you want to use the default trim and collapseWhitespace logic in your normalizer, use \"getDefaultNormalizer({trim, collapseWhitespace})\" and compose that into your normalizer");
	return normalizer;
}
function matchRegExp(matcher, text) {
	const match = matcher.test(text);
	if (matcher.global && matcher.lastIndex !== 0) {
		console.warn("To match all elements we had to reset the lastIndex of the RegExp because the global flag is enabled. We encourage to remove the global flag from the RegExp.");
		matcher.lastIndex = 0;
	}
	return match;
}
function getNodeText(node) {
	if (node.matches("input[type=submit], input[type=button], input[type=reset]")) return node.value;
	return Array.from(node.childNodes).filter((child) => child.nodeType === TEXT_NODE && Boolean(child.textContent)).map((c) => c.textContent).join("");
}
/**
* @param {Element} element -
* @returns {boolean} - `true` if `element` and its subtree are inaccessible
*/
function isSubtreeInaccessible(element) {
	if (element.hidden === true) return true;
	if (element.getAttribute("aria-hidden") === "true") return true;
	if (element.ownerDocument.defaultView.getComputedStyle(element).display === "none") return true;
	return false;
}
/**
* Partial implementation https://www.w3.org/TR/wai-aria-1.2/#tree_exclusion
* which should only be used for elements with a non-presentational role i.e.
* `role="none"` and `role="presentation"` will not be excluded.
*
* Implements aria-hidden semantics (i.e. parent overrides child)
* Ignores "Child Presentational: True" characteristics
*
* @param {Element} element -
* @param {object} [options] -
* @param {function (element: Element): boolean} options.isSubtreeInaccessible -
* can be used to return cached results from previous isSubtreeInaccessible calls
* @returns {boolean} true if excluded, otherwise false
*/
function isInaccessible(element, options) {
	if (options === void 0) options = {};
	const _options$isSubtreeIna = options.isSubtreeInaccessible, isSubtreeInaccessibleImpl = _options$isSubtreeIna === void 0 ? isSubtreeInaccessible : _options$isSubtreeIna;
	if (element.ownerDocument.defaultView.getComputedStyle(element).visibility === "hidden") return true;
	let currentElement = element;
	while (currentElement) {
		if (isSubtreeInaccessibleImpl(currentElement)) return true;
		currentElement = currentElement.parentElement;
	}
	return false;
}
function getImplicitAriaRoles$1(currentNode) {
	for (const _ref of elementRoleList$1) {
		const match = _ref.match;
		const roles = _ref.roles;
		if (match(currentNode)) return [...roles];
	}
	return [];
}
function buildElementRoleList$1(elementRolesMap) {
	function makeElementSelector(_ref2) {
		let name = _ref2.name, attributes = _ref2.attributes;
		return "" + name + attributes.map((_ref3) => {
			let attributeName = _ref3.name, value = _ref3.value, _ref3$constraints = _ref3.constraints, constraints = _ref3$constraints === void 0 ? [] : _ref3$constraints;
			const shouldNotExist = constraints.indexOf("undefined") !== -1;
			const shouldBeNonEmpty = constraints.indexOf("set") !== -1;
			if (typeof value !== "undefined") return "[" + attributeName + "=\"" + value + "\"]";
			else if (shouldNotExist) return ":not([" + attributeName + "])";
			else if (shouldBeNonEmpty) return "[" + attributeName + "]:not([" + attributeName + "=\"\"])";
			return "[" + attributeName + "]";
		}).join("");
	}
	function getSelectorSpecificity(_ref4) {
		let _ref4$attributes = _ref4.attributes;
		return (_ref4$attributes === void 0 ? [] : _ref4$attributes).length;
	}
	function bySelectorSpecificity(_ref5, _ref6) {
		let leftSpecificity = _ref5.specificity;
		return _ref6.specificity - leftSpecificity;
	}
	function match(element) {
		let _element$attributes = element.attributes, attributes = _element$attributes === void 0 ? [] : _element$attributes;
		const typeTextIndex = attributes.findIndex((attribute) => attribute.value && attribute.name === "type" && attribute.value === "text");
		if (typeTextIndex >= 0) attributes = [...attributes.slice(0, typeTextIndex), ...attributes.slice(typeTextIndex + 1)];
		const selector = makeElementSelector({
			...element,
			attributes
		});
		return (node) => {
			if (typeTextIndex >= 0 && node.type !== "text") return false;
			return node.matches(selector);
		};
	}
	let result = [];
	for (const _ref7 of elementRolesMap.entries()) {
		const element = _ref7[0];
		const roles = _ref7[1];
		result = [...result, {
			match: match(element),
			roles: Array.from(roles),
			specificity: getSelectorSpecificity(element)
		}];
	}
	return result.sort(bySelectorSpecificity);
}
function getRoles(container, _temp) {
	let _ref8$hidden = (_temp === void 0 ? {} : _temp).hidden, hidden = _ref8$hidden === void 0 ? false : _ref8$hidden;
	function flattenDOM(node) {
		return [node, ...Array.from(node.children).reduce((acc, child) => [...acc, ...flattenDOM(child)], [])];
	}
	return flattenDOM(container).filter((element) => {
		return hidden === false ? isInaccessible(element) === false : true;
	}).reduce((acc, node) => {
		let roles = [];
		if (node.hasAttribute("role")) roles = node.getAttribute("role").split(" ").slice(0, 1);
		else roles = getImplicitAriaRoles$1(node);
		return roles.reduce((rolesAcc, role) => Array.isArray(rolesAcc[role]) ? {
			...rolesAcc,
			[role]: [...rolesAcc[role], node]
		} : {
			...rolesAcc,
			[role]: [node]
		}, acc);
	}, {});
}
function prettyRoles(dom, _ref9) {
	let hidden = _ref9.hidden, includeDescription = _ref9.includeDescription;
	const roles = getRoles(dom, { hidden });
	return Object.entries(roles).filter((_ref0) => {
		return _ref0[0] !== "generic";
	}).map((_ref1) => {
		let role = _ref1[0], elements = _ref1[1];
		const delimiterBar = "-".repeat(50);
		const elementsString = elements.map((el) => {
			const nameString = "Name \"" + computeAccessibleName(el, { computedStyleSupportsPseudoElements: getConfig().computedStyleSupportsPseudoElements }) + "\":\n";
			const domString = prettyDOM(el.cloneNode(false));
			if (includeDescription) {
				const descriptionString = "Description \"" + computeAccessibleDescription(el, { computedStyleSupportsPseudoElements: getConfig().computedStyleSupportsPseudoElements }) + "\":\n";
				return "" + nameString + descriptionString + domString;
			}
			return "" + nameString + domString;
		}).join("\n\n");
		return role + ":\n\n" + elementsString + "\n\n" + delimiterBar;
	}).join("\n");
}
/**
* @param {Element} element -
* @returns {boolean | undefined} - false/true if (not)selected, undefined if not selectable
*/
function computeAriaSelected(element) {
	if (element.tagName === "OPTION") return element.selected;
	return checkBooleanAttribute(element, "aria-selected");
}
/**
* @param {Element} element -
* @returns {boolean} -
*/
function computeAriaBusy(element) {
	return element.getAttribute("aria-busy") === "true";
}
/**
* @param {Element} element -
* @returns {boolean | undefined} - false/true if (not)checked, undefined if not checked-able
*/
function computeAriaChecked(element) {
	if ("indeterminate" in element && element.indeterminate) return;
	if ("checked" in element) return element.checked;
	return checkBooleanAttribute(element, "aria-checked");
}
/**
* @param {Element} element -
* @returns {boolean | undefined} - false/true if (not)pressed, undefined if not press-able
*/
function computeAriaPressed(element) {
	return checkBooleanAttribute(element, "aria-pressed");
}
/**
* @param {Element} element -
* @returns {boolean | string | null} -
*/
function computeAriaCurrent(element) {
	var _ref11, _checkBooleanAttribut;
	return (_ref11 = (_checkBooleanAttribut = checkBooleanAttribute(element, "aria-current")) != null ? _checkBooleanAttribut : element.getAttribute("aria-current")) != null ? _ref11 : false;
}
/**
* @param {Element} element -
* @returns {boolean | undefined} - false/true if (not)expanded, undefined if not expand-able
*/
function computeAriaExpanded(element) {
	return checkBooleanAttribute(element, "aria-expanded");
}
function checkBooleanAttribute(element, attribute) {
	const attributeValue = element.getAttribute(attribute);
	if (attributeValue === "true") return true;
	if (attributeValue === "false") return false;
}
/**
* @param {Element} element -
* @returns {number | undefined} - number if implicit heading or aria-level present, otherwise undefined
*/
function computeHeadingLevel(element) {
	return element.getAttribute("aria-level") && Number(element.getAttribute("aria-level")) || {
		H1: 1,
		H2: 2,
		H3: 3,
		H4: 4,
		H5: 5,
		H6: 6
	}[element.tagName];
}
/**
* @param {Element} element -
* @returns {number | undefined} -
*/
function computeAriaValueNow(element) {
	const valueNow = element.getAttribute("aria-valuenow");
	return valueNow === null ? void 0 : +valueNow;
}
/**
* @param {Element} element -
* @returns {number | undefined} -
*/
function computeAriaValueMax(element) {
	const valueMax = element.getAttribute("aria-valuemax");
	return valueMax === null ? void 0 : +valueMax;
}
/**
* @param {Element} element -
* @returns {number | undefined} -
*/
function computeAriaValueMin(element) {
	const valueMin = element.getAttribute("aria-valuemin");
	return valueMin === null ? void 0 : +valueMin;
}
/**
* @param {Element} element -
* @returns {string | undefined} -
*/
function computeAriaValueText(element) {
	const valueText = element.getAttribute("aria-valuetext");
	return valueText === null ? void 0 : valueText;
}
function escapeRegExp(string) {
	return string.replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&");
}
function getRegExpMatcher(string) {
	return new RegExp(escapeRegExp(string.toLowerCase()), "i");
}
function makeSuggestion(queryName, element, content, _ref) {
	let variant = _ref.variant, name = _ref.name;
	let warning = "";
	const queryOptions = {};
	const queryArgs = [["Role", "TestId"].includes(queryName) ? content : getRegExpMatcher(content)];
	if (name) queryOptions.name = getRegExpMatcher(name);
	if (queryName === "Role" && isInaccessible(element)) {
		queryOptions.hidden = true;
		warning = "Element is inaccessible. This means that the element and all its children are invisible to screen readers.\n    If you are using the aria-hidden prop, make sure this is the right choice for your case.\n    ";
	}
	if (Object.keys(queryOptions).length > 0) queryArgs.push(queryOptions);
	const queryMethod = variant + "By" + queryName;
	return {
		queryName,
		queryMethod,
		queryArgs,
		variant,
		warning,
		toString() {
			if (warning) console.warn(warning);
			let text = queryArgs[0], options = queryArgs[1];
			text = typeof text === "string" ? "'" + text + "'" : text;
			options = options ? ", { " + Object.entries(options).map((_ref2) => {
				let k = _ref2[0], v = _ref2[1];
				return k + ": " + v;
			}).join(", ") + " }" : "";
			return queryMethod + "(" + text + options + ")";
		}
	};
}
function canSuggest(currentMethod, requestedMethod, data) {
	return data && (!requestedMethod || requestedMethod.toLowerCase() === currentMethod.toLowerCase());
}
function getSuggestedQuery(element, variant, method) {
	var _element$getAttribute, _getImplicitAriaRoles;
	if (variant === void 0) variant = "get";
	if (element.matches(getConfig().defaultIgnore)) return;
	const role = (_element$getAttribute = element.getAttribute("role")) != null ? _element$getAttribute : (_getImplicitAriaRoles = getImplicitAriaRoles$1(element)) == null ? void 0 : _getImplicitAriaRoles[0];
	if (role !== "generic" && canSuggest("Role", method, role)) return makeSuggestion("Role", element, role, {
		variant,
		name: computeAccessibleName(element, { computedStyleSupportsPseudoElements: getConfig().computedStyleSupportsPseudoElements })
	});
	const labelText = getLabels(document, element).map((label) => label.content).join(" ");
	if (canSuggest("LabelText", method, labelText)) return makeSuggestion("LabelText", element, labelText, { variant });
	const placeholderText = element.getAttribute("placeholder");
	if (canSuggest("PlaceholderText", method, placeholderText)) return makeSuggestion("PlaceholderText", element, placeholderText, { variant });
	const textContent = normalize$2(getNodeText(element));
	if (canSuggest("Text", method, textContent)) return makeSuggestion("Text", element, textContent, { variant });
	if (canSuggest("DisplayValue", method, element.value)) return makeSuggestion("DisplayValue", element, normalize$2(element.value), { variant });
	const alt = element.getAttribute("alt");
	if (canSuggest("AltText", method, alt)) return makeSuggestion("AltText", element, alt, { variant });
	const title = element.getAttribute("title");
	if (canSuggest("Title", method, title)) return makeSuggestion("Title", element, title, { variant });
	const testId = element.getAttribute(getConfig().testIdAttribute);
	if (canSuggest("TestId", method, testId)) return makeSuggestion("TestId", element, testId, { variant });
}
function copyStackTrace(target, source) {
	target.stack = source.stack.replace(source.message, target.message);
}
function waitFor(callback, _ref) {
	let _ref$container = _ref.container, container = _ref$container === void 0 ? getDocument$1() : _ref$container, _ref$timeout = _ref.timeout, timeout = _ref$timeout === void 0 ? getConfig().asyncUtilTimeout : _ref$timeout, _ref$showOriginalStac = _ref.showOriginalStackTrace, showOriginalStackTrace = _ref$showOriginalStac === void 0 ? getConfig().showOriginalStackTrace : _ref$showOriginalStac, stackTraceError = _ref.stackTraceError, _ref$interval = _ref.interval, interval = _ref$interval === void 0 ? 50 : _ref$interval, _ref$onTimeout = _ref.onTimeout, onTimeout = _ref$onTimeout === void 0 ? (error) => {
		Object.defineProperty(error, "message", { value: getConfig().getElementError(error.message, container).message });
		return error;
	} : _ref$onTimeout, _ref$mutationObserver = _ref.mutationObserverOptions, mutationObserverOptions = _ref$mutationObserver === void 0 ? {
		subtree: true,
		childList: true,
		attributes: true,
		characterData: true
	} : _ref$mutationObserver;
	if (typeof callback !== "function") throw new TypeError("Received `callback` arg must be a function");
	return new Promise(async (resolve, reject) => {
		let lastError, intervalId, observer;
		let finished = false;
		let promiseStatus = "idle";
		const overallTimeoutTimer = setTimeout(handleTimeout, timeout);
		const usingJestFakeTimers = jestFakeTimersAreEnabled();
		if (usingJestFakeTimers) {
			const advanceTimersWrapper = getConfig().unstable_advanceTimersWrapper;
			checkCallback();
			while (!finished) {
				if (!jestFakeTimersAreEnabled()) {
					const error = /* @__PURE__ */ new Error("Changed from using fake timers to real timers while using waitFor. This is not allowed and will result in very strange behavior. Please ensure you're awaiting all async things your test is doing before changing to real timers. For more info, please go to https://github.com/testing-library/dom-testing-library/issues/830");
					if (!showOriginalStackTrace) copyStackTrace(error, stackTraceError);
					reject(error);
					return;
				}
				await advanceTimersWrapper(async () => {
					jest.advanceTimersByTime(interval);
				});
				if (finished) break;
				checkCallback();
			}
		} else {
			try {
				checkContainerType(container);
			} catch (e) {
				reject(e);
				return;
			}
			intervalId = setInterval(checkRealTimersCallback, interval);
			const MutationObserver = getWindowFromNode(container).MutationObserver;
			observer = new MutationObserver(checkRealTimersCallback);
			observer.observe(container, mutationObserverOptions);
			checkCallback();
		}
		function onDone(error, result) {
			finished = true;
			clearTimeout(overallTimeoutTimer);
			if (!usingJestFakeTimers) {
				clearInterval(intervalId);
				observer.disconnect();
			}
			if (error) reject(error);
			else resolve(result);
		}
		function checkRealTimersCallback() {
			if (jestFakeTimersAreEnabled()) {
				const error = /* @__PURE__ */ new Error("Changed from using real timers to fake timers while using waitFor. This is not allowed and will result in very strange behavior. Please ensure you're awaiting all async things your test is doing before changing to fake timers. For more info, please go to https://github.com/testing-library/dom-testing-library/issues/830");
				if (!showOriginalStackTrace) copyStackTrace(error, stackTraceError);
				return reject(error);
			} else return checkCallback();
		}
		function checkCallback() {
			if (promiseStatus === "pending") return;
			try {
				const result = runWithExpensiveErrorDiagnosticsDisabled(callback);
				if (typeof (result == null ? void 0 : result.then) === "function") {
					promiseStatus = "pending";
					result.then((resolvedValue) => {
						promiseStatus = "resolved";
						onDone(null, resolvedValue);
					}, (rejectedValue) => {
						promiseStatus = "rejected";
						lastError = rejectedValue;
					});
				} else onDone(null, result);
			} catch (error) {
				lastError = error;
			}
		}
		function handleTimeout() {
			let error;
			if (lastError) {
				error = lastError;
				if (!showOriginalStackTrace && error.name === "TestingLibraryElementError") copyStackTrace(error, stackTraceError);
			} else {
				error = /* @__PURE__ */ new Error("Timed out in waitFor.");
				if (!showOriginalStackTrace) copyStackTrace(error, stackTraceError);
			}
			onDone(onTimeout(error), null);
		}
	});
}
function waitForWrapper(callback, options) {
	const stackTraceError = /* @__PURE__ */ new Error("STACK_TRACE_MESSAGE");
	return getConfig().asyncWrapper(() => waitFor(callback, {
		stackTraceError,
		...options
	}));
}
function getElementError(message, container) {
	return getConfig().getElementError(message, container);
}
function getMultipleElementsFoundError(message, container) {
	return getElementError(message + "\n\n(If this is intentional, then use the `*AllBy*` variant of the query (like `queryAllByText`, `getAllByText`, or `findAllByText`)).", container);
}
function queryAllByAttribute(attribute, container, text, _temp) {
	let _ref = _temp === void 0 ? {} : _temp, _ref$exact = _ref.exact, exact = _ref$exact === void 0 ? true : _ref$exact, collapseWhitespace = _ref.collapseWhitespace, trim = _ref.trim, normalizer = _ref.normalizer;
	const matcher = exact ? matches$1 : fuzzyMatches;
	const matchNormalizer = makeNormalizer({
		collapseWhitespace,
		trim,
		normalizer
	});
	return Array.from(container.querySelectorAll("[" + attribute + "]")).filter((node) => matcher(node.getAttribute(attribute), node, text, matchNormalizer));
}
function queryByAttribute(attribute, container, text, options) {
	const els = queryAllByAttribute(attribute, container, text, options);
	if (els.length > 1) throw getMultipleElementsFoundError("Found multiple elements by [" + attribute + "=" + text + "]", container);
	return els[0] || null;
}
function makeSingleQuery(allQuery, getMultipleError) {
	return function(container) {
		for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
		const els = allQuery(container, ...args);
		if (els.length > 1) {
			const elementStrings = els.map((element) => getElementError(null, element).message).join("\n\n");
			throw getMultipleElementsFoundError(getMultipleError(container, ...args) + "\n\nHere are the matching elements:\n\n" + elementStrings, container);
		}
		return els[0] || null;
	};
}
function getSuggestionError(suggestion, container) {
	return getConfig().getElementError("A better query is available, try this:\n" + suggestion.toString() + "\n", container);
}
function makeGetAllQuery(allQuery, getMissingError) {
	return function(container) {
		for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
		const els = allQuery(container, ...args);
		if (!els.length) throw getConfig().getElementError(getMissingError(container, ...args), container);
		return els;
	};
}
function makeFindQuery(getter) {
	return (container, text, options, waitForOptions) => {
		return waitForWrapper(() => {
			return getter(container, text, options);
		}, {
			container,
			...waitForOptions
		});
	};
}
function buildQueries(queryAllBy, getMultipleError, getMissingError) {
	const queryBy = wrapSingleQueryWithSuggestion(makeSingleQuery(queryAllBy, getMultipleError), queryAllBy.name, "query");
	const getAllBy = makeGetAllQuery(queryAllBy, getMissingError);
	const getBy = makeSingleQuery(getAllBy, getMultipleError);
	const getByWithSuggestions = wrapSingleQueryWithSuggestion(getBy, queryAllBy.name, "get");
	return [
		queryBy,
		wrapAllByQueryWithSuggestion(getAllBy, queryAllBy.name.replace("query", "get"), "getAll"),
		getByWithSuggestions,
		makeFindQuery(wrapAllByQueryWithSuggestion(getAllBy, queryAllBy.name, "findAll")),
		makeFindQuery(wrapSingleQueryWithSuggestion(getBy, queryAllBy.name, "find"))
	];
}
function queryAllLabels(container) {
	return Array.from(container.querySelectorAll("label,input")).map((node) => {
		return {
			node,
			textToMatch: getLabelContent(node)
		};
	}).filter((_ref) => {
		return _ref.textToMatch !== null;
	});
}
function getTagNameOfElementAssociatedWithLabelViaFor(container, label) {
	const htmlFor = label.getAttribute("for");
	if (!htmlFor) return null;
	const element = container.querySelector("[id=\"" + htmlFor + "\"]");
	return element ? element.tagName.toLowerCase() : null;
}
function makeRoleSelector(role) {
	var _roleElements$get;
	const explicitRoleSelector = "*[role~=\"" + role + "\"]";
	const roleRelations = (_roleElements$get = import_lib$2.roleElements.get(role)) != null ? _roleElements$get : /* @__PURE__ */ new Set();
	const implicitRoleSelectors = new Set(Array.from(roleRelations).map((_ref2) => {
		return _ref2.name;
	}));
	return [explicitRoleSelector].concat(Array.from(implicitRoleSelectors)).join(",");
}
/**
* @typedef {{[key: string]: Function}} FuncMap
*/
/**
* @param {HTMLElement} element container
* @param {FuncMap} queries object of functions
* @param {Object} initialValue for reducer
* @returns {FuncMap} returns object of functions bound to container
*/
function getQueriesForElement(element, queries$1, initialValue) {
	if (queries$1 === void 0) queries$1 = queries;
	if (initialValue === void 0) initialValue = {};
	return Object.keys(queries$1).reduce((helpers, key) => {
		helpers[key] = queries$1[key].bind(null, element);
		return helpers;
	}, initialValue);
}
function initialCheck(elements) {
	if (isRemoved(elements)) throw new Error("The element(s) given to waitForElementToBeRemoved are already removed. waitForElementToBeRemoved requires that the element(s) exist(s) before waiting for removal.");
}
async function waitForElementToBeRemoved(callback, options) {
	const timeoutError = /* @__PURE__ */ new Error("Timed out in waitForElementToBeRemoved.");
	if (typeof callback !== "function") {
		initialCheck(callback);
		const getRemainingElements = (Array.isArray(callback) ? callback : [callback]).map((element) => {
			let parent = element.parentElement;
			if (parent === null) return () => null;
			while (parent.parentElement) parent = parent.parentElement;
			return () => parent.contains(element) ? element : null;
		});
		callback = () => getRemainingElements.map((c) => c()).filter(Boolean);
	}
	initialCheck(callback());
	return waitForWrapper(() => {
		let result;
		try {
			result = callback();
		} catch (error) {
			if (error.name === "TestingLibraryElementError") return;
			throw error;
		}
		if (!isRemoved(result)) throw timeoutError;
	}, options);
}
function fireEvent(element, event) {
	return getConfig().eventWrapper(() => {
		if (!event) throw new Error("Unable to fire an event - please provide an event object.");
		if (!element) throw new Error("Unable to fire a \"" + event.type + "\" event - please provide a DOM element.");
		return element.dispatchEvent(event);
	});
}
function createEvent$1(eventName, node, init, _temp) {
	let _ref = _temp === void 0 ? {} : _temp, _ref$EventType = _ref.EventType, EventType = _ref$EventType === void 0 ? "Event" : _ref$EventType, _ref$defaultInit = _ref.defaultInit, defaultInit = _ref$defaultInit === void 0 ? {} : _ref$defaultInit;
	if (!node) throw new Error("Unable to fire a \"" + eventName + "\" event - please provide a DOM element.");
	const eventInit = {
		...defaultInit,
		...init
	};
	const _eventInit$target = eventInit.target, _eventInit$target2 = _eventInit$target === void 0 ? {} : _eventInit$target, value = _eventInit$target2.value, files = _eventInit$target2.files, targetProperties = _objectWithoutPropertiesLoose(_eventInit$target2, _excluded);
	if (value !== void 0) setNativeValue(node, value);
	if (files !== void 0) Object.defineProperty(node, "files", {
		configurable: true,
		enumerable: true,
		writable: true,
		value: files
	});
	Object.assign(node, targetProperties);
	const window = getWindowFromNode(node);
	const EventConstructor = window[EventType] || window.Event;
	let event;
	/* istanbul ignore else  */
	if (typeof EventConstructor === "function") event = new EventConstructor(eventName, eventInit);
	else {
		event = window.document.createEvent(EventType);
		const bubbles = eventInit.bubbles, cancelable = eventInit.cancelable, detail = eventInit.detail, otherInit = _objectWithoutPropertiesLoose(eventInit, _excluded2);
		event.initEvent(eventName, bubbles, cancelable, detail);
		Object.keys(otherInit).forEach((eventKey) => {
			event[eventKey] = otherInit[eventKey];
		});
	}
	["dataTransfer", "clipboardData"].forEach((dataTransferKey) => {
		const dataTransferValue = eventInit[dataTransferKey];
		if (typeof dataTransferValue === "object")
 /* istanbul ignore if  */
		if (typeof window.DataTransfer === "function") Object.defineProperty(event, dataTransferKey, { value: Object.getOwnPropertyNames(dataTransferValue).reduce((acc, propName) => {
			Object.defineProperty(acc, propName, { value: dataTransferValue[propName] });
			return acc;
		}, new window.DataTransfer()) });
		else Object.defineProperty(event, dataTransferKey, { value: dataTransferValue });
	});
	return event;
}
function setNativeValue(element, value) {
	const valueSetter = (Object.getOwnPropertyDescriptor(element, "value") || {}).set;
	const prototype = Object.getPrototypeOf(element);
	const prototypeValueSetter = (Object.getOwnPropertyDescriptor(prototype, "value") || {}).set;
	if (prototypeValueSetter && valueSetter !== prototypeValueSetter) prototypeValueSetter.call(element, value);
	else if (valueSetter) valueSetter.call(element, value);
	else throw new Error("The given element does not have a value setter");
}
function unindent(string) {
	return string.replace(/[ \t]*[\n][ \t]*/g, "\n");
}
function encode(value) {
	return import_lz_string.default.compressToEncodedURIComponent(unindent(value));
}
function getPlaygroundUrl(markup) {
	return "https://testing-playground.com/#markup=" + encode(markup);
}
var import_build, import_lib$2, import_lz_string, printProps, NodeTypeTextNode, printChildren, printText, printComment, printElement, printElementAsLeaf, ELEMENT_NODE$1, TEXT_NODE$1, COMMENT_NODE$1, FRAGMENT_NODE, ELEMENT_REGEXP, isCustomElement$1, testNode, picocolors, readFileSync, codeFrameColumns, TEXT_NODE, _excluded$1, shouldHighlight, DOMCollection, ELEMENT_NODE, COMMENT_NODE, logDOM, config, labelledNodeNames, elementRoleList$1, logRoles, normalize$2, wrapSingleQueryWithSuggestion, wrapAllByQueryWithSuggestion, queryHelpers, queryAllLabelsByText, queryAllByLabelText, getAllByLabelText, getMultipleError$7, queryByLabelText, getByLabelText, findAllByLabelText, findByLabelText, getAllByLabelTextWithSuggestions, getByLabelTextWithSuggestions, queryAllByLabelTextWithSuggestions, queryAllByPlaceholderText, getMultipleError$6, getMissingError$6, queryAllByPlaceholderTextWithSuggestions, _buildQueries$6, queryByPlaceholderText, getAllByPlaceholderText, getByPlaceholderText, findAllByPlaceholderText, findByPlaceholderText, queryAllByText, getMultipleError$5, getMissingError$5, queryAllByTextWithSuggestions, _buildQueries$5, queryByText, getAllByText, getByText, findAllByText, findByText, queryAllByDisplayValue, getMultipleError$4, getMissingError$4, queryAllByDisplayValueWithSuggestions, _buildQueries$4, queryByDisplayValue, getAllByDisplayValue, getByDisplayValue, findAllByDisplayValue, findByDisplayValue, VALID_TAG_REGEXP, queryAllByAltText, getMultipleError$3, getMissingError$3, queryAllByAltTextWithSuggestions, _buildQueries$3, queryByAltText, getAllByAltText, getByAltText, findAllByAltText, findByAltText, isSvgTitle, queryAllByTitle, getMultipleError$2, getMissingError$2, queryAllByTitleWithSuggestions, _buildQueries$2, queryByTitle, getAllByTitle, getByTitle, findAllByTitle, findByTitle, queryAllByRole, getNameHint, getMultipleError$1, getMissingError$1, queryAllByRoleWithSuggestions, _buildQueries$1, queryByRole, getAllByRole, getByRole, findAllByRole, findByRole, getTestIdAttribute, queryAllByTestId, getMultipleError, getMissingError, queryAllByTestIdWithSuggestions, _buildQueries, queryByTestId, getAllByTestId, getByTestId, findAllByTestId, findByTestId, queries, isRemoved, eventMap$1, eventAliasMap, _excluded, _excluded2, debug, logTestingPlaygroundURL, initialValue, screen;
var init_dom_esm = __esmMin((() => {
	init_objectWithoutPropertiesLoose();
	import_build = /* @__PURE__ */ __toESM(require_build());
	init_dist$2();
	import_lib$2 = require_lib();
	import_lz_string = /* @__PURE__ */ __toESM(require_lz_string());
	printProps = (keys, props, config, indentation, depth, refs, printer) => {
		const indentationNext = indentation + config.indent;
		const colors = config.colors;
		return keys.map((key) => {
			const value = props[key];
			let printed = printer(value, config, indentationNext, depth, refs);
			if (typeof value !== "string") {
				if (printed.indexOf("\n") !== -1) printed = config.spacingOuter + indentationNext + printed + config.spacingOuter + indentation;
				printed = "{" + printed + "}";
			}
			return config.spacingInner + indentation + colors.prop.open + key + colors.prop.close + "=" + colors.value.open + printed + colors.value.close;
		}).join("");
	};
	NodeTypeTextNode = 3;
	printChildren = (children, config, indentation, depth, refs, printer) => children.map((child) => {
		const printedChild = typeof child === "string" ? printText(child, config) : printer(child, config, indentation, depth, refs);
		if (printedChild === "" && typeof child === "object" && child !== null && child.nodeType !== NodeTypeTextNode) return "";
		return config.spacingOuter + indentation + printedChild;
	}).join("");
	printText = (text, config) => {
		const contentColor = config.colors.content;
		return contentColor.open + escapeHTML(text) + contentColor.close;
	};
	printComment = (comment, config) => {
		const commentColor = config.colors.comment;
		return commentColor.open + "<!--" + escapeHTML(comment) + "-->" + commentColor.close;
	};
	printElement = (type, printedProps, printedChildren, config, indentation) => {
		const tagColor = config.colors.tag;
		return tagColor.open + "<" + type + (printedProps && tagColor.close + printedProps + config.spacingOuter + indentation + tagColor.open) + (printedChildren ? ">" + tagColor.close + printedChildren + config.spacingOuter + indentation + tagColor.open + "</" + type : (printedProps && !config.min ? "" : " ") + "/") + ">" + tagColor.close;
	};
	printElementAsLeaf = (type, config) => {
		const tagColor = config.colors.tag;
		return tagColor.open + "<" + type + tagColor.close + " …" + tagColor.open + " />" + tagColor.close;
	};
	ELEMENT_NODE$1 = 1;
	TEXT_NODE$1 = 3;
	COMMENT_NODE$1 = 8;
	FRAGMENT_NODE = 11;
	ELEMENT_REGEXP = /^((HTML|SVG)\w*)?Element$/;
	isCustomElement$1 = (val) => {
		const tagName = val.tagName;
		return Boolean(typeof tagName === "string" && tagName.includes("-") || typeof val.hasAttribute === "function" && val.hasAttribute("is"));
	};
	testNode = (val) => {
		const constructorName = val.constructor.name;
		const nodeType = val.nodeType;
		return nodeType === ELEMENT_NODE$1 && (ELEMENT_REGEXP.test(constructorName) || isCustomElement$1(val)) || nodeType === TEXT_NODE$1 && constructorName === "Text" || nodeType === COMMENT_NODE$1 && constructorName === "Comment" || nodeType === FRAGMENT_NODE && constructorName === "DocumentFragment";
	};
	picocolors = null;
	readFileSync = null;
	codeFrameColumns = null;
	try {
		const nodeRequire = module && module.require;
		readFileSync = nodeRequire.call(module, "fs").readFileSync;
		codeFrameColumns = nodeRequire.call(module, "@babel/code-frame").codeFrameColumns;
		picocolors = nodeRequire.call(module, "picocolors");
	} catch {}
	TEXT_NODE = 3;
	_excluded$1 = ["filterNode"];
	shouldHighlight = () => {
		if (typeof process === "undefined") return false;
		let colors;
		try {
			var _process$env;
			const colorsJSON = (_process$env = process.env) == null ? void 0 : _process$env.COLORS;
			if (colorsJSON) colors = JSON.parse(colorsJSON);
		} catch {}
		if (typeof colors === "boolean") return colors;
		else return process.versions !== void 0 && process.versions.node !== void 0;
	};
	DOMCollection = import_build.plugins.DOMCollection;
	ELEMENT_NODE = 1;
	COMMENT_NODE = 8;
	logDOM = function() {
		const userCodeFrame = getUserCodeFrame();
		if (userCodeFrame) console.log(prettyDOM(...arguments) + "\n\n" + userCodeFrame);
		else console.log(prettyDOM(...arguments));
	};
	config = {
		testIdAttribute: "data-testid",
		asyncUtilTimeout: 1e3,
		asyncWrapper: (cb) => cb(),
		unstable_advanceTimersWrapper: (cb) => cb(),
		eventWrapper: (cb) => cb(),
		defaultHidden: false,
		defaultIgnore: "script, style",
		showOriginalStackTrace: false,
		throwSuggestions: false,
		getElementError(message, container) {
			const prettifiedDOM = prettyDOM(container);
			const error = new Error([message, "Ignored nodes: comments, " + config.defaultIgnore + "\n" + prettifiedDOM].filter(Boolean).join("\n\n"));
			error.name = "TestingLibraryElementError";
			return error;
		},
		_disableExpensiveErrorDiagnostics: false,
		computedStyleSupportsPseudoElements: false
	};
	labelledNodeNames = [
		"button",
		"meter",
		"output",
		"progress",
		"select",
		"textarea",
		"input"
	];
	elementRoleList$1 = buildElementRoleList$1(import_lib$2.elementRoles);
	logRoles = function(dom, _temp2) {
		let _ref10$hidden = (_temp2 === void 0 ? {} : _temp2).hidden;
		return console.log(prettyRoles(dom, { hidden: _ref10$hidden === void 0 ? false : _ref10$hidden }));
	};
	normalize$2 = getDefaultNormalizer();
	wrapSingleQueryWithSuggestion = (query, queryAllByName, variant) => function(container) {
		for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
		const element = query(container, ...args);
		const _ref2$ = args.slice(-1)[0], _ref2$2$suggest = (_ref2$ === void 0 ? {} : _ref2$).suggest, suggest = _ref2$2$suggest === void 0 ? getConfig().throwSuggestions : _ref2$2$suggest;
		if (element && suggest) {
			const suggestion = getSuggestedQuery(element, variant);
			if (suggestion && !queryAllByName.endsWith(suggestion.queryName)) throw getSuggestionError(suggestion.toString(), container);
		}
		return element;
	};
	wrapAllByQueryWithSuggestion = (query, queryAllByName, variant) => function(container) {
		for (var _len4 = arguments.length, args = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) args[_key4 - 1] = arguments[_key4];
		const els = query(container, ...args);
		const _ref3$ = args.slice(-1)[0], _ref3$2$suggest = (_ref3$ === void 0 ? {} : _ref3$).suggest, suggest = _ref3$2$suggest === void 0 ? getConfig().throwSuggestions : _ref3$2$suggest;
		if (els.length && suggest) {
			const uniqueSuggestionMessages = [...new Set(els.map((element) => {
				var _getSuggestedQuery;
				return (_getSuggestedQuery = getSuggestedQuery(element, variant)) == null ? void 0 : _getSuggestedQuery.toString();
			}))];
			if (uniqueSuggestionMessages.length === 1 && !queryAllByName.endsWith(getSuggestedQuery(els[0], variant).queryName)) throw getSuggestionError(uniqueSuggestionMessages[0], container);
		}
		return els;
	};
	queryHelpers = /*#__PURE__*/ Object.freeze({
		__proto__: null,
		getElementError,
		wrapAllByQueryWithSuggestion,
		wrapSingleQueryWithSuggestion,
		getMultipleElementsFoundError,
		queryAllByAttribute,
		queryByAttribute,
		makeSingleQuery,
		makeGetAllQuery,
		makeFindQuery,
		buildQueries
	});
	queryAllLabelsByText = function(container, text, _temp) {
		let _ref2 = _temp === void 0 ? {} : _temp, _ref2$exact = _ref2.exact, exact = _ref2$exact === void 0 ? true : _ref2$exact, trim = _ref2.trim, collapseWhitespace = _ref2.collapseWhitespace, normalizer = _ref2.normalizer;
		const matcher = exact ? matches$1 : fuzzyMatches;
		const matchNormalizer = makeNormalizer({
			collapseWhitespace,
			trim,
			normalizer
		});
		return queryAllLabels(container).filter((_ref3) => {
			let node = _ref3.node, textToMatch = _ref3.textToMatch;
			return matcher(textToMatch, node, text, matchNormalizer);
		}).map((_ref4) => {
			return _ref4.node;
		});
	};
	queryAllByLabelText = function(container, text, _temp2) {
		let _ref5 = _temp2 === void 0 ? {} : _temp2, _ref5$selector = _ref5.selector, selector = _ref5$selector === void 0 ? "*" : _ref5$selector, _ref5$exact = _ref5.exact, exact = _ref5$exact === void 0 ? true : _ref5$exact, collapseWhitespace = _ref5.collapseWhitespace, trim = _ref5.trim, normalizer = _ref5.normalizer;
		checkContainerType(container);
		const matcher = exact ? matches$1 : fuzzyMatches;
		const matchNormalizer = makeNormalizer({
			collapseWhitespace,
			trim,
			normalizer
		});
		const matchingLabelledElements = Array.from(container.querySelectorAll("*")).filter((element) => {
			return getRealLabels(element).length || element.hasAttribute("aria-labelledby");
		}).reduce((labelledElements, labelledElement) => {
			const labelList = getLabels(container, labelledElement, { selector });
			labelList.filter((label) => Boolean(label.formControl)).forEach((label) => {
				if (matcher(label.content, label.formControl, text, matchNormalizer) && label.formControl) labelledElements.push(label.formControl);
			});
			const labelsValue = labelList.filter((label) => Boolean(label.content)).map((label) => label.content);
			if (matcher(labelsValue.join(" "), labelledElement, text, matchNormalizer)) labelledElements.push(labelledElement);
			if (labelsValue.length > 1) labelsValue.forEach((labelValue, index) => {
				if (matcher(labelValue, labelledElement, text, matchNormalizer)) labelledElements.push(labelledElement);
				const labelsFiltered = [...labelsValue];
				labelsFiltered.splice(index, 1);
				if (labelsFiltered.length > 1) {
					if (matcher(labelsFiltered.join(" "), labelledElement, text, matchNormalizer)) labelledElements.push(labelledElement);
				}
			});
			return labelledElements;
		}, []).concat(queryAllByAttribute("aria-label", container, text, {
			exact,
			normalizer: matchNormalizer
		}));
		return Array.from(new Set(matchingLabelledElements)).filter((element) => element.matches(selector));
	};
	getAllByLabelText = function(container, text) {
		for (var _len = arguments.length, rest = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) rest[_key - 2] = arguments[_key];
		const els = queryAllByLabelText(container, text, ...rest);
		if (!els.length) {
			const labels = queryAllLabelsByText(container, text, ...rest);
			if (labels.length) {
				const tagNames = labels.map((label) => getTagNameOfElementAssociatedWithLabelViaFor(container, label)).filter((tagName) => !!tagName);
				if (tagNames.length) throw getConfig().getElementError(tagNames.map((tagName) => "Found a label with the text of: " + text + ", however the element associated with this label (<" + tagName + " />) is non-labellable [https://html.spec.whatwg.org/multipage/forms.html#category-label]. If you really need to label a <" + tagName + " />, you can use aria-label or aria-labelledby instead.").join("\n\n"), container);
				else throw getConfig().getElementError("Found a label with the text of: " + text + ", however no form control was found associated to that label. Make sure you're using the \"for\" attribute or \"aria-labelledby\" attribute correctly.", container);
			} else throw getConfig().getElementError("Unable to find a label with the text of: " + text, container);
		}
		return els;
	};
	getMultipleError$7 = (c, text) => "Found multiple elements with the text of: " + text;
	queryByLabelText = wrapSingleQueryWithSuggestion(makeSingleQuery(queryAllByLabelText, getMultipleError$7), queryAllByLabelText.name, "query");
	getByLabelText = makeSingleQuery(getAllByLabelText, getMultipleError$7);
	findAllByLabelText = makeFindQuery(wrapAllByQueryWithSuggestion(getAllByLabelText, getAllByLabelText.name, "findAll"));
	findByLabelText = makeFindQuery(wrapSingleQueryWithSuggestion(getByLabelText, getAllByLabelText.name, "find"));
	getAllByLabelTextWithSuggestions = wrapAllByQueryWithSuggestion(getAllByLabelText, getAllByLabelText.name, "getAll");
	getByLabelTextWithSuggestions = wrapSingleQueryWithSuggestion(getByLabelText, getAllByLabelText.name, "get");
	queryAllByLabelTextWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByLabelText, queryAllByLabelText.name, "queryAll");
	queryAllByPlaceholderText = function() {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
		checkContainerType(args[0]);
		return queryAllByAttribute("placeholder", ...args);
	};
	getMultipleError$6 = (c, text) => "Found multiple elements with the placeholder text of: " + text;
	getMissingError$6 = (c, text) => "Unable to find an element with the placeholder text of: " + text;
	queryAllByPlaceholderTextWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByPlaceholderText, queryAllByPlaceholderText.name, "queryAll");
	_buildQueries$6 = buildQueries(queryAllByPlaceholderText, getMultipleError$6, getMissingError$6);
	queryByPlaceholderText = _buildQueries$6[0];
	getAllByPlaceholderText = _buildQueries$6[1];
	getByPlaceholderText = _buildQueries$6[2];
	findAllByPlaceholderText = _buildQueries$6[3];
	findByPlaceholderText = _buildQueries$6[4];
	queryAllByText = function(container, text, _temp) {
		let _ref = _temp === void 0 ? {} : _temp, _ref$selector = _ref.selector, selector = _ref$selector === void 0 ? "*" : _ref$selector, _ref$exact = _ref.exact, exact = _ref$exact === void 0 ? true : _ref$exact, collapseWhitespace = _ref.collapseWhitespace, trim = _ref.trim, _ref$ignore = _ref.ignore, ignore = _ref$ignore === void 0 ? getConfig().defaultIgnore : _ref$ignore, normalizer = _ref.normalizer;
		checkContainerType(container);
		const matcher = exact ? matches$1 : fuzzyMatches;
		const matchNormalizer = makeNormalizer({
			collapseWhitespace,
			trim,
			normalizer
		});
		let baseArray = [];
		if (typeof container.matches === "function" && container.matches(selector)) baseArray = [container];
		return [...baseArray, ...Array.from(container.querySelectorAll(selector))].filter((node) => !ignore || !node.matches(ignore)).filter((node) => matcher(getNodeText(node), node, text, matchNormalizer));
	};
	getMultipleError$5 = (c, text) => "Found multiple elements with the text: " + text;
	getMissingError$5 = function(c, text, options) {
		if (options === void 0) options = {};
		const _options = options, collapseWhitespace = _options.collapseWhitespace, trim = _options.trim, normalizer = _options.normalizer, selector = _options.selector;
		const normalizedText = makeNormalizer({
			collapseWhitespace,
			trim,
			normalizer
		})(text.toString());
		const isNormalizedDifferent = normalizedText !== text.toString();
		const isCustomSelector = (selector != null ? selector : "*") !== "*";
		return "Unable to find an element with the text: " + (isNormalizedDifferent ? normalizedText + " (normalized from '" + text + "')" : text) + (isCustomSelector ? ", which matches selector '" + selector + "'" : "") + ". This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.";
	};
	queryAllByTextWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByText, queryAllByText.name, "queryAll");
	_buildQueries$5 = buildQueries(queryAllByText, getMultipleError$5, getMissingError$5);
	queryByText = _buildQueries$5[0];
	getAllByText = _buildQueries$5[1];
	getByText = _buildQueries$5[2];
	findAllByText = _buildQueries$5[3];
	findByText = _buildQueries$5[4];
	queryAllByDisplayValue = function(container, value, _temp) {
		let _ref = _temp === void 0 ? {} : _temp, _ref$exact = _ref.exact, exact = _ref$exact === void 0 ? true : _ref$exact, collapseWhitespace = _ref.collapseWhitespace, trim = _ref.trim, normalizer = _ref.normalizer;
		checkContainerType(container);
		const matcher = exact ? matches$1 : fuzzyMatches;
		const matchNormalizer = makeNormalizer({
			collapseWhitespace,
			trim,
			normalizer
		});
		return Array.from(container.querySelectorAll("input,textarea,select")).filter((node) => {
			if (node.tagName === "SELECT") return Array.from(node.options).filter((option) => option.selected).some((optionNode) => matcher(getNodeText(optionNode), optionNode, value, matchNormalizer));
			else return matcher(node.value, node, value, matchNormalizer);
		});
	};
	getMultipleError$4 = (c, value) => "Found multiple elements with the display value: " + value + ".";
	getMissingError$4 = (c, value) => "Unable to find an element with the display value: " + value + ".";
	queryAllByDisplayValueWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByDisplayValue, queryAllByDisplayValue.name, "queryAll");
	_buildQueries$4 = buildQueries(queryAllByDisplayValue, getMultipleError$4, getMissingError$4);
	queryByDisplayValue = _buildQueries$4[0];
	getAllByDisplayValue = _buildQueries$4[1];
	getByDisplayValue = _buildQueries$4[2];
	findAllByDisplayValue = _buildQueries$4[3];
	findByDisplayValue = _buildQueries$4[4];
	VALID_TAG_REGEXP = /^(img|input|area|.+-.+)$/i;
	queryAllByAltText = function(container, alt, options) {
		if (options === void 0) options = {};
		checkContainerType(container);
		return queryAllByAttribute("alt", container, alt, options).filter((node) => VALID_TAG_REGEXP.test(node.tagName));
	};
	getMultipleError$3 = (c, alt) => "Found multiple elements with the alt text: " + alt;
	getMissingError$3 = (c, alt) => "Unable to find an element with the alt text: " + alt;
	queryAllByAltTextWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByAltText, queryAllByAltText.name, "queryAll");
	_buildQueries$3 = buildQueries(queryAllByAltText, getMultipleError$3, getMissingError$3);
	queryByAltText = _buildQueries$3[0];
	getAllByAltText = _buildQueries$3[1];
	getByAltText = _buildQueries$3[2];
	findAllByAltText = _buildQueries$3[3];
	findByAltText = _buildQueries$3[4];
	isSvgTitle = (node) => {
		var _node$parentElement;
		return node.tagName.toLowerCase() === "title" && ((_node$parentElement = node.parentElement) == null ? void 0 : _node$parentElement.tagName.toLowerCase()) === "svg";
	};
	queryAllByTitle = function(container, text, _temp) {
		let _ref = _temp === void 0 ? {} : _temp, _ref$exact = _ref.exact, exact = _ref$exact === void 0 ? true : _ref$exact, collapseWhitespace = _ref.collapseWhitespace, trim = _ref.trim, normalizer = _ref.normalizer;
		checkContainerType(container);
		const matcher = exact ? matches$1 : fuzzyMatches;
		const matchNormalizer = makeNormalizer({
			collapseWhitespace,
			trim,
			normalizer
		});
		return Array.from(container.querySelectorAll("[title], svg > title")).filter((node) => matcher(node.getAttribute("title"), node, text, matchNormalizer) || isSvgTitle(node) && matcher(getNodeText(node), node, text, matchNormalizer));
	};
	getMultipleError$2 = (c, title) => "Found multiple elements with the title: " + title + ".";
	getMissingError$2 = (c, title) => "Unable to find an element with the title: " + title + ".";
	queryAllByTitleWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByTitle, queryAllByTitle.name, "queryAll");
	_buildQueries$2 = buildQueries(queryAllByTitle, getMultipleError$2, getMissingError$2);
	queryByTitle = _buildQueries$2[0];
	getAllByTitle = _buildQueries$2[1];
	getByTitle = _buildQueries$2[2];
	findAllByTitle = _buildQueries$2[3];
	findByTitle = _buildQueries$2[4];
	queryAllByRole = function(container, role, _temp) {
		let _ref = _temp === void 0 ? {} : _temp, _ref$hidden = _ref.hidden, hidden = _ref$hidden === void 0 ? getConfig().defaultHidden : _ref$hidden, name = _ref.name, description = _ref.description, _ref$queryFallbacks = _ref.queryFallbacks, queryFallbacks = _ref$queryFallbacks === void 0 ? false : _ref$queryFallbacks, selected = _ref.selected, busy = _ref.busy, checked = _ref.checked, pressed = _ref.pressed, current = _ref.current, level = _ref.level, expanded = _ref.expanded, _ref$value = _ref.value, _ref$value2 = _ref$value === void 0 ? {} : _ref$value, valueNow = _ref$value2.now, valueMin = _ref$value2.min, valueMax = _ref$value2.max, valueText = _ref$value2.text;
		checkContainerType(container);
		if (selected !== void 0) {
			var _allRoles$get;
			if (((_allRoles$get = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get.props["aria-selected"]) === void 0) throw new Error("\"aria-selected\" is not supported on role \"" + role + "\".");
		}
		if (busy !== void 0) {
			var _allRoles$get2;
			if (((_allRoles$get2 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get2.props["aria-busy"]) === void 0) throw new Error("\"aria-busy\" is not supported on role \"" + role + "\".");
		}
		if (checked !== void 0) {
			var _allRoles$get3;
			if (((_allRoles$get3 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get3.props["aria-checked"]) === void 0) throw new Error("\"aria-checked\" is not supported on role \"" + role + "\".");
		}
		if (pressed !== void 0) {
			var _allRoles$get4;
			if (((_allRoles$get4 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get4.props["aria-pressed"]) === void 0) throw new Error("\"aria-pressed\" is not supported on role \"" + role + "\".");
		}
		if (current !== void 0) {
			var _allRoles$get5;
			/* istanbul ignore next */
			if (((_allRoles$get5 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get5.props["aria-current"]) === void 0) throw new Error("\"aria-current\" is not supported on role \"" + role + "\".");
		}
		if (level !== void 0) {
			if (role !== "heading") throw new Error("Role \"" + role + "\" cannot have \"level\" property.");
		}
		if (valueNow !== void 0) {
			var _allRoles$get6;
			if (((_allRoles$get6 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get6.props["aria-valuenow"]) === void 0) throw new Error("\"aria-valuenow\" is not supported on role \"" + role + "\".");
		}
		if (valueMax !== void 0) {
			var _allRoles$get7;
			if (((_allRoles$get7 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get7.props["aria-valuemax"]) === void 0) throw new Error("\"aria-valuemax\" is not supported on role \"" + role + "\".");
		}
		if (valueMin !== void 0) {
			var _allRoles$get8;
			if (((_allRoles$get8 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get8.props["aria-valuemin"]) === void 0) throw new Error("\"aria-valuemin\" is not supported on role \"" + role + "\".");
		}
		if (valueText !== void 0) {
			var _allRoles$get9;
			if (((_allRoles$get9 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get9.props["aria-valuetext"]) === void 0) throw new Error("\"aria-valuetext\" is not supported on role \"" + role + "\".");
		}
		if (expanded !== void 0) {
			var _allRoles$get0;
			if (((_allRoles$get0 = import_lib$2.roles.get(role)) == null ? void 0 : _allRoles$get0.props["aria-expanded"]) === void 0) throw new Error("\"aria-expanded\" is not supported on role \"" + role + "\".");
		}
		const subtreeIsInaccessibleCache = /* @__PURE__ */ new WeakMap();
		function cachedIsSubtreeInaccessible(element) {
			if (!subtreeIsInaccessibleCache.has(element)) subtreeIsInaccessibleCache.set(element, isSubtreeInaccessible(element));
			return subtreeIsInaccessibleCache.get(element);
		}
		return Array.from(container.querySelectorAll(makeRoleSelector(role))).filter((node) => {
			if (node.hasAttribute("role")) {
				const roleValue = node.getAttribute("role");
				if (queryFallbacks) return roleValue.split(" ").filter(Boolean).some((roleAttributeToken) => roleAttributeToken === role);
				return roleValue.split(" ")[0] === role;
			}
			return getImplicitAriaRoles$1(node).some((implicitRole) => {
				return implicitRole === role;
			});
		}).filter((element) => {
			if (selected !== void 0) return selected === computeAriaSelected(element);
			if (busy !== void 0) return busy === computeAriaBusy(element);
			if (checked !== void 0) return checked === computeAriaChecked(element);
			if (pressed !== void 0) return pressed === computeAriaPressed(element);
			if (current !== void 0) return current === computeAriaCurrent(element);
			if (expanded !== void 0) return expanded === computeAriaExpanded(element);
			if (level !== void 0) return level === computeHeadingLevel(element);
			if (valueNow !== void 0 || valueMax !== void 0 || valueMin !== void 0 || valueText !== void 0) {
				let valueMatches = true;
				if (valueNow !== void 0) valueMatches && (valueMatches = valueNow === computeAriaValueNow(element));
				if (valueMax !== void 0) valueMatches && (valueMatches = valueMax === computeAriaValueMax(element));
				if (valueMin !== void 0) valueMatches && (valueMatches = valueMin === computeAriaValueMin(element));
				if (valueText !== void 0) {
					var _computeAriaValueText;
					valueMatches && (valueMatches = matches$1((_computeAriaValueText = computeAriaValueText(element)) != null ? _computeAriaValueText : null, element, valueText, (text) => text));
				}
				return valueMatches;
			}
			return true;
		}).filter((element) => {
			if (name === void 0) return true;
			return matches$1(computeAccessibleName(element, { computedStyleSupportsPseudoElements: getConfig().computedStyleSupportsPseudoElements }), element, name, (text) => text);
		}).filter((element) => {
			if (description === void 0) return true;
			return matches$1(computeAccessibleDescription(element, { computedStyleSupportsPseudoElements: getConfig().computedStyleSupportsPseudoElements }), element, description, (text) => text);
		}).filter((element) => {
			return hidden === false ? isInaccessible(element, { isSubtreeInaccessible: cachedIsSubtreeInaccessible }) === false : true;
		});
	};
	getNameHint = (name) => {
		let nameHint = "";
		if (name === void 0) nameHint = "";
		else if (typeof name === "string") nameHint = " and name \"" + name + "\"";
		else nameHint = " and name `" + name + "`";
		return nameHint;
	};
	getMultipleError$1 = function(c, role, _temp2) {
		let name = (_temp2 === void 0 ? {} : _temp2).name;
		return "Found multiple elements with the role \"" + role + "\"" + getNameHint(name);
	};
	getMissingError$1 = function(container, role, _temp3) {
		let _ref4 = _temp3 === void 0 ? {} : _temp3, _ref4$hidden = _ref4.hidden, hidden = _ref4$hidden === void 0 ? getConfig().defaultHidden : _ref4$hidden, name = _ref4.name, description = _ref4.description;
		if (getConfig()._disableExpensiveErrorDiagnostics) return "Unable to find role=\"" + role + "\"" + getNameHint(name);
		let roles = "";
		Array.from(container.children).forEach((childElement) => {
			roles += prettyRoles(childElement, {
				hidden,
				includeDescription: description !== void 0
			});
		});
		let roleMessage;
		if (roles.length === 0) if (hidden === false) roleMessage = "There are no accessible roles. But there might be some inaccessible roles. If you wish to access them, then set the `hidden` option to `true`. Learn more about this here: https://testing-library.com/docs/dom-testing-library/api-queries#byrole";
		else roleMessage = "There are no available roles.";
		else roleMessage = ("\nHere are the " + (hidden === false ? "accessible" : "available") + " roles:\n\n  " + roles.replace(/\n/g, "\n  ").replace(/\n\s\s\n/g, "\n\n") + "\n").trim();
		let nameHint = "";
		if (name === void 0) nameHint = "";
		else if (typeof name === "string") nameHint = " and name \"" + name + "\"";
		else nameHint = " and name `" + name + "`";
		let descriptionHint = "";
		if (description === void 0) descriptionHint = "";
		else if (typeof description === "string") descriptionHint = " and description \"" + description + "\"";
		else descriptionHint = " and description `" + description + "`";
		return ("\nUnable to find an " + (hidden === false ? "accessible " : "") + "element with the role \"" + role + "\"" + nameHint + descriptionHint + "\n\n" + roleMessage).trim();
	};
	queryAllByRoleWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByRole, queryAllByRole.name, "queryAll");
	_buildQueries$1 = buildQueries(queryAllByRole, getMultipleError$1, getMissingError$1);
	queryByRole = _buildQueries$1[0];
	getAllByRole = _buildQueries$1[1];
	getByRole = _buildQueries$1[2];
	findAllByRole = _buildQueries$1[3];
	findByRole = _buildQueries$1[4];
	getTestIdAttribute = () => getConfig().testIdAttribute;
	queryAllByTestId = function() {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
		checkContainerType(args[0]);
		return queryAllByAttribute(getTestIdAttribute(), ...args);
	};
	getMultipleError = (c, id) => "Found multiple elements by: [" + getTestIdAttribute() + "=\"" + id + "\"]";
	getMissingError = (c, id) => "Unable to find an element by: [" + getTestIdAttribute() + "=\"" + id + "\"]";
	queryAllByTestIdWithSuggestions = wrapAllByQueryWithSuggestion(queryAllByTestId, queryAllByTestId.name, "queryAll");
	_buildQueries = buildQueries(queryAllByTestId, getMultipleError, getMissingError);
	queryByTestId = _buildQueries[0];
	getAllByTestId = _buildQueries[1];
	getByTestId = _buildQueries[2];
	findAllByTestId = _buildQueries[3];
	findByTestId = _buildQueries[4];
	queries = /*#__PURE__*/ Object.freeze({
		__proto__: null,
		queryAllByLabelText: queryAllByLabelTextWithSuggestions,
		queryByLabelText,
		getAllByLabelText: getAllByLabelTextWithSuggestions,
		getByLabelText: getByLabelTextWithSuggestions,
		findAllByLabelText,
		findByLabelText,
		queryByPlaceholderText,
		queryAllByPlaceholderText: queryAllByPlaceholderTextWithSuggestions,
		getByPlaceholderText,
		getAllByPlaceholderText,
		findAllByPlaceholderText,
		findByPlaceholderText,
		queryByText,
		queryAllByText: queryAllByTextWithSuggestions,
		getByText,
		getAllByText,
		findAllByText,
		findByText,
		queryByDisplayValue,
		queryAllByDisplayValue: queryAllByDisplayValueWithSuggestions,
		getByDisplayValue,
		getAllByDisplayValue,
		findAllByDisplayValue,
		findByDisplayValue,
		queryByAltText,
		queryAllByAltText: queryAllByAltTextWithSuggestions,
		getByAltText,
		getAllByAltText,
		findAllByAltText,
		findByAltText,
		queryByTitle,
		queryAllByTitle: queryAllByTitleWithSuggestions,
		getByTitle,
		getAllByTitle,
		findAllByTitle,
		findByTitle,
		queryByRole,
		queryAllByRole: queryAllByRoleWithSuggestions,
		getAllByRole,
		getByRole,
		findAllByRole,
		findByRole,
		queryByTestId,
		queryAllByTestId: queryAllByTestIdWithSuggestions,
		getByTestId,
		getAllByTestId,
		findAllByTestId,
		findByTestId
	});
	isRemoved = (result) => !result || Array.isArray(result) && !result.length;
	eventMap$1 = {
		copy: {
			EventType: "ClipboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		cut: {
			EventType: "ClipboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		paste: {
			EventType: "ClipboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		compositionEnd: {
			EventType: "CompositionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		compositionStart: {
			EventType: "CompositionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		compositionUpdate: {
			EventType: "CompositionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		keyDown: {
			EventType: "KeyboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				charCode: 0,
				composed: true
			}
		},
		keyPress: {
			EventType: "KeyboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				charCode: 0,
				composed: true
			}
		},
		keyUp: {
			EventType: "KeyboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				charCode: 0,
				composed: true
			}
		},
		focus: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		blur: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		focusIn: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		focusOut: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		change: {
			EventType: "Event",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		input: {
			EventType: "InputEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		invalid: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: true
			}
		},
		submit: {
			EventType: "Event",
			defaultInit: {
				bubbles: true,
				cancelable: true
			}
		},
		reset: {
			EventType: "Event",
			defaultInit: {
				bubbles: true,
				cancelable: true
			}
		},
		click: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				button: 0,
				composed: true
			}
		},
		contextMenu: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		dblClick: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		drag: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		dragEnd: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		dragEnter: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		dragExit: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		dragLeave: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		dragOver: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		dragStart: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		drop: {
			EventType: "DragEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseDown: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseEnter: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		mouseLeave: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		mouseMove: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseOut: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseOver: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseUp: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		select: {
			EventType: "Event",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		touchCancel: {
			EventType: "TouchEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		touchEnd: {
			EventType: "TouchEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		touchMove: {
			EventType: "TouchEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		touchStart: {
			EventType: "TouchEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		resize: {
			EventType: "UIEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		scroll: {
			EventType: "UIEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		wheel: {
			EventType: "WheelEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		abort: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		canPlay: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		canPlayThrough: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		durationChange: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		emptied: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		encrypted: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		ended: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		loadedData: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		loadedMetadata: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		loadStart: {
			EventType: "ProgressEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		pause: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		play: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		playing: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		progress: {
			EventType: "ProgressEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		rateChange: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		seeked: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		seeking: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		stalled: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		suspend: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		timeUpdate: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		volumeChange: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		waiting: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		load: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		error: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		animationStart: {
			EventType: "AnimationEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		animationEnd: {
			EventType: "AnimationEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		animationIteration: {
			EventType: "AnimationEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		transitionCancel: {
			EventType: "TransitionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		transitionEnd: {
			EventType: "TransitionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true
			}
		},
		transitionRun: {
			EventType: "TransitionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		transitionStart: {
			EventType: "TransitionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		pointerOver: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerEnter: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		pointerDown: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerMove: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerUp: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerCancel: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		pointerOut: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerLeave: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		gotPointerCapture: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		lostPointerCapture: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		popState: {
			EventType: "PopStateEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		offline: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		online: {
			EventType: "Event",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		pageHide: {
			EventType: "PageTransitionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true
			}
		},
		pageShow: {
			EventType: "PageTransitionEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true
			}
		}
	};
	eventAliasMap = { doubleClick: "dblClick" };
	_excluded = ["value", "files"];
	_excluded2 = [
		"bubbles",
		"cancelable",
		"detail"
	];
	Object.keys(eventMap$1).forEach((key) => {
		const _eventMap$key = eventMap$1[key], EventType = _eventMap$key.EventType, defaultInit = _eventMap$key.defaultInit;
		const eventName = key.toLowerCase();
		createEvent$1[key] = (node, init) => createEvent$1(eventName, node, init, {
			EventType,
			defaultInit
		});
		fireEvent[key] = (node, init) => fireEvent(node, createEvent$1[key](node, init));
	});
	Object.keys(eventAliasMap).forEach((aliasKey) => {
		const key = eventAliasMap[aliasKey];
		fireEvent[aliasKey] = function() {
			return fireEvent[key](...arguments);
		};
	});
	debug = (element, maxLength, options) => Array.isArray(element) ? element.forEach((el) => logDOM(el, maxLength, options)) : logDOM(element, maxLength, options);
	logTestingPlaygroundURL = function(element) {
		if (element === void 0) element = getDocument$1().body;
		if (!element || !("innerHTML" in element)) {
			console.log("The element you're providing isn't a valid DOM element.");
			return;
		}
		if (!element.innerHTML) {
			console.log("The provided element doesn't have any children.");
			return;
		}
		const playgroundUrl = getPlaygroundUrl(element.innerHTML);
		console.log("Open this URL in your browser\n\n" + playgroundUrl);
		return playgroundUrl;
	};
	initialValue = {
		debug,
		logTestingPlaygroundURL
	};
	screen = typeof document !== "undefined" && document.body ? getQueriesForElement(document.body, queries, initialValue) : Object.keys(queries).reduce((helpers, key) => {
		helpers[key] = () => {
			throw new TypeError("For queries bound to document.body a global document has to be available... Learn more: https://testing-library.com/s/screen-global-error");
		};
		return helpers;
	}, initialValue);
}));
//#endregion
//#region ../../node_modules/@testing-library/jest-dom/dist/matchers-b01dabb1.mjs
function checkHasWindow(htmlElement, ErrorClass, ...args) {
	if (!htmlElement || !htmlElement.ownerDocument || !htmlElement.ownerDocument.defaultView) throw new ErrorClass(htmlElement, ...args);
}
function checkNode(node, ...args) {
	checkHasWindow(node, NodeTypeError, ...args);
	if (!(node instanceof node.ownerDocument.defaultView.Node)) throw new NodeTypeError(node, ...args);
}
function checkHtmlElement(htmlElement, ...args) {
	checkHasWindow(htmlElement, HtmlElementTypeError, ...args);
	const window = htmlElement.ownerDocument.defaultView;
	if (!(htmlElement instanceof window.HTMLElement) && !(htmlElement instanceof window.SVGElement)) throw new HtmlElementTypeError(htmlElement, ...args);
}
function parseCSS(css, ...args) {
	const ast = $149c1bd638913645$export$98e6a39c04603d36(`selector { ${css} }`, { silent: true }).stylesheet;
	if (ast.parsingErrors && ast.parsingErrors.length > 0) {
		const { reason, line } = ast.parsingErrors[0];
		throw new InvalidCSSError({
			css,
			message: `Syntax error parsing expected css: ${reason} on line: ${line}`
		}, ...args);
	}
	return ast.rules[0].declarations.filter((d) => d.type === "declaration").reduce((obj, { property, value }) => Object.assign(obj, { [property]: value }), {});
}
function display(context, value) {
	return typeof value === "string" ? value : context.utils.stringify(value);
}
function getMessage(context, matcher, expectedLabel, expectedValue, receivedLabel, receivedValue) {
	return [
		`${matcher}\n`,
		`${expectedLabel}:\n${context.utils.EXPECTED_COLOR((0, import_redent$1.default)(display(context, expectedValue), 2))}`,
		`${receivedLabel}:\n${context.utils.RECEIVED_COLOR((0, import_redent$1.default)(display(context, receivedValue), 2))}`
	].join("\n");
}
function matches(textToMatch, matcher) {
	if (matcher instanceof RegExp) return matcher.test(textToMatch);
	else return textToMatch.includes(String(matcher));
}
function deprecate(name, replacementText) {
	console.warn(`Warning: ${name} has been deprecated and will be removed in future updates.`, replacementText);
}
function normalize$1(text) {
	return text.replace(/\s+/g, " ").trim();
}
function getTag(element) {
	return element.tagName && element.tagName.toLowerCase();
}
function getSelectValue({ multiple, options }) {
	const selectedOptions = [...options].filter((option) => option.selected);
	if (multiple) return [...selectedOptions].map((opt) => opt.value);
	/* istanbul ignore if */
	if (selectedOptions.length === 0) return;
	return selectedOptions[0].value;
}
function getInputValue(inputElement) {
	switch (inputElement.type) {
		case "number": return inputElement.value === "" ? null : Number(inputElement.value);
		case "checkbox": return inputElement.checked;
		default: return inputElement.value;
	}
}
function getAccessibleValue(element) {
	if (!rolesSupportingValues.includes(element.getAttribute("role"))) return;
	return Number(element.getAttribute("aria-valuenow"));
}
function getSingleElementValue(element) {
	/* istanbul ignore if */
	if (!element) return;
	switch (element.tagName.toLowerCase()) {
		case "input": return getInputValue(element);
		case "select": return getSelectValue(element);
		default: return element.value ?? getAccessibleValue(element);
	}
}
function toSentence(array, { wordConnector = ", ", lastWordConnector = " and " } = {}) {
	return [array.slice(0, -1).join(wordConnector), array[array.length - 1]].join(array.length > 1 ? lastWordConnector : "");
}
function compareAsSet(val1, val2) {
	if (Array.isArray(val1) && Array.isArray(val2)) return [...new Set(val1)].every((v) => new Set(val2).has(v));
	return val1 === val2;
}
function isString(value) {
	return typeof value === "string";
}
function toPascalCase(value) {
	return value.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join("");
}
/**
* Factory that creates an expect matcher function for the given DOM query.
* @param {'Any'|'One'} quantity Whether to match any or one element.
* @param {string} queryName The display name of the query. The matcher name
* and query function will be derived from this value.
* @returns {Function} The matcher function.
*/
function createQueryMatcher(quantity, queryName) {
	const strategy = toPascalCase(queryName);
	const matcherName = `toContain${quantity}By${strategy}`;
	const query = queries[`queryAllBy${strategy}`];
	function queryMatcher(actual, ...args) {
		checkHtmlElement(actual, queryMatcher, this);
		const elements = query(actual, ...args);
		return {
			message: () => {
				const to = this.isNot ? "not to" : "to";
				const hint = this.utils.matcherHint(`${this.isNot ? ".not" : ""}.${matcherName}`, "element", queryName, { secondArgument: args[1] === void 0 ? void 0 : this.utils.printExpected(args[1]) });
				const parts = [getMessage(this, hint, `Expected element ${to} contain ${quantity.toLowerCase()} descendant by ${queryName}`, args[0], "Received", elements.length)];
				const prettyElements = elements.map((element) => prettyDOM(element)).filter(isString);
				if (prettyElements.length) parts.push("Here are the matching elements:", ...prettyElements);
				return parts.join("\n\n");
			},
			pass: quantity === "One" ? elements.length === 1 : elements.length > 0
		};
	}
	Object.defineProperty(queryMatcher, "name", { value: matcherName });
	return queryMatcher;
}
function toBeInTheDOM(element, container) {
	deprecate("toBeInTheDOM", "Please use toBeInTheDocument for searching the entire document and toContainElement for searching a specific container.");
	if (element) checkHtmlElement(element, toBeInTheDOM, this);
	if (container) checkHtmlElement(container, toBeInTheDOM, this);
	return {
		pass: container ? container.contains(element) : !!element,
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeInTheDOM`, "element", ""),
				"",
				"Received:",
				`  ${this.utils.printReceived(element ? element.cloneNode(false) : element)}`
			].join("\n");
		}
	};
}
function toBeInTheDocument(element) {
	if (element !== null || !this.isNot) checkHtmlElement(element, toBeInTheDocument, this);
	const pass = element === null ? false : element.ownerDocument === element.getRootNode({ composed: true });
	const errorFound = () => {
		return `expected document not to contain element, found ${this.utils.stringify(element.cloneNode(true))} instead`;
	};
	const errorNotFound = () => {
		return `element could not be found in the document`;
	};
	return {
		pass,
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeInTheDocument`, "element", ""),
				"",
				this.utils.RECEIVED_COLOR(this.isNot ? errorFound() : errorNotFound())
			].join("\n");
		}
	};
}
function toBeEmpty(element) {
	deprecate("toBeEmpty", "Please use instead toBeEmptyDOMElement for finding empty nodes in the DOM.");
	checkHtmlElement(element, toBeEmpty, this);
	return {
		pass: element.innerHTML === "",
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeEmpty`, "element", ""),
				"",
				"Received:",
				`  ${this.utils.printReceived(element.innerHTML)}`
			].join("\n");
		}
	};
}
function toBeEmptyDOMElement(element) {
	checkHtmlElement(element, toBeEmptyDOMElement, this);
	return {
		pass: isEmptyElement(element),
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeEmptyDOMElement`, "element", ""),
				"",
				"Received:",
				`  ${this.utils.printReceived(element.innerHTML)}`
			].join("\n");
		}
	};
}
/**
* Identifies if an element doesn't contain child nodes (excluding comments)
* ℹ Node.COMMENT_NODE can't be used because of the following issue 
* https://github.com/jsdom/jsdom/issues/2220
*
* @param {*} element an HtmlElement or SVGElement
* @return {*} true if the element only contains comments or none
*/
function isEmptyElement(element) {
	return [...element.childNodes].filter((node) => node.nodeType !== 8).length === 0;
}
function toContainElement(container, element) {
	checkHtmlElement(container, toContainElement, this);
	if (element !== null) checkHtmlElement(element, toContainElement, this);
	return {
		pass: container.contains(element),
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toContainElement`, "element", "element"),
				"",
				this.utils.RECEIVED_COLOR(`${this.utils.stringify(container.cloneNode(false))} ${this.isNot ? "contains:" : "does not contain:"} ${this.utils.stringify(element ? element.cloneNode(false) : element)}
        `)
			].join("\n");
		}
	};
}
function getNormalizedHtml(container, htmlText) {
	const div = container.ownerDocument.createElement("div");
	div.innerHTML = htmlText;
	return div.innerHTML;
}
function toContainHTML(container, htmlText) {
	checkHtmlElement(container, toContainHTML, this);
	if (typeof htmlText !== "string") throw new Error(`.toContainHTML() expects a string value, got ${htmlText}`);
	return {
		pass: container.outerHTML.includes(getNormalizedHtml(container, htmlText)),
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toContainHTML`, "element", ""),
				"Expected:",
				`  ${this.utils.EXPECTED_COLOR(htmlText)}`,
				"Received:",
				`  ${this.utils.printReceived(container.cloneNode(true))}`
			].join("\n");
		}
	};
}
function toHaveTextContent(node, checkWith, options = { normalizeWhitespace: true }) {
	checkNode(node, toHaveTextContent, this);
	const textContent = options.normalizeWhitespace ? normalize$1(node.textContent) : node.textContent.replace(/\u00a0/g, " ");
	const checkingWithEmptyString = textContent !== "" && checkWith === "";
	return {
		pass: !checkingWithEmptyString && matches(textContent, checkWith),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveTextContent`, "element", ""), checkingWithEmptyString ? `Checking with empty string will always match, use .toBeEmptyDOMElement() instead` : `Expected element ${to} have text content`, checkWith, "Received", textContent);
		}
	};
}
function toHaveAccessibleDescription(htmlElement, expectedAccessibleDescription) {
	checkHtmlElement(htmlElement, toHaveAccessibleDescription, this);
	const actualAccessibleDescription = computeAccessibleDescription(htmlElement);
	const missingExpectedValue = arguments.length === 1;
	let pass = false;
	if (missingExpectedValue) pass = actualAccessibleDescription !== "";
	else pass = expectedAccessibleDescription instanceof RegExp ? expectedAccessibleDescription.test(actualAccessibleDescription) : this.equals(actualAccessibleDescription, expectedAccessibleDescription);
	return {
		pass,
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.${toHaveAccessibleDescription.name}`, "element", ""), `Expected element ${to} have accessible description`, expectedAccessibleDescription, "Received", actualAccessibleDescription);
		}
	};
}
function toHaveAccessibleErrorMessage(htmlElement, expectedAccessibleErrorMessage) {
	checkHtmlElement(htmlElement, toHaveAccessibleErrorMessage, this);
	const to = this.isNot ? "not to" : "to";
	const method = this.isNot ? ".not.toHaveAccessibleErrorMessage" : ".toHaveAccessibleErrorMessage";
	const errormessageId = htmlElement.getAttribute("aria-errormessage");
	if (!!errormessageId && /\s+/.test(errormessageId)) return {
		pass: false,
		message: () => {
			return getMessage(this, this.utils.matcherHint(method, "element"), "Expected element's `aria-errormessage` attribute to be empty or a single, valid ID", "", "Received", `aria-errormessage="${errormessageId}"`);
		}
	};
	const ariaInvalidVal = htmlElement.getAttribute(ariaInvalidName);
	if (!htmlElement.hasAttribute(ariaInvalidName) || validStates.includes(ariaInvalidVal)) return {
		pass: false,
		message: () => {
			return getMessage(this, this.utils.matcherHint(method, "element"), "Expected element to be marked as invalid with attribute", `${ariaInvalidName}="${String(true)}"`, "Received", htmlElement.hasAttribute("aria-invalid") ? `${ariaInvalidName}="${htmlElement.getAttribute(ariaInvalidName)}` : null);
		}
	};
	const error = normalize$1(htmlElement.ownerDocument.getElementById(errormessageId)?.textContent ?? "");
	return {
		pass: expectedAccessibleErrorMessage === void 0 ? Boolean(error) : expectedAccessibleErrorMessage instanceof RegExp ? expectedAccessibleErrorMessage.test(error) : this.equals(error, expectedAccessibleErrorMessage),
		message: () => {
			return getMessage(this, this.utils.matcherHint(method, "element"), `Expected element ${to} have accessible error message`, expectedAccessibleErrorMessage ?? "", "Received", error);
		}
	};
}
function toHaveRole(htmlElement, expectedRole) {
	checkHtmlElement(htmlElement, toHaveRole, this);
	const actualRoles = getExplicitOrImplicitRoles(htmlElement);
	return {
		pass: actualRoles.some((el) => el === expectedRole),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.${toHaveRole.name}`, "element", ""), `Expected element ${to} have role`, expectedRole, "Received", actualRoles.join(", "));
		}
	};
}
function getExplicitOrImplicitRoles(htmlElement) {
	if (htmlElement.hasAttribute("role")) return htmlElement.getAttribute("role").split(" ").filter(Boolean);
	return getImplicitAriaRoles(htmlElement);
}
function getImplicitAriaRoles(currentNode) {
	for (const { match, roles } of elementRoleList) if (match(currentNode)) return [...roles];
	/* istanbul ignore next */
	return [];
}
/**
* Transform the roles map (with required attributes and constraints) to a list
* of roles. Each item in the list has functions to match an element against it.
*
* Essentially copied over from [dom-testing-library's
* helpers](https://github.com/testing-library/dom-testing-library/blob/bd04cf95a1ed85a2238f7dfc1a77d5d16b4f59dc/src/role-helpers.js#L80)
*
* TODO: If we are truly just copying over stuff, would it make sense to move
* this to a separate package?
*
* TODO: This technique relies on CSS selectors; are those consistently
* available in all jest-dom environments? Why do other matchers in this package
* not use them like this?
*/
function buildElementRoleList(elementRolesMap) {
	function makeElementSelector({ name, attributes }) {
		return `${name}${attributes.map(({ name: attributeName, value, constraints = [] }) => {
			if (constraints.indexOf("undefined") !== -1) return `:not([${attributeName}])`;
			else if (value) return `[${attributeName}="${value}"]`;
			else return `[${attributeName}]`;
		}).join("")}`;
	}
	function getSelectorSpecificity({ attributes = [] }) {
		return attributes.length;
	}
	function bySelectorSpecificity({ specificity: leftSpecificity }, { specificity: rightSpecificity }) {
		return rightSpecificity - leftSpecificity;
	}
	function match(element) {
		let { attributes = [] } = element;
		const typeTextIndex = attributes.findIndex((attribute) => attribute.value && attribute.name === "type" && attribute.value === "text");
		if (typeTextIndex >= 0) attributes = [...attributes.slice(0, typeTextIndex), ...attributes.slice(typeTextIndex + 1)];
		const selector = makeElementSelector({
			...element,
			attributes
		});
		return (node) => {
			if (typeTextIndex >= 0 && node.type !== "text") return false;
			return node.matches(selector);
		};
	}
	let result = [];
	for (const [element, roles] of elementRolesMap.entries()) result = [...result, {
		match: match(element),
		roles: Array.from(roles),
		specificity: getSelectorSpecificity(element)
	}];
	return result.sort(bySelectorSpecificity);
}
function toHaveAccessibleName(htmlElement, expectedAccessibleName) {
	checkHtmlElement(htmlElement, toHaveAccessibleName, this);
	const actualAccessibleName = computeAccessibleName(htmlElement);
	const missingExpectedValue = arguments.length === 1;
	let pass = false;
	if (missingExpectedValue) pass = actualAccessibleName !== "";
	else pass = expectedAccessibleName instanceof RegExp ? expectedAccessibleName.test(actualAccessibleName) : this.equals(actualAccessibleName, expectedAccessibleName);
	return {
		pass,
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.${toHaveAccessibleName.name}`, "element", ""), `Expected element ${to} have accessible name`, expectedAccessibleName, "Received", actualAccessibleName);
		}
	};
}
function printAttribute(stringify, name, value) {
	return value === void 0 ? name : `${name}=${stringify(value)}`;
}
function getAttributeComment(stringify, name, value) {
	return value === void 0 ? `element.hasAttribute(${stringify(name)})` : `element.getAttribute(${stringify(name)}) === ${stringify(value)}`;
}
function toHaveAttribute(htmlElement, name, expectedValue) {
	checkHtmlElement(htmlElement, toHaveAttribute, this);
	const isExpectedValuePresent = expectedValue !== void 0;
	const hasAttribute = htmlElement.hasAttribute(name);
	const receivedValue = htmlElement.getAttribute(name);
	return {
		pass: isExpectedValuePresent ? hasAttribute && this.equals(receivedValue, expectedValue) : hasAttribute,
		message: () => {
			const to = this.isNot ? "not to" : "to";
			const receivedAttribute = hasAttribute ? printAttribute(this.utils.stringify, name, receivedValue) : null;
			const matcher = this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveAttribute`, "element", this.utils.printExpected(name), {
				secondArgument: isExpectedValuePresent ? this.utils.printExpected(expectedValue) : void 0,
				comment: getAttributeComment(this.utils.stringify, name, expectedValue)
			});
			return getMessage(this, matcher, `Expected the element ${to} have attribute`, printAttribute(this.utils.stringify, name, expectedValue), "Received", receivedAttribute);
		}
	};
}
function getExpectedClassNamesAndOptions(params) {
	const lastParam = params.pop();
	let expectedClassNames, options;
	if (typeof lastParam === "object" && !(lastParam instanceof RegExp)) {
		expectedClassNames = params;
		options = lastParam;
	} else {
		expectedClassNames = params.concat(lastParam);
		options = { exact: false };
	}
	return {
		expectedClassNames,
		options
	};
}
function splitClassNames(str) {
	if (!str) return [];
	return str.split(/\s+/).filter((s) => s.length > 0);
}
function isSubset$1(subset, superset) {
	return subset.every((strOrRegexp) => typeof strOrRegexp === "string" ? superset.includes(strOrRegexp) : superset.some((className) => strOrRegexp.test(className)));
}
function toHaveClass(htmlElement, ...params) {
	checkHtmlElement(htmlElement, toHaveClass, this);
	const { expectedClassNames, options } = getExpectedClassNamesAndOptions(params);
	const received = splitClassNames(htmlElement.getAttribute("class"));
	const expected = expectedClassNames.reduce((acc, className) => acc.concat(typeof className === "string" || !className ? splitClassNames(className) : className), []);
	const hasRegExp = expected.some((className) => className instanceof RegExp);
	if (options.exact && hasRegExp) throw new Error("Exact option does not support RegExp expected class names");
	if (options.exact) return {
		pass: isSubset$1(expected, received) && expected.length === received.length,
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveClass`, "element", this.utils.printExpected(expected.join(" "))), `Expected the element ${to} have EXACTLY defined classes`, expected.join(" "), "Received", received.join(" "));
		}
	};
	return expected.length > 0 ? {
		pass: isSubset$1(expected, received),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveClass`, "element", this.utils.printExpected(expected.join(" "))), `Expected the element ${to} have class`, expected.join(" "), "Received", received.join(" "));
		}
	} : {
		pass: this.isNot ? received.length > 0 : false,
		message: () => this.isNot ? getMessage(this, this.utils.matcherHint(".not.toHaveClass", "element", ""), "Expected the element to have classes", "(none)", "Received", received.join(" ")) : [this.utils.matcherHint(`.toHaveClass`, "element"), "At least one expected class must be provided."].join("\n")
	};
}
function getStyleDeclaration(document, css) {
	const styles = {};
	const copy = document.createElement("div");
	Object.keys(css).forEach((property) => {
		copy.style[property] = css[property];
		styles[property] = copy.style[property];
	});
	return styles;
}
function isSubset(styles, computedStyle) {
	return !!Object.keys(styles).length && Object.entries(styles).every(([prop, value]) => {
		const isCustomProperty = prop.startsWith("--");
		const spellingVariants = [prop];
		if (!isCustomProperty) spellingVariants.push(prop.toLowerCase());
		return spellingVariants.some((name) => computedStyle[name] === value || computedStyle.getPropertyValue(name) === value);
	});
}
function printoutStyles(styles) {
	return Object.keys(styles).sort().map((prop) => `${prop}: ${styles[prop]};`).join("\n");
}
function expectedDiff(diffFn, expected, computedStyles) {
	const received = Array.from(computedStyles).filter((prop) => expected[prop] !== void 0).reduce((obj, prop) => Object.assign(obj, { [prop]: computedStyles.getPropertyValue(prop) }), {});
	return diffFn(printoutStyles(expected), printoutStyles(received)).replace(`${import_picocolors_browser.default.red("+ Received")}\n`, "");
}
function toHaveStyle(htmlElement, css) {
	checkHtmlElement(htmlElement, toHaveStyle, this);
	const parsedCSS = typeof css === "object" ? css : parseCSS(css, toHaveStyle, this);
	const { getComputedStyle } = htmlElement.ownerDocument.defaultView;
	const expected = getStyleDeclaration(htmlElement.ownerDocument, parsedCSS);
	const received = getComputedStyle(htmlElement);
	return {
		pass: isSubset(expected, received),
		message: () => {
			const matcher = `${this.isNot ? ".not" : ""}.toHaveStyle`;
			return [this.utils.matcherHint(matcher, "element", ""), expectedDiff(this.utils.diff, expected, received)].join("\n\n");
		}
	};
}
function toHaveFocus(element) {
	checkHtmlElement(element, toHaveFocus, this);
	return {
		pass: element.ownerDocument.activeElement === element,
		message: () => {
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveFocus`, "element", ""),
				"",
				...this.isNot ? ["Received element is focused:", `  ${this.utils.printReceived(element)}`] : [
					"Expected element with focus:",
					`  ${this.utils.printExpected(element)}`,
					"Received element with focus:",
					`  ${this.utils.printReceived(element.ownerDocument.activeElement)}`
				]
			].join("\n");
		}
	};
}
function getMultiElementValue(elements) {
	const types = [...new Set(elements.map((element) => element.type))];
	if (types.length !== 1) throw new Error("Multiple form elements with the same name must be of the same type");
	switch (types[0]) {
		case "radio": {
			const theChosenOne = elements.find((radio) => radio.checked);
			return theChosenOne ? theChosenOne.value : void 0;
		}
		case "checkbox": return elements.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
		default: return elements.map((element) => element.value);
	}
}
function getFormValue(container, name) {
	const elements = [...container.querySelectorAll(`[name="${(0, import_css_escape$1.default)(name)}"]`)];
	/* istanbul ignore if */
	if (elements.length === 0) return;
	switch (elements.length) {
		case 1: return getSingleElementValue(elements[0]);
		default: return getMultiElementValue(elements);
	}
}
function getPureName(name) {
	return /\[\]$/.test(name) ? name.slice(0, -2) : name;
}
function getAllFormValues(container) {
	return Array.from(container.elements).map((element) => element.name).reduce((obj, name) => ({
		...obj,
		[getPureName(name)]: getFormValue(container, name)
	}), {});
}
function toHaveFormValues(formElement, expectedValues) {
	checkHtmlElement(formElement, toHaveFormValues, this);
	if (!formElement.elements) throw new Error("toHaveFormValues must be called on a form or a fieldset");
	const formValues = getAllFormValues(formElement);
	return {
		pass: Object.entries(expectedValues).every(([name, expectedValue]) => compareAsSet(formValues[name], expectedValue)),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			const matcher = `${this.isNot ? ".not" : ""}.toHaveFormValues`;
			const commonKeyValues = Object.keys(formValues).filter((key) => expectedValues.hasOwnProperty(key)).reduce((obj, key) => ({
				...obj,
				[key]: formValues[key]
			}), {});
			return [
				this.utils.matcherHint(matcher, "element", ""),
				`Expected the element ${to} have form values`,
				this.utils.diff(expectedValues, commonKeyValues)
			].join("\n\n");
		}
	};
}
function isStyleVisible(element) {
	const { getComputedStyle } = element.ownerDocument.defaultView;
	const { display, visibility, opacity } = getComputedStyle(element);
	return display !== "none" && visibility !== "hidden" && visibility !== "collapse" && opacity !== "0" && opacity !== 0;
}
function isAttributeVisible(element, previousElement) {
	let detailsVisibility;
	if (previousElement) detailsVisibility = element.nodeName === "DETAILS" && previousElement.nodeName !== "SUMMARY" ? element.hasAttribute("open") : true;
	else detailsVisibility = element.nodeName === "DETAILS" ? element.hasAttribute("open") : true;
	return !element.hasAttribute("hidden") && detailsVisibility;
}
function isElementVisible(element, previousElement) {
	return isStyleVisible(element) && isAttributeVisible(element, previousElement) && (!element.parentElement || isElementVisible(element.parentElement, element));
}
function toBeVisible(element) {
	checkHtmlElement(element, toBeVisible, this);
	const isInDocument = element.ownerDocument === element.getRootNode({ composed: true });
	const isVisible = isInDocument && isElementVisible(element);
	return {
		pass: isVisible,
		message: () => {
			const is = isVisible ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeVisible`, "element", ""),
				"",
				`Received element ${is} visible${isInDocument ? "" : " (element is not in the document)"}:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function isFirstLegendChildOfFieldset(element, parent) {
	return getTag(element) === "legend" && getTag(parent) === "fieldset" && element.isSameNode(Array.from(parent.children).find((child) => getTag(child) === "legend"));
}
function isElementDisabledByParent(element, parent) {
	return isElementDisabled(parent) && !isFirstLegendChildOfFieldset(element, parent);
}
function isCustomElement(tag) {
	return tag.includes("-");
}
function canElementBeDisabled(element) {
	const tag = getTag(element);
	return FORM_TAGS$2.includes(tag) || isCustomElement(tag);
}
function isElementDisabled(element) {
	return canElementBeDisabled(element) && element.hasAttribute("disabled");
}
function isAncestorDisabled(element) {
	const parent = element.parentElement;
	return Boolean(parent) && (isElementDisabledByParent(element, parent) || isAncestorDisabled(parent));
}
function isElementOrAncestorDisabled(element) {
	return canElementBeDisabled(element) && (isElementDisabled(element) || isAncestorDisabled(element));
}
function toBeDisabled(element) {
	checkHtmlElement(element, toBeDisabled, this);
	const isDisabled = isElementOrAncestorDisabled(element);
	return {
		pass: isDisabled,
		message: () => {
			const is = isDisabled ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeDisabled`, "element", ""),
				"",
				`Received element ${is} disabled:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function toBeEnabled(element) {
	checkHtmlElement(element, toBeEnabled, this);
	const isEnabled = !isElementOrAncestorDisabled(element);
	return {
		pass: isEnabled,
		message: () => {
			const is = isEnabled ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeEnabled`, "element", ""),
				"",
				`Received element ${is} enabled:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function isRequiredOnFormTagsExceptInput(element) {
	return FORM_TAGS$1.includes(getTag(element)) && element.hasAttribute("required");
}
function isRequiredOnSupportedInput(element) {
	return getTag(element) === "input" && element.hasAttribute("required") && (element.hasAttribute("type") && !UNSUPPORTED_INPUT_TYPES.includes(element.getAttribute("type")) || !element.hasAttribute("type"));
}
function isElementRequiredByARIA(element) {
	return element.hasAttribute("aria-required") && element.getAttribute("aria-required") === "true" && (ARIA_FORM_TAGS.includes(getTag(element)) || element.hasAttribute("role") && SUPPORTED_ARIA_ROLES.includes(element.getAttribute("role")));
}
function toBeRequired(element) {
	checkHtmlElement(element, toBeRequired, this);
	const isRequired = isRequiredOnFormTagsExceptInput(element) || isRequiredOnSupportedInput(element) || isElementRequiredByARIA(element);
	return {
		pass: isRequired,
		message: () => {
			const is = isRequired ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeRequired`, "element", ""),
				"",
				`Received element ${is} required:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function isElementHavingAriaInvalid(element) {
	return element.hasAttribute("aria-invalid") && element.getAttribute("aria-invalid") !== "false";
}
function isSupportsValidityMethod(element) {
	return FORM_TAGS.includes(getTag(element));
}
function isElementInvalid(element) {
	const isHaveAriaInvalid = isElementHavingAriaInvalid(element);
	if (isSupportsValidityMethod(element)) return isHaveAriaInvalid || !element.checkValidity();
	else return isHaveAriaInvalid;
}
function toBeInvalid(element) {
	checkHtmlElement(element, toBeInvalid, this);
	const isInvalid = isElementInvalid(element);
	return {
		pass: isInvalid,
		message: () => {
			const is = isInvalid ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeInvalid`, "element", ""),
				"",
				`Received element ${is} currently invalid:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function toBeValid(element) {
	checkHtmlElement(element, toBeValid, this);
	const isValid = !isElementInvalid(element);
	return {
		pass: isValid,
		message: () => {
			const is = isValid ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeValid`, "element", ""),
				"",
				`Received element ${is} currently valid:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function toHaveValue(htmlElement, expectedValue) {
	checkHtmlElement(htmlElement, toHaveValue, this);
	if (htmlElement.tagName.toLowerCase() === "input" && ["checkbox", "radio"].includes(htmlElement.type)) throw new Error("input with type=checkbox or type=radio cannot be used with .toHaveValue(). Use .toBeChecked() for type=checkbox or .toHaveFormValues() instead");
	const receivedValue = getSingleElementValue(htmlElement);
	const expectsValue = expectedValue !== void 0;
	let expectedTypedValue = expectedValue;
	let receivedTypedValue = receivedValue;
	if (expectedValue == receivedValue && expectedValue !== receivedValue) {
		expectedTypedValue = `${expectedValue} (${typeof expectedValue})`;
		receivedTypedValue = `${receivedValue} (${typeof receivedValue})`;
	}
	return {
		pass: expectsValue ? compareAsSet(receivedValue, expectedValue) : Boolean(receivedValue),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			const matcher = this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveValue`, "element", expectedValue);
			return getMessage(this, matcher, `Expected the element ${to} have value`, expectsValue ? expectedTypedValue : "(any)", "Received", receivedTypedValue);
		}
	};
}
function toHaveDisplayValue(htmlElement, expectedValue) {
	checkHtmlElement(htmlElement, toHaveDisplayValue, this);
	const tagName = htmlElement.tagName.toLowerCase();
	if (![
		"select",
		"input",
		"textarea"
	].includes(tagName)) throw new Error(".toHaveDisplayValue() currently supports only input, textarea or select elements, try with another matcher instead.");
	if (tagName === "input" && ["radio", "checkbox"].includes(htmlElement.type)) throw new Error(`.toHaveDisplayValue() currently does not support input[type="${htmlElement.type}"], try with another matcher instead.`);
	const values = getValues(tagName, htmlElement);
	const expectedValues = getExpectedValues(expectedValue);
	const numberOfMatchesWithValues = expectedValues.filter((expected) => values.some((value) => expected instanceof RegExp ? expected.test(value) : this.equals(value, String(expected)))).length;
	const matchedWithAllValues = numberOfMatchesWithValues === values.length;
	const matchedWithAllExpectedValues = numberOfMatchesWithValues === expectedValues.length;
	return {
		pass: matchedWithAllValues && matchedWithAllExpectedValues,
		message: () => getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveDisplayValue`, "element", ""), `Expected element ${this.isNot ? "not " : ""}to have display value`, expectedValue, "Received", values)
	};
}
function getValues(tagName, htmlElement) {
	return tagName === "select" ? Array.from(htmlElement).filter((option) => option.selected).map((option) => option.textContent) : [htmlElement.value];
}
function getExpectedValues(expectedValue) {
	return expectedValue instanceof Array ? expectedValue : [expectedValue];
}
function toBeChecked(element) {
	checkHtmlElement(element, toBeChecked, this);
	const isValidInput = () => {
		return element.tagName.toLowerCase() === "input" && ["checkbox", "radio"].includes(element.type);
	};
	const isValidAriaElement = () => {
		return roleSupportsChecked(element.getAttribute("role")) && ["true", "false"].includes(element.getAttribute("aria-checked"));
	};
	if (!isValidInput() && !isValidAriaElement()) return {
		pass: false,
		message: () => `only inputs with type="checkbox" or type="radio" or elements with ${supportedRolesSentence()} and a valid aria-checked attribute can be used with .toBeChecked(). Use .toHaveValue() instead`
	};
	const isChecked = () => {
		if (isValidInput()) return element.checked;
		return element.getAttribute("aria-checked") === "true";
	};
	return {
		pass: isChecked(),
		message: () => {
			const is = isChecked() ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBeChecked`, "element", ""),
				"",
				`Received element ${is} checked:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function supportedRolesSentence() {
	return toSentence(supportedRoles().map((role) => `role="${role}"`), { lastWordConnector: " or " });
}
function supportedRoles() {
	return import_lib$1.roles.keys().filter(roleSupportsChecked);
}
function roleSupportsChecked(role) {
	return import_lib$1.roles.get(role)?.props["aria-checked"] !== void 0;
}
function toBePartiallyChecked(element) {
	checkHtmlElement(element, toBePartiallyChecked, this);
	const isValidInput = () => {
		return element.tagName.toLowerCase() === "input" && element.type === "checkbox";
	};
	const isValidAriaElement = () => {
		return element.getAttribute("role") === "checkbox";
	};
	if (!isValidInput() && !isValidAriaElement()) return {
		pass: false,
		message: () => "only inputs with type=\"checkbox\" or elements with role=\"checkbox\" and a valid aria-checked attribute can be used with .toBePartiallyChecked(). Use .toHaveValue() instead"
	};
	const isPartiallyChecked = () => {
		const isAriaMixed = element.getAttribute("aria-checked") === "mixed";
		if (isValidInput()) return element.indeterminate || isAriaMixed;
		return isAriaMixed;
	};
	return {
		pass: isPartiallyChecked(),
		message: () => {
			const is = isPartiallyChecked() ? "is" : "is not";
			return [
				this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBePartiallyChecked`, "element", ""),
				"",
				`Received element ${is} partially checked:`,
				`  ${this.utils.printReceived(element.cloneNode(false))}`
			].join("\n");
		}
	};
}
function toHaveDescription(htmlElement, checkWith) {
	deprecate("toHaveDescription", "Please use toHaveAccessibleDescription.");
	checkHtmlElement(htmlElement, toHaveDescription, this);
	const expectsDescription = checkWith !== void 0;
	const descriptionIDs = (htmlElement.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
	let description = "";
	if (descriptionIDs.length > 0) {
		const document = htmlElement.ownerDocument;
		description = normalize$1(descriptionIDs.map((descriptionID) => document.getElementById(descriptionID)).filter(Boolean).map((el) => el.textContent).join(" "));
	}
	return {
		pass: expectsDescription ? checkWith instanceof RegExp ? checkWith.test(description) : this.equals(description, checkWith) : Boolean(description),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveDescription`, "element", ""), `Expected the element ${to} have description`, this.utils.printExpected(checkWith), "Received", this.utils.printReceived(description));
		}
	};
}
function toHaveErrorMessage(htmlElement, checkWith) {
	deprecate("toHaveErrorMessage", "Please use toHaveAccessibleErrorMessage.");
	checkHtmlElement(htmlElement, toHaveErrorMessage, this);
	if (!htmlElement.hasAttribute("aria-invalid") || htmlElement.getAttribute("aria-invalid") === "false") {
		const not = this.isNot ? ".not" : "";
		return {
			pass: false,
			message: () => {
				return getMessage(this, this.utils.matcherHint(`${not}.toHaveErrorMessage`, "element", ""), `Expected the element to have invalid state indicated by`, "aria-invalid=\"true\"", "Received", htmlElement.hasAttribute("aria-invalid") ? `aria-invalid="${htmlElement.getAttribute("aria-invalid")}"` : this.utils.printReceived(""));
			}
		};
	}
	const expectsErrorMessage = checkWith !== void 0;
	const errormessageIDs = (htmlElement.getAttribute("aria-errormessage") || "").split(/\s+/).filter(Boolean);
	let errormessage = "";
	if (errormessageIDs.length > 0) {
		const document = htmlElement.ownerDocument;
		errormessage = normalize$1(errormessageIDs.map((errormessageID) => document.getElementById(errormessageID)).filter(Boolean).map((el) => el.textContent).join(" "));
	}
	return {
		pass: expectsErrorMessage ? checkWith instanceof RegExp ? checkWith.test(errormessage) : this.equals(errormessage, checkWith) : Boolean(errormessage),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			return getMessage(this, this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveErrorMessage`, "element", ""), `Expected the element ${to} have error message`, this.utils.printExpected(checkWith), "Received", this.utils.printReceived(errormessage));
		}
	};
}
/**
* Returns the selection from the element.
*
* @param element {HTMLElement} The element to get the selection from.
* @returns {String} The selection.
*/
function getSelection(element) {
	const selection = element.ownerDocument.getSelection();
	if (["input", "textarea"].includes(element.tagName.toLowerCase())) {
		if (["radio", "checkbox"].includes(element.type)) return "";
		return element.value.toString().substring(element.selectionStart, element.selectionEnd);
	}
	if (selection.anchorNode === null || selection.focusNode === null) return "";
	const originalRange = selection.getRangeAt(0);
	const temporaryRange = element.ownerDocument.createRange();
	if (selection.containsNode(element, false)) {
		temporaryRange.selectNodeContents(element);
		selection.removeAllRanges();
		selection.addRange(temporaryRange);
	} else if (element.contains(selection.anchorNode) && element.contains(selection.focusNode));
	else {
		const selectionStartsWithinElement = element === originalRange.startContainer || element.contains(originalRange.startContainer);
		const selectionEndsWithinElement = element === originalRange.endContainer || element.contains(originalRange.endContainer);
		selection.removeAllRanges();
		if (selectionStartsWithinElement || selectionEndsWithinElement) {
			temporaryRange.selectNodeContents(element);
			if (selectionStartsWithinElement) temporaryRange.setStart(originalRange.startContainer, originalRange.startOffset);
			if (selectionEndsWithinElement) temporaryRange.setEnd(originalRange.endContainer, originalRange.endOffset);
			selection.addRange(temporaryRange);
		}
	}
	const result = selection.toString();
	selection.removeAllRanges();
	selection.addRange(originalRange);
	return result;
}
/**
* Checks if the element has the string selected.
*
* @param htmlElement {HTMLElement} The html element to check the selection for.
* @param expectedSelection {String} The selection as a string.
*/
function toHaveSelection(htmlElement, expectedSelection) {
	checkHtmlElement(htmlElement, toHaveSelection, this);
	const expectsSelection = expectedSelection !== void 0;
	if (expectsSelection && typeof expectedSelection !== "string") throw new Error(`expected selection must be a string or undefined`);
	const receivedSelection = getSelection(htmlElement);
	return {
		pass: expectsSelection ? compareAsSet(receivedSelection, expectedSelection) : Boolean(receivedSelection),
		message: () => {
			const to = this.isNot ? "not to" : "to";
			const matcher = this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toHaveSelection`, "element", expectedSelection);
			return getMessage(this, matcher, `Expected the element ${to} have selection`, expectsSelection ? expectedSelection : "(any)", "Received", receivedSelection);
		}
	};
}
function toBePressed(element) {
	checkHtmlElement(element, toBePressed, this);
	const roles = (element.getAttribute("role") || "").split(" ").map((role) => role.trim());
	const isButton = element.tagName.toLowerCase() === "button" || element.tagName.toLowerCase() === "input" && element.type === "button" || roles.includes("button");
	const pressedAttribute = element.getAttribute("aria-pressed");
	if (!isButton || !(pressedAttribute === "true" || pressedAttribute === "false")) return {
		pass: false,
		message: () => `Only button or input with type="button" or element with role="button" and a valid aria-pressed attribute can be used with .toBePressed()`
	};
	return {
		pass: isButton && pressedAttribute === "true",
		message: () => {
			const matcher = this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBePressed`, "element", "");
			return getMessage(this, matcher, `Expected element to have`, `aria-pressed="${this.isNot ? "false" : "true"}"`, `Received`, `aria-pressed="${pressedAttribute}"`);
		}
	};
}
function toBePartiallyPressed(element) {
	checkHtmlElement(element, toBePartiallyPressed, this);
	const roles = (element.getAttribute("role") || "").split(" ").map((role) => role.trim());
	const isButton = element.tagName.toLowerCase() === "button" || element.tagName.toLowerCase() === "input" && element.type === "button" || roles.includes("button");
	const pressedAttribute = element.getAttribute("aria-pressed");
	if (!isButton || !(pressedAttribute === "true" || pressedAttribute === "false" || pressedAttribute === "mixed")) return {
		pass: false,
		message: () => `Only button or input with type="button" or element with role="button" and a valid aria-pressed attribute can be used with .toBePartiallyPressed()`
	};
	return {
		pass: isButton && pressedAttribute === "mixed",
		message: () => {
			const to = this.isNot ? "not to" : "to";
			const matcher = this.utils.matcherHint(`${this.isNot ? ".not" : ""}.toBePartiallyPressed`, "element", "");
			return getMessage(this, matcher, `Expected element ${to} have`, `aria-pressed="mixed"`, `Received`, `aria-pressed="${pressedAttribute}"`);
		}
	};
}
function makeDocumentPositionErrorString(documentPosition) {
	if (documentPosition in DOCUMENT_POSITIONS_STRINGS) return `${DOCUMENT_POSITIONS_STRINGS[documentPosition]} (${documentPosition})`;
	return `Unknown document position (${documentPosition})`;
}
function checkToAppear(methodName, targetDocumentPosition) {
	return function(element, secondElement) {
		checkHtmlElement(element, toAppearBefore, this);
		checkHtmlElement(secondElement, toAppearBefore, this);
		const documentPosition = element.compareDocumentPosition(secondElement);
		return {
			pass: documentPosition === targetDocumentPosition,
			message: () => {
				return [
					this.utils.matcherHint(`${this.isNot ? ".not" : ""}.${methodName}`, "element", "secondElement"),
					"",
					`Received: ${makeDocumentPositionErrorString(documentPosition)}`
				].join("\n");
			}
		};
	};
}
function toAppearBefore(element, secondElement) {
	return checkToAppear("toAppearBefore", DOCUMENT_POSITION_FOLLOWING).apply(this, [element, secondElement]);
}
function toAppearAfter(element, secondElement) {
	return checkToAppear("toAppearAfter", DOCUMENT_POSITION_PRECEDING).apply(this, [element, secondElement]);
}
var import_redent$1, import_lib$1, import_picocolors_browser, import_css_escape$1, GenericTypeError, HtmlElementTypeError, NodeTypeError, InvalidCSSError, rolesSupportingValues, queryNames, queryMatchers, ariaInvalidName, validStates, elementRoleList, FORM_TAGS$2, FORM_TAGS$1, ARIA_FORM_TAGS, UNSUPPORTED_INPUT_TYPES, SUPPORTED_ARIA_ROLES, FORM_TAGS, DOCUMENT_POSITION_DISCONNECTED, DOCUMENT_POSITION_PRECEDING, DOCUMENT_POSITION_FOLLOWING, DOCUMENT_POSITION_CONTAINS, DOCUMENT_POSITION_CONTAINED_BY, DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC, DOCUMENT_POSITIONS_STRINGS, toContainAnyByAltText, toContainOneByAltText, toContainAnyByDisplayValue, toContainOneByDisplayValue, toContainAnyByLabelText, toContainOneByLabelText, toContainAnyByPlaceholderText, toContainOneByPlaceholderText, toContainAnyByRole, toContainOneByRole, toContainAnyByTestId, toContainOneByTestId, toContainAnyByText, toContainOneByText, toContainAnyByTitle, toContainOneByTitle;
var init_matchers_b01dabb1 = __esmMin((() => {
	init_dom_esm();
	import_redent$1 = /* @__PURE__ */ __toESM(require_redent(), 1);
	init_dist$3();
	init_dist$2();
	import_lib$1 = require_lib();
	import_picocolors_browser = /* @__PURE__ */ __toESM(require_picocolors_browser(), 1);
	import_css_escape$1 = /* @__PURE__ */ __toESM(require_css_escape(), 1);
	GenericTypeError = class extends Error {
		constructor(expectedString, received, matcherFn, context) {
			super();
			/* istanbul ignore next */
			if (Error.captureStackTrace) Error.captureStackTrace(this, matcherFn);
			let withType = "";
			try {
				withType = context.utils.printWithType("Received", received, context.utils.printReceived);
			} catch (e) {}
			this.message = [
				context.utils.matcherHint(`${context.isNot ? ".not" : ""}.${matcherFn.name}`, "received", ""),
				"",
				`${context.utils.RECEIVED_COLOR("received")} value must ${expectedString}.`,
				withType
			].join("\n");
		}
	};
	HtmlElementTypeError = class extends GenericTypeError {
		constructor(...args) {
			super("be an HTMLElement or an SVGElement", ...args);
		}
	};
	NodeTypeError = class extends GenericTypeError {
		constructor(...args) {
			super("be a Node", ...args);
		}
	};
	InvalidCSSError = class extends Error {
		constructor(received, matcherFn, context) {
			super();
			/* istanbul ignore next */
			if (Error.captureStackTrace) Error.captureStackTrace(this, matcherFn);
			this.message = [
				received.message,
				"",
				context.utils.RECEIVED_COLOR(`Failing css:`),
				context.utils.RECEIVED_COLOR(`${received.css}`)
			].join("\n");
		}
	};
	rolesSupportingValues = [
		"meter",
		"progressbar",
		"slider",
		"spinbutton"
	];
	queryNames = [
		"alt text",
		"display value",
		"label text",
		"placeholder text",
		"role",
		"test ID",
		"text",
		"title"
	];
	queryMatchers = queryNames.reduce((matchers, queryName) => {
		const anyMatcher = createQueryMatcher("Any", queryName);
		const oneMatcher = createQueryMatcher("One", queryName);
		matchers[anyMatcher.name] = anyMatcher;
		matchers[oneMatcher.name] = oneMatcher;
		return matchers;
	}, {});
	ariaInvalidName = "aria-invalid";
	validStates = ["false"];
	elementRoleList = buildElementRoleList(import_lib$1.elementRoles);
	FORM_TAGS$2 = [
		"fieldset",
		"input",
		"select",
		"optgroup",
		"option",
		"button",
		"textarea"
	];
	FORM_TAGS$1 = ["select", "textarea"];
	ARIA_FORM_TAGS = [
		"input",
		"select",
		"textarea"
	];
	UNSUPPORTED_INPUT_TYPES = [
		"color",
		"hidden",
		"range",
		"submit",
		"image",
		"reset"
	];
	SUPPORTED_ARIA_ROLES = [
		"checkbox",
		"combobox",
		"gridcell",
		"listbox",
		"radiogroup",
		"spinbutton",
		"textbox",
		"tree"
	];
	FORM_TAGS = [
		"form",
		"input",
		"select",
		"textarea"
	];
	DOCUMENT_POSITION_DISCONNECTED = 1;
	DOCUMENT_POSITION_PRECEDING = 2;
	DOCUMENT_POSITION_FOLLOWING = 4;
	DOCUMENT_POSITION_CONTAINS = 8;
	DOCUMENT_POSITION_CONTAINED_BY = 16;
	DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC = 32;
	DOCUMENT_POSITIONS_STRINGS = {
		[DOCUMENT_POSITION_DISCONNECTED]: "Node.DOCUMENT_POSITION_DISCONNECTED",
		[DOCUMENT_POSITION_PRECEDING]: "Node.DOCUMENT_POSITION_PRECEDING",
		[DOCUMENT_POSITION_FOLLOWING]: "Node.DOCUMENT_POSITION_FOLLOWING",
		[DOCUMENT_POSITION_CONTAINS]: "Node.DOCUMENT_POSITION_CONTAINS",
		[DOCUMENT_POSITION_CONTAINED_BY]: "Node.DOCUMENT_POSITION_CONTAINED_BY",
		[DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC]: "Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC"
	};
	({toContainAnyByAltText, toContainOneByAltText, toContainAnyByDisplayValue, toContainOneByDisplayValue, toContainAnyByLabelText, toContainOneByLabelText, toContainAnyByPlaceholderText, toContainOneByPlaceholderText, toContainAnyByRole, toContainOneByRole, toContainAnyByTestId, toContainOneByTestId, toContainAnyByText, toContainOneByText, toContainAnyByTitle, toContainOneByTitle} = queryMatchers);
}));
//#endregion
//#region ../../node_modules/@testing-library/jest-dom/dist/matchers.mjs
var matchers_exports = /* @__PURE__ */ __exportAll({
	toAppearAfter: () => toAppearAfter,
	toAppearBefore: () => toAppearBefore,
	toBeChecked: () => toBeChecked,
	toBeDisabled: () => toBeDisabled,
	toBeEmpty: () => toBeEmpty,
	toBeEmptyDOMElement: () => toBeEmptyDOMElement,
	toBeEnabled: () => toBeEnabled,
	toBeInTheDOM: () => toBeInTheDOM,
	toBeInTheDocument: () => toBeInTheDocument,
	toBeInvalid: () => toBeInvalid,
	toBePartiallyChecked: () => toBePartiallyChecked,
	toBePartiallyPressed: () => toBePartiallyPressed,
	toBePressed: () => toBePressed,
	toBeRequired: () => toBeRequired,
	toBeValid: () => toBeValid,
	toBeVisible: () => toBeVisible,
	toContainAnyByAltText: () => toContainAnyByAltText,
	toContainAnyByDisplayValue: () => toContainAnyByDisplayValue,
	toContainAnyByLabelText: () => toContainAnyByLabelText,
	toContainAnyByPlaceholderText: () => toContainAnyByPlaceholderText,
	toContainAnyByRole: () => toContainAnyByRole,
	toContainAnyByTestId: () => toContainAnyByTestId,
	toContainAnyByText: () => toContainAnyByText,
	toContainAnyByTitle: () => toContainAnyByTitle,
	toContainElement: () => toContainElement,
	toContainHTML: () => toContainHTML,
	toContainOneByAltText: () => toContainOneByAltText,
	toContainOneByDisplayValue: () => toContainOneByDisplayValue,
	toContainOneByLabelText: () => toContainOneByLabelText,
	toContainOneByPlaceholderText: () => toContainOneByPlaceholderText,
	toContainOneByRole: () => toContainOneByRole,
	toContainOneByTestId: () => toContainOneByTestId,
	toContainOneByText: () => toContainOneByText,
	toContainOneByTitle: () => toContainOneByTitle,
	toHaveAccessibleDescription: () => toHaveAccessibleDescription,
	toHaveAccessibleErrorMessage: () => toHaveAccessibleErrorMessage,
	toHaveAccessibleName: () => toHaveAccessibleName,
	toHaveAttribute: () => toHaveAttribute,
	toHaveClass: () => toHaveClass,
	toHaveDescription: () => toHaveDescription,
	toHaveDisplayValue: () => toHaveDisplayValue,
	toHaveErrorMessage: () => toHaveErrorMessage,
	toHaveFocus: () => toHaveFocus,
	toHaveFormValues: () => toHaveFormValues,
	toHaveRole: () => toHaveRole,
	toHaveSelection: () => toHaveSelection,
	toHaveStyle: () => toHaveStyle,
	toHaveTextContent: () => toHaveTextContent,
	toHaveValue: () => toHaveValue
});
var init_matchers = __esmMin((() => {
	init_matchers_b01dabb1();
	init_dom_esm();
	require_redent();
	init_dist$3();
	init_dist$2();
	require_lib();
	require_css_escape();
}));
//#endregion
//#region ../../node_modules/@vitest/expect/dist/index.js
function matcherHint(matcherName, received = "received", expected = "expected", options = {}) {
	const { comment = "", isDirectExpectCall = false, isNot = false, promise = "", secondArgument = "", expectedColor = EXPECTED_COLOR, receivedColor = RECEIVED_COLOR, secondArgumentColor = EXPECTED_COLOR } = options;
	let hint = "";
	let dimString = "expect";
	if (!isDirectExpectCall && received !== "") {
		hint += DIM_COLOR(`${dimString}(`) + receivedColor(received);
		dimString = ")";
	}
	if (promise !== "") {
		hint += DIM_COLOR(`${dimString}.`) + promise;
		dimString = "";
	}
	if (isNot) {
		hint += `${DIM_COLOR(`${dimString}.`)}not`;
		dimString = "";
	}
	if (matcherName.includes(".")) dimString += matcherName;
	else {
		hint += DIM_COLOR(`${dimString}.`) + matcherName;
		dimString = "";
	}
	if (expected === "") dimString += "()";
	else {
		hint += DIM_COLOR(`${dimString}(`) + expectedColor(expected);
		if (secondArgument) hint += DIM_COLOR(", ") + secondArgumentColor(secondArgument);
		dimString = ")";
	}
	if (comment !== "") dimString += ` // ${comment}`;
	if (dimString !== "") hint += DIM_COLOR(dimString);
	return hint;
}
function replaceTrailingSpaces(text) {
	return text.replace(/\s+$/gm, (spaces) => SPACE_SYMBOL.repeat(spaces.length));
}
function printReceived(object) {
	return RECEIVED_COLOR(replaceTrailingSpaces(stringify(object)));
}
function printExpected(value) {
	return EXPECTED_COLOR(replaceTrailingSpaces(stringify(value)));
}
function getMatcherUtils() {
	return {
		EXPECTED_COLOR,
		RECEIVED_COLOR,
		INVERTED_COLOR,
		BOLD_WEIGHT,
		DIM_COLOR,
		diff,
		matcherHint,
		printReceived,
		printExpected,
		printDiffOrStringify,
		printWithType
	};
}
function printWithType(name, value, print) {
	const type = getType(value);
	return (type !== "null" && type !== "undefined" ? `${name} has type:  ${type}\n` : "") + `${name} has value: ${print(value)}`;
}
function getCustomEqualityTesters() {
	return globalThis[JEST_MATCHERS_OBJECT].customEqualityTesters;
}
function equals(a, b, customTesters, strictCheck) {
	customTesters = customTesters || [];
	return eq(a, b, [], [], customTesters, strictCheck ? hasKey : hasDefinedKey);
}
function isAsymmetric(obj) {
	return !!obj && typeof obj === "object" && "asymmetricMatch" in obj && isA("Function", obj.asymmetricMatch);
}
function asymmetricMatch(a, b, customTesters) {
	const asymmetricA = isAsymmetric(a);
	const asymmetricB = isAsymmetric(b);
	if (asymmetricA && asymmetricB) return;
	const testers = customTesters.filter((tester) => !isSubsetEqualityTester(tester));
	if (asymmetricA) return a.asymmetricMatch(b, testers);
	if (asymmetricB) return b.asymmetricMatch(a, testers);
}
function isError(value) {
	if (typeof Error.isError === "function") return Error.isError(value);
	switch (Object.prototype.toString.call(value)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]": return true;
		default: return value instanceof Error;
	}
}
function eq(a, b, aStack, bStack, customTesters, hasKey) {
	let result = true;
	const asymmetricResult = asymmetricMatch(a, b, customTesters);
	if (asymmetricResult !== void 0) return asymmetricResult;
	const testerContext = { equals };
	for (let i = 0; i < customTesters.length; i++) {
		const customTesterResult = customTesters[i].call(testerContext, a, b, customTesters);
		if (customTesterResult !== void 0) return customTesterResult;
	}
	if (typeof URL === "function" && a instanceof URL && b instanceof URL) return a.href === b.href;
	if (Object.is(a, b)) return true;
	if (a === null || b === null) return a === b;
	const className = Object.prototype.toString.call(a);
	if (className !== Object.prototype.toString.call(b)) return false;
	switch (className) {
		case "[object Boolean]":
		case "[object String]":
		case "[object Number]": if (typeof a !== typeof b) return false;
		else if (typeof a !== "object" && typeof b !== "object") return Object.is(a, b);
		else return Object.is(a.valueOf(), b.valueOf());
		case "[object Date]": {
			const numA = +a;
			const numB = +b;
			return numA === numB || Number.isNaN(numA) && Number.isNaN(numB);
		}
		case "[object RegExp]": return a.source === b.source && a.flags === b.flags;
		case "[object Temporal.Instant]":
		case "[object Temporal.ZonedDateTime]":
		case "[object Temporal.PlainDateTime]":
		case "[object Temporal.PlainDate]":
		case "[object Temporal.PlainTime]":
		case "[object Temporal.PlainYearMonth]":
		case "[object Temporal.PlainMonthDay]": return a.equals(b);
		case "[object Temporal.Duration]": return a.toString() === b.toString();
	}
	if (typeof a !== "object" || typeof b !== "object") return false;
	if (isDomNode(a) && isDomNode(b)) return a.isEqualNode(b);
	let length = aStack.length;
	while (length--) if (aStack[length] === a) return bStack[length] === b;
	else if (bStack[length] === b) return false;
	aStack.push(a);
	bStack.push(b);
	if (className === "[object Array]" && a.length !== b.length) return false;
	if (isError(a) && isError(b)) try {
		return isErrorEqual(a, b, aStack, bStack, customTesters, hasKey);
	} finally {
		aStack.pop();
		bStack.pop();
	}
	const aKeys = keys(a, hasKey);
	let key;
	let size = aKeys.length;
	if (keys(b, hasKey).length !== size) return false;
	while (size--) {
		key = aKeys[size];
		result = hasKey(b, key) && eq(a[key], b[key], aStack, bStack, customTesters, hasKey);
		if (!result) return false;
	}
	aStack.pop();
	bStack.pop();
	return result;
}
function isErrorEqual(a, b, aStack, bStack, customTesters, hasKey) {
	let result = Object.prototype.toString.call(a) === Object.prototype.toString.call(b) && a.name === b.name && a.message === b.message;
	if (typeof b.cause !== "undefined") result &&= eq(a.cause, b.cause, aStack, bStack, customTesters, hasKey);
	if (a instanceof AggregateError && b instanceof AggregateError) result &&= eq(a.errors, b.errors, aStack, bStack, customTesters, hasKey);
	result &&= eq({ ...a }, { ...b }, aStack, bStack, customTesters, hasKey);
	return result;
}
function keys(obj, hasKey) {
	const keys = [];
	for (const key in obj) if (hasKey(obj, key)) keys.push(key);
	return keys.concat(Object.getOwnPropertySymbols(obj).filter((symbol) => Object.getOwnPropertyDescriptor(obj, symbol).enumerable));
}
function hasDefinedKey(obj, key) {
	return hasKey(obj, key) && obj[key] !== void 0;
}
function hasKey(obj, key) {
	return Object.hasOwn(obj, key);
}
function isA(typeName, value) {
	return Object.prototype.toString.apply(value) === `[object ${typeName}]`;
}
function isDomNode(obj) {
	return obj !== null && typeof obj === "object" && "nodeType" in obj && typeof obj.nodeType === "number" && "nodeName" in obj && typeof obj.nodeName === "string" && "isEqualNode" in obj && typeof obj.isEqualNode === "function";
}
function isImmutableUnorderedKeyed(maybeKeyed) {
	return !!(maybeKeyed && maybeKeyed[IS_KEYED_SENTINEL] && !maybeKeyed[IS_ORDERED_SENTINEL]);
}
function isImmutableUnorderedSet(maybeSet) {
	return !!(maybeSet && maybeSet[IS_SET_SENTINEL] && !maybeSet[IS_ORDERED_SENTINEL]);
}
function isObjectLiteral(source) {
	return source != null && typeof source === "object" && !Array.isArray(source);
}
function isImmutableList(source) {
	return Boolean(source && isObjectLiteral(source) && source[IS_LIST_SENTINEL]);
}
function isImmutableOrderedKeyed(source) {
	return Boolean(source && isObjectLiteral(source) && source[IS_KEYED_SENTINEL] && source[IS_ORDERED_SENTINEL]);
}
function isImmutableOrderedSet(source) {
	return Boolean(source && isObjectLiteral(source) && source[IS_SET_SENTINEL] && source[IS_ORDERED_SENTINEL]);
}
function isImmutableRecord(source) {
	return Boolean(source && isObjectLiteral(source) && source[IS_RECORD_SYMBOL]);
}
function hasIterator(object) {
	return !!(object != null && object[IteratorSymbol]);
}
function iterableEquality(a, b, customTesters = [], aStack = [], bStack = []) {
	if (typeof a !== "object" || typeof b !== "object" || Array.isArray(a) || Array.isArray(b) || !hasIterator(a) || !hasIterator(b)) return;
	if (a.constructor !== b.constructor) return false;
	let length = aStack.length;
	while (length--) if (aStack[length] === a) return bStack[length] === b;
	aStack.push(a);
	bStack.push(b);
	const filteredCustomTesters = [...customTesters.filter((t) => t !== iterableEquality), iterableEqualityWithStack];
	function iterableEqualityWithStack(a, b) {
		return iterableEquality(a, b, [...customTesters], [...aStack], [...bStack]);
	}
	if (a.size !== void 0) {
		if (a.size !== b.size) return false;
		else if (isA("Set", a) || isImmutableUnorderedSet(a)) {
			let allFound = true;
			for (const aValue of a) if (!b.has(aValue)) {
				let has = false;
				for (const bValue of b) if (equals(aValue, bValue, filteredCustomTesters) === true) has = true;
				if (has === false) {
					allFound = false;
					break;
				}
			}
			aStack.pop();
			bStack.pop();
			return allFound;
		} else if (isA("Map", a) || isImmutableUnorderedKeyed(a)) {
			let allFound = true;
			for (const aEntry of a) if (!b.has(aEntry[0]) || !equals(aEntry[1], b.get(aEntry[0]), filteredCustomTesters)) {
				let has = false;
				for (const bEntry of b) {
					const matchedKey = equals(aEntry[0], bEntry[0], filteredCustomTesters);
					let matchedValue = false;
					if (matchedKey === true) matchedValue = equals(aEntry[1], bEntry[1], filteredCustomTesters);
					if (matchedValue === true) has = true;
				}
				if (has === false) {
					allFound = false;
					break;
				}
			}
			aStack.pop();
			bStack.pop();
			return allFound;
		}
	}
	const bIterator = b[IteratorSymbol]();
	for (const aValue of a) {
		const nextB = bIterator.next();
		if (nextB.done || !equals(aValue, nextB.value, filteredCustomTesters)) return false;
	}
	if (!bIterator.next().done) return false;
	if (!isImmutableList(a) && !isImmutableOrderedKeyed(a) && !isImmutableOrderedSet(a) && !isImmutableRecord(a)) {
		if (!equals(Object.entries(a), Object.entries(b), filteredCustomTesters)) return false;
	}
	aStack.pop();
	bStack.pop();
	return true;
}
/**
* Checks if `hasOwnProperty(object, key)` up the prototype chain, stopping at `Object.prototype`.
*/
function hasPropertyInObject(object, key) {
	if (!object || typeof object !== "object" || object === Object.prototype) return false;
	return Object.hasOwn(object, key) || hasPropertyInObject(Object.getPrototypeOf(object), key);
}
function isObjectWithKeys(a) {
	return isObject(a) && !isError(a) && !Array.isArray(a) && !(a instanceof Date) && !(a instanceof Set) && !(a instanceof Map);
}
function registerSubsetEqualityTester(tester) {
	subsetEqualityTesters.add(tester);
	return tester;
}
function isSubsetEqualityTester(tester) {
	return tester === subsetEquality || subsetEqualityTesters.has(tester);
}
function subsetEquality(object, subset, customTesters = []) {
	const filteredCustomTesters = customTesters.filter((t) => t !== subsetEquality);
	const subsetEqualityWithContext = (seenReferences = /* @__PURE__ */ new WeakMap()) => registerSubsetEqualityTester((object, subset) => {
		if (!isObjectWithKeys(subset)) return;
		return Object.keys(subset).every((key) => {
			if (subset[key] != null && typeof subset[key] === "object") {
				if (seenReferences.has(subset[key])) return equals(object[key], subset[key], filteredCustomTesters);
				seenReferences.set(subset[key], true);
			}
			const result = object != null && hasPropertyInObject(object, key) && equals(object[key], subset[key], [...filteredCustomTesters, subsetEqualityWithContext(seenReferences)]);
			seenReferences.delete(subset[key]);
			return result;
		});
	});
	return subsetEqualityWithContext()(object, subset);
}
function typeEquality(a, b) {
	if (a == null || b == null || a.constructor === b.constructor) return;
	return false;
}
function arrayBufferEquality(a, b) {
	let dataViewA = a;
	let dataViewB = b;
	if (!(a instanceof DataView && b instanceof DataView)) {
		if (!(a instanceof ArrayBuffer) || !(b instanceof ArrayBuffer)) return;
		try {
			dataViewA = new DataView(a);
			dataViewB = new DataView(b);
		} catch {
			return;
		}
	}
	if (dataViewA.byteLength !== dataViewB.byteLength) return false;
	for (let i = 0; i < dataViewA.byteLength; i++) if (dataViewA.getUint8(i) !== dataViewB.getUint8(i)) return false;
	return true;
}
function sparseArrayEquality(a, b, customTesters = []) {
	if (!Array.isArray(a) || !Array.isArray(b)) return;
	const aKeys = Object.keys(a);
	const bKeys = Object.keys(b);
	return equals(a, b, customTesters.filter((t) => t !== sparseArrayEquality), true) && equals(aKeys, bKeys);
}
function generateToBeMessage(deepEqualityName, expected = "#{this}", actual = "#{exp}") {
	const toBeMessage = `expected ${expected} to be ${actual} // Object.is equality`;
	if (["toStrictEqual", "toEqual"].includes(deepEqualityName)) return `${toBeMessage}\n\nIf it should pass with deep equality, replace "toBe" with "${deepEqualityName}"\n\nExpected: ${expected}\nReceived: serializes to the same string\n`;
	return toBeMessage;
}
function pluralize(word, count) {
	return `${count} ${word}${count === 1 ? "" : "s"}`;
}
function getObjectKeys(object) {
	return [...Object.keys(object), ...Object.getOwnPropertySymbols(object).filter((s) => Object.getOwnPropertyDescriptor(object, s)?.enumerable)];
}
function getObjectSubset(object, subset, customTesters) {
	let stripped = 0;
	const getObjectSubsetWithContext = (seenReferences = /* @__PURE__ */ new WeakMap()) => (object, subset) => {
		if (Array.isArray(object)) {
			if (Array.isArray(subset) && subset.length === object.length) return subset.map((sub, i) => getObjectSubsetWithContext(seenReferences)(object[i], sub));
		} else if (object instanceof Date) return object;
		else if (isObject(object) && isObject(subset)) {
			if (equals(object, subset, [
				...customTesters,
				iterableEquality,
				subsetEquality
			])) return subset;
			const trimmed = {};
			seenReferences.set(object, trimmed);
			if (typeof object.constructor === "function" && typeof object.constructor.name === "string") Object.defineProperty(trimmed, "constructor", {
				enumerable: false,
				value: object.constructor
			});
			for (const key of getObjectKeys(object)) if (hasPropertyInObject(subset, key)) trimmed[key] = seenReferences.has(object[key]) ? seenReferences.get(object[key]) : getObjectSubsetWithContext(seenReferences)(object[key], subset[key]);
			else if (!seenReferences.has(object[key])) {
				stripped += 1;
				if (isObject(object[key])) stripped += getObjectKeys(object[key]).length;
				getObjectSubsetWithContext(seenReferences)(object[key], subset[key]);
			}
			if (getObjectKeys(trimmed).length > 0) return trimmed;
		}
		return object;
	};
	return {
		subset: getObjectSubsetWithContext()(object, subset),
		stripped
	};
}
/**
* Detects if an object is a Standard Schema V1 compatible schema
*/
function isStandardSchema(obj) {
	return !!obj && (typeof obj === "object" || typeof obj === "function") && obj["~standard"] && typeof obj["~standard"].validate === "function";
}
function getState(expect) {
	return globalThis[MATCHERS_OBJECT].get(expect);
}
function setState(state, expect) {
	const map = globalThis[MATCHERS_OBJECT];
	const current = map.get(expect);
	const next = Object.defineProperties(current || {}, Object.getOwnPropertyDescriptors(state));
	if (!current) map.set(expect, next);
}
function createAssertionMessage(util, assertion, hasArgs) {
	const soft = util.flag(assertion, "soft") ? ".soft" : "";
	const not = util.flag(assertion, "negate") ? "not." : "";
	const name = `${util.flag(assertion, "_name")}(${hasArgs ? "expected" : ""})`;
	const promiseName = util.flag(assertion, "promise");
	return `expect${soft}(actual)${promiseName ? `.${promiseName}` : ""}.${not}${name}`;
}
function recordAsyncExpect(_test, promise, assertion, error, isSoft) {
	const test = _test;
	if (test && promise instanceof Promise) {
		promise = promise.finally(() => {
			if (!test.promises) return;
			const index = test.promises.indexOf(promise);
			if (index !== -1) test.promises.splice(index, 1);
		});
		if (!test.promises) test.promises = [];
		if (isSoft) promise = promise.then(noop, (err) => {
			handleTestError(test, err);
		});
		test.promises.push(promise);
		let resolved = false;
		test.onFinished ??= [];
		test.onFinished.push(() => {
			if (!resolved) {
				const awaitError = /* @__PURE__ */ new Error(`Promise returned by \`${assertion}\` was not awaited. This assertion is asynchronous and must be awaited; otherwise, it is not guaranteed to complete before the test finishes:\n\nawait ${assertion}\n`);
				if (error.stack) awaitError.stack = error.stack.replace(error.message, awaitError.message);
				throw awaitError;
			}
		});
		return {
			then(onFulfilled, onRejected) {
				resolved = true;
				return promise.then(onFulfilled, onRejected);
			},
			catch(onRejected) {
				resolved = true;
				return promise.catch(onRejected);
			},
			finally(onFinally) {
				resolved = true;
				return promise.finally(onFinally);
			},
			[Symbol.toStringTag]: "Promise"
		};
	}
	return promise;
}
function handleTestError(test, err) {
	test.result ||= { state: "fail" };
	test.result.state = "fail";
	test.result.errors ||= [];
	test.result.errors.push(processError(err));
}
/** wrap assertion function to support `expect.soft` and provide assertion name as `_name` */
function wrapAssertion(utils, name, fn) {
	return function(...args) {
		if (name !== "withTest") utils.flag(this, "_name", name);
		if (!utils.flag(this, "soft")) try {
			return fn.apply(this, args);
		} finally {}
		const test = utils.flag(this, "vitest-test");
		if (!test) throw new Error("expect.soft() can only be used inside a test");
		try {
			const result = fn.apply(this, args);
			if (result && typeof result === "object" && typeof result.then === "function") return result.then(noop, (err) => {
				handleTestError(test, err);
			});
			return result;
		} catch (err) {
			handleTestError(test, err);
		}
	};
}
function formatCalls(spy, msg, showActualCall) {
	if (spy.mock.calls.length) msg += $.gray(`\n\nReceived:\n\n${spy.mock.calls.map((callArg, i) => {
		let methodCall = $.bold(`  ${ordinal(i + 1)} ${spy.getMockName()} call:\n\n`);
		if (showActualCall) methodCall += diff(showActualCall, callArg, { omitAnnotationLines: true });
		else methodCall += stringify(callArg).split("\n").map((line) => `    ${line}`).join("\n");
		methodCall += "\n";
		return methodCall;
	}).join("\n")}`);
	msg += $.gray(`\n\nNumber of calls: ${$.bold(spy.mock.calls.length)}\n`);
	return msg;
}
function formatReturns(spy, results, msg, showActualReturn) {
	if (results.length) msg += $.gray(`\n\nReceived:\n\n${results.map((callReturn, i) => {
		let methodCall = $.bold(`  ${ordinal(i + 1)} ${spy.getMockName()} call return:\n\n`);
		if (showActualReturn) methodCall += diff(showActualReturn, callReturn.value, { omitAnnotationLines: true });
		else methodCall += stringify(callReturn).split("\n").map((line) => `    ${line}`).join("\n");
		methodCall += "\n";
		return methodCall;
	}).join("\n")}`);
	msg += $.gray(`\n\nNumber of calls: ${$.bold(spy.mock.calls.length)}\n`);
	return msg;
}
function getMatcherState(assertion, expect) {
	const obj = assertion._obj;
	const isNot = utils_exports.flag(assertion, "negate");
	const promise = utils_exports.flag(assertion, "promise") || "";
	const customMessage = utils_exports.flag(assertion, "message");
	const jestUtils = {
		...getMatcherUtils(),
		diff,
		stringify,
		iterableEquality,
		subsetEquality
	};
	let task = utils_exports.flag(assertion, "vitest-test");
	const currentTestName = task?.fullTestName ?? "";
	if (task?.type !== "test") task = void 0;
	const matcherState = {
		...getState(expect),
		currentTestName,
		customTesters: getCustomEqualityTesters(),
		isNot,
		utils: jestUtils,
		promise,
		equals,
		suppressedErrors: [],
		soft: utils_exports.flag(assertion, "soft"),
		poll: utils_exports.flag(assertion, "poll"),
		assertion
	};
	Object.assign(matcherState, { task });
	return {
		state: matcherState,
		isNot,
		obj,
		customMessage
	};
}
function JestExtendPlugin(c, expect, matchers) {
	return (_, utils) => {
		Object.entries(matchers).forEach(([expectAssertionName, expectAssertion]) => {
			function __VITEST_EXTEND_ASSERTION__(...args) {
				const { state, isNot, obj, customMessage } = getMatcherState(this, expect);
				const result = expectAssertion.call(state, obj, ...args);
				if (result && typeof result === "object" && typeof result.then === "function") return result.then(({ pass, message, actual, expected, meta }) => {
					if (pass && isNot || !pass && !isNot) {
						const errorMessage = (customMessage ? `${customMessage}: ` : "") + message();
						throw new JestExtendError(errorMessage, actual, expected, {
							assertionName: expectAssertionName,
							meta
						});
					}
				});
				const { pass, message, actual, expected, meta } = result;
				if (pass && isNot || !pass && !isNot) {
					const errorMessage = (customMessage ? `${customMessage}: ` : "") + message();
					throw new JestExtendError(errorMessage, actual, expected, {
						assertionName: expectAssertionName,
						meta
					});
				}
			}
			const softWrapper = wrapAssertion(utils, expectAssertionName, __VITEST_EXTEND_ASSERTION__);
			utils.addMethod(globalThis[JEST_MATCHERS_OBJECT].matchers, expectAssertionName, softWrapper);
			utils.addMethod(c.Assertion.prototype, expectAssertionName, softWrapper);
			if (expectAssertion.__vitest_poll_takeover__) {
				const addedMethod = c.Assertion.prototype[expectAssertionName];
				Object.defineProperty(addedMethod, "__vitest_poll_takeover__", { value: true });
			}
			class CustomMatcher extends AsymmetricMatcher {
				constructor(inverse = false, ...sample) {
					super(sample, inverse);
				}
				asymmetricMatch(other, customTesters) {
					const context = this.getMatcherContext(expect);
					const { pass } = expectAssertion.call(customTesters ? {
						...context,
						customTesters
					} : context, other, ...this.sample);
					return this.inverse ? !pass : pass;
				}
				toString() {
					return `${this.inverse ? "not." : ""}${expectAssertionName}`;
				}
				getExpectedType() {
					return "any";
				}
				toAsymmetricMatcher() {
					return `${this.toString()}<${this.sample.map((item) => stringify(item)).join(", ")}>`;
				}
			}
			const customMatcher = (...sample) => new CustomMatcher(false, ...sample);
			Object.defineProperty(expect, expectAssertionName, {
				configurable: true,
				enumerable: true,
				value: customMatcher,
				writable: true
			});
			Object.defineProperty(expect.not, expectAssertionName, {
				configurable: true,
				enumerable: true,
				value: (...sample) => new CustomMatcher(true, ...sample),
				writable: true
			});
			Object.defineProperty(globalThis[ASYMMETRIC_MATCHERS_OBJECT], expectAssertionName, {
				configurable: true,
				enumerable: true,
				value: customMatcher,
				writable: true
			});
		});
	};
}
var MATCHERS_OBJECT, JEST_MATCHERS_OBJECT, GLOBAL_EXPECT, ASYMMETRIC_MATCHERS_OBJECT, customMatchers, EXPECTED_COLOR, RECEIVED_COLOR, INVERTED_COLOR, BOLD_WEIGHT, DIM_COLOR, SPACE_SYMBOL, IS_KEYED_SENTINEL, IS_SET_SENTINEL, IS_LIST_SENTINEL, IS_ORDERED_SENTINEL, IS_RECORD_SYMBOL, IteratorSymbol, subsetEqualityTesters, AsymmetricMatcher, StringContaining, Anything, ObjectContaining, ArrayContaining, Any, StringMatching, CloseTo, SchemaMatching, JestAsymmetricMatchers, JestChaiExpect, JestExtendError, JestExtend;
var init_dist = __esmMin((() => {
	init_diff();
	init_display();
	init_helpers();
	init_dist$1();
	init_dist$4();
	init_error();
	init_chai();
	MATCHERS_OBJECT = Symbol.for("matchers-object");
	JEST_MATCHERS_OBJECT = Symbol.for("$$jest-matchers-object-storybook");
	GLOBAL_EXPECT = Symbol.for("expect-global");
	ASYMMETRIC_MATCHERS_OBJECT = Symbol.for("asymmetric-matchers-object");
	customMatchers = {
		toSatisfy(actual, expected, message) {
			const { printReceived, printExpected, matcherHint } = this.utils;
			const pass = expected(actual);
			return {
				pass,
				message: () => pass ? `\
${matcherHint(".not.toSatisfy", "received", "")}

Expected value to not satisfy:
${message || printExpected(expected)}
Received:
${printReceived(actual)}` : `\
${matcherHint(".toSatisfy", "received", "")}

Expected value to satisfy:
${message || printExpected(expected)}

Received:
${printReceived(actual)}`
			};
		},
		toBeOneOf(actual, expected) {
			const { equals, customTesters } = this;
			const { printReceived, printExpected, matcherHint, iterableEquality } = this.utils;
			const testers = [...customTesters, iterableEquality];
			let pass;
			if (Array.isArray(expected)) pass = expected.length === 0 || expected.some((item) => equals(item, actual, testers));
			else if (expected instanceof Set) pass = expected.size === 0 || expected.has(actual) || [...expected].some((item) => equals(item, actual, testers));
			else throw new TypeError(`You must provide an array or set to ${matcherHint(".toBeOneOf")}, not '${typeof expected}'.`);
			return {
				pass,
				message: () => pass ? `\
${matcherHint(".not.toBeOneOf", "received", "")}

Expected value to not be one of:
${printExpected(expected)}
Received:
${printReceived(actual)}` : `\
${matcherHint(".toBeOneOf", "received", "")}

Expected value to be one of:
${printExpected(expected)}

Received:
${printReceived(actual)}`
			};
		}
	};
	EXPECTED_COLOR = $.green;
	RECEIVED_COLOR = $.red;
	INVERTED_COLOR = $.inverse;
	BOLD_WEIGHT = $.bold;
	DIM_COLOR = $.dim;
	SPACE_SYMBOL = "·";
	Function.prototype.toString;
	IS_KEYED_SENTINEL = "@@__IMMUTABLE_KEYED__@@";
	IS_SET_SENTINEL = "@@__IMMUTABLE_SET__@@";
	IS_LIST_SENTINEL = "@@__IMMUTABLE_LIST__@@";
	IS_ORDERED_SENTINEL = "@@__IMMUTABLE_ORDERED__@@";
	IS_RECORD_SYMBOL = "@@__IMMUTABLE_RECORD__@@";
	IteratorSymbol = Symbol.iterator;
	subsetEqualityTesters = /* @__PURE__ */ new WeakSet();
	if (!Object.hasOwn(globalThis, MATCHERS_OBJECT)) {
		const globalState = /* @__PURE__ */ new WeakMap();
		Object.defineProperty(globalThis, MATCHERS_OBJECT, {
			configurable: true,
			get: () => globalState
		});
	}
	if (!Object.hasOwn(globalThis, JEST_MATCHERS_OBJECT)) {
		const matchers = Object.create(null);
		const customEqualityTesters = [];
		Object.defineProperty(globalThis, JEST_MATCHERS_OBJECT, {
			configurable: true,
			get: () => ({
				state: globalThis[MATCHERS_OBJECT].get(globalThis[GLOBAL_EXPECT]),
				matchers,
				customEqualityTesters
			})
		});
	}
	if (!Object.hasOwn(globalThis, ASYMMETRIC_MATCHERS_OBJECT)) {
		const asymmetricMatchers = Object.create(null);
		Object.defineProperty(globalThis, ASYMMETRIC_MATCHERS_OBJECT, {
			configurable: true,
			get: () => asymmetricMatchers
		});
	}
	AsymmetricMatcher = class {
		sample;
		inverse;
		$$typeof = Symbol.for("jest.asymmetricMatcher");
		constructor(sample, inverse = false) {
			this.sample = sample;
			this.inverse = inverse;
		}
		getMatcherContext(expect) {
			return {
				...getState(expect || globalThis[GLOBAL_EXPECT]),
				equals,
				isNot: this.inverse,
				customTesters: getCustomEqualityTesters(),
				utils: {
					...getMatcherUtils(),
					diff,
					stringify,
					iterableEquality,
					subsetEquality
				}
			};
		}
	};
	AsymmetricMatcher.prototype[Symbol.for("chai/inspect")] = function(options) {
		const result = stringify(this, options.depth, { min: true });
		if (result.length <= options.truncate) return result;
		return `${this.toString()}{…}`;
	};
	StringContaining = class extends AsymmetricMatcher {
		constructor(sample, inverse = false) {
			if (!isA("String", sample)) throw new Error("Expected is not a string");
			super(sample, inverse);
		}
		asymmetricMatch(other) {
			const result = isA("String", other) && other.includes(this.sample);
			return this.inverse ? !result : result;
		}
		toString() {
			return `String${this.inverse ? "Not" : ""}Containing`;
		}
		getExpectedType() {
			return "string";
		}
	};
	Anything = class extends AsymmetricMatcher {
		asymmetricMatch(other) {
			return other != null;
		}
		toString() {
			return "Anything";
		}
		toAsymmetricMatcher() {
			return "Anything";
		}
	};
	ObjectContaining = class extends AsymmetricMatcher {
		constructor(sample, inverse = false) {
			super(sample, inverse);
		}
		getPrototype(obj) {
			if (Object.getPrototypeOf) return Object.getPrototypeOf(obj);
			if (obj.constructor.prototype === obj) return null;
			return obj.constructor.prototype;
		}
		hasProperty(obj, property) {
			if (!obj) return false;
			if (Object.hasOwn(obj, property)) return true;
			return this.hasProperty(this.getPrototype(obj), property);
		}
		getProperties(obj) {
			return [...Object.keys(obj), ...Object.getOwnPropertySymbols(obj).filter((s) => Object.getOwnPropertyDescriptor(obj, s)?.enumerable)];
		}
		asymmetricMatch(other, customTesters) {
			if (typeof this.sample !== "object") throw new TypeError(`You must provide an object to ${this.toString()}, not '${typeof this.sample}'.`);
			let result = true;
			const properties = this.getProperties(this.sample);
			for (const property of properties) {
				if (!this.hasProperty(other, property)) {
					result = false;
					break;
				}
				const value = this.sample[property];
				const otherValue = other[property];
				if (!equals(value, otherValue, customTesters)) {
					result = false;
					break;
				}
			}
			return this.inverse ? !result : result;
		}
		toString() {
			return `Object${this.inverse ? "Not" : ""}Containing`;
		}
		getExpectedType() {
			return "object";
		}
	};
	ArrayContaining = class extends AsymmetricMatcher {
		constructor(sample, inverse = false) {
			super(sample, inverse);
		}
		asymmetricMatch(other, customTesters) {
			if (!Array.isArray(this.sample)) throw new TypeError(`You must provide an array to ${this.toString()}, not '${typeof this.sample}'.`);
			const result = this.sample.length === 0 || Array.isArray(other) && this.sample.every((item) => other.some((another) => equals(item, another, customTesters)));
			return this.inverse ? !result : result;
		}
		toString() {
			return `Array${this.inverse ? "Not" : ""}Containing`;
		}
		getExpectedType() {
			return "array";
		}
	};
	Any = class extends AsymmetricMatcher {
		constructor(sample) {
			if (typeof sample === "undefined") throw new TypeError("any() expects to be passed a constructor function. Please pass one or use anything() to match any object.");
			super(sample);
		}
		fnNameFor(func) {
			if (func.name) return func.name;
			const matches = Function.prototype.toString.call(func).match(/^(?:async)?\s*function\s*(?:\*\s*)?([\w$]+)\s*\(/);
			return matches ? matches[1] : "<anonymous>";
		}
		asymmetricMatch(other) {
			if (this.sample === String) return typeof other == "string" || other instanceof String;
			if (this.sample === Number) return typeof other == "number" || other instanceof Number;
			if (this.sample === Function) return typeof other == "function" || typeof other === "function";
			if (this.sample === Boolean) return typeof other == "boolean" || other instanceof Boolean;
			if (this.sample === BigInt) return typeof other == "bigint" || other instanceof BigInt;
			if (this.sample === Symbol) return typeof other == "symbol" || other instanceof Symbol;
			if (this.sample === Object) return typeof other == "object";
			return other instanceof this.sample;
		}
		toString() {
			return "Any";
		}
		getExpectedType() {
			if (this.sample === String) return "string";
			if (this.sample === Number) return "number";
			if (this.sample === Function) return "function";
			if (this.sample === Object) return "object";
			if (this.sample === Boolean) return "boolean";
			return this.fnNameFor(this.sample);
		}
		toAsymmetricMatcher() {
			return `Any<${this.fnNameFor(this.sample)}>`;
		}
	};
	StringMatching = class extends AsymmetricMatcher {
		constructor(sample, inverse = false) {
			if (!isA("String", sample) && !isA("RegExp", sample)) throw new Error("Expected is not a String or a RegExp");
			super(new RegExp(sample), inverse);
		}
		asymmetricMatch(other) {
			const result = isA("String", other) && this.sample.test(other);
			return this.inverse ? !result : result;
		}
		toString() {
			return `String${this.inverse ? "Not" : ""}Matching`;
		}
		getExpectedType() {
			return "string";
		}
	};
	CloseTo = class extends AsymmetricMatcher {
		precision;
		constructor(sample, precision = 2, inverse = false) {
			if (!isA("Number", sample)) throw new Error("Expected is not a Number");
			if (!isA("Number", precision)) throw new Error("Precision is not a Number");
			super(sample);
			this.inverse = inverse;
			this.precision = precision;
		}
		asymmetricMatch(other) {
			if (!isA("Number", other)) return false;
			let result = false;
			if (other === Number.POSITIVE_INFINITY && this.sample === Number.POSITIVE_INFINITY) result = true;
			else if (other === Number.NEGATIVE_INFINITY && this.sample === Number.NEGATIVE_INFINITY) result = true;
			else result = Math.abs(this.sample - other) < 10 ** -this.precision / 2;
			return this.inverse ? !result : result;
		}
		toString() {
			return `Number${this.inverse ? "Not" : ""}CloseTo`;
		}
		getExpectedType() {
			return "number";
		}
		toAsymmetricMatcher() {
			return [
				this.toString(),
				this.sample,
				`(${pluralize("digit", this.precision)})`
			].join(" ");
		}
	};
	SchemaMatching = class extends AsymmetricMatcher {
		result;
		constructor(sample, inverse = false) {
			if (!isStandardSchema(sample)) throw new TypeError("SchemaMatching expected to receive a Standard Schema.");
			super(sample, inverse);
		}
		asymmetricMatch(other) {
			const result = this.sample["~standard"].validate(other);
			if (result instanceof Promise) throw new TypeError("Async schema validation is not supported in asymmetric matchers.");
			this.result = result;
			const pass = !this.result.issues || this.result.issues.length === 0;
			return this.inverse ? !pass : pass;
		}
		toString() {
			return `Schema${this.inverse ? "Not" : ""}Matching`;
		}
		getExpectedType() {
			return "object";
		}
		toAsymmetricMatcher() {
			const { utils } = this.getMatcherContext();
			if ((this.result?.issues || []).length > 0) return `${this.toString()} ${utils.stringify(this.result, void 0, { printBasicPrototype: false })}`;
			return this.toString();
		}
	};
	JestAsymmetricMatchers = (chai, utils) => {
		utils.addMethod(chai.expect, "anything", () => new Anything());
		utils.addMethod(chai.expect, "any", (expected) => new Any(expected));
		utils.addMethod(chai.expect, "stringContaining", (expected) => new StringContaining(expected));
		utils.addMethod(chai.expect, "objectContaining", (expected) => new ObjectContaining(expected));
		utils.addMethod(chai.expect, "arrayContaining", (expected) => new ArrayContaining(expected));
		utils.addMethod(chai.expect, "stringMatching", (expected) => new StringMatching(expected));
		utils.addMethod(chai.expect, "closeTo", (expected, precision) => new CloseTo(expected, precision));
		utils.addMethod(chai.expect, "schemaMatching", (expected) => new SchemaMatching(expected));
		chai.expect.not = {
			stringContaining: (expected) => new StringContaining(expected, true),
			objectContaining: (expected) => new ObjectContaining(expected, true),
			arrayContaining: (expected) => new ArrayContaining(expected, true),
			stringMatching: (expected) => new StringMatching(expected, true),
			closeTo: (expected, precision) => new CloseTo(expected, precision, true),
			schemaMatching: (expected) => new SchemaMatching(expected, true)
		};
	};
	JestChaiExpect = (chai, utils) => {
		const { AssertionError } = chai;
		const customTesters = getCustomEqualityTesters();
		function def(name, fn) {
			const addMethod = (n) => {
				const softWrapper = wrapAssertion(utils, n, fn);
				utils.addMethod(chai.Assertion.prototype, n, softWrapper);
				utils.addMethod(globalThis[JEST_MATCHERS_OBJECT].matchers, n, softWrapper);
			};
			if (Array.isArray(name)) name.forEach((n) => addMethod(n));
			else addMethod(name);
		}
		[
			"throw",
			"throws",
			"Throw"
		].forEach((m) => {
			utils.overwriteMethod(chai.Assertion.prototype, m, (_super) => {
				return function(...args) {
					const promise = utils.flag(this, "promise");
					const object = utils.flag(this, "object");
					const isNot = utils.flag(this, "negate");
					if (promise === "rejects") utils.flag(this, "object", () => {
						throw object;
					});
					else if (promise === "resolves" && typeof object !== "function") if (!isNot) {
						const message = utils.flag(this, "message") || "expected promise to throw an error, but it didn't";
						throw new AssertionError(message, { showDiff: false }, utils.flag(this, "ssfi"));
					} else return;
					_super.apply(this, args);
				};
			});
		});
		def("withTest", function(test) {
			utils.flag(this, "vitest-test", test);
			return this;
		});
		def("toEqual", function(expected) {
			const actual = utils.flag(this, "object");
			const equal = equals(actual, expected, [...customTesters, iterableEquality]);
			return this.assert(equal, "expected #{this} to deeply equal #{exp}", "expected #{this} to not deeply equal #{exp}", expected, actual);
		});
		def("toStrictEqual", function(expected) {
			const obj = utils.flag(this, "object");
			const equal = equals(obj, expected, [
				...customTesters,
				iterableEquality,
				typeEquality,
				sparseArrayEquality,
				arrayBufferEquality
			], true);
			return this.assert(equal, "expected #{this} to strictly equal #{exp}", "expected #{this} to not strictly equal #{exp}", expected, obj);
		});
		def("toBe", function(expected) {
			const actual = this._obj;
			const pass = Object.is(actual, expected);
			let deepEqualityName = "";
			if (!pass) {
				if (equals(actual, expected, [
					...customTesters,
					iterableEquality,
					typeEquality,
					sparseArrayEquality,
					arrayBufferEquality
				], true)) deepEqualityName = "toStrictEqual";
				else if (equals(actual, expected, [...customTesters, iterableEquality])) deepEqualityName = "toEqual";
			}
			return this.assert(pass, generateToBeMessage(deepEqualityName), "expected #{this} not to be #{exp} // Object.is equality", expected, actual);
		});
		def("toMatchObject", function(expected) {
			const actual = this._obj;
			const pass = equals(actual, expected, [
				...customTesters,
				iterableEquality,
				subsetEquality
			]);
			const isNot = utils.flag(this, "negate");
			const { subset: actualSubset, stripped } = getObjectSubset(actual, expected, customTesters);
			if (pass && isNot || !pass && !isNot) {
				const msg = utils.getMessage(this, [
					pass,
					"expected #{this} to match object #{exp}",
					"expected #{this} to not match object #{exp}",
					expected,
					actualSubset,
					false
				]);
				const message = stripped === 0 ? msg : `${msg}\n(${stripped} matching ${stripped === 1 ? "property" : "properties"} omitted from actual)`;
				throw new AssertionError(message, {
					showDiff: true,
					expected,
					actual: actualSubset
				});
			}
		});
		def("toMatch", function(expected) {
			const actual = this._obj;
			if (typeof actual !== "string") throw new TypeError(`.toMatch() expects to receive a string, but got ${typeof actual}`);
			return this.assert(typeof expected === "string" ? actual.includes(expected) : actual.match(expected), `expected #{this} to match #{exp}`, `expected #{this} not to match #{exp}`, expected, actual);
		});
		def("toContain", function(item) {
			const actual = this._obj;
			if (typeof Node !== "undefined" && actual instanceof Node) {
				if (!(item instanceof Node)) throw new TypeError(`toContain() expected a DOM node as the argument, but got ${typeof item}`);
				return this.assert(actual.contains(item), "expected #{this} to contain element #{exp}", "expected #{this} not to contain element #{exp}", item, actual);
			}
			if (typeof DOMTokenList !== "undefined" && actual instanceof DOMTokenList) {
				assertTypes(item, "class name", ["string"]);
				const expectedClassList = utils.flag(this, "negate") ? actual.value.replace(item, "").trim() : `${actual.value} ${item}`;
				return this.assert(actual.contains(item), `expected "${actual.value}" to contain "${item}"`, `expected "${actual.value}" not to contain "${item}"`, expectedClassList, actual.value);
			}
			if (typeof actual === "string" && typeof item === "string") return this.assert(actual.includes(item), `expected #{this} to contain #{exp}`, `expected #{this} not to contain #{exp}`, item, actual);
			if (actual != null && typeof actual !== "string") utils.flag(this, "object", Array.from(actual));
			return this.contain(item);
		});
		def("toContainEqual", function(expected) {
			const obj = utils.flag(this, "object");
			const index = Array.from(obj).findIndex((item) => {
				return equals(item, expected, [...customTesters, iterableEquality]);
			});
			this.assert(index !== -1, "expected #{this} to deep equally contain #{exp}", "expected #{this} to not deep equally contain #{exp}", expected);
		});
		def("toBeTruthy", function() {
			const obj = utils.flag(this, "object");
			this.assert(Boolean(obj), "expected #{this} to be truthy", "expected #{this} to not be truthy", true, obj);
		});
		def("toBeFalsy", function() {
			const obj = utils.flag(this, "object");
			this.assert(!obj, "expected #{this} to be falsy", "expected #{this} to not be falsy", false, obj);
		});
		def("toBeGreaterThan", function(expected) {
			const actual = this._obj;
			assertTypes(actual, "actual", ["number", "bigint"]);
			assertTypes(expected, "expected", ["number", "bigint"]);
			return this.assert(actual > expected, `expected ${actual} to be greater than ${expected}`, `expected ${actual} to be not greater than ${expected}`, expected, actual, false);
		});
		def("toBeGreaterThanOrEqual", function(expected) {
			const actual = this._obj;
			assertTypes(actual, "actual", ["number", "bigint"]);
			assertTypes(expected, "expected", ["number", "bigint"]);
			return this.assert(actual >= expected, `expected ${actual} to be greater than or equal to ${expected}`, `expected ${actual} to be not greater than or equal to ${expected}`, expected, actual, false);
		});
		def("toBeLessThan", function(expected) {
			const actual = this._obj;
			assertTypes(actual, "actual", ["number", "bigint"]);
			assertTypes(expected, "expected", ["number", "bigint"]);
			return this.assert(actual < expected, `expected ${actual} to be less than ${expected}`, `expected ${actual} to be not less than ${expected}`, expected, actual, false);
		});
		def("toBeLessThanOrEqual", function(expected) {
			const actual = this._obj;
			assertTypes(actual, "actual", ["number", "bigint"]);
			assertTypes(expected, "expected", ["number", "bigint"]);
			return this.assert(actual <= expected, `expected ${actual} to be less than or equal to ${expected}`, `expected ${actual} to be not less than or equal to ${expected}`, expected, actual, false);
		});
		def("toBeNaN", function() {
			const obj = utils.flag(this, "object");
			this.assert(Number.isNaN(obj), "expected #{this} to be NaN", "expected #{this} not to be NaN", NaN, obj);
		});
		def("toBeUndefined", function() {
			const obj = utils.flag(this, "object");
			this.assert(void 0 === obj, "expected #{this} to be undefined", "expected #{this} not to be undefined", void 0, obj);
		});
		def("toBeNull", function() {
			const obj = utils.flag(this, "object");
			this.assert(obj === null, "expected #{this} to be null", "expected #{this} not to be null", null, obj);
		});
		def("toBeNullable", function() {
			const obj = utils.flag(this, "object");
			this.assert(obj == null, "expected #{this} to be nullish", "expected #{this} not to be nullish", null, obj);
		});
		def("toBeDefined", function() {
			const obj = utils.flag(this, "object");
			this.assert(typeof obj !== "undefined", "expected #{this} to be defined", "expected #{this} to be undefined", obj);
		});
		def("toBeTypeOf", function(expected) {
			const actual = typeof this._obj;
			const equal = expected === actual;
			return this.assert(equal, "expected #{this} to be type of #{exp}", "expected #{this} not to be type of #{exp}", expected, actual);
		});
		def("toBeInstanceOf", function(obj) {
			return this.instanceOf(obj);
		});
		def("toHaveLength", function(length) {
			return this.have.length(length);
		});
		def("toHaveProperty", function(...args) {
			if (Array.isArray(args[0])) args[0] = args[0].map((key) => String(key).replace(/([.[\]])/g, "\\$1")).join(".");
			const actual = this._obj;
			if (actual == null) throw new TypeError(`.toHaveProperty() expects to receive a valid object, but got ${actual}`);
			const [propertyName, expected] = args;
			const getValue = () => {
				if (Object.hasOwn(actual, propertyName)) return {
					value: actual[propertyName],
					exists: true
				};
				return utils.getPathInfo(actual, propertyName);
			};
			const { value, exists } = getValue();
			const pass = exists && (args.length === 1 || equals(expected, value, [...customTesters, iterableEquality]));
			const valueString = args.length === 1 ? "" : ` with value ${inspect(expected, { truncate: 40 })}`;
			return this.assert(pass, `expected #{this} to have property "${propertyName}"${valueString}`, `expected #{this} to not have property "${propertyName}"${valueString}`, expected, exists ? value : void 0);
		});
		def("toBeCloseTo", function(received, precision = 2) {
			const expected = this._obj;
			let pass = false;
			let expectedDiff = 0;
			let receivedDiff = 0;
			if (received === Number.POSITIVE_INFINITY && expected === Number.POSITIVE_INFINITY) pass = true;
			else if (received === Number.NEGATIVE_INFINITY && expected === Number.NEGATIVE_INFINITY) pass = true;
			else {
				expectedDiff = 10 ** -precision / 2;
				receivedDiff = Math.abs(expected - received);
				pass = receivedDiff < expectedDiff;
			}
			return this.assert(pass, `expected #{this} to be close to #{exp}, received difference is ${receivedDiff}, but expected ${expectedDiff}`, `expected #{this} to not be close to #{exp}, received difference is ${receivedDiff}, but expected ${expectedDiff}`, received, expected, false);
		});
		function assertIsMock(assertion) {
			if (!isMockFunction(assertion._obj)) throw new TypeError(`${utils.inspect(assertion._obj)} is not a spy or a call to a spy!`);
		}
		function getSpy(assertion) {
			assertIsMock(assertion);
			return assertion._obj;
		}
		def(["toHaveBeenCalledTimes", "toBeCalledTimes"], function(number) {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const callCount = spy.mock.calls.length;
			return this.assert(callCount === number, `expected "${spyName}" to be called #{exp} times, but got ${callCount} times`, `expected "${spyName}" to not be called #{exp} times`, number, callCount, false);
		});
		def("toHaveBeenCalledOnce", function() {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const callCount = spy.mock.calls.length;
			return this.assert(callCount === 1, `expected "${spyName}" to be called once, but got ${callCount} times`, `expected "${spyName}" to not be called once`, 1, callCount, false);
		});
		def(["toHaveBeenCalled", "toBeCalled"], function() {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const callCount = spy.mock.calls.length;
			const called = callCount > 0;
			const isNot = utils.flag(this, "negate");
			let msg = utils.getMessage(this, [
				called,
				`expected "${spyName}" to be called at least once`,
				`expected "${spyName}" to not be called at all, but actually been called ${callCount} times`,
				true,
				called
			]);
			if (called && isNot) msg = formatCalls(spy, msg);
			if (called && isNot || !called && !isNot) throw new AssertionError(msg);
		});
		function equalsArgumentArray(a, b) {
			return a.length === b.length && a.every((aItem, i) => equals(aItem, b[i], [...customTesters, iterableEquality]));
		}
		def(["toHaveBeenCalledWith", "toBeCalledWith"], function(...args) {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const pass = spy.mock.calls.some((callArg) => equalsArgumentArray(callArg, args));
			const isNot = utils.flag(this, "negate");
			if (pass && isNot || !pass && !isNot) {
				const msg = utils.getMessage(this, [
					pass,
					`expected "${spyName}" to be called with arguments: #{exp}`,
					`expected "${spyName}" to not be called with arguments: #{exp}`,
					args
				]);
				throw new AssertionError(formatCalls(spy, msg, args));
			}
		});
		def("toHaveBeenCalledExactlyOnceWith", function(...args) {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const callCount = spy.mock.calls.length;
			const pass = spy.mock.calls.some((callArg) => equalsArgumentArray(callArg, args)) && callCount === 1;
			const isNot = utils.flag(this, "negate");
			if (pass && isNot || !pass && !isNot) {
				const msg = utils.getMessage(this, [
					pass,
					`expected "${spyName}" to be called once with arguments: #{exp}`,
					`expected "${spyName}" to not be called once with arguments: #{exp}`,
					args
				]);
				throw new AssertionError(formatCalls(spy, msg, args));
			}
		});
		def("toHaveBeenNthCalledWith", function(times, ...args) {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const nthCall = spy.mock.calls[times - 1];
			const callCount = spy.mock.calls.length;
			const isCalled = times <= callCount;
			this.assert(nthCall && equalsArgumentArray(nthCall, args), `expected ${ordinal(times)} "${spyName}" call to have been called with #{exp}${isCalled ? `` : `, but called only ${callCount} times`}`, `expected ${ordinal(times)} "${spyName}" call to not have been called with #{exp}`, args, nthCall, isCalled);
		});
		def("toHaveBeenLastCalledWith", function(...args) {
			const spy = getSpy(this);
			const spyName = spy.getMockName();
			const lastCall = spy.mock.calls.at(-1);
			this.assert(lastCall && equalsArgumentArray(lastCall, args), `expected last "${spyName}" call to have been called with #{exp}`, `expected last "${spyName}" call to not have been called with #{exp}`, args, lastCall);
		});
		/**
		* Used for `toHaveBeenCalledBefore` and `toHaveBeenCalledAfter` to determine if the expected spy was called before the result spy.
		*/
		function isSpyCalledBeforeAnotherSpy(beforeSpy, afterSpy, failIfNoFirstInvocation) {
			const beforeInvocationCallOrder = beforeSpy.mock.invocationCallOrder;
			const afterInvocationCallOrder = afterSpy.mock.invocationCallOrder;
			if (beforeInvocationCallOrder.length === 0) return !failIfNoFirstInvocation;
			if (afterInvocationCallOrder.length === 0) return false;
			return beforeInvocationCallOrder[0] < afterInvocationCallOrder[0];
		}
		def(["toHaveBeenCalledBefore"], function(resultSpy, failIfNoFirstInvocation = true) {
			const expectSpy = getSpy(this);
			if (!isMockFunction(resultSpy)) throw new TypeError(`${utils.inspect(resultSpy)} is not a spy or a call to a spy`);
			this.assert(isSpyCalledBeforeAnotherSpy(expectSpy, resultSpy, failIfNoFirstInvocation), `expected "${expectSpy.getMockName()}" to have been called before "${resultSpy.getMockName()}"`, `expected "${expectSpy.getMockName()}" to not have been called before "${resultSpy.getMockName()}"`, resultSpy, expectSpy);
		});
		def(["toHaveBeenCalledAfter"], function(resultSpy, failIfNoFirstInvocation = true) {
			const expectSpy = getSpy(this);
			if (!isMockFunction(resultSpy)) throw new TypeError(`${utils.inspect(resultSpy)} is not a spy or a call to a spy`);
			this.assert(isSpyCalledBeforeAnotherSpy(resultSpy, expectSpy, failIfNoFirstInvocation), `expected "${expectSpy.getMockName()}" to have been called after "${resultSpy.getMockName()}"`, `expected "${expectSpy.getMockName()}" to not have been called after "${resultSpy.getMockName()}"`, resultSpy, expectSpy);
		});
		def(["toThrow", "toThrowError"], function(expected) {
			if (typeof expected === "string" || typeof expected === "undefined" || expected instanceof RegExp) return this.throws(expected);
			const obj = this._obj;
			const promise = utils.flag(this, "promise");
			const isNot = utils.flag(this, "negate");
			let thrown = null;
			if (promise === "rejects") thrown = obj;
			else if (promise === "resolves" && typeof obj !== "function") if (!isNot) {
				const message = utils.flag(this, "message") || "expected promise to throw an error, but it didn't";
				throw new AssertionError(message, { showDiff: false }, utils.flag(this, "ssfi"));
			} else return;
			else {
				let isThrow = false;
				try {
					obj();
				} catch (err) {
					isThrow = true;
					thrown = err;
				}
				if (!isThrow && !isNot) {
					const message = utils.flag(this, "message") || "expected function to throw an error, but it didn't";
					throw new AssertionError(message, { showDiff: false }, utils.flag(this, "ssfi"));
				}
			}
			if (typeof expected === "function") {
				const name = expected.name || expected.prototype.constructor.name;
				return this.assert(thrown && thrown instanceof expected, `expected error to be instance of ${name}`, `expected error not to be instance of ${name}`, expected, thrown);
			}
			if (isError(expected)) {
				const equal = equals(thrown, expected, [...customTesters, iterableEquality]);
				return this.assert(equal, "expected a thrown error to be #{exp}", "expected a thrown error not to be #{exp}", expected, thrown);
			}
			if (typeof expected === "object" && "asymmetricMatch" in expected && typeof expected.asymmetricMatch === "function") {
				const matcher = expected;
				return this.assert(thrown && matcher.asymmetricMatch(thrown, [...customTesters, iterableEquality]), "expected error to match asymmetric matcher", "expected error not to match asymmetric matcher", matcher, thrown);
			}
			const equal = equals(thrown, expected, [...customTesters, iterableEquality]);
			return this.assert(equal, "expected a thrown value to equal #{exp}", "expected a thrown value not to equal #{exp}", expected, thrown);
		});
		[{
			name: "toHaveResolved",
			condition: (spy) => spy.mock.settledResults.length > 0 && spy.mock.settledResults.some(({ type }) => type === "fulfilled"),
			action: "resolved"
		}, {
			name: ["toHaveReturned", "toReturn"],
			condition: (spy) => spy.mock.calls.length > 0 && spy.mock.results.some(({ type }) => type !== "throw"),
			action: "called"
		}].forEach(({ name, condition, action }) => {
			def(name, function() {
				const spy = getSpy(this);
				const spyName = spy.getMockName();
				const pass = condition(spy);
				this.assert(pass, `expected "${spyName}" to be successfully ${action} at least once`, `expected "${spyName}" to not be successfully ${action}`, pass, !pass, false);
			});
		});
		[{
			name: "toHaveResolvedTimes",
			condition: (spy, times) => spy.mock.settledResults.reduce((s, { type }) => type === "fulfilled" ? ++s : s, 0) === times,
			action: "resolved"
		}, {
			name: ["toHaveReturnedTimes", "toReturnTimes"],
			condition: (spy, times) => spy.mock.results.reduce((s, { type }) => type === "throw" ? s : ++s, 0) === times,
			action: "called"
		}].forEach(({ name, condition, action }) => {
			def(name, function(times) {
				const spy = getSpy(this);
				const spyName = spy.getMockName();
				const pass = condition(spy, times);
				this.assert(pass, `expected "${spyName}" to be successfully ${action} ${times} times`, `expected "${spyName}" to not be successfully ${action} ${times} times`, `expected resolved times: ${times}`, `received resolved times: ${pass}`, false);
			});
		});
		[{
			name: "toHaveResolvedWith",
			condition: (spy, value) => spy.mock.settledResults.some(({ type, value: result }) => type === "fulfilled" && equals(value, result, [...customTesters, iterableEquality])),
			action: "resolve"
		}, {
			name: ["toHaveReturnedWith", "toReturnWith"],
			condition: (spy, value) => spy.mock.results.some(({ type, value: result }) => type === "return" && equals(value, result, [...customTesters, iterableEquality])),
			action: "return"
		}].forEach(({ name, condition, action }) => {
			def(name, function(value) {
				const spy = getSpy(this);
				const pass = condition(spy, value);
				const isNot = utils.flag(this, "negate");
				if (pass && isNot || !pass && !isNot) {
					const spyName = spy.getMockName();
					const msg = utils.getMessage(this, [
						pass,
						`expected "${spyName}" to ${action} with: #{exp} at least once`,
						`expected "${spyName}" to not ${action} with: #{exp}`,
						value
					]);
					const results = action === "return" ? spy.mock.results : spy.mock.settledResults;
					throw new AssertionError(formatReturns(spy, results, msg, value));
				}
			});
		});
		[{
			name: "toHaveLastResolvedWith",
			condition: (spy, value) => {
				const result = spy.mock.settledResults.at(-1);
				return Boolean(result && result.type === "fulfilled" && equals(result.value, value, [...customTesters, iterableEquality]));
			},
			action: "resolve"
		}, {
			name: "toHaveLastReturnedWith",
			condition: (spy, value) => {
				const result = spy.mock.results.at(-1);
				return Boolean(result && result.type === "return" && equals(result.value, value, [...customTesters, iterableEquality]));
			},
			action: "return"
		}].forEach(({ name, condition, action }) => {
			def(name, function(value) {
				const spy = getSpy(this);
				const result = (action === "return" ? spy.mock.results : spy.mock.settledResults).at(-1);
				const spyName = spy.getMockName();
				this.assert(condition(spy, value), `expected last "${spyName}" call to ${action} #{exp}`, `expected last "${spyName}" call to not ${action} #{exp}`, value, result?.value);
			});
		});
		[{
			name: "toHaveNthResolvedWith",
			condition: (spy, index, value) => {
				const result = spy.mock.settledResults[index - 1];
				return result && result.type === "fulfilled" && equals(result.value, value, [...customTesters, iterableEquality]);
			},
			action: "resolve"
		}, {
			name: "toHaveNthReturnedWith",
			condition: (spy, index, value) => {
				const result = spy.mock.results[index - 1];
				return result && result.type === "return" && equals(result.value, value, [...customTesters, iterableEquality]);
			},
			action: "return"
		}].forEach(({ name, condition, action }) => {
			def(name, function(nthCall, value) {
				const spy = getSpy(this);
				const spyName = spy.getMockName();
				const result = (action === "return" ? spy.mock.results : spy.mock.settledResults)[nthCall - 1];
				const ordinalCall = `${ordinal(nthCall)} call`;
				this.assert(condition(spy, nthCall, value), `expected ${ordinalCall} "${spyName}" call to ${action} #{exp}`, `expected ${ordinalCall} "${spyName}" call to not ${action} #{exp}`, value, result?.value);
			});
		});
		def("withContext", function(context) {
			for (const key in context) utils.flag(this, key, context[key]);
			return this;
		});
		utils.addProperty(chai.Assertion.prototype, "resolves", function __VITEST_RESOLVES__() {
			const error = /* @__PURE__ */ new Error("resolves");
			utils.flag(this, "promise", "resolves");
			utils.flag(this, "error", error);
			const test = utils.flag(this, "vitest-test");
			const obj = utils.flag(this, "object");
			if (utils.flag(this, "poll")) throw new SyntaxError(`expect.poll() is not supported in combination with .resolves`);
			if (typeof obj?.then !== "function") throw new TypeError(`You must provide a Promise to expect() when using .resolves, not '${typeof obj}'.`);
			const proxy = new Proxy(this, { get: (target, key, receiver) => {
				const result = Reflect.get(target, key, receiver);
				if (typeof result !== "function") return result instanceof chai.Assertion ? proxy : result;
				return (...args) => {
					utils.flag(this, "_name", key);
					const promise = Promise.resolve(obj).then((value) => {
						utils.flag(this, "object", value);
						return result.call(this, ...args);
					}, (err) => {
						const _error = new AssertionError(`promise rejected "${utils.inspect(err)}" instead of resolving`, { showDiff: false });
						_error.cause = err;
						throw _error;
					}).catch((err) => {
						if (isError(err) && error.stack) err.stack = error.stack.replace(error.message, err.message);
						throw err;
					});
					return recordAsyncExpect(test, promise, createAssertionMessage(utils, this, !!args.length), error, utils.flag(this, "soft"));
				};
			} });
			return proxy;
		});
		utils.addProperty(chai.Assertion.prototype, "rejects", function __VITEST_REJECTS__() {
			const error = /* @__PURE__ */ new Error("rejects");
			utils.flag(this, "promise", "rejects");
			utils.flag(this, "error", error);
			const test = utils.flag(this, "vitest-test");
			const obj = utils.flag(this, "object");
			const wrapper = typeof obj === "function" ? obj() : obj;
			if (utils.flag(this, "poll")) throw new SyntaxError(`expect.poll() is not supported in combination with .rejects`);
			if (typeof wrapper?.then !== "function") throw new TypeError(`You must provide a Promise to expect() when using .rejects, not '${typeof wrapper}'.`);
			const proxy = new Proxy(this, { get: (target, key, receiver) => {
				const result = Reflect.get(target, key, receiver);
				if (typeof result !== "function") return result instanceof chai.Assertion ? proxy : result;
				return (...args) => {
					utils.flag(this, "_name", key);
					const promise = Promise.resolve(wrapper).then((value) => {
						throw new AssertionError(`promise resolved "${utils.inspect(value)}" instead of rejecting`, {
							showDiff: true,
							expected: /* @__PURE__ */ new Error("rejected promise"),
							actual: value
						});
					}, (err) => {
						utils.flag(this, "object", err);
						return result.call(this, ...args);
					}).catch((err) => {
						if (isError(err) && error.stack) err.stack = error.stack.replace(error.message, err.message);
						throw err;
					});
					return recordAsyncExpect(test, promise, createAssertionMessage(utils, this, !!args.length), error, utils.flag(this, "soft"));
				};
			} });
			return proxy;
		});
	};
	JestExtendError = class extends Error {
		actual;
		expected;
		__vitest_error_context__;
		constructor(message, actual, expected, __vitest_error_context__) {
			super(message);
			this.actual = actual;
			this.expected = expected;
			this.__vitest_error_context__ = __vitest_error_context__;
		}
	};
	JestExtend = (chai, utils) => {
		utils.addMethod(chai.expect, "extend", (expect, expects) => {
			use(JestExtendPlugin(chai, expect, expects));
		});
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/isElementType.js
function isElementType(element, tag, props) {
	if (element.namespaceURI && element.namespaceURI !== "http://www.w3.org/1999/xhtml") return false;
	tag = Array.isArray(tag) ? tag : [tag];
	if (!tag.includes(element.tagName.toLowerCase())) return false;
	if (props) return Object.entries(props).every(([k, v]) => element[k] === v);
	return true;
}
var init_isElementType = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/getWindow.js
function getWindow(node) {
	var _node_ownerDocument;
	if (isDocument$1(node) && node.defaultView) return node.defaultView;
	else if ((_node_ownerDocument = node.ownerDocument) === null || _node_ownerDocument === void 0 ? void 0 : _node_ownerDocument.defaultView) return node.ownerDocument.defaultView;
	throw new Error(`Could not determine window of node. Node was ${describe(node)}`);
}
function isDocument$1(node) {
	return node.nodeType === 9;
}
function describe(val) {
	return typeof val === "function" ? `function ${val.name}` : val === null ? "null" : String(val);
}
var init_getWindow = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/dataTransfer/Blob.js
function readBlobText(blob, FileReader) {
	return new Promise((res, rej) => {
		const fr = new FileReader();
		fr.onerror = rej;
		fr.onabort = rej;
		fr.onload = () => {
			res(String(fr.result));
		};
		fr.readAsText(blob);
	});
}
var init_Blob = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/dataTransfer/FileList.js
function createFileList(window, files) {
	const list = {
		...files,
		length: files.length,
		item: (index) => list[index],
		[Symbol.iterator]: function* nextFile() {
			for (let i = 0; i < list.length; i++) yield list[i];
		}
	};
	list.constructor = window.FileList;
	/* istanbul ignore else */ if (window.FileList) Object.setPrototypeOf(list, window.FileList.prototype);
	Object.freeze(list);
	return list;
}
var init_FileList = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/dataTransfer/DataTransfer.js
function _define_property$8(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function toAsciiLowercase(value) {
	return value.replace(/[A-Z]/g, (char) => char.toLowerCase());
}
function normalizeFormat(format) {
	const type = toAsciiLowercase(format);
	return type === "text" ? "text/plain" : type === "url" ? "text/uri-list" : type;
}
function getTypeMatcher(type, exact) {
	const [group, sub] = type.split("/");
	const isGroup = !sub || sub === "*";
	return (item) => {
		return exact ? item.type === (isGroup ? group : type) : isGroup ? item.type.startsWith(`${group}/`) : item.type === group;
	};
}
function createDataTransferStub(window) {
	return new class DataTransferStub {
		getData(format) {
			var _this_items_find;
			const type = normalizeFormat(format);
			const match = (_this_items_find = this.items.find(getTypeMatcher(type, true))) !== null && _this_items_find !== void 0 ? _this_items_find : this.items.find(getTypeMatcher(type, false));
			let text = "";
			match === null || match === void 0 || match.getAsString((t) => {
				text = t;
			});
			return text;
		}
		setData(format, data) {
			const type = normalizeFormat(format);
			const matchIndex = this.items.findIndex(getTypeMatcher(type, true));
			const item = new DataTransferItemStub(data, type);
			if (matchIndex >= 0) this.items.splice(matchIndex, 1, item);
			else this.items.push(item);
		}
		clearData(format) {
			if (format) {
				const type = normalizeFormat(format);
				const matchIndex = this.items.findIndex(getTypeMatcher(type, true));
				if (matchIndex >= 0) this.items.remove(matchIndex);
			} else this.items.clear();
		}
		get types() {
			const t = [];
			if (this.files.length) t.push("Files");
			this.items.forEach((i) => t.push(i.type));
			Object.freeze(t);
			return t;
		}
		/* istanbul ignore next */ setDragImage() {}
		constructor() {
			_define_property$8(this, "dropEffect", "none");
			_define_property$8(this, "effectAllowed", "uninitialized");
			_define_property$8(this, "items", new DataTransferItemListStub());
			_define_property$8(this, "files", createFileList(window, []));
		}
	}();
}
function createDataTransfer(window, files = []) {
	const dt = typeof window.DataTransfer === "undefined" ? createDataTransferStub(window) : 	/* istanbul ignore next */ new window.DataTransfer();
	Object.defineProperty(dt, "files", { get: () => createFileList(window, files) });
	return dt;
}
async function getBlobFromDataTransferItem(window, item) {
	if (item.kind === "file") return item.getAsFile();
	return new window.Blob([await new Promise((r) => item.getAsString(r))], { type: item.type });
}
var DataTransferItemStub, DataTransferItemListStub;
var init_DataTransfer = __esmMin((() => {
	init_FileList();
	DataTransferItemStub = class {
		getAsFile() {
			return this.file;
		}
		getAsString(callback) {
			if (typeof this.data === "string") callback(this.data);
		}
		/* istanbul ignore next */ webkitGetAsEntry() {
			throw new Error("not implemented");
		}
		constructor(dataOrFile, type) {
			_define_property$8(this, "kind", void 0);
			_define_property$8(this, "type", void 0);
			_define_property$8(this, "file", null);
			_define_property$8(this, "data", void 0);
			if (typeof dataOrFile === "string") {
				this.kind = "string";
				this.type = String(type);
				this.data = dataOrFile;
			} else {
				this.kind = "file";
				this.type = dataOrFile.type;
				this.file = dataOrFile;
			}
		}
	};
	DataTransferItemListStub = class extends Array {
		add(...args) {
			const item = typeof args[0] === "string" ? new DataTransferItemStub(args[0], toAsciiLowercase(args[1])) : new DataTransferItemStub(args[0]);
			this.push(item);
			return item;
		}
		clear() {
			this.splice(0, this.length);
		}
		remove(index) {
			this.splice(index, 1);
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/dataTransfer/Clipboard.js
function _define_property$7(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function createClipboardItem(window, ...blobs) {
	const dataMap = Object.fromEntries(blobs.map((b) => [typeof b === "string" ? "text/plain" : b.type, Promise.resolve(b)]));
	/* istanbul ignore if */ if (typeof window.ClipboardItem !== "undefined") return new window.ClipboardItem(dataMap);
	return new class ClipboardItem {
		get types() {
			return Array.from(Object.keys(this.data));
		}
		async getType(type) {
			const value = await this.data[type];
			if (!value) throw new Error(`${type} is not one of the available MIME types on this item.`);
			return value instanceof window.Blob ? value : new window.Blob([value], { type });
		}
		constructor(d) {
			_define_property$7(this, "data", void 0);
			this.data = d;
		}
	}(dataMap);
}
function createClipboardStub(window, control) {
	return Object.assign(new class Clipboard extends window.EventTarget {
		async read() {
			return Array.from(this.items);
		}
		async readText() {
			let text = "";
			for (const item of this.items) {
				const type = item.types.includes("text/plain") ? "text/plain" : item.types.find((t) => t.startsWith("text/"));
				if (type) text += await item.getType(type).then((b) => readBlobText(b, window.FileReader));
			}
			return text;
		}
		async write(data) {
			this.items = data;
		}
		async writeText(text) {
			this.items = [createClipboardItem(window, text)];
		}
		constructor(...args) {
			super(...args), _define_property$7(this, "items", []);
		}
	}(), { [ClipboardStubControl]: control });
}
function isClipboardStub(clipboard) {
	return !!(clipboard === null || clipboard === void 0 ? void 0 : clipboard[ClipboardStubControl]);
}
function attachClipboardStubToView(window) {
	if (isClipboardStub(window.navigator.clipboard)) return window.navigator.clipboard[ClipboardStubControl];
	const realClipboard = Object.getOwnPropertyDescriptor(window.navigator, "clipboard");
	let stub;
	const control = {
		resetClipboardStub: () => {
			stub = createClipboardStub(window, control);
		},
		detachClipboardStub: () => {
			/* istanbul ignore if */ if (realClipboard) Object.defineProperty(window.navigator, "clipboard", realClipboard);
			else Object.defineProperty(window.navigator, "clipboard", {
				value: void 0,
				configurable: true
			});
		}
	};
	stub = createClipboardStub(window, control);
	Object.defineProperty(window.navigator, "clipboard", {
		get: () => stub,
		configurable: true
	});
	return stub[ClipboardStubControl];
}
function resetClipboardStubOnView(window) {
	if (isClipboardStub(window.navigator.clipboard)) window.navigator.clipboard[ClipboardStubControl].resetClipboardStub();
}
function detachClipboardStubFromView(window) {
	if (isClipboardStub(window.navigator.clipboard)) window.navigator.clipboard[ClipboardStubControl].detachClipboardStub();
}
async function readDataTransferFromClipboard(document) {
	const window = document.defaultView;
	const clipboard = window === null || window === void 0 ? void 0 : window.navigator.clipboard;
	const items = clipboard && await clipboard.read();
	if (!items) throw new Error("The Clipboard API is unavailable.");
	const dt = createDataTransfer(window);
	for (const item of items) for (const type of item.types) dt.setData(type, await item.getType(type).then((b) => readBlobText(b, window.FileReader)));
	return dt;
}
async function writeDataTransferToClipboard(document, clipboardData) {
	const window = getWindow(document);
	const clipboard = window.navigator.clipboard;
	const items = [];
	for (let i = 0; i < clipboardData.items.length; i++) {
		const dtItem = clipboardData.items[i];
		const blob = await getBlobFromDataTransferItem(window, dtItem);
		items.push(createClipboardItem(window, blob));
	}
	if (!(clipboard && await clipboard.write(items).then(
		() => true,
		/* istanbul ignore next */
		() => false
	))) throw new Error("The Clipboard API is unavailable.");
}
var ClipboardStubControl, g$1;
var init_Clipboard = __esmMin((() => {
	init_getWindow();
	init_Blob();
	init_DataTransfer();
	ClipboardStubControl = Symbol("Manage ClipboardSub");
	g$1 = globalThis;
	/* istanbul ignore else */ if (typeof g$1.afterEach === "function") g$1.afterEach(() => {
		if (typeof globalThis.window !== "undefined") resetClipboardStubOnView(globalThis.window);
	});
	/* istanbul ignore else */ if (typeof g$1.afterAll === "function") g$1.afterAll(() => {
		if (typeof globalThis.window !== "undefined") detachClipboardStubFromView(globalThis.window);
	});
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/focus/selector.js
var FOCUSABLE_SELECTOR;
var init_selector = __esmMin((() => {
	FOCUSABLE_SELECTOR = [
		"input:not([type=hidden]):not([disabled])",
		"button:not([disabled])",
		"select:not([disabled])",
		"textarea:not([disabled])",
		"[contenteditable=\"\"]",
		"[contenteditable=\"true\"]",
		"a[href]",
		"[tabindex]:not([disabled])",
		"details > summary"
	].join(", ");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/focus/isFocusable.js
function isFocusable(element) {
	return element.matches(FOCUSABLE_SELECTOR);
}
var init_isFocusable = __esmMin((() => {
	init_selector();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/cloneEvent.js
function cloneEvent(event) {
	return new event.constructor(event.type, event);
}
var init_cloneEvent = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/isDisabled.js
function isDisabled(element) {
	for (let el = element; el; el = el.parentElement) if (isElementType(el, [
		"button",
		"input",
		"select",
		"textarea",
		"optgroup",
		"option"
	])) {
		if (el.hasAttribute("disabled")) return true;
	} else if (isElementType(el, "fieldset")) {
		var _el_querySelector;
		if (el.hasAttribute("disabled") && !((_el_querySelector = el.querySelector(":scope > legend")) === null || _el_querySelector === void 0 ? void 0 : _el_querySelector.contains(element))) return true;
	} else if (el.tagName.includes("-")) {
		if (el.constructor.formAssociated && el.hasAttribute("disabled")) return true;
	}
	return false;
}
var init_isDisabled = __esmMin((() => {
	init_isElementType();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/focus/getActiveElement.js
function getActiveElement(document) {
	const activeElement = document.activeElement;
	if (activeElement === null || activeElement === void 0 ? void 0 : activeElement.shadowRoot) {
		const activeElementInShadowTree = getActiveElement(activeElement.shadowRoot);
		if (activeElementInShadowTree) return activeElementInShadowTree;
	} else if (activeElement && isElementType(activeElement, "iframe")) {
		const contentDocument = activeElement.contentDocument;
		if (contentDocument) return getActiveElement(contentDocument);
	}
	if (isDisabled(activeElement)) return document.ownerDocument ? document.ownerDocument.body : document.body;
	return activeElement;
}
function getActiveElementOrBody(document) {
	var _getActiveElement;
	return (_getActiveElement = getActiveElement(document)) !== null && _getActiveElement !== void 0 ? _getActiveElement : 	/* istanbul ignore next */ document.body;
}
var init_getActiveElement = __esmMin((() => {
	init_isDisabled();
	init_isElementType();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/findClosest.js
function findClosest(element, callback) {
	let el = element;
	do {
		if (callback(el)) return el;
		el = el.parentElement;
	} while (el && el !== element.ownerDocument.body);
}
var init_findClosest = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/edit/isContentEditable.js
function isContentEditable(element) {
	return element.hasAttribute("contenteditable") && (element.getAttribute("contenteditable") == "true" || element.getAttribute("contenteditable") == "");
}
/**
* If a node is a contenteditable or inside one, return that element.
*/ function getContentEditable(node) {
	const element = getElement$1(node);
	return element && (element.closest("[contenteditable=\"\"]") || element.closest("[contenteditable=\"true\"]"));
}
function getElement$1(node) {
	return node.nodeType === 1 ? node : node.parentElement;
}
var init_isContentEditable = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/click/isClickableInput.js
function isClickableInput(element) {
	return isElementType(element, "button") || isElementType(element, "input") && element.type in clickableInputTypes;
}
var clickableInputTypes;
var init_isClickableInput = __esmMin((() => {
	init_isElementType();
	clickableInputTypes = /*#__PURE__*/ function(clickableInputTypes) {
		clickableInputTypes["button"] = "button";
		clickableInputTypes["color"] = "color";
		clickableInputTypes["file"] = "file";
		clickableInputTypes["image"] = "image";
		clickableInputTypes["reset"] = "reset";
		clickableInputTypes["submit"] = "submit";
		clickableInputTypes["checkbox"] = "checkbox";
		clickableInputTypes["radio"] = "radio";
		return clickableInputTypes;
	}(clickableInputTypes || {});
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/edit/isEditable.js
function isEditable(element) {
	return isEditableInputOrTextArea(element) && !element.readOnly || isContentEditable(element);
}
function isEditableInputOrTextArea(element) {
	return isElementType(element, "textarea") || isElementType(element, "input") && element.type in editableInputTypes;
}
var editableInputTypes;
var init_isEditable = __esmMin((() => {
	init_isElementType();
	init_isContentEditable();
	editableInputTypes = /*#__PURE__*/ function(editableInputTypes) {
		editableInputTypes["text"] = "text";
		editableInputTypes["date"] = "date";
		editableInputTypes["datetime-local"] = "datetime-local";
		editableInputTypes["email"] = "email";
		editableInputTypes["month"] = "month";
		editableInputTypes["number"] = "number";
		editableInputTypes["password"] = "password";
		editableInputTypes["search"] = "search";
		editableInputTypes["tel"] = "tel";
		editableInputTypes["time"] = "time";
		editableInputTypes["url"] = "url";
		editableInputTypes["week"] = "week";
		return editableInputTypes;
	}(editableInputTypes || {});
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/focus/selection.js
/**
* Determine if the element has its own selection implementation
* and does not interact with the Document Selection API.
*/ function hasOwnSelection(node) {
	return isElement$1(node) && isEditableInputOrTextArea(node);
}
function hasNoSelection(node) {
	return isElement$1(node) && isClickableInput(node);
}
function isElement$1(node) {
	return node.nodeType === 1;
}
var init_selection = __esmMin((() => {
	init_isClickableInput();
	init_isEditable();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/updateSelectionOnFocus.js
/**
* Reset the Document Selection when moving focus into an element
* with own selection implementation.
*/ function updateSelectionOnFocus(element) {
	const selection = element.ownerDocument.getSelection();
	/* istanbul ignore if */ if (!(selection === null || selection === void 0 ? void 0 : selection.focusNode)) return;
	if (hasOwnSelection(element)) {
		const contenteditable = getContentEditable(selection.focusNode);
		if (contenteditable) {
			if (!selection.isCollapsed) {
				var _contenteditable_firstChild;
				const focusNode = ((_contenteditable_firstChild = contenteditable.firstChild) === null || _contenteditable_firstChild === void 0 ? void 0 : _contenteditable_firstChild.nodeType) === 3 ? contenteditable.firstChild : contenteditable;
				selection.setBaseAndExtent(focusNode, 0, focusNode, 0);
			}
		} else selection.setBaseAndExtent(element, 0, element, 0);
	}
}
var init_updateSelectionOnFocus = __esmMin((() => {
	init_Clipboard();
	init_isContentEditable();
	init_selection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/wrapEvent.js
function wrapEvent(cb, _element) {
	return getConfig().eventWrapper(cb);
}
var init_wrapEvent = __esmMin((() => {
	init_dom_esm();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/focus.js
/**
* Focus closest focusable element.
*/ function focusElement(element) {
	const target = findClosest(element, isFocusable);
	const activeElement = getActiveElement(element.ownerDocument);
	if ((target !== null && target !== void 0 ? target : element.ownerDocument.body) === activeElement) return;
	else if (target) wrapEvent(() => target.focus());
	else wrapEvent(() => activeElement === null || activeElement === void 0 ? void 0 : activeElement.blur());
	updateSelectionOnFocus(target !== null && target !== void 0 ? target : element.ownerDocument.body);
}
function blurElement(element) {
	if (!isFocusable(element)) return;
	if (!(getActiveElement(element.ownerDocument) === element)) return;
	wrapEvent(() => element.blur());
}
var init_focus = __esmMin((() => {
	init_Clipboard();
	init_getActiveElement();
	init_isFocusable();
	init_findClosest();
	init_updateSelectionOnFocus();
	init_wrapEvent();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/registry.js
var behavior;
var init_registry = __esmMin((() => {
	behavior = {};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/click.js
var init_click$1 = __esmMin((() => {
	init_isElementType();
	init_Clipboard();
	init_getWindow();
	init_isFocusable();
	init_cloneEvent();
	init_focus();
	init_registry();
	behavior.click = (event, target, instance) => {
		const context = target.closest("button,input,label,select,textarea");
		const control = context && isElementType(context, "label") && context.control;
		if (control && control !== target) return () => {
			if (isFocusable(control)) {
				focusElement(control);
				instance.dispatchEvent(control, cloneEvent(event));
			}
		};
		else if (isElementType(target, "input", { type: "file" })) return () => {
			blurElement(target);
			target.dispatchEvent(new (getWindow(target)).Event("fileDialog"));
			focusElement(target);
		};
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/UI.js
function isUIValue(value) {
	return typeof value === "object" && UIValue in value;
}
function isUISelectionStart(start) {
	return !!start && typeof start === "object" && UISelection in start;
}
function setUIValue(element, value) {
	if (element[InitialValue] === void 0) element[InitialValue] = element.value;
	element[UIValue] = value;
	element.value = Object.assign(new String(value), { [UIValue]: true });
}
function getUIValue(element) {
	return element[UIValue] === void 0 ? element.value : String(element[UIValue]);
}
/** Flag the IDL value as clean. This does not change the value. */ function setUIValueClean(element) {
	element[UIValue] = void 0;
}
function clearInitialValue(element) {
	element[InitialValue] = void 0;
}
function getInitialValue(element) {
	return element[InitialValue];
}
function setUISelectionRaw(element, selection) {
	element[UISelection] = selection;
}
function setUISelection(element, { focusOffset: focusOffsetParam, anchorOffset: anchorOffsetParam = focusOffsetParam }, mode = "replace") {
	const valueLength = getUIValue(element).length;
	const sanitizeOffset = (o) => Math.max(0, Math.min(valueLength, o));
	const anchorOffset = mode === "replace" || element[UISelection] === void 0 ? sanitizeOffset(anchorOffsetParam) : element[UISelection].anchorOffset;
	const focusOffset = sanitizeOffset(focusOffsetParam);
	const startOffset = Math.min(anchorOffset, focusOffset);
	const endOffset = Math.max(anchorOffset, focusOffset);
	element[UISelection] = {
		anchorOffset,
		focusOffset
	};
	if (element.selectionStart === startOffset && element.selectionEnd === endOffset) return;
	const startObj = Object.assign(new Number(startOffset), { [UISelection]: true });
	try {
		element.setSelectionRange(startObj, endOffset);
	} catch {}
}
function getUISelection(element) {
	var _element_UISelection, _element_selectionStart, _element_selectionEnd;
	const sel = (_element_UISelection = element[UISelection]) !== null && _element_UISelection !== void 0 ? _element_UISelection : {
		anchorOffset: (_element_selectionStart = element.selectionStart) !== null && _element_selectionStart !== void 0 ? _element_selectionStart : 0,
		focusOffset: (_element_selectionEnd = element.selectionEnd) !== null && _element_selectionEnd !== void 0 ? _element_selectionEnd : 0
	};
	return {
		...sel,
		startOffset: Math.min(sel.anchorOffset, sel.focusOffset),
		endOffset: Math.max(sel.anchorOffset, sel.focusOffset)
	};
}
function hasUISelection(element) {
	return !!element[UISelection];
}
/** Flag the IDL selection as clean. This does not change the selection. */ function setUISelectionClean(element) {
	element[UISelection] = void 0;
}
var UIValue, UISelection, InitialValue;
var init_UI = __esmMin((() => {
	UIValue = Symbol("Displayed value in UI");
	UISelection = Symbol("Displayed selection in UI");
	InitialValue = Symbol("Initial value to compare on blur");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/edit/timeValue.js
function buildTimeValue(value) {
	const onlyDigitsValue = value.replace(/\D/g, "");
	if (onlyDigitsValue.length < 2) return value;
	const firstDigit = parseInt$1(onlyDigitsValue[0], 10);
	const secondDigit = parseInt$1(onlyDigitsValue[1], 10);
	if (firstDigit >= 3 || firstDigit === 2 && secondDigit >= 4) {
		let index;
		if (firstDigit >= 3) index = 1;
		else index = 2;
		return build(onlyDigitsValue, index);
	}
	if (value.length === 2) return value;
	return build(onlyDigitsValue, 2);
}
function build(onlyDigitsValue, index) {
	const hours = onlyDigitsValue.slice(0, index);
	const validHours = Math.min(parseInt$1(hours, 10), 23);
	const minuteCharacters = onlyDigitsValue.slice(index);
	const parsedMinutes = parseInt$1(minuteCharacters, 10);
	const validMinutes = Math.min(parsedMinutes, 59);
	return `${validHours.toString().padStart(2, "0")}:${validMinutes.toString().padStart(2, "0")}`;
}
function isValidDateOrTimeValue(element, value) {
	const clone = element.cloneNode();
	clone.value = value;
	return clone.value === value;
}
var parseInt$1;
var init_timeValue = __esmMin((() => {
	parseInt$1 = globalThis.parseInt;
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/edit/maxLength.js
function getMaxLength(element) {
	var _element_getAttribute;
	const attr = (_element_getAttribute = element.getAttribute("maxlength")) !== null && _element_getAttribute !== void 0 ? _element_getAttribute : "";
	return /^\d+$/.test(attr) && Number(attr) >= 0 ? Number(attr) : void 0;
}
function supportsMaxLength(element) {
	return isElementType(element, "textarea") || isElementType(element, "input") && element.type in maxLengthSupportedTypes;
}
var maxLengthSupportedTypes;
var init_maxLength = __esmMin((() => {
	init_isElementType();
	maxLengthSupportedTypes = /*#__PURE__*/ function(maxLengthSupportedTypes) {
		maxLengthSupportedTypes["email"] = "email";
		maxLengthSupportedTypes["password"] = "password";
		maxLengthSupportedTypes["search"] = "search";
		maxLengthSupportedTypes["telephone"] = "telephone";
		maxLengthSupportedTypes["text"] = "text";
		maxLengthSupportedTypes["url"] = "url";
		return maxLengthSupportedTypes;
	}(maxLengthSupportedTypes || {});
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/focus/cursor.js
function getNextCursorPosition(node, offset, direction, inputType) {
	if (isTextNode(node) && offset + direction >= 0 && offset + direction <= node.nodeValue.length) return {
		node,
		offset: offset + direction
	};
	const nextNode = getNextCharacterContentNode(node, offset, direction);
	if (nextNode) if (isTextNode(nextNode)) return {
		node: nextNode,
		offset: direction > 0 ? Math.min(1, nextNode.nodeValue.length) : Math.max(nextNode.nodeValue.length - 1, 0)
	};
	else if (isElementType(nextNode, "br")) {
		const nextPlusOne = getNextCharacterContentNode(nextNode, void 0, direction);
		if (!nextPlusOne) {
			if (direction < 0 && inputType === "deleteContentBackward") return {
				node: nextNode.parentNode,
				offset: getOffset(nextNode)
			};
			return;
		} else if (isTextNode(nextPlusOne)) return {
			node: nextPlusOne,
			offset: direction > 0 ? 0 : nextPlusOne.nodeValue.length
		};
		else if (direction < 0 && isElementType(nextPlusOne, "br")) return {
			node: nextNode.parentNode,
			offset: getOffset(nextNode)
		};
		else return {
			node: nextPlusOne.parentNode,
			offset: getOffset(nextPlusOne) + (direction > 0 ? 0 : 1)
		};
	} else return {
		node: nextNode.parentNode,
		offset: getOffset(nextNode) + (direction > 0 ? 1 : 0)
	};
}
function getNextCharacterContentNode(node, offset, direction) {
	const nextOffset = Number(offset) + (direction < 0 ? -1 : 0);
	if (offset !== void 0 && isElement(node) && nextOffset >= 0 && nextOffset < node.children.length) node = node.children[nextOffset];
	return walkNodes(node, direction === 1 ? "next" : "previous", isTreatedAsCharacterContent);
}
function isTreatedAsCharacterContent(node) {
	if (isTextNode(node)) return true;
	if (isElement(node)) {
		if (isElementType(node, ["input", "textarea"])) return node.type !== "hidden";
		else if (isElementType(node, "br")) return true;
	}
	return false;
}
function getOffset(node) {
	let i = 0;
	while (node.previousSibling) {
		i++;
		node = node.previousSibling;
	}
	return i;
}
function isElement(node) {
	return node.nodeType === 1;
}
function isTextNode(node) {
	return node.nodeType === 3;
}
function walkNodes(node, direction, callback) {
	for (;;) {
		var _node_ownerDocument;
		const sibling = node[`${direction}Sibling`];
		if (sibling) {
			node = getDescendant(sibling, direction === "next" ? "first" : "last");
			if (callback(node)) return node;
		} else if (node.parentNode && (!isElement(node.parentNode) || !isContentEditable(node.parentNode) && node.parentNode !== ((_node_ownerDocument = node.ownerDocument) === null || _node_ownerDocument === void 0 ? void 0 : _node_ownerDocument.body))) node = node.parentNode;
		else break;
	}
}
function getDescendant(node, direction) {
	while (node.hasChildNodes()) node = node[`${direction}Child`];
	return node;
}
var init_cursor = __esmMin((() => {
	init_isContentEditable();
	init_isElementType();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/trackValue.js
function isReact17Element(element) {
	return Object.getOwnPropertyNames(element).some((k) => k.startsWith("__react")) && getWindow(element).REACT_VERSION === 17;
}
function startTrackValue(element) {
	if (!isReact17Element(element)) return;
	element[TrackChanges] = {
		previousValue: String(element.value),
		tracked: []
	};
}
function trackOrSetValue(element, v) {
	var _element_TrackChanges_tracked, _element_TrackChanges;
	(_element_TrackChanges = element[TrackChanges]) === null || _element_TrackChanges === void 0 || (_element_TrackChanges_tracked = _element_TrackChanges.tracked) == null || _element_TrackChanges_tracked.push(v);
	if (!element[TrackChanges]) {
		setUIValueClean(element);
		setUISelection(element, { focusOffset: v.length });
	}
}
function commitValueAfterInput(element, cursorOffset) {
	var _changes_tracked;
	const changes = element[TrackChanges];
	element[TrackChanges] = void 0;
	if (!(changes === null || changes === void 0 ? void 0 : (_changes_tracked = changes.tracked) === null || _changes_tracked === void 0 ? void 0 : _changes_tracked.length)) return;
	const isJustReactStateUpdate = changes.tracked.length === 2 && changes.tracked[0] === changes.previousValue && changes.tracked[1] === element.value;
	if (!isJustReactStateUpdate) setUIValueClean(element);
	if (hasUISelection(element)) setUISelection(element, { focusOffset: isJustReactStateUpdate ? cursorOffset : element.value.length });
}
var TrackChanges;
var init_trackValue = __esmMin((() => {
	init_Clipboard();
	init_getWindow();
	init_UI();
	TrackChanges = Symbol("Track programmatic changes for React workaround");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/getTargetTypeAndSelection.js
/**
* Determine which selection logic and selection ranges to consider.
*/ function getTargetTypeAndSelection(node) {
	const element = getElement(node);
	if (element && hasOwnSelection(element)) return {
		type: "input",
		selection: getUISelection(element)
	};
	const selection = element === null || element === void 0 ? void 0 : element.ownerDocument.getSelection();
	return {
		type: getContentEditable(node) && (selection === null || selection === void 0 ? void 0 : selection.anchorNode) && getContentEditable(selection.anchorNode) ? "contenteditable" : "default",
		selection
	};
}
function getElement(node) {
	return node.nodeType === 1 ? node : node.parentElement;
}
var init_getTargetTypeAndSelection = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_isContentEditable();
	init_selection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/getInputRange.js
/**
* Get the range that would be overwritten by input.
*/ function getInputRange(focusNode) {
	const typeAndSelection = getTargetTypeAndSelection(focusNode);
	if (typeAndSelection.type === "input") return typeAndSelection.selection;
	else if (typeAndSelection.type === "contenteditable") {
		var _typeAndSelection_selection;
		return (_typeAndSelection_selection = typeAndSelection.selection) === null || _typeAndSelection_selection === void 0 ? void 0 : _typeAndSelection_selection.getRangeAt(0);
	}
}
var init_getInputRange = __esmMin((() => {
	init_getTargetTypeAndSelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/setSelection.js
/**
* Set the selection
*/ function setSelection({ focusNode, focusOffset, anchorNode = focusNode, anchorOffset = focusOffset }) {
	var _anchorNode_ownerDocument_getSelection, _anchorNode_ownerDocument;
	if (getTargetTypeAndSelection(focusNode).type === "input") return setUISelection(focusNode, {
		anchorOffset,
		focusOffset
	});
	(_anchorNode_ownerDocument = anchorNode.ownerDocument) === null || _anchorNode_ownerDocument === void 0 || (_anchorNode_ownerDocument_getSelection = _anchorNode_ownerDocument.getSelection()) == null || _anchorNode_ownerDocument_getSelection.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
}
var init_setSelection = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_getTargetTypeAndSelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/input.js
function isDateOrTime(element) {
	return isElementType(element, "input") && ["date", "time"].includes(element.type);
}
function input(instance, element, data, inputType = "insertText") {
	const inputRange = getInputRange(element);
	/* istanbul ignore if */ if (!inputRange) return;
	if (!isDateOrTime(element)) {
		if (!instance.dispatchUIEvent(element, "beforeinput", {
			inputType,
			data
		})) return;
	}
	if ("startContainer" in inputRange) editContenteditable(instance, element, inputRange, data, inputType);
	else editInputElement(instance, element, inputRange, data, inputType);
}
function editContenteditable(instance, element, inputRange, data, inputType) {
	let del = false;
	if (!inputRange.collapsed) {
		del = true;
		inputRange.deleteContents();
	} else if (["deleteContentBackward", "deleteContentForward"].includes(inputType)) {
		const nextPosition = getNextCursorPosition(inputRange.startContainer, inputRange.startOffset, inputType === "deleteContentBackward" ? -1 : 1, inputType);
		if (nextPosition) {
			del = true;
			const delRange = inputRange.cloneRange();
			if (delRange.comparePoint(nextPosition.node, nextPosition.offset) < 0) delRange.setStart(nextPosition.node, nextPosition.offset);
			else delRange.setEnd(nextPosition.node, nextPosition.offset);
			delRange.deleteContents();
		}
	}
	if (data) if (inputRange.endContainer.nodeType === 3) {
		const offset = inputRange.endOffset;
		inputRange.endContainer.insertData(offset, data);
		inputRange.setStart(inputRange.endContainer, offset + data.length);
		inputRange.setEnd(inputRange.endContainer, offset + data.length);
	} else {
		const text = element.ownerDocument.createTextNode(data);
		inputRange.insertNode(text);
		inputRange.setStart(text, data.length);
		inputRange.setEnd(text, data.length);
	}
	if (del || data) instance.dispatchUIEvent(element, "input", { inputType });
}
function editInputElement(instance, element, inputRange, data, inputType) {
	let dataToInsert = data;
	if (supportsMaxLength(element)) {
		const maxLength = getMaxLength(element);
		if (maxLength !== void 0 && data.length > 0) {
			const selectionLength = inputRange.endOffset - inputRange.startOffset;
			const spaceUntilMaxLength = maxLength - element.value.length + selectionLength;
			if (spaceUntilMaxLength > 0) dataToInsert = data.substring(0, spaceUntilMaxLength);
			else return;
		}
	}
	const { newValue, newOffset, oldValue } = calculateNewValue(dataToInsert, element, inputRange, inputType);
	if (newValue === oldValue && newOffset === inputRange.startOffset && newOffset === inputRange.endOffset) return;
	if (isElementType(element, "input", { type: "number" }) && !isValidNumberInput(newValue)) return;
	setUIValue(element, newValue);
	setSelection({
		focusNode: element,
		anchorOffset: newOffset,
		focusOffset: newOffset
	});
	if (isDateOrTime(element)) {
		if (isValidDateOrTimeValue(element, newValue)) {
			commitInput(instance, element, newOffset, {});
			instance.dispatchUIEvent(element, "change");
			clearInitialValue(element);
		}
	} else commitInput(instance, element, newOffset, {
		data,
		inputType
	});
}
function calculateNewValue(inputData, node, { startOffset, endOffset }, inputType) {
	const value = getUIValue(node);
	const prologEnd = Math.max(0, startOffset === endOffset && inputType === "deleteContentBackward" ? startOffset - 1 : startOffset);
	const prolog = value.substring(0, prologEnd);
	const epilogStart = Math.min(value.length, startOffset === endOffset && inputType === "deleteContentForward" ? startOffset + 1 : endOffset);
	let newValue = `${prolog}${inputData}${value.substring(epilogStart, value.length)}`;
	let newOffset = prologEnd + inputData.length;
	if (isElementType(node, "input", { type: "time" })) {
		const builtValue = buildTimeValue(newValue);
		if (builtValue !== "" && isValidDateOrTimeValue(node, builtValue)) {
			newValue = builtValue;
			newOffset = builtValue.length;
		}
	}
	return {
		oldValue: value,
		newValue,
		newOffset
	};
}
function commitInput(instance, element, newOffset, inputInit) {
	instance.dispatchUIEvent(element, "input", inputInit);
	commitValueAfterInput(element, newOffset);
}
function isValidNumberInput(value) {
	var _value_match, _value_match1;
	const valueParts = value.split("e", 2);
	return !(/[^\d.\-e]/.test(value) || Number((_value_match = value.match(/-/g)) === null || _value_match === void 0 ? void 0 : _value_match.length) > 2 || Number((_value_match1 = value.match(/\./g)) === null || _value_match1 === void 0 ? void 0 : _value_match1.length) > 1 || valueParts[1] && !/^-?\d*$/.test(valueParts[1]));
}
var init_input = __esmMin((() => {
	init_UI();
	init_isElementType();
	init_Clipboard();
	init_timeValue();
	init_maxLength();
	init_cursor();
	init_trackValue();
	init_getInputRange();
	init_setSelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/cut.js
var init_cut$1 = __esmMin((() => {
	init_Clipboard();
	init_isEditable();
	init_input();
	init_registry();
	behavior.cut = (event, target, instance) => {
		return () => {
			if (isEditable(target)) input(instance, target, "", "deleteByCut");
		};
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/getValueOrTextContent.js
function getValueOrTextContent(element) {
	// istanbul ignore if
	if (!element) return null;
	if (isContentEditable(element)) return element.textContent;
	return getUIValue(element);
}
var init_getValueOrTextContent = __esmMin((() => {
	init_Clipboard();
	init_isContentEditable();
	init_UI();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/isVisible.js
function isVisible(element) {
	const window = getWindow(element);
	for (let el = element; el === null || el === void 0 ? void 0 : el.ownerDocument; el = el.parentElement) {
		const { display, visibility } = window.getComputedStyle(el);
		if (display === "none") return false;
		if (visibility === "hidden") return false;
	}
	return true;
}
var init_isVisible = __esmMin((() => {
	init_getWindow();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/focus/getTabDestination.js
function getTabDestination(activeElement, shift) {
	const document = activeElement.ownerDocument;
	const focusableElements = document.querySelectorAll(FOCUSABLE_SELECTOR);
	const enabledElements = Array.from(focusableElements).filter((el) => el === activeElement || !(Number(el.getAttribute("tabindex")) < 0 || isDisabled(el)));
	if (Number(activeElement.getAttribute("tabindex")) >= 0) enabledElements.sort((a, b) => {
		const i = Number(a.getAttribute("tabindex"));
		const j = Number(b.getAttribute("tabindex"));
		if (i === j) return 0;
		else if (i === 0) return 1;
		else if (j === 0) return -1;
		return i - j;
	});
	const checkedRadio = {};
	let prunedElements = [document.body];
	const activeRadioGroup = isElementType(activeElement, "input", { type: "radio" }) ? activeElement.name : void 0;
	enabledElements.forEach((currentElement) => {
		const el = currentElement;
		if (isElementType(el, "input", { type: "radio" }) && el.name) {
			if (el === activeElement) {
				prunedElements.push(el);
				return;
			} else if (el.name === activeRadioGroup) return;
			if (el.checked) {
				prunedElements = prunedElements.filter((e) => !isElementType(e, "input", {
					type: "radio",
					name: el.name
				}));
				prunedElements.push(el);
				checkedRadio[el.name] = el;
				return;
			}
			if (typeof checkedRadio[el.name] !== "undefined") return;
		}
		prunedElements.push(el);
	});
	for (let index = prunedElements.findIndex((el) => el === activeElement);;) {
		index += shift ? -1 : 1;
		if (index === prunedElements.length) index = 0;
		else if (index === -1) index = prunedElements.length - 1;
		if (prunedElements[index] === activeElement || prunedElements[index] === document.body || isVisible(prunedElements[index])) return prunedElements[index];
	}
}
var init_getTabDestination = __esmMin((() => {
	init_isDisabled();
	init_isElementType();
	init_isVisible();
	init_selector();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/moveSelection.js
/**
* Move the selection
*/ function moveSelection(node, direction) {
	if (hasOwnSelection(node)) {
		const selection = getUISelection(node);
		setSelection({
			focusNode: node,
			focusOffset: selection.startOffset === selection.endOffset ? selection.focusOffset + direction : direction < 0 ? selection.startOffset : selection.endOffset
		});
	} else {
		const selection = node.ownerDocument.getSelection();
		if (!(selection === null || selection === void 0 ? void 0 : selection.focusNode)) return;
		if (selection.isCollapsed) {
			const nextPosition = getNextCursorPosition(selection.focusNode, selection.focusOffset, direction);
			if (nextPosition) setSelection({
				focusNode: nextPosition.node,
				focusOffset: nextPosition.offset
			});
		} else selection[direction < 0 ? "collapseToStart" : "collapseToEnd"]();
	}
}
var init_moveSelection = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_cursor();
	init_selection();
	init_setSelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/selectAll.js
/**
* Expand a selection like the browser does when pressing Ctrl+A.
*/ function selectAll(target) {
	var _getContentEditable;
	if (hasOwnSelection(target)) return setSelection({
		focusNode: target,
		anchorOffset: 0,
		focusOffset: getUIValue(target).length
	});
	const focusNode = (_getContentEditable = getContentEditable(target)) !== null && _getContentEditable !== void 0 ? _getContentEditable : target.ownerDocument.body;
	setSelection({
		focusNode,
		anchorOffset: 0,
		focusOffset: focusNode.childNodes.length
	});
}
function isAllSelected(target) {
	var _getContentEditable;
	if (hasOwnSelection(target)) return getUISelection(target).startOffset === 0 && getUISelection(target).endOffset === getUIValue(target).length;
	const focusNode = (_getContentEditable = getContentEditable(target)) !== null && _getContentEditable !== void 0 ? _getContentEditable : target.ownerDocument.body;
	const selection = target.ownerDocument.getSelection();
	return (selection === null || selection === void 0 ? void 0 : selection.anchorNode) === focusNode && selection.focusNode === focusNode && selection.anchorOffset === 0 && selection.focusOffset === focusNode.childNodes.length;
}
var init_selectAll = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_isContentEditable();
	init_selection();
	init_setSelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/setSelectionRange.js
/**
* Backward-compatible selection.
*
* Handles input elements and contenteditable if it only contains a single text node.
*/ function setSelectionRange(element, anchorOffset, focusOffset) {
	var _element_firstChild;
	if (hasOwnSelection(element)) return setSelection({
		focusNode: element,
		anchorOffset,
		focusOffset
	});
	/* istanbul ignore else */ if (isContentEditable(element) && ((_element_firstChild = element.firstChild) === null || _element_firstChild === void 0 ? void 0 : _element_firstChild.nodeType) === 3) return setSelection({
		focusNode: element.firstChild,
		anchorOffset,
		focusOffset
	});
	/* istanbul ignore next */ throw new Error("Not implemented. The result of this interaction is unreliable.");
}
var init_setSelectionRange = __esmMin((() => {
	init_Clipboard();
	init_isContentEditable();
	init_selection();
	init_setSelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/radio.js
function walkRadio(instance, el, direction) {
	const window = getWindow(el);
	const group = Array.from(el.ownerDocument.querySelectorAll(el.name ? `input[type="radio"][name="${window.CSS.escape(el.name)}"]` : `input[type="radio"][name=""], input[type="radio"]:not([name])`));
	for (let i = group.findIndex((e) => e === el) + direction;; i += direction) {
		if (!group[i]) i = direction > 0 ? 0 : group.length - 1;
		if (group[i] === el) return;
		if (isDisabled(group[i])) continue;
		focusElement(group[i]);
		instance.dispatchUIEvent(group[i], "click");
		return;
	}
}
var init_radio = __esmMin((() => {
	init_Clipboard();
	init_isDisabled();
	init_getWindow();
	init_focus();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/keydown.js
var keydownBehavior, combinationBehavior;
var init_keydown = __esmMin((() => {
	init_UI();
	init_getValueOrTextContent();
	init_isElementType();
	init_Clipboard();
	init_isContentEditable();
	init_isEditable();
	init_getActiveElement();
	init_getTabDestination();
	init_selection();
	init_focus();
	init_input();
	init_moveSelection();
	init_selectAll();
	init_setSelectionRange();
	init_radio();
	init_registry();
	behavior.keydown = (event, target, instance) => {
		var _ref;
		var _keydownBehavior_event_key;
		return (_ref = (_keydownBehavior_event_key = keydownBehavior[event.key]) === null || _keydownBehavior_event_key === void 0 ? void 0 : _keydownBehavior_event_key.call(keydownBehavior, event, target, instance)) !== null && _ref !== void 0 ? _ref : combinationBehavior(event, target, instance);
	};
	keydownBehavior = {
		ArrowDown: (event, target, instance) => {
			/* istanbul ignore else */ if (isElementType(target, "input", { type: "radio" })) return () => walkRadio(instance, target, 1);
		},
		ArrowLeft: (event, target, instance) => {
			if (isElementType(target, "input", { type: "radio" })) return () => walkRadio(instance, target, -1);
			return () => moveSelection(target, -1);
		},
		ArrowRight: (event, target, instance) => {
			if (isElementType(target, "input", { type: "radio" })) return () => walkRadio(instance, target, 1);
			return () => moveSelection(target, 1);
		},
		ArrowUp: (event, target, instance) => {
			/* istanbul ignore else */ if (isElementType(target, "input", { type: "radio" })) return () => walkRadio(instance, target, -1);
		},
		Backspace: (event, target, instance) => {
			if (isEditable(target)) return () => {
				input(instance, target, "", "deleteContentBackward");
			};
		},
		Delete: (event, target, instance) => {
			if (isEditable(target)) return () => {
				input(instance, target, "", "deleteContentForward");
			};
		},
		End: (event, target) => {
			if (isElementType(target, ["input", "textarea"]) || isContentEditable(target)) return () => {
				var _ref;
				var _getValueOrTextContent;
				const newPos = (_ref = (_getValueOrTextContent = getValueOrTextContent(target)) === null || _getValueOrTextContent === void 0 ? void 0 : _getValueOrTextContent.length) !== null && _ref !== void 0 ? _ref : 				/* istanbul ignore next */ 0;
				setSelectionRange(target, newPos, newPos);
			};
		},
		Home: (event, target) => {
			if (isElementType(target, ["input", "textarea"]) || isContentEditable(target)) return () => {
				setSelectionRange(target, 0, 0);
			};
		},
		PageDown: (event, target) => {
			if (isElementType(target, ["input"])) return () => {
				const newPos = getUIValue(target).length;
				setSelectionRange(target, newPos, newPos);
			};
		},
		PageUp: (event, target) => {
			if (isElementType(target, ["input"])) return () => {
				setSelectionRange(target, 0, 0);
			};
		},
		Tab: (event, target, instance) => {
			return () => {
				const dest = getTabDestination(getActiveElementOrBody(instance.config.document), instance.system.keyboard.modifiers.Shift);
				focusElement(dest);
				if (hasOwnSelection(dest)) setUISelection(dest, {
					anchorOffset: 0,
					focusOffset: dest.value.length
				});
			};
		}
	};
	combinationBehavior = (event, target, instance) => {
		if (event.code === "KeyA" && instance.system.keyboard.modifiers.Control) return () => selectAll(target);
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/keypress.js
var ClickInputOnEnter, SubmitSingleInputOnEnter;
var init_keypress = __esmMin((() => {
	init_isElementType();
	init_Clipboard();
	init_isContentEditable();
	init_isEditable();
	init_input();
	init_registry();
	behavior.keypress = (event, target, instance) => {
		if (event.key === "Enter") {
			if (isElementType(target, "button") || isElementType(target, "input") && ClickInputOnEnter.includes(target.type) || isElementType(target, "a") && Boolean(target.href)) return () => {
				instance.dispatchUIEvent(target, "click");
			};
			else if (isElementType(target, "input")) {
				const form = target.form;
				const submit = form === null || form === void 0 ? void 0 : form.querySelector("input[type=\"submit\"], button:not([type]), button[type=\"submit\"]");
				if (submit) return () => instance.dispatchUIEvent(submit, "click");
				else if (form && SubmitSingleInputOnEnter.includes(target.type) && form.querySelectorAll("input").length === 1) return () => instance.dispatchUIEvent(form, "submit");
				else return;
			}
		}
		if (isEditable(target)) {
			const inputType = event.key === "Enter" ? isContentEditable(target) && !instance.system.keyboard.modifiers.Shift ? "insertParagraph" : "insertLineBreak" : "insertText";
			const inputData = event.key === "Enter" ? "\n" : event.key;
			return () => input(instance, target, inputData, inputType);
		}
	};
	ClickInputOnEnter = [
		"button",
		"color",
		"file",
		"image",
		"reset",
		"submit"
	];
	SubmitSingleInputOnEnter = [
		"email",
		"month",
		"password",
		"search",
		"tel",
		"text",
		"url",
		"week"
	];
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/keyup.js
var keyupBehavior;
var init_keyup = __esmMin((() => {
	init_isClickableInput();
	init_Clipboard();
	init_registry();
	behavior.keyup = (event, target, instance) => {
		var _keyupBehavior_event_key;
		return (_keyupBehavior_event_key = keyupBehavior[event.key]) === null || _keyupBehavior_event_key === void 0 ? void 0 : _keyupBehavior_event_key.call(keyupBehavior, event, target, instance);
	};
	keyupBehavior = { " ": (event, target, instance) => {
		if (isClickableInput(target)) return () => instance.dispatchUIEvent(target, "click");
	} };
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/behavior/paste.js
var init_paste$1 = __esmMin((() => {
	init_Clipboard();
	init_isEditable();
	init_input();
	init_registry();
	behavior.paste = (event, target, instance) => {
		if (isEditable(target)) return () => {
			var _event_clipboardData;
			const insertData = (_event_clipboardData = event.clipboardData) === null || _event_clipboardData === void 0 ? void 0 : _event_clipboardData.getData("text");
			if (insertData) input(instance, target, insertData, "insertFromPaste");
		};
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/eventMap.js
function getEventClass(type) {
	return eventMap[type].EventType;
}
function isMouseEvent(type) {
	return mouseEvents.includes(getEventClass(type));
}
function isKeyboardEvent(type) {
	return getEventClass(type) === "KeyboardEvent";
}
var eventMap, mouseEvents;
var init_eventMap = __esmMin((() => {
	eventMap = {
		auxclick: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		beforeinput: {
			EventType: "InputEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		blur: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		click: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		contextmenu: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		copy: {
			EventType: "ClipboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		change: {
			EventType: "Event",
			defaultInit: {
				bubbles: true,
				cancelable: false
			}
		},
		cut: {
			EventType: "ClipboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		dblclick: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		focus: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		focusin: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		focusout: {
			EventType: "FocusEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		keydown: {
			EventType: "KeyboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		keypress: {
			EventType: "KeyboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		keyup: {
			EventType: "KeyboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		paste: {
			EventType: "ClipboardEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		input: {
			EventType: "InputEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		mousedown: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseenter: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		mouseleave: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false,
				composed: true
			}
		},
		mousemove: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseout: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseover: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		mouseup: {
			EventType: "MouseEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerover: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerenter: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		pointerdown: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointermove: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerup: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointercancel: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: false,
				composed: true
			}
		},
		pointerout: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: true,
				cancelable: true,
				composed: true
			}
		},
		pointerleave: {
			EventType: "PointerEvent",
			defaultInit: {
				bubbles: false,
				cancelable: false
			}
		},
		submit: {
			EventType: "Event",
			defaultInit: {
				bubbles: true,
				cancelable: true
			}
		}
	};
	mouseEvents = ["MouseEvent", "PointerEvent"];
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/createEvent.js
function createEvent(type, target, init) {
	const window = getWindow(target);
	const { EventType, defaultInit } = eventMap[type];
	const event = new (getEventConstructors(window))[EventType](type, defaultInit);
	var eventInit = {};
	for (var key in init) if (Object.prototype.hasOwnProperty.call(init, key)) eventInit[key] = init[key];
	eventInit.view = window;
	eventInitializer[EventType].forEach(function(f) {
		f(event, eventInit);
	});
	return event;
}
/* istanbul ignore next */ function getEventConstructors(window) {
	var _window_Event, _window_AnimationEvent, _window_ClipboardEvent, _window_PopStateEvent, _window_ProgressEvent, _window_TransitionEvent, _window_UIEvent, _window_CompositionEvent, _window_FocusEvent, _window_InputEvent, _window_KeyboardEvent, _window_MouseEvent, _window_DragEvent, _window_PointerEvent, _window_TouchEvent;
	const Event = (_window_Event = window.Event) !== null && _window_Event !== void 0 ? _window_Event : class Event {};
	const AnimationEvent = (_window_AnimationEvent = window.AnimationEvent) !== null && _window_AnimationEvent !== void 0 ? _window_AnimationEvent : class AnimationEvent extends Event {};
	const ClipboardEvent = (_window_ClipboardEvent = window.ClipboardEvent) !== null && _window_ClipboardEvent !== void 0 ? _window_ClipboardEvent : class ClipboardEvent extends Event {};
	const PopStateEvent = (_window_PopStateEvent = window.PopStateEvent) !== null && _window_PopStateEvent !== void 0 ? _window_PopStateEvent : class PopStateEvent extends Event {};
	const ProgressEvent = (_window_ProgressEvent = window.ProgressEvent) !== null && _window_ProgressEvent !== void 0 ? _window_ProgressEvent : class ProgressEvent extends Event {};
	const TransitionEvent = (_window_TransitionEvent = window.TransitionEvent) !== null && _window_TransitionEvent !== void 0 ? _window_TransitionEvent : class TransitionEvent extends Event {};
	const UIEvent = (_window_UIEvent = window.UIEvent) !== null && _window_UIEvent !== void 0 ? _window_UIEvent : class UIEvent extends Event {};
	const CompositionEvent = (_window_CompositionEvent = window.CompositionEvent) !== null && _window_CompositionEvent !== void 0 ? _window_CompositionEvent : class CompositionEvent extends UIEvent {};
	const FocusEvent = (_window_FocusEvent = window.FocusEvent) !== null && _window_FocusEvent !== void 0 ? _window_FocusEvent : class FocusEvent extends UIEvent {};
	const InputEvent = (_window_InputEvent = window.InputEvent) !== null && _window_InputEvent !== void 0 ? _window_InputEvent : class InputEvent extends UIEvent {};
	const KeyboardEvent = (_window_KeyboardEvent = window.KeyboardEvent) !== null && _window_KeyboardEvent !== void 0 ? _window_KeyboardEvent : class KeyboardEvent extends UIEvent {};
	const MouseEvent = (_window_MouseEvent = window.MouseEvent) !== null && _window_MouseEvent !== void 0 ? _window_MouseEvent : class MouseEvent extends UIEvent {};
	return {
		Event,
		AnimationEvent,
		ClipboardEvent,
		PopStateEvent,
		ProgressEvent,
		TransitionEvent,
		UIEvent,
		CompositionEvent,
		FocusEvent,
		InputEvent,
		KeyboardEvent,
		MouseEvent,
		DragEvent: (_window_DragEvent = window.DragEvent) !== null && _window_DragEvent !== void 0 ? _window_DragEvent : class DragEvent extends MouseEvent {},
		PointerEvent: (_window_PointerEvent = window.PointerEvent) !== null && _window_PointerEvent !== void 0 ? _window_PointerEvent : class PointerEvent extends MouseEvent {},
		TouchEvent: (_window_TouchEvent = window.TouchEvent) !== null && _window_TouchEvent !== void 0 ? _window_TouchEvent : class TouchEvent extends UIEvent {}
	};
}
function assignProps(obj, props) {
	for (const [key, value] of Object.entries(props)) Object.defineProperty(obj, key, { get: () => value !== null && value !== void 0 ? value : null });
}
function sanitizeNumber(n) {
	return Number(n !== null && n !== void 0 ? n : 0);
}
function initClipboardEvent(event, { clipboardData }) {
	assignProps(event, { clipboardData });
}
function initFocusEvent(event, { relatedTarget }) {
	assignProps(event, { relatedTarget });
}
function initInputEvent(event, { data, inputType, isComposing }) {
	assignProps(event, {
		data,
		isComposing: Boolean(isComposing),
		inputType: String(inputType)
	});
}
function initUIEvent(event, { view, detail }) {
	assignProps(event, {
		view,
		detail: sanitizeNumber(detail !== null && detail !== void 0 ? detail : 0)
	});
}
function initUIEventModifiers(event, { altKey, ctrlKey, metaKey, shiftKey, modifierAltGraph, modifierCapsLock, modifierFn, modifierFnLock, modifierNumLock, modifierScrollLock, modifierSymbol, modifierSymbolLock }) {
	assignProps(event, {
		altKey: Boolean(altKey),
		ctrlKey: Boolean(ctrlKey),
		metaKey: Boolean(metaKey),
		shiftKey: Boolean(shiftKey),
		getModifierState(k) {
			return Boolean({
				Alt: altKey,
				AltGraph: modifierAltGraph,
				CapsLock: modifierCapsLock,
				Control: ctrlKey,
				Fn: modifierFn,
				FnLock: modifierFnLock,
				Meta: metaKey,
				NumLock: modifierNumLock,
				ScrollLock: modifierScrollLock,
				Shift: shiftKey,
				Symbol: modifierSymbol,
				SymbolLock: modifierSymbolLock
			}[k]);
		}
	});
}
function initKeyboardEvent(event, { key, code, location, repeat, isComposing, charCode }) {
	assignProps(event, {
		key: String(key),
		code: String(code),
		location: sanitizeNumber(location),
		repeat: Boolean(repeat),
		isComposing: Boolean(isComposing),
		charCode
	});
}
function initMouseEvent(event, { x, y, screenX, screenY, clientX = x, clientY = y, button, buttons, relatedTarget, offsetX, offsetY, pageX, pageY }) {
	assignProps(event, {
		screenX: sanitizeNumber(screenX),
		screenY: sanitizeNumber(screenY),
		clientX: sanitizeNumber(clientX),
		x: sanitizeNumber(clientX),
		clientY: sanitizeNumber(clientY),
		y: sanitizeNumber(clientY),
		button: sanitizeNumber(button),
		buttons: sanitizeNumber(buttons),
		relatedTarget,
		offsetX: sanitizeNumber(offsetX),
		offsetY: sanitizeNumber(offsetY),
		pageX: sanitizeNumber(pageX),
		pageY: sanitizeNumber(pageY)
	});
}
function initPointerEvent(event, { pointerId, width, height, pressure, tangentialPressure, tiltX, tiltY, twist, pointerType, isPrimary, buttons }) {
	assignProps(event, {
		pointerId: sanitizeNumber(pointerId),
		width: sanitizeNumber(width !== null && width !== void 0 ? width : 1),
		height: sanitizeNumber(height !== null && height !== void 0 ? height : 1),
		pressure: sanitizeNumber(pressure !== null && pressure !== void 0 ? pressure : buttons ? .5 : 0),
		tangentialPressure: sanitizeNumber(tangentialPressure),
		tiltX: sanitizeNumber(tiltX),
		tiltY: sanitizeNumber(tiltY),
		twist: sanitizeNumber(twist),
		pointerType: String(pointerType !== null && pointerType !== void 0 ? pointerType : ""),
		isPrimary: Boolean(isPrimary)
	});
}
var eventInitializer;
var init_createEvent = __esmMin((() => {
	init_Clipboard();
	init_getWindow();
	init_eventMap();
	eventInitializer = {
		ClipboardEvent: [initClipboardEvent],
		Event: [],
		FocusEvent: [initUIEvent, initFocusEvent],
		InputEvent: [initUIEvent, initInputEvent],
		MouseEvent: [
			initUIEvent,
			initUIEventModifiers,
			initMouseEvent
		],
		PointerEvent: [
			initUIEvent,
			initUIEventModifiers,
			initMouseEvent,
			initPointerEvent
		],
		KeyboardEvent: [
			initUIEvent,
			initUIEventModifiers,
			initKeyboardEvent
		]
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/dispatchEvent.js
function dispatchUIEvent(target, type, init, preventDefault = false) {
	if (isMouseEvent(type) || isKeyboardEvent(type)) init = {
		...init,
		...this.system.getUIEventModifiers()
	};
	const event = createEvent(type, target, init);
	return dispatchEvent.call(this, target, event, preventDefault);
}
function dispatchEvent(target, event, preventDefault = false) {
	var _behavior_type;
	const type = event.type;
	const behaviorImplementation = preventDefault ? () => {} : (_behavior_type = behavior[type]) === null || _behavior_type === void 0 ? void 0 : _behavior_type.call(behavior, event, target, this);
	if (behaviorImplementation) {
		event.preventDefault();
		let defaultPrevented = false;
		Object.defineProperty(event, "defaultPrevented", { get: () => defaultPrevented });
		Object.defineProperty(event, "preventDefault", { value: () => {
			defaultPrevented = event.cancelable;
		} });
		wrapEvent(() => target.dispatchEvent(event));
		if (!defaultPrevented) behaviorImplementation();
		return !defaultPrevented;
	}
	return wrapEvent(() => target.dispatchEvent(event));
}
function dispatchDOMEvent(target, type, init) {
	const event = createEvent(type, target, init);
	wrapEvent(() => target.dispatchEvent(event));
}
var init_dispatchEvent = __esmMin((() => {
	init_click$1();
	init_cut$1();
	init_keydown();
	init_keypress();
	init_keyup();
	init_paste$1();
	init_registry();
	init_wrapEvent();
	init_eventMap();
	init_createEvent();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/patchFocus.js
function patchFocus(HTMLElement) {
	if (HTMLElement.prototype[patched]) return;
	const { focus, blur } = HTMLElement.prototype;
	Object.defineProperties(HTMLElement.prototype, {
		focus: {
			configurable: true,
			value: patchedFocus,
			writable: true
		},
		blur: {
			configurable: true,
			value: patchedBlur,
			writable: true
		},
		[patched]: {
			configurable: true,
			get: () => ({
				focus,
				blur
			})
		}
	});
	let activeCall;
	function patchedFocus(options) {
		if (this.ownerDocument.visibilityState !== "hidden") return focus.call(this, options);
		const blurred = getActiveTarget(this.ownerDocument);
		if (blurred === this) return;
		const thisCall = Symbol("focus call");
		activeCall = thisCall;
		if (blurred) {
			blur.call(blurred);
			dispatchDOMEvent(blurred, "blur", { relatedTarget: this });
			dispatchDOMEvent(blurred, "focusout", { relatedTarget: activeCall === thisCall ? this : null });
		}
		if (activeCall === thisCall) {
			focus.call(this, options);
			dispatchDOMEvent(this, "focus", { relatedTarget: blurred });
		}
		if (activeCall === thisCall) dispatchDOMEvent(this, "focusin", { relatedTarget: blurred });
	}
	function patchedBlur() {
		if (this.ownerDocument.visibilityState !== "hidden") return blur.call(this);
		const blurred = getActiveTarget(this.ownerDocument);
		if (blurred !== this) return;
		activeCall = Symbol("blur call");
		blur.call(this);
		dispatchDOMEvent(blurred, "blur", { relatedTarget: null });
		dispatchDOMEvent(blurred, "focusout", { relatedTarget: null });
	}
}
function getActiveTarget(document) {
	const active = getActiveElement(document);
	return (active === null || active === void 0 ? void 0 : active.tagName) === "BODY" ? null : active;
}
var patched;
var init_patchFocus = __esmMin((() => {
	init_dispatchEvent();
	init_Clipboard();
	init_getActiveElement();
	init_dom_esm();
	patched = Symbol("patched focus/blur methods");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/interceptor.js
function prepareInterceptor(element, propName, interceptorImpl) {
	const prototypeDescriptor = Object.getOwnPropertyDescriptor(element.constructor.prototype, propName);
	const objectDescriptor = Object.getOwnPropertyDescriptor(element, propName);
	const target = (prototypeDescriptor === null || prototypeDescriptor === void 0 ? void 0 : prototypeDescriptor.set) ? "set" : "value";
	/* istanbul ignore if */ if (typeof (prototypeDescriptor === null || prototypeDescriptor === void 0 ? void 0 : prototypeDescriptor[target]) !== "function" || prototypeDescriptor[target][Interceptor]) throw new Error(`Element ${element.tagName} does not implement "${String(propName)}".`);
	function intercept(...args) {
		const { applyNative = false, realArgs, then } = interceptorImpl.call(this, ...args);
		const sourceDescriptor = !applyNative && objectDescriptor ? objectDescriptor : prototypeDescriptor;
		const realFunc = sourceDescriptor === null || sourceDescriptor === void 0 ? void 0 : sourceDescriptor[target];
		if (target === "set") realFunc.call(this, realArgs);
		else realFunc.call(this, ...realArgs);
		then === null || then === void 0 || then();
	}
	intercept[Interceptor] = Interceptor;
	Object.defineProperty(element, propName, {
		...objectDescriptor !== null && objectDescriptor !== void 0 ? objectDescriptor : prototypeDescriptor,
		[target]: intercept
	});
}
function prepareValueInterceptor(element) {
	prepareInterceptor(element, "value", function interceptorImpl(v) {
		const value = v === null ? "" : v;
		const isUI = isUIValue(value);
		if (isUI) startTrackValue(this);
		return {
			applyNative: !!isUI,
			realArgs: sanitizeValue(this, value),
			then: isUI ? void 0 : () => trackOrSetValue(this, String(value))
		};
	});
}
function sanitizeValue(element, v) {
	if (isElementType(element, "input", { type: "number" }) && String(v) !== "" && !Number.isNaN(Number(v))) return String(Number(v));
	return String(v);
}
function prepareSelectionInterceptor(element) {
	prepareInterceptor(element, "setSelectionRange", function interceptorImpl(start, ...others) {
		const isUI = isUISelectionStart(start);
		return {
			applyNative: !!isUI,
			realArgs: [Number(start), ...others],
			then: () => isUI ? void 0 : setUISelectionClean(element)
		};
	});
	prepareInterceptor(element, "selectionStart", function interceptorImpl(v) {
		return {
			realArgs: v,
			then: () => setUISelectionClean(element)
		};
	});
	prepareInterceptor(element, "selectionEnd", function interceptorImpl(v) {
		return {
			realArgs: v,
			then: () => setUISelectionClean(element)
		};
	});
	prepareInterceptor(element, "select", function interceptorImpl() {
		return {
			realArgs: [],
			then: () => setUISelectionRaw(element, {
				anchorOffset: 0,
				focusOffset: getUIValue(element).length
			})
		};
	});
}
function prepareRangeTextInterceptor(element) {
	prepareInterceptor(element, "setRangeText", function interceptorImpl(...realArgs) {
		return {
			realArgs,
			then: () => {
				setUIValueClean(element);
				setUISelectionClean(element);
			}
		};
	});
}
var Interceptor;
var init_interceptor = __esmMin((() => {
	init_isElementType();
	init_Clipboard();
	init_trackValue();
	init_UI();
	Interceptor = Symbol("Interceptor for programmatical calls");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/prepareDocument.js
function prepareDocument(document) {
	if (document[isPrepared]) return;
	document.addEventListener("focus", (e) => {
		const el = e.target;
		prepareElement(el);
	}, {
		capture: true,
		passive: true
	});
	// istanbul ignore else
	if (document.activeElement) prepareElement(document.activeElement);
	document.addEventListener("blur", (e) => {
		const el = e.target;
		const initialValue = getInitialValue(el);
		if (initialValue !== void 0) {
			if (el.value !== initialValue) dispatchDOMEvent(el, "change");
			clearInitialValue(el);
		}
	}, {
		capture: true,
		passive: true
	});
	document[isPrepared] = isPrepared;
}
function prepareElement(el) {
	if (el[isPrepared]) return;
	if (isElementType(el, ["input", "textarea"])) {
		prepareValueInterceptor(el);
		prepareSelectionInterceptor(el);
		prepareRangeTextInterceptor(el);
	}
	el[isPrepared] = isPrepared;
}
var isPrepared;
var init_prepareDocument = __esmMin((() => {
	init_dispatchEvent();
	init_isElementType();
	init_Clipboard();
	init_UI();
	init_dom_esm();
	init_interceptor();
	isPrepared = Symbol("Node prepared with document state workarounds");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/getDocumentFromNode.js
function getDocumentFromNode(el) {
	return isDocument(el) ? el : el.ownerDocument;
}
function isDocument(node) {
	return node.nodeType === 9;
}
var init_getDocumentFromNode = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/level.js
function setLevelRef(instance, level) {
	instance.levelRefs[level] = {};
}
function getLevelRef(instance, level) {
	return instance.levelRefs[level];
}
var ApiLevel;
var init_level = __esmMin((() => {
	ApiLevel = /*#__PURE__*/ function(ApiLevel) {
		ApiLevel[ApiLevel["Trigger"] = 2] = "Trigger";
		ApiLevel[ApiLevel["Call"] = 1] = "Call";
		return ApiLevel;
	}({});
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/wait.js
function wait(config) {
	const delay = config.delay;
	if (typeof delay !== "number") return;
	return Promise.all([new Promise((resolve) => globalThis.setTimeout(() => resolve(), delay)), config.advanceTimers(delay)]);
}
var init_wait = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/options.js
var PointerEventsCheckLevel;
var init_options = __esmMin((() => {
	PointerEventsCheckLevel = /*#__PURE__*/ function(PointerEventsCheckLevel) {
		/**
		* Check pointer events on every user interaction that triggers a bunch of events.
		* E.g. once for releasing a mouse button even though this triggers `pointerup`, `mouseup`, `click`, etc...
		*/ PointerEventsCheckLevel[PointerEventsCheckLevel["EachTrigger"] = 4] = "EachTrigger";
		/** Check each target once per call to pointer (related) API */ PointerEventsCheckLevel[PointerEventsCheckLevel["EachApiCall"] = 2] = "EachApiCall";
		/** Check each event target once */ PointerEventsCheckLevel[PointerEventsCheckLevel["EachTarget"] = 1] = "EachTarget";
		/** No pointer events check */ PointerEventsCheckLevel[PointerEventsCheckLevel["Never"] = 0] = "Never";
		return PointerEventsCheckLevel;
	}({});
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/keyboard.js
function _define_property$6(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function isModifierKey(key) {
	return modifierKeys.includes(key);
}
function isModifierLock(key) {
	return modifierLocks.includes(key);
}
var DOM_KEY_LOCATION, modifierKeys, modifierLocks, KeyboardHost;
var init_keyboard$1 = __esmMin((() => {
	init_Clipboard();
	init_getActiveElement();
	DOM_KEY_LOCATION = /*#__PURE__*/ function(DOM_KEY_LOCATION) {
		DOM_KEY_LOCATION[DOM_KEY_LOCATION["STANDARD"] = 0] = "STANDARD";
		DOM_KEY_LOCATION[DOM_KEY_LOCATION["LEFT"] = 1] = "LEFT";
		DOM_KEY_LOCATION[DOM_KEY_LOCATION["RIGHT"] = 2] = "RIGHT";
		DOM_KEY_LOCATION[DOM_KEY_LOCATION["NUMPAD"] = 3] = "NUMPAD";
		return DOM_KEY_LOCATION;
	}({});
	modifierKeys = [
		"Alt",
		"AltGraph",
		"Control",
		"Fn",
		"Meta",
		"Shift",
		"Symbol"
	];
	modifierLocks = [
		"CapsLock",
		"FnLock",
		"NumLock",
		"ScrollLock",
		"SymbolLock"
	];
	KeyboardHost = class {
		isKeyPressed(keyDef) {
			return this.pressed.has(String(keyDef.code));
		}
		getPressedKeys() {
			return this.pressed.values().map((p) => p.keyDef);
		}
		/** Press a key */ async keydown(instance, keyDef, repeat = false) {
			const key = String(keyDef.key);
			const code = String(keyDef.code);
			const target = getActiveElementOrBody(instance.config.document);
			this.setKeydownTarget(target);
			this.pressed.add(code, keyDef);
			if (isModifierKey(key)) this.modifiers[key] = true;
			const unprevented = instance.dispatchUIEvent(target, "keydown", {
				key,
				code,
				repeat
			});
			if (isModifierLock(key) && !this.modifiers[key]) {
				this.modifiers[key] = true;
				this.modifierLockStart[key] = true;
			}
			if (unprevented) this.pressed.setUnprevented(code);
			if (unprevented && this.hasKeyPress(key)) instance.dispatchUIEvent(getActiveElementOrBody(instance.config.document), "keypress", {
				key,
				code,
				charCode: keyDef.key === "Enter" ? 13 : String(keyDef.key).charCodeAt(0)
			});
		}
		/** Release a key */ async keyup(instance, keyDef) {
			const key = String(keyDef.key);
			const code = String(keyDef.code);
			const unprevented = this.pressed.isUnprevented(code);
			this.pressed.delete(code);
			if (isModifierKey(key) && !this.pressed.values().find((p) => p.keyDef.key === key)) this.modifiers[key] = false;
			instance.dispatchUIEvent(getActiveElementOrBody(instance.config.document), "keyup", {
				key,
				code
			}, !unprevented);
			if (isModifierLock(key) && this.modifiers[key]) if (this.modifierLockStart[key]) this.modifierLockStart[key] = false;
			else this.modifiers[key] = false;
		}
		setKeydownTarget(target) {
			if (target !== this.lastKeydownTarget) this.carryChar = "";
			this.lastKeydownTarget = target;
		}
		hasKeyPress(key) {
			return (key.length === 1 || key === "Enter") && !this.modifiers.Control && !this.modifiers.Alt;
		}
		constructor(system) {
			_define_property$6(this, "system", void 0);
			_define_property$6(this, "modifiers", {
				Alt: false,
				AltGraph: false,
				CapsLock: false,
				Control: false,
				Fn: false,
				FnLock: false,
				Meta: false,
				NumLock: false,
				ScrollLock: false,
				Shift: false,
				Symbol: false,
				SymbolLock: false
			});
			_define_property$6(this, "pressed", new class {
				add(code, keyDef) {
					var _this_registry, _code, _;
					(_ = (_this_registry = this.registry)[_code = code]) !== null && _ !== void 0 || (_this_registry[_code] = {
						keyDef,
						unpreventedDefault: false
					});
				}
				has(code) {
					return !!this.registry[code];
				}
				setUnprevented(code) {
					const o = this.registry[code];
					if (o) o.unpreventedDefault = true;
				}
				isUnprevented(code) {
					var _this_registry_code;
					return !!((_this_registry_code = this.registry[code]) === null || _this_registry_code === void 0 ? void 0 : _this_registry_code.unpreventedDefault);
				}
				delete(code) {
					delete this.registry[code];
				}
				values() {
					return Object.values(this.registry);
				}
				constructor() {
					_define_property$6(this, "registry", {});
				}
			}());
			_define_property$6(this, "carryChar", "");
			_define_property$6(this, "lastKeydownTarget", void 0);
			_define_property$6(this, "modifierLockStart", {});
			this.system = system;
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/keyboard/keyMap.js
var defaultKeyMap$1;
var init_keyMap$1 = __esmMin((() => {
	init_keyboard$1();
	defaultKeyMap$1 = [
		..."0123456789".split("").map((c) => ({
			code: `Digit${c}`,
			key: c
		})),
		...")!@#$%^&*(".split("").map((c, i) => ({
			code: `Digit${i}`,
			key: c,
			shiftKey: true
		})),
		..."abcdefghijklmnopqrstuvwxyz".split("").map((c) => ({
			code: `Key${c.toUpperCase()}`,
			key: c
		})),
		..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c) => ({
			code: `Key${c}`,
			key: c,
			shiftKey: true
		})),
		{
			code: "BracketLeft",
			key: "["
		},
		{
			code: "BracketLeft",
			key: "{",
			shiftKey: true
		},
		{
			code: "BracketRight",
			key: "]"
		},
		{
			code: "BracketRight",
			key: "}",
			shiftKey: true
		},
		{
			code: "Space",
			key: " "
		},
		{
			code: "AltLeft",
			key: "Alt",
			location: DOM_KEY_LOCATION.LEFT
		},
		{
			code: "AltRight",
			key: "Alt",
			location: DOM_KEY_LOCATION.RIGHT
		},
		{
			code: "ShiftLeft",
			key: "Shift",
			location: DOM_KEY_LOCATION.LEFT
		},
		{
			code: "ShiftRight",
			key: "Shift",
			location: DOM_KEY_LOCATION.RIGHT
		},
		{
			code: "ControlLeft",
			key: "Control",
			location: DOM_KEY_LOCATION.LEFT
		},
		{
			code: "ControlRight",
			key: "Control",
			location: DOM_KEY_LOCATION.RIGHT
		},
		{
			code: "MetaLeft",
			key: "Meta",
			location: DOM_KEY_LOCATION.LEFT
		},
		{
			code: "MetaRight",
			key: "Meta",
			location: DOM_KEY_LOCATION.RIGHT
		},
		{
			code: "OSLeft",
			key: "OS",
			location: DOM_KEY_LOCATION.LEFT
		},
		{
			code: "OSRight",
			key: "OS",
			location: DOM_KEY_LOCATION.RIGHT
		},
		{
			code: "ContextMenu",
			key: "ContextMenu"
		},
		{
			code: "Tab",
			key: "Tab"
		},
		{
			code: "CapsLock",
			key: "CapsLock"
		},
		{
			code: "Backspace",
			key: "Backspace"
		},
		{
			code: "Enter",
			key: "Enter"
		},
		{
			code: "Escape",
			key: "Escape"
		},
		{
			code: "ArrowUp",
			key: "ArrowUp"
		},
		{
			code: "ArrowDown",
			key: "ArrowDown"
		},
		{
			code: "ArrowLeft",
			key: "ArrowLeft"
		},
		{
			code: "ArrowRight",
			key: "ArrowRight"
		},
		{
			code: "Home",
			key: "Home"
		},
		{
			code: "End",
			key: "End"
		},
		{
			code: "Delete",
			key: "Delete"
		},
		{
			code: "PageUp",
			key: "PageUp"
		},
		{
			code: "PageDown",
			key: "PageDown"
		},
		{
			code: "Fn",
			key: "Fn"
		},
		{
			code: "Symbol",
			key: "Symbol"
		},
		{
			code: "AltRight",
			key: "AltGraph"
		}
	];
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/pointer/keyMap.js
var defaultKeyMap;
var init_keyMap = __esmMin((() => {
	defaultKeyMap = [
		{
			name: "MouseLeft",
			pointerType: "mouse",
			button: "primary"
		},
		{
			name: "MouseRight",
			pointerType: "mouse",
			button: "secondary"
		},
		{
			name: "MouseMiddle",
			pointerType: "mouse",
			button: "auxiliary"
		},
		{
			name: "TouchA",
			pointerType: "touch"
		},
		{
			name: "TouchB",
			pointerType: "touch"
		},
		{
			name: "TouchC",
			pointerType: "touch"
		}
	];
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/pointer/buttons.js
function _define_property$5(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function getMouseButtonId(button = 0) {
	if (button in MouseButton) return MouseButton[button];
	return Number(button);
}
function getMouseEventButton(button) {
	button = getMouseButtonId(button);
	if (button in MouseButtonFlip) return MouseButtonFlip[button];
	return button;
}
var Buttons, MouseButton, MouseButtonFlip;
var init_buttons = __esmMin((() => {
	Buttons = class {
		getButtons() {
			let v = 0;
			for (const button of Object.keys(this.pressed)) v |= 2 ** Number(button);
			return v;
		}
		down(keyDef) {
			const button = getMouseButtonId(keyDef.button);
			if (button in this.pressed) {
				this.pressed[button].push(keyDef);
				return;
			}
			this.pressed[button] = [keyDef];
			return button;
		}
		up(keyDef) {
			const button = getMouseButtonId(keyDef.button);
			if (button in this.pressed) {
				this.pressed[button] = this.pressed[button].filter((k) => k.name !== keyDef.name);
				if (this.pressed[button].length === 0) {
					delete this.pressed[button];
					return button;
				}
			}
		}
		constructor() {
			_define_property$5(this, "pressed", {});
		}
	};
	MouseButton = {
		primary: 0,
		secondary: 1,
		auxiliary: 2,
		back: 3,
		X1: 3,
		forward: 4,
		X2: 4
	};
	MouseButtonFlip = {
		1: 2,
		2: 1
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/pointer/device.js
function _define_property$4(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
var Device;
var init_device = __esmMin((() => {
	Device = class {
		get countPressed() {
			return this.pressedKeys.size;
		}
		isPressed(keyDef) {
			return this.pressedKeys.has(keyDef.name);
		}
		addPressed(keyDef) {
			return this.pressedKeys.add(keyDef.name);
		}
		removePressed(keyDef) {
			return this.pressedKeys.delete(keyDef.name);
		}
		constructor() {
			_define_property$4(this, "pressedKeys", /* @__PURE__ */ new Set());
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/misc/getTreeDiff.js
function getTreeDiff(a, b) {
	const treeA = [];
	for (let el = a; el; el = el.parentElement) treeA.push(el);
	const treeB = [];
	for (let el = b; el; el = el.parentElement) treeB.push(el);
	let i = 0;
	for (;; i++) if (i >= treeA.length || i >= treeB.length || treeA[treeA.length - 1 - i] !== treeB[treeB.length - 1 - i]) break;
	return [
		treeA.slice(0, treeA.length - i),
		treeB.slice(0, treeB.length - i),
		treeB.slice(treeB.length - i)
	];
}
var init_getTreeDiff = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/resolveCaretPosition.js
function resolveCaretPosition({ target, node, offset }) {
	if (hasOwnSelection(target)) return {
		node: target,
		offset: offset !== null && offset !== void 0 ? offset : getUIValue(target).length
	};
	else if (node) return {
		node,
		offset: offset !== null && offset !== void 0 ? offset : node.nodeType === 3 ? node.nodeValue.length : node.childNodes.length
	};
	return findNodeAtTextOffset(target, offset);
}
function findNodeAtTextOffset(node, offset, isRoot = true) {
	let i = offset === void 0 ? node.childNodes.length - 1 : 0;
	const step = offset === void 0 ? -1 : 1;
	while (offset === void 0 ? i >= (isRoot ? Math.max(node.childNodes.length - 1, 0) : 0) : i <= node.childNodes.length) {
		if (offset && i === node.childNodes.length) throw new Error("The given offset is out of bounds.");
		const c = node.childNodes.item(i);
		const text = String(c.textContent);
		if (text.length) {
			if (offset !== void 0 && text.length < offset) offset -= text.length;
			else if (c.nodeType === 1) return findNodeAtTextOffset(c, offset, false);
			else if (c.nodeType === 3) return {
				node: c,
				offset: offset !== null && offset !== void 0 ? offset : c.nodeValue.length
			};
		}
		i += step;
	}
	return {
		node,
		offset: node.childNodes.length
	};
}
var init_resolveCaretPosition = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_selection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/setSelectionPerMouse.js
function setSelectionPerMouseDown({ document, target, clickCount, node, offset }) {
	if (hasNoSelection(target)) return;
	const targetHasOwnSelection = hasOwnSelection(target);
	const text = String(targetHasOwnSelection ? getUIValue(target) : target.textContent);
	const [start, end] = node ? [offset, offset] : getTextRange(text, offset, clickCount);
	if (targetHasOwnSelection) {
		setUISelection(target, {
			anchorOffset: start !== null && start !== void 0 ? start : text.length,
			focusOffset: end !== null && end !== void 0 ? end : text.length
		});
		return {
			node: target,
			start: start !== null && start !== void 0 ? start : 0,
			end: end !== null && end !== void 0 ? end : text.length
		};
	} else {
		const { node: startNode, offset: startOffset } = resolveCaretPosition({
			target,
			node,
			offset: start
		});
		const { node: endNode, offset: endOffset } = resolveCaretPosition({
			target,
			node,
			offset: end
		});
		const range = target.ownerDocument.createRange();
		try {
			range.setStart(startNode, startOffset);
			range.setEnd(endNode, endOffset);
		} catch {
			throw new Error("The given offset is out of bounds.");
		}
		const selection = document.getSelection();
		selection === null || selection === void 0 || selection.removeAllRanges();
		selection === null || selection === void 0 || selection.addRange(range.cloneRange());
		return range;
	}
}
function getTextRange(text, pos, clickCount) {
	if (clickCount % 3 === 1 || text.length === 0) return [pos, pos];
	const textPos = pos !== null && pos !== void 0 ? pos : text.length;
	if (clickCount % 3 === 2) return [textPos - text.substr(0, pos).match(/(\w+|\s+|\W)?$/)[0].length, pos === void 0 ? pos : pos + text.substr(pos).match(/^(\w+|\s+|\W)?/)[0].length];
	return [textPos - text.substr(0, pos).match(/[^\r\n]*$/)[0].length, pos === void 0 ? pos : pos + text.substr(pos).match(/^[^\r\n]*/)[0].length];
}
var init_setSelectionPerMouse = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_selection();
	init_resolveCaretPosition();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/event/selection/modifySelectionPerMouse.js
function modifySelectionPerMouseMove(selectionRange, { document, target, node, offset }) {
	const selectionFocus = resolveCaretPosition({
		target,
		node,
		offset
	});
	if ("node" in selectionRange) {
		/* istanbul ignore else */ if (selectionFocus.node === selectionRange.node) {
			const anchorOffset = selectionFocus.offset < selectionRange.start ? selectionRange.end : selectionRange.start;
			const focusOffset = selectionFocus.offset > selectionRange.end || selectionFocus.offset < selectionRange.start ? selectionFocus.offset : selectionRange.end;
			setUISelection(selectionRange.node, {
				anchorOffset,
				focusOffset
			});
		}
	} else {
		const range = selectionRange.cloneRange();
		const cmp = range.comparePoint(selectionFocus.node, selectionFocus.offset);
		if (cmp < 0) range.setStart(selectionFocus.node, selectionFocus.offset);
		else if (cmp > 0) range.setEnd(selectionFocus.node, selectionFocus.offset);
		const selection = document.getSelection();
		selection === null || selection === void 0 || selection.removeAllRanges();
		selection === null || selection === void 0 || selection.addRange(range.cloneRange());
	}
}
var init_modifySelectionPerMouse = __esmMin((() => {
	init_UI();
	init_Clipboard();
	init_resolveCaretPosition();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/pointer/shared.js
function isDifferentPointerPosition(positionA, positionB) {
	var _positionA_coords, _positionB_coords, _positionA_coords1, _positionB_coords1, _positionA_coords2, _positionB_coords2, _positionA_coords3, _positionB_coords3, _positionA_coords4, _positionB_coords4, _positionA_coords5, _positionB_coords5, _positionA_coords6, _positionB_coords6, _positionA_coords7, _positionB_coords7, _positionA_coords8, _positionB_coords8, _positionA_coords9, _positionB_coords9, _positionA_caret, _positionB_caret, _positionA_caret1, _positionB_caret1;
	return positionA.target !== positionB.target || ((_positionA_coords = positionA.coords) === null || _positionA_coords === void 0 ? void 0 : _positionA_coords.x) !== ((_positionB_coords = positionB.coords) === null || _positionB_coords === void 0 ? void 0 : _positionB_coords.x) || ((_positionA_coords1 = positionA.coords) === null || _positionA_coords1 === void 0 ? void 0 : _positionA_coords1.y) !== ((_positionB_coords1 = positionB.coords) === null || _positionB_coords1 === void 0 ? void 0 : _positionB_coords1.y) || ((_positionA_coords2 = positionA.coords) === null || _positionA_coords2 === void 0 ? void 0 : _positionA_coords2.clientX) !== ((_positionB_coords2 = positionB.coords) === null || _positionB_coords2 === void 0 ? void 0 : _positionB_coords2.clientX) || ((_positionA_coords3 = positionA.coords) === null || _positionA_coords3 === void 0 ? void 0 : _positionA_coords3.clientY) !== ((_positionB_coords3 = positionB.coords) === null || _positionB_coords3 === void 0 ? void 0 : _positionB_coords3.clientY) || ((_positionA_coords4 = positionA.coords) === null || _positionA_coords4 === void 0 ? void 0 : _positionA_coords4.offsetX) !== ((_positionB_coords4 = positionB.coords) === null || _positionB_coords4 === void 0 ? void 0 : _positionB_coords4.offsetX) || ((_positionA_coords5 = positionA.coords) === null || _positionA_coords5 === void 0 ? void 0 : _positionA_coords5.offsetY) !== ((_positionB_coords5 = positionB.coords) === null || _positionB_coords5 === void 0 ? void 0 : _positionB_coords5.offsetY) || ((_positionA_coords6 = positionA.coords) === null || _positionA_coords6 === void 0 ? void 0 : _positionA_coords6.pageX) !== ((_positionB_coords6 = positionB.coords) === null || _positionB_coords6 === void 0 ? void 0 : _positionB_coords6.pageX) || ((_positionA_coords7 = positionA.coords) === null || _positionA_coords7 === void 0 ? void 0 : _positionA_coords7.pageY) !== ((_positionB_coords7 = positionB.coords) === null || _positionB_coords7 === void 0 ? void 0 : _positionB_coords7.pageY) || ((_positionA_coords8 = positionA.coords) === null || _positionA_coords8 === void 0 ? void 0 : _positionA_coords8.screenX) !== ((_positionB_coords8 = positionB.coords) === null || _positionB_coords8 === void 0 ? void 0 : _positionB_coords8.screenX) || ((_positionA_coords9 = positionA.coords) === null || _positionA_coords9 === void 0 ? void 0 : _positionA_coords9.screenY) !== ((_positionB_coords9 = positionB.coords) === null || _positionB_coords9 === void 0 ? void 0 : _positionB_coords9.screenY) || ((_positionA_caret = positionA.caret) === null || _positionA_caret === void 0 ? void 0 : _positionA_caret.node) !== ((_positionB_caret = positionB.caret) === null || _positionB_caret === void 0 ? void 0 : _positionB_caret.node) || ((_positionA_caret1 = positionA.caret) === null || _positionA_caret1 === void 0 ? void 0 : _positionA_caret1.offset) !== ((_positionB_caret1 = positionB.caret) === null || _positionB_caret1 === void 0 ? void 0 : _positionB_caret1.offset);
}
var init_shared = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/pointer/mouse.js
function _define_property$3(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
var Mouse;
var init_mouse = __esmMin((() => {
	init_click$1();
	init_cut$1();
	init_keydown();
	init_keypress();
	init_keyup();
	init_paste$1();
	init_dom_esm();
	init_Clipboard();
	init_isDisabled();
	init_getTreeDiff();
	init_focus();
	init_setSelectionPerMouse();
	init_modifySelectionPerMouse();
	init_buttons();
	init_shared();
	Mouse = class {
		move(instance, position, isPrevented) {
			const prevPosition = this.position;
			const prevTarget = this.getTarget(instance);
			this.position = position;
			if (!isDifferentPointerPosition(prevPosition, position)) return;
			const nextTarget = this.getTarget(instance);
			const init = this.getEventInit("mousemove");
			const [leave, enter] = getTreeDiff(prevTarget, nextTarget);
			return {
				leave: () => {
					if (prevTarget !== nextTarget) {
						instance.dispatchUIEvent(prevTarget, "mouseout", init);
						leave.forEach((el) => instance.dispatchUIEvent(el, "mouseleave", init));
					}
				},
				enter: () => {
					if (prevTarget !== nextTarget) {
						instance.dispatchUIEvent(nextTarget, "mouseover", init);
						enter.forEach((el) => instance.dispatchUIEvent(el, "mouseenter", init));
					}
				},
				move: () => {
					if (isPrevented) return;
					instance.dispatchUIEvent(nextTarget, "mousemove", init);
					this.modifySelecting(instance);
				}
			};
		}
		down(instance, keyDef, isPrevented) {
			const button = this.buttons.down(keyDef);
			if (button === void 0) return;
			const target = this.getTarget(instance);
			this.buttonDownTarget[button] = target;
			const init = this.getEventInit("mousedown", keyDef.button);
			const disabled = isDisabled(target);
			if (!isPrevented && (disabled || instance.dispatchUIEvent(target, "mousedown", init))) {
				this.startSelecting(instance, init.detail);
				focusElement(target);
			}
			if (!disabled && getMouseEventButton(keyDef.button) === 2) instance.dispatchUIEvent(target, "contextmenu", this.getEventInit("contextmenu", keyDef.button));
		}
		up(instance, keyDef, isPrevented) {
			const button = this.buttons.up(keyDef);
			if (button === void 0) return;
			const target = this.getTarget(instance);
			if (!isDisabled(target)) {
				if (!isPrevented) {
					const mouseUpInit = this.getEventInit("mouseup", keyDef.button);
					instance.dispatchUIEvent(target, "mouseup", mouseUpInit);
					this.endSelecting();
				}
				const clickTarget = getTreeDiff(this.buttonDownTarget[button], target)[2][0];
				if (clickTarget) {
					const init = this.getEventInit("click", keyDef.button);
					if (init.detail) {
						instance.dispatchUIEvent(clickTarget, init.button === 0 ? "click" : "auxclick", init);
						if (init.button === 0 && init.detail === 2) instance.dispatchUIEvent(clickTarget, "dblclick", {
							...this.getEventInit("dblclick", keyDef.button),
							detail: init.detail
						});
					}
				}
			}
		}
		resetClickCount() {
			this.clickCount.reset();
		}
		getEventInit(type, button) {
			const init = { ...this.position.coords };
			init.button = getMouseEventButton(button);
			init.buttons = this.buttons.getButtons();
			if (type === "mousedown") init.detail = this.clickCount.getOnDown(init.button);
			else if (type === "mouseup") init.detail = this.clickCount.getOnUp(init.button);
			else if (type === "click" || type === "auxclick") init.detail = this.clickCount.incOnClick(init.button);
			return init;
		}
		getTarget(instance) {
			var _this_position_target;
			return (_this_position_target = this.position.target) !== null && _this_position_target !== void 0 ? _this_position_target : instance.config.document.body;
		}
		startSelecting(instance, clickCount) {
			var _this_position_caret, _this_position_caret1;
			this.selecting = setSelectionPerMouseDown({
				document: instance.config.document,
				target: this.getTarget(instance),
				node: (_this_position_caret = this.position.caret) === null || _this_position_caret === void 0 ? void 0 : _this_position_caret.node,
				offset: (_this_position_caret1 = this.position.caret) === null || _this_position_caret1 === void 0 ? void 0 : _this_position_caret1.offset,
				clickCount
			});
		}
		modifySelecting(instance) {
			var _this_position_caret, _this_position_caret1;
			if (!this.selecting) return;
			modifySelectionPerMouseMove(this.selecting, {
				document: instance.config.document,
				target: this.getTarget(instance),
				node: (_this_position_caret = this.position.caret) === null || _this_position_caret === void 0 ? void 0 : _this_position_caret.node,
				offset: (_this_position_caret1 = this.position.caret) === null || _this_position_caret1 === void 0 ? void 0 : _this_position_caret1.offset
			});
		}
		endSelecting() {
			this.selecting = void 0;
		}
		constructor() {
			_define_property$3(this, "position", {});
			_define_property$3(this, "buttons", new Buttons());
			_define_property$3(this, "selecting", void 0);
			_define_property$3(this, "buttonDownTarget", {});
			_define_property$3(this, "clickCount", new class {
				incOnClick(button) {
					const current = this.down[button] === void 0 ? void 0 : Number(this.down[button]) + 1;
					this.count = this.count[button] === void 0 ? {} : { [button]: Number(this.count[button]) + 1 };
					return current;
				}
				getOnDown(button) {
					var _this_count_button, _this_count_button1;
					this.down = { [button]: (_this_count_button = this.count[button]) !== null && _this_count_button !== void 0 ? _this_count_button : 0 };
					this.count = { [button]: (_this_count_button1 = this.count[button]) !== null && _this_count_button1 !== void 0 ? _this_count_button1 : 0 };
					return Number(this.count[button]) + 1;
				}
				getOnUp(button) {
					return this.down[button] === void 0 ? void 0 : Number(this.down[button]) + 1;
				}
				reset() {
					this.count = {};
				}
				constructor() {
					_define_property$3(this, "down", {});
					_define_property$3(this, "count", {});
				}
			}());
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/pointer/cssPointerEvents.js
function hasPointerEvents(instance, element) {
	var _checkPointerEvents;
	return ((_checkPointerEvents = checkPointerEvents(instance, element)) === null || _checkPointerEvents === void 0 ? void 0 : _checkPointerEvents.pointerEvents) !== "none";
}
function closestPointerEventsDeclaration(element) {
	const window = getWindow(element);
	for (let el = element, tree = []; el === null || el === void 0 ? void 0 : el.ownerDocument; el = el.parentElement) {
		tree.push(el);
		const pointerEvents = window.getComputedStyle(el).pointerEvents;
		if (pointerEvents && !["inherit", "unset"].includes(pointerEvents)) return {
			pointerEvents,
			tree
		};
	}
}
function checkPointerEvents(instance, element) {
	const lastCheck = element[PointerEventsCheck];
	if (!(instance.config.pointerEventsCheck !== PointerEventsCheckLevel.Never && (!lastCheck || hasBitFlag(instance.config.pointerEventsCheck, PointerEventsCheckLevel.EachApiCall) && lastCheck[ApiLevel.Call] !== getLevelRef(instance, ApiLevel.Call) || hasBitFlag(instance.config.pointerEventsCheck, PointerEventsCheckLevel.EachTrigger) && lastCheck[ApiLevel.Trigger] !== getLevelRef(instance, ApiLevel.Trigger)))) return lastCheck === null || lastCheck === void 0 ? void 0 : lastCheck.result;
	const declaration = closestPointerEventsDeclaration(element);
	element[PointerEventsCheck] = {
		[ApiLevel.Call]: getLevelRef(instance, ApiLevel.Call),
		[ApiLevel.Trigger]: getLevelRef(instance, ApiLevel.Trigger),
		result: declaration
	};
	return declaration;
}
function assertPointerEvents(instance, element) {
	const declaration = checkPointerEvents(instance, element);
	if ((declaration === null || declaration === void 0 ? void 0 : declaration.pointerEvents) === "none") throw new Error([
		`Unable to perform pointer interaction as the element ${declaration.tree.length > 1 ? "inherits" : "has"} \`pointer-events: none\`:`,
		"",
		printTree(declaration.tree)
	].join("\n"));
}
function printTree(tree) {
	return tree.reverse().map((el, i) => [
		"".padEnd(i),
		el.tagName,
		el.id && `#${el.id}`,
		el.hasAttribute("data-testid") && `(testId=${el.getAttribute("data-testid")})`,
		getLabelDescr(el),
		tree.length > 1 && i === 0 && "  <-- This element declared `pointer-events: none`",
		tree.length > 1 && i === tree.length - 1 && "  <-- Asserted pointer events here"
	].filter(Boolean).join("")).join("\n");
}
function getLabelDescr(element) {
	var _element_labels;
	let label;
	if (element.hasAttribute("aria-label")) label = element.getAttribute("aria-label");
	else if (element.hasAttribute("aria-labelledby")) {
		var _element_ownerDocument_getElementById_textContent, _element_ownerDocument_getElementById;
		label = (_element_ownerDocument_getElementById = element.ownerDocument.getElementById(element.getAttribute("aria-labelledby"))) === null || _element_ownerDocument_getElementById === void 0 ? void 0 : (_element_ownerDocument_getElementById_textContent = _element_ownerDocument_getElementById.textContent) === null || _element_ownerDocument_getElementById_textContent === void 0 ? void 0 : _element_ownerDocument_getElementById_textContent.trim();
	} else if (isElementType(element, [
		"button",
		"input",
		"meter",
		"output",
		"progress",
		"select",
		"textarea"
	]) && ((_element_labels = element.labels) === null || _element_labels === void 0 ? void 0 : _element_labels.length)) label = Array.from(element.labels).map((el) => {
		var _el_textContent;
		return (_el_textContent = el.textContent) === null || _el_textContent === void 0 ? void 0 : _el_textContent.trim();
	}).join("|");
	else if (isElementType(element, "button")) {
		var _element_textContent;
		label = (_element_textContent = element.textContent) === null || _element_textContent === void 0 ? void 0 : _element_textContent.trim();
	}
	label = label === null || label === void 0 ? void 0 : label.replace(/\n/g, "  ");
	if (Number(label === null || label === void 0 ? void 0 : label.length) > 30) label = `${label === null || label === void 0 ? void 0 : label.substring(0, 29)}…`;
	return label ? `(label=${label})` : "";
}
function hasBitFlag(conf, flag) {
	return (conf & flag) > 0;
}
var PointerEventsCheck;
var init_cssPointerEvents = __esmMin((() => {
	init_options();
	init_getWindow();
	init_isElementType();
	init_level();
	PointerEventsCheck = Symbol("Last check for pointer-events");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/pointer/pointer.js
function _define_property$2(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
var Pointer;
var init_pointer$2 = __esmMin((() => {
	init_Clipboard();
	init_getTreeDiff();
	init_cssPointerEvents();
	init_shared();
	init_buttons();
	Pointer = class {
		init(instance) {
			const target = this.getTarget(instance);
			const [, enter] = getTreeDiff(null, target);
			const init = this.getEventInit();
			assertPointerEvents(instance, target);
			instance.dispatchUIEvent(target, "pointerover", init);
			enter.forEach((el) => instance.dispatchUIEvent(el, "pointerenter", init));
			return this;
		}
		move(instance, position) {
			const prevPosition = this.position;
			const prevTarget = this.getTarget(instance);
			this.position = position;
			if (!isDifferentPointerPosition(prevPosition, position)) return;
			const nextTarget = this.getTarget(instance);
			const init = this.getEventInit(-1);
			const [leave, enter] = getTreeDiff(prevTarget, nextTarget);
			return {
				leave: () => {
					if (hasPointerEvents(instance, prevTarget)) {
						if (prevTarget !== nextTarget) {
							instance.dispatchUIEvent(prevTarget, "pointerout", init);
							leave.forEach((el) => instance.dispatchUIEvent(el, "pointerleave", init));
						}
					}
				},
				enter: () => {
					assertPointerEvents(instance, nextTarget);
					if (prevTarget !== nextTarget) {
						instance.dispatchUIEvent(nextTarget, "pointerover", init);
						enter.forEach((el) => instance.dispatchUIEvent(el, "pointerenter", init));
					}
				},
				move: () => {
					instance.dispatchUIEvent(nextTarget, "pointermove", init);
				}
			};
		}
		down(instance, button = 0) {
			if (this.isDown) return;
			const target = this.getTarget(instance);
			assertPointerEvents(instance, target);
			this.isDown = true;
			this.isPrevented = !instance.dispatchUIEvent(target, "pointerdown", this.getEventInit(button));
		}
		up(instance, button = 0) {
			if (!this.isDown) return;
			const target = this.getTarget(instance);
			assertPointerEvents(instance, target);
			this.isPrevented = false;
			this.isDown = false;
			instance.dispatchUIEvent(target, "pointerup", this.getEventInit(button));
		}
		release(instance) {
			const target = this.getTarget(instance);
			const [leave] = getTreeDiff(target, null);
			const init = this.getEventInit();
			/* istanbul ignore else */ if (hasPointerEvents(instance, target)) {
				instance.dispatchUIEvent(target, "pointerout", init);
				leave.forEach((el) => instance.dispatchUIEvent(el, "pointerleave", init));
			}
			this.isCancelled = true;
		}
		getTarget(instance) {
			var _this_position_target;
			return (_this_position_target = this.position.target) !== null && _this_position_target !== void 0 ? _this_position_target : instance.config.document.body;
		}
		getEventInit(button) {
			return {
				...this.position.coords,
				pointerId: this.pointerId,
				pointerType: this.pointerType,
				isPrimary: this.isPrimary,
				button: getMouseEventButton(button),
				buttons: this.buttons.getButtons()
			};
		}
		constructor({ pointerId, pointerType, isPrimary }, buttons) {
			_define_property$2(this, "pointerId", void 0);
			_define_property$2(this, "pointerType", void 0);
			_define_property$2(this, "isPrimary", void 0);
			_define_property$2(this, "buttons", void 0);
			_define_property$2(this, "isMultitouch", false);
			_define_property$2(this, "isCancelled", false);
			_define_property$2(this, "isDown", false);
			_define_property$2(this, "isPrevented", false);
			_define_property$2(this, "position", {});
			this.pointerId = pointerId;
			this.pointerType = pointerType;
			this.isPrimary = isPrimary;
			this.isMultitouch = !isPrimary;
			this.buttons = buttons;
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/pointer/index.js
function _define_property$1(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
var PointerHost;
var init_pointer$1 = __esmMin((() => {
	init_buttons();
	init_device();
	init_mouse();
	init_pointer$2();
	PointerHost = class {
		isKeyPressed(keyDef) {
			return this.devices.get(keyDef.pointerType).isPressed(keyDef);
		}
		async press(instance, keyDef, position) {
			this.devices.get(keyDef.pointerType).addPressed(keyDef);
			this.buttons.down(keyDef);
			const pointerName = this.getPointerName(keyDef);
			const pointer = keyDef.pointerType === "touch" ? this.pointers.new(pointerName, keyDef.pointerType, this.buttons) : this.pointers.get(pointerName);
			pointer.position = position;
			if (pointer.pointerType !== "touch") this.mouse.position = position;
			if (pointer.pointerType === "touch") pointer.init(instance);
			pointer.down(instance, keyDef.button);
			if (pointer.pointerType !== "touch") this.mouse.down(instance, keyDef, pointer.isPrevented);
		}
		async move(instance, pointerName, position) {
			const pointer = this.pointers.get(pointerName);
			const pointermove = pointer.move(instance, position);
			const mousemove = pointer.pointerType === "touch" ? void 0 : this.mouse.move(instance, position, pointer.isPrevented);
			pointermove === null || pointermove === void 0 || pointermove.leave();
			mousemove === null || mousemove === void 0 || mousemove.leave();
			pointermove === null || pointermove === void 0 || pointermove.enter();
			mousemove === null || mousemove === void 0 || mousemove.enter();
			pointermove === null || pointermove === void 0 || pointermove.move();
			mousemove === null || mousemove === void 0 || mousemove.move();
		}
		async release(instance, keyDef, position) {
			const device = this.devices.get(keyDef.pointerType);
			device.removePressed(keyDef);
			this.buttons.up(keyDef);
			const pointer = this.pointers.get(this.getPointerName(keyDef));
			const isPrevented = pointer.isPrevented;
			pointer.position = position;
			if (pointer.pointerType !== "touch") this.mouse.position = position;
			if (device.countPressed === 0) pointer.up(instance, keyDef.button);
			if (pointer.pointerType === "touch") pointer.release(instance);
			if (pointer.pointerType === "touch" && !pointer.isMultitouch) {
				const mousemove = this.mouse.move(instance, position, isPrevented);
				mousemove === null || mousemove === void 0 || mousemove.leave();
				mousemove === null || mousemove === void 0 || mousemove.enter();
				mousemove === null || mousemove === void 0 || mousemove.move();
				this.mouse.down(instance, keyDef, isPrevented);
			}
			if (!pointer.isMultitouch) {
				const mousemove = this.mouse.move(instance, position, isPrevented);
				mousemove === null || mousemove === void 0 || mousemove.leave();
				mousemove === null || mousemove === void 0 || mousemove.enter();
				mousemove === null || mousemove === void 0 || mousemove.move();
				this.mouse.up(instance, keyDef, isPrevented);
			}
		}
		getPointerName(keyDef) {
			return keyDef.pointerType === "touch" ? keyDef.name : keyDef.pointerType;
		}
		getPreviousPosition(pointerName) {
			return this.pointers.has(pointerName) ? this.pointers.get(pointerName).position : void 0;
		}
		resetClickCount() {
			this.mouse.resetClickCount();
		}
		getMouseTarget(instance) {
			var _this_mouse_position_target;
			return (_this_mouse_position_target = this.mouse.position.target) !== null && _this_mouse_position_target !== void 0 ? _this_mouse_position_target : instance.config.document.body;
		}
		setMousePosition(position) {
			this.mouse.position = position;
			this.pointers.get("mouse").position = position;
		}
		constructor(system) {
			_define_property$1(this, "system", void 0);
			_define_property$1(this, "mouse", void 0);
			_define_property$1(this, "buttons", void 0);
			_define_property$1(this, "devices", new class {
				get(k) {
					var _this_registry, _k, _;
					return (_ = (_this_registry = this.registry)[_k = k]) !== null && _ !== void 0 ? _ : _this_registry[_k] = new Device();
				}
				constructor() {
					_define_property$1(this, "registry", {});
				}
			}());
			_define_property$1(this, "pointers", new class {
				new(pointerName, pointerType, buttons) {
					const isPrimary = pointerType !== "touch" || !Object.values(this.registry).some((p) => p.pointerType === "touch" && !p.isCancelled);
					if (!isPrimary) Object.values(this.registry).forEach((p) => {
						if (p.pointerType === pointerType && !p.isCancelled) p.isMultitouch = true;
					});
					this.registry[pointerName] = new Pointer({
						pointerId: this.nextId++,
						pointerType,
						isPrimary
					}, buttons);
					return this.registry[pointerName];
				}
				get(pointerName) {
					if (!this.has(pointerName)) throw new Error(`Trying to access pointer "${pointerName}" which does not exist.`);
					return this.registry[pointerName];
				}
				has(pointerName) {
					return pointerName in this.registry;
				}
				constructor() {
					_define_property$1(this, "registry", {});
					_define_property$1(this, "nextId", 1);
				}
			}());
			this.system = system;
			this.buttons = new Buttons();
			this.mouse = new Mouse();
			this.pointers.new("mouse", "mouse", this.buttons);
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/system/index.js
function _define_property(obj, key, value) {
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
var System;
var init_system = __esmMin((() => {
	init_keyboard$1();
	init_pointer$1();
	System = class {
		getUIEventModifiers() {
			return {
				altKey: this.keyboard.modifiers.Alt,
				ctrlKey: this.keyboard.modifiers.Control,
				metaKey: this.keyboard.modifiers.Meta,
				shiftKey: this.keyboard.modifiers.Shift,
				modifierAltGraph: this.keyboard.modifiers.AltGraph,
				modifierCapsLock: this.keyboard.modifiers.CapsLock,
				modifierFn: this.keyboard.modifiers.Fn,
				modifierFnLock: this.keyboard.modifiers.FnLock,
				modifierNumLock: this.keyboard.modifiers.NumLock,
				modifierScrollLock: this.keyboard.modifiers.ScrollLock,
				modifierSymbol: this.keyboard.modifiers.Symbol,
				modifierSymbolLock: this.keyboard.modifiers.SymbolLock
			};
		}
		constructor() {
			_define_property(this, "keyboard", new KeyboardHost(this));
			_define_property(this, "pointer", new PointerHost(this));
		}
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/convenience/click.js
async function click$1(element) {
	const pointerIn = [];
	if (!this.config.skipHover) pointerIn.push({ target: element });
	pointerIn.push({
		keys: "[MouseLeft]",
		target: element
	});
	return this.pointer(pointerIn);
}
async function dblClick$1(element) {
	return this.pointer([{ target: element }, "[MouseLeft][MouseLeft]"]);
}
async function tripleClick$1(element) {
	return this.pointer([{ target: element }, "[MouseLeft][MouseLeft][MouseLeft]"]);
}
var init_click = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/convenience/hover.js
async function hover$1(element) {
	return this.pointer({ target: element });
}
async function unhover$1(element) {
	assertPointerEvents(this, this.system.pointer.getMouseTarget(this));
	return this.pointer({ target: element.ownerDocument.body });
}
var init_hover = __esmMin((() => {
	init_Clipboard();
	init_cssPointerEvents();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/convenience/tab.js
async function tab$1({ shift } = {}) {
	return this.keyboard(shift === true ? "{Shift>}{Tab}{/Shift}" : shift === false ? "[/ShiftLeft][/ShiftRight]{Tab}" : "{Tab}");
}
var init_tab = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/keyDef/readNextDescriptor.js
/**
* Read the next key definition from user input
*
* Describe key per `{descriptor}` or `[descriptor]`.
* Everything else will be interpreted as a single character as descriptor - e.g. `a`.
* Brackets `{` and `[` can be escaped by doubling - e.g. `foo[[bar` translates to `foo[bar`.
* A previously pressed key can be released per `{/descriptor}`.
* Keeping the key pressed can be written as `{descriptor>}`.
* When keeping the key pressed you can choose how long the key is pressed `{descriptor>3}`.
* You can then release the key per `{descriptor>3/}` or keep it pressed and continue with the next key.
*/ function readNextDescriptor(text, context) {
	let pos = 0;
	const startBracket = text[pos] in bracketDict ? text[pos] : "";
	pos += startBracket.length;
	const type = new RegExp(`^\\${startBracket}{2}`).test(text) ? "" : startBracket;
	return {
		type,
		...type === "" ? readPrintableChar(text, pos, context) : readTag(text, pos, type, context)
	};
}
function readPrintableChar(text, pos, context) {
	const descriptor = text[pos];
	assertDescriptor(descriptor, text, pos, context);
	pos += descriptor.length;
	return {
		consumedLength: pos,
		descriptor,
		releasePrevious: false,
		releaseSelf: true,
		repeat: 1
	};
}
function readTag(text, pos, startBracket, context) {
	var _ref;
	var _text_slice_match, _text_slice_match1;
	const releasePreviousModifier = text[pos] === "/" ? "/" : "";
	pos += releasePreviousModifier.length;
	const escapedDescriptor = startBracket === "{" && text[pos] === "\\";
	pos += Number(escapedDescriptor);
	const descriptor = escapedDescriptor ? text[pos] : (_text_slice_match = text.slice(pos).match(startBracket === "{" ? /^\w+|^[^}>/]/ : /^\w+/)) === null || _text_slice_match === void 0 ? void 0 : _text_slice_match[0];
	assertDescriptor(descriptor, text, pos, context);
	pos += descriptor.length;
	const repeatModifier = (_ref = (_text_slice_match1 = text.slice(pos).match(/^>\d+/)) === null || _text_slice_match1 === void 0 ? void 0 : _text_slice_match1[0]) !== null && _ref !== void 0 ? _ref : "";
	pos += repeatModifier.length;
	const releaseSelfModifier = text[pos] === "/" || !repeatModifier && text[pos] === ">" ? text[pos] : "";
	pos += releaseSelfModifier.length;
	const expectedEndBracket = bracketDict[startBracket];
	const endBracket = text[pos] === expectedEndBracket ? expectedEndBracket : "";
	if (!endBracket) throw new Error(getErrorMessage([
		!repeatModifier && "repeat modifier",
		!releaseSelfModifier && "release modifier",
		`"${expectedEndBracket}"`
	].filter(Boolean).join(" or "), text[pos], text, context));
	pos += endBracket.length;
	return {
		consumedLength: pos,
		descriptor,
		releasePrevious: !!releasePreviousModifier,
		repeat: repeatModifier ? Math.max(Number(repeatModifier.substr(1)), 1) : 1,
		releaseSelf: hasReleaseSelf(releaseSelfModifier, repeatModifier)
	};
}
function assertDescriptor(descriptor, text, pos, context) {
	if (!descriptor) throw new Error(getErrorMessage("key descriptor", text[pos], text, context));
}
function hasReleaseSelf(releaseSelfModifier, repeatModifier) {
	if (releaseSelfModifier) return releaseSelfModifier === "/";
	if (repeatModifier) return false;
}
function getErrorMessage(expected, found, text, context) {
	return `Expected ${expected} but found "${found !== null && found !== void 0 ? found : ""}" in "${text}"
    See ${context === "pointer" ? `https://testing-library.com/docs/user-event/pointer#pressing-a-button-or-touching-the-screen` : `https://testing-library.com/docs/user-event/keyboard`}
    for more information about how userEvent parses your input.`;
}
var bracketDict;
var init_readNextDescriptor = __esmMin((() => {
	bracketDict = {
		"{": "}",
		"[": "]"
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/keyboard/parseKeyDef.js
/**
* Parse key definitions per `keyboardMap`
*
* Keys can be referenced by `{key}` or `{special}` as well as physical locations per `[code]`.
* Everything else will be interpreted as a typed character - e.g. `a`.
* Brackets `{` and `[` can be escaped by doubling - e.g. `foo[[bar` translates to `foo[bar`.
* Keeping the key pressed can be written as `{key>}`.
* When keeping the key pressed you can choose how long (how many keydown and keypress) the key is pressed `{key>3}`.
* You can then release the key per `{key>3/}` or keep it pressed and continue with the next key.
*/ function parseKeyDef$1(keyboardMap, text) {
	const defs = [];
	do {
		var _keyboardMap_find;
		const { type, descriptor, consumedLength, releasePrevious, releaseSelf = true, repeat } = readNextDescriptor(text, "keyboard");
		const keyDef = (_keyboardMap_find = keyboardMap.find((def) => {
			if (type === "[") {
				var _def_code;
				return ((_def_code = def.code) === null || _def_code === void 0 ? void 0 : _def_code.toLowerCase()) === descriptor.toLowerCase();
			} else if (type === "{") {
				var _def_key;
				return ((_def_key = def.key) === null || _def_key === void 0 ? void 0 : _def_key.toLowerCase()) === descriptor.toLowerCase();
			}
			return def.key === descriptor;
		})) !== null && _keyboardMap_find !== void 0 ? _keyboardMap_find : {
			key: "Unknown",
			code: "Unknown",
			[type === "[" ? "code" : "key"]: descriptor
		};
		defs.push({
			keyDef,
			releasePrevious,
			releaseSelf,
			repeat
		});
		text = text.slice(consumedLength);
	} while (text);
	return defs;
}
var init_parseKeyDef$1 = __esmMin((() => {
	init_Clipboard();
	init_readNextDescriptor();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/keyboard/index.js
async function keyboard$1(text) {
	const actions = parseKeyDef$1(this.config.keyboardMap, text);
	for (let i = 0; i < actions.length; i++) {
		await wait(this.config);
		await keyboardAction(this, actions[i]);
	}
}
async function keyboardAction(instance, { keyDef, releasePrevious, releaseSelf, repeat }) {
	const { system } = instance;
	if (system.keyboard.isKeyPressed(keyDef)) await system.keyboard.keyup(instance, keyDef);
	if (!releasePrevious) {
		for (let i = 1; i <= repeat; i++) {
			await system.keyboard.keydown(instance, keyDef, i > 1);
			if (i < repeat) await wait(instance.config);
		}
		if (releaseSelf) await system.keyboard.keyup(instance, keyDef);
	}
}
async function releaseAllKeys(instance) {
	for (const k of instance.system.keyboard.getPressedKeys()) await instance.system.keyboard.keyup(instance, k);
}
var init_keyboard = __esmMin((() => {
	init_Clipboard();
	init_wait();
	init_parseKeyDef$1();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/document/copySelection.js
function copySelection(target) {
	const data = hasOwnSelection(target) ? { "text/plain": readSelectedValueFromInput(target) } : { "text/plain": String(target.ownerDocument.getSelection()) };
	const dt = createDataTransfer(getWindow(target));
	for (const type in data) if (data[type]) dt.setData(type, data[type]);
	return dt;
}
function readSelectedValueFromInput(target) {
	const sel = getUISelection(target);
	return getUIValue(target).substring(sel.startOffset, sel.endOffset);
}
var init_copySelection = __esmMin((() => {
	init_DataTransfer();
	init_Clipboard();
	init_getWindow();
	init_selection();
	init_UI();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/clipboard/copy.js
async function copy$1() {
	var _doc_activeElement;
	const doc = this.config.document;
	const target = (_doc_activeElement = doc.activeElement) !== null && _doc_activeElement !== void 0 ? _doc_activeElement : 	/* istanbul ignore next */ doc.body;
	const clipboardData = copySelection(target);
	if (clipboardData.items.length === 0) return;
	if (this.dispatchUIEvent(target, "copy", { clipboardData }) && this.config.writeToClipboard) await writeDataTransferToClipboard(doc, clipboardData);
	return clipboardData;
}
var init_copy = __esmMin((() => {
	init_Clipboard();
	init_copySelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/clipboard/cut.js
async function cut$1() {
	var _doc_activeElement;
	const doc = this.config.document;
	const target = (_doc_activeElement = doc.activeElement) !== null && _doc_activeElement !== void 0 ? _doc_activeElement : 	/* istanbul ignore next */ doc.body;
	const clipboardData = copySelection(target);
	if (clipboardData.items.length === 0) return;
	if (this.dispatchUIEvent(target, "cut", { clipboardData }) && this.config.writeToClipboard) await writeDataTransferToClipboard(target.ownerDocument, clipboardData);
	return clipboardData;
}
var init_cut = __esmMin((() => {
	init_Clipboard();
	init_copySelection();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/clipboard/paste.js
async function paste$1(clipboardData) {
	var _doc_activeElement, _ref;
	const doc = this.config.document;
	const target = (_doc_activeElement = doc.activeElement) !== null && _doc_activeElement !== void 0 ? _doc_activeElement : 	/* istanbul ignore next */ doc.body;
	const dataTransfer = (_ref = typeof clipboardData === "string" ? getClipboardDataFromString(doc, clipboardData) : clipboardData) !== null && _ref !== void 0 ? _ref : await readDataTransferFromClipboard(doc).catch(() => {
		throw new Error("`userEvent.paste()` without `clipboardData` requires the `ClipboardAPI` to be available.");
	});
	this.dispatchUIEvent(target, "paste", { clipboardData: dataTransfer });
}
function getClipboardDataFromString(doc, text) {
	const dt = createDataTransfer(getWindow(doc));
	dt.setData("text", text);
	return dt;
}
var init_paste = __esmMin((() => {
	init_DataTransfer();
	init_Clipboard();
	init_getWindow();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/pointer/parseKeyDef.js
function parseKeyDef(pointerMap, keys) {
	const defs = [];
	do {
		const { descriptor, consumedLength, releasePrevious, releaseSelf = true } = readNextDescriptor(keys, "pointer");
		const keyDef = pointerMap.find((p) => p.name === descriptor);
		if (keyDef) defs.push({
			keyDef,
			releasePrevious,
			releaseSelf
		});
		keys = keys.slice(consumedLength);
	} while (keys);
	return defs;
}
var init_parseKeyDef = __esmMin((() => {
	init_Clipboard();
	init_readNextDescriptor();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/pointer/index.js
async function pointer$1(input) {
	const { pointerMap } = this.config;
	const actions = [];
	(Array.isArray(input) ? input : [input]).forEach((actionInput) => {
		if (typeof actionInput === "string") actions.push(...parseKeyDef(pointerMap, actionInput));
		else if ("keys" in actionInput) actions.push(...parseKeyDef(pointerMap, actionInput.keys).map((i) => ({
			...actionInput,
			...i
		})));
		else actions.push(actionInput);
	});
	for (let i = 0; i < actions.length; i++) {
		await wait(this.config);
		await pointerAction(this, actions[i]);
	}
	this.system.pointer.resetClickCount();
}
async function pointerAction(instance, action) {
	var _action_target, _action_coords, _action_node, _action_offset;
	var _previousPosition_caret, _previousPosition_caret1;
	const pointerName = "pointerName" in action && action.pointerName ? action.pointerName : "keyDef" in action ? instance.system.pointer.getPointerName(action.keyDef) : "mouse";
	const previousPosition = instance.system.pointer.getPreviousPosition(pointerName);
	const position = {
		target: (_action_target = action.target) !== null && _action_target !== void 0 ? _action_target : getPrevTarget(instance, previousPosition),
		coords: (_action_coords = action.coords) !== null && _action_coords !== void 0 ? _action_coords : previousPosition === null || previousPosition === void 0 ? void 0 : previousPosition.coords,
		caret: {
			node: (_action_node = action.node) !== null && _action_node !== void 0 ? _action_node : hasCaretPosition(action) ? void 0 : previousPosition === null || previousPosition === void 0 ? void 0 : (_previousPosition_caret = previousPosition.caret) === null || _previousPosition_caret === void 0 ? void 0 : _previousPosition_caret.node,
			offset: (_action_offset = action.offset) !== null && _action_offset !== void 0 ? _action_offset : hasCaretPosition(action) ? void 0 : previousPosition === null || previousPosition === void 0 ? void 0 : (_previousPosition_caret1 = previousPosition.caret) === null || _previousPosition_caret1 === void 0 ? void 0 : _previousPosition_caret1.offset
		}
	};
	if ("keyDef" in action) {
		if (instance.system.pointer.isKeyPressed(action.keyDef)) {
			setLevelRef(instance, ApiLevel.Trigger);
			await instance.system.pointer.release(instance, action.keyDef, position);
		}
		if (!action.releasePrevious) {
			setLevelRef(instance, ApiLevel.Trigger);
			await instance.system.pointer.press(instance, action.keyDef, position);
			if (action.releaseSelf) {
				setLevelRef(instance, ApiLevel.Trigger);
				await instance.system.pointer.release(instance, action.keyDef, position);
			}
		}
	} else {
		setLevelRef(instance, ApiLevel.Trigger);
		await instance.system.pointer.move(instance, pointerName, position);
	}
}
function hasCaretPosition(action) {
	var _ref, _action_target;
	return !!((_ref = (_action_target = action.target) !== null && _action_target !== void 0 ? _action_target : action.node) !== null && _ref !== void 0 ? _ref : action.offset !== void 0);
}
function getPrevTarget(instance, position) {
	var _position_target;
	if (!position) throw new Error("This pointer has no previous position. Provide a target property!");
	return (_position_target = position.target) !== null && _position_target !== void 0 ? _position_target : instance.config.document.body;
}
var init_pointer = __esmMin((() => {
	init_Clipboard();
	init_level();
	init_wait();
	init_parseKeyDef();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utility/clear.js
async function clear$1(element) {
	if (!isEditable(element) || isDisabled(element)) throw new Error("clear()` is only supported on editable elements.");
	focusElement(element);
	if (element.ownerDocument.activeElement !== element) throw new Error("The element to be cleared could not be focused.");
	selectAll(element);
	if (!isAllSelected(element)) throw new Error("The element content to be cleared could not be selected.");
	input(this, element, "", "deleteContentBackward");
}
var init_clear = __esmMin((() => {
	init_click$1();
	init_cut$1();
	init_keydown();
	init_keypress();
	init_keyup();
	init_paste$1();
	init_dom_esm();
	init_Clipboard();
	init_isEditable();
	init_isDisabled();
	init_focus();
	init_input();
	init_selectAll();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utility/selectOptions.js
async function selectOptions$1(select, values) {
	return selectOptionsBase.call(this, true, select, values);
}
async function deselectOptions$1(select, values) {
	return selectOptionsBase.call(this, false, select, values);
}
async function selectOptionsBase(newValue, select, values) {
	if (!newValue && !select.multiple) throw getConfig().getElementError(`Unable to deselect an option in a non-multiple select. Use selectOptions to change the selection instead.`, select);
	const valArray = Array.isArray(values) ? values : [values];
	const allOptions = Array.from(select.querySelectorAll("option, [role=\"option\"]"));
	const selectedOptions = valArray.map((val) => {
		if (typeof val !== "string" && allOptions.includes(val)) return val;
		else {
			const matchingOption = allOptions.find((o) => o.value === val || o.innerHTML === val);
			if (matchingOption) return matchingOption;
			else throw getConfig().getElementError(`Value "${String(val)}" not found in options`, select);
		}
	}).filter((option) => !isDisabled(option));
	if (isDisabled(select) || !selectedOptions.length) return;
	const selectOption = (option) => {
		option.selected = newValue;
		this.dispatchUIEvent(select, "input", {
			bubbles: true,
			cancelable: false,
			composed: true
		});
		this.dispatchUIEvent(select, "change");
	};
	if (isElementType(select, "select")) if (select.multiple) for (const option of selectedOptions) {
		const withPointerEvents = this.config.pointerEventsCheck === 0 ? true : hasPointerEvents(this, option);
		if (withPointerEvents) {
			this.dispatchUIEvent(option, "pointerover");
			this.dispatchUIEvent(select, "pointerenter");
			this.dispatchUIEvent(option, "mouseover");
			this.dispatchUIEvent(select, "mouseenter");
			this.dispatchUIEvent(option, "pointermove");
			this.dispatchUIEvent(option, "mousemove");
			this.dispatchUIEvent(option, "pointerdown");
			this.dispatchUIEvent(option, "mousedown");
		}
		focusElement(select);
		if (withPointerEvents) {
			this.dispatchUIEvent(option, "pointerup");
			this.dispatchUIEvent(option, "mouseup");
		}
		selectOption(option);
		if (withPointerEvents) this.dispatchUIEvent(option, "click");
		await wait(this.config);
	}
	else if (selectedOptions.length === 1) {
		const withPointerEvents = this.config.pointerEventsCheck === 0 ? true : hasPointerEvents(this, select);
		if (withPointerEvents) await this.click(select);
		else focusElement(select);
		selectOption(selectedOptions[0]);
		if (withPointerEvents) {
			this.dispatchUIEvent(select, "pointerover");
			this.dispatchUIEvent(select, "pointerenter");
			this.dispatchUIEvent(select, "mouseover");
			this.dispatchUIEvent(select, "mouseenter");
			this.dispatchUIEvent(select, "pointerup");
			this.dispatchUIEvent(select, "mouseup");
			this.dispatchUIEvent(select, "click");
		}
		await wait(this.config);
	} else throw getConfig().getElementError(`Cannot select multiple options on a non-multiple select`, select);
	else if (select.getAttribute("role") === "listbox") for (const option of selectedOptions) {
		await this.click(option);
		await this.unhover(option);
	}
	else throw getConfig().getElementError(`Cannot select options on elements that are neither select nor listbox elements`, select);
}
var init_selectOptions = __esmMin((() => {
	init_dom_esm();
	init_isElementType();
	init_Clipboard();
	init_isDisabled();
	init_wait();
	init_cssPointerEvents();
	init_click$1();
	init_cut$1();
	init_keydown();
	init_keypress();
	init_keyup();
	init_paste$1();
	init_focus();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utility/type.js
async function type$1(element, text, { skipClick = this.config.skipClick, skipAutoClose = this.config.skipAutoClose, initialSelectionStart, initialSelectionEnd } = {}) {
	if (element.disabled) return;
	if (!skipClick) await this.click(element);
	if (initialSelectionStart !== void 0) setSelectionRange(element, initialSelectionStart, initialSelectionEnd !== null && initialSelectionEnd !== void 0 ? initialSelectionEnd : initialSelectionStart);
	await this.keyboard(text);
	if (!skipAutoClose) await releaseAllKeys(this);
}
var init_type = __esmMin((() => {
	init_keyboard();
	init_Clipboard();
	init_setSelectionRange();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utils/edit/setFiles.js
function restoreProperty(obj, prop, descriptor) {
	if (descriptor) Object.defineProperty(obj, prop, descriptor);
	else delete obj[prop];
}
function setFiles(el, files) {
	var _el_fakeFiles;
	(_el_fakeFiles = el[fakeFiles]) === null || _el_fakeFiles === void 0 || _el_fakeFiles.restore();
	const typeDescr = Object.getOwnPropertyDescriptor(el, "type");
	const valueDescr = Object.getOwnPropertyDescriptor(el, "value");
	const filesDescr = Object.getOwnPropertyDescriptor(el, "files");
	function restore() {
		restoreProperty(el, "type", typeDescr);
		restoreProperty(el, "value", valueDescr);
		restoreProperty(el, "files", filesDescr);
	}
	el[fakeFiles] = { restore };
	Object.defineProperties(el, {
		files: {
			configurable: true,
			get: () => files
		},
		value: {
			configurable: true,
			get: () => files.length ? `C:\\fakepath\\${files[0].name}` : "",
			set(v) {
				if (v === "") restore();
				else {
					var _valueDescr_set;
					valueDescr === null || valueDescr === void 0 || (_valueDescr_set = valueDescr.set) == null || _valueDescr_set.call(el, v);
				}
			}
		},
		type: {
			configurable: true,
			get: () => "file",
			set(v) {
				if (v !== "file") {
					restore();
					el.type = v;
				}
			}
		}
	});
}
var fakeFiles;
var init_setFiles = __esmMin((() => {
	fakeFiles = Symbol("files and value properties are mocked");
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/utility/upload.js
async function upload$1(element, fileOrFiles) {
	const input = isElementType(element, "label") ? element.control : element;
	if (!input || !isElementType(input, "input", { type: "file" })) throw new TypeError(`The ${input === element ? "given" : "associated"} ${input === null || input === void 0 ? void 0 : input.tagName} element does not accept file uploads`);
	if (isDisabled(element)) return;
	const files = (Array.isArray(fileOrFiles) ? fileOrFiles : [fileOrFiles]).filter((file) => !this.config.applyAccept || isAcceptableFile(file, input.accept)).slice(0, input.multiple ? void 0 : 1);
	const fileDialog = () => {
		var _input_files;
		if (files.length === ((_input_files = input.files) === null || _input_files === void 0 ? void 0 : _input_files.length) && files.every((f, i) => {
			var _input_files;
			return f === ((_input_files = input.files) === null || _input_files === void 0 ? void 0 : _input_files.item(i));
		})) return;
		setFiles(input, createFileList(getWindow(element), files));
		this.dispatchUIEvent(input, "input");
		this.dispatchUIEvent(input, "change");
	};
	input.addEventListener("fileDialog", fileDialog);
	await this.click(element);
	input.removeEventListener("fileDialog", fileDialog);
}
function normalize(nameOrType) {
	return nameOrType.toLowerCase().replace(/(\.|\/)jpg\b/g, "$1jpeg");
}
function isAcceptableFile(file, accept) {
	if (!accept) return true;
	const wildcards = [
		"audio/*",
		"image/*",
		"video/*"
	];
	return normalize(accept).trim().split(/\s*,\s*/).some((acceptToken) => {
		if (acceptToken.startsWith(".")) return normalize(file.name).endsWith(acceptToken);
		else if (wildcards.includes(acceptToken)) return normalize(file.type).startsWith(acceptToken.replace("*", ""));
		return normalize(file.type) === acceptToken;
	});
}
var init_upload = __esmMin((() => {
	init_isElementType();
	init_FileList();
	init_Clipboard();
	init_setFiles();
	init_isDisabled();
	init_getWindow();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/setup/api.js
var userEventApi;
var init_api = __esmMin((() => {
	init_click();
	init_hover();
	init_tab();
	init_keyboard();
	init_copy();
	init_cut();
	init_paste();
	init_pointer();
	init_clear();
	init_selectOptions();
	init_type();
	init_upload();
	userEventApi = {
		click: click$1,
		dblClick: dblClick$1,
		tripleClick: tripleClick$1,
		hover: hover$1,
		unhover: unhover$1,
		tab: tab$1,
		keyboard: keyboard$1,
		copy: copy$1,
		cut: cut$1,
		paste: paste$1,
		pointer: pointer$1,
		clear: clear$1,
		deselectOptions: deselectOptions$1,
		selectOptions: selectOptions$1,
		type: type$1,
		upload: upload$1
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/setup/wrapAsync.js
/**
* Wrap an internal Promise
*/ function wrapAsync(implementation) {
	return getConfig().asyncWrapper(implementation);
}
var init_wrapAsync = __esmMin((() => {
	init_dom_esm();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/setup/setup.js
function createConfig(options = {}, defaults = defaultOptionsSetup, node) {
	const document = getDocument(options, node, defaults);
	return {
		...defaults,
		...options,
		document
	};
}
/**
* Start a "session" with userEvent.
* All APIs returned by this function share an input device state and a default configuration.
*/ function setupMain(options = {}) {
	var _config_document_defaultView;
	const config = createConfig(options);
	prepareDocument(config.document);
	patchFocus(getWindow(config.document).HTMLElement);
	attachClipboardStubToView((_config_document_defaultView = config.document.defaultView) !== null && _config_document_defaultView !== void 0 ? _config_document_defaultView : 	/* istanbul ignore next */ globalThis.window);
	return createInstance(config).api;
}
/**
* Setup in direct call per `userEvent.anyApi()`
*/ function setupDirect({ keyboardState, pointerState, ...options } = {}, node) {
	var _ref;
	const config = createConfig(options, defaultOptionsDirect, node);
	prepareDocument(config.document);
	patchFocus(getWindow(config.document).HTMLElement);
	const system = (_ref = pointerState !== null && pointerState !== void 0 ? pointerState : keyboardState) !== null && _ref !== void 0 ? _ref : new System();
	return {
		api: createInstance(config, system).api,
		system
	};
}
/**
* Create a set of callbacks with different default settings but the same state.
*/ function setupSub(options) {
	return createInstance({
		...this.config,
		...options
	}, this.system).api;
}
function wrapAndBindImpl(instance, impl) {
	function method(...args) {
		setLevelRef(instance, ApiLevel.Call);
		return wrapAsync(() => impl.apply(instance, args).then(async (ret) => {
			await wait(instance.config);
			return ret;
		}));
	}
	Object.defineProperty(method, "name", { get: () => impl.name });
	return method;
}
function createInstance(config, system = new System()) {
	const instance = {};
	Object.assign(instance, {
		config,
		dispatchEvent: dispatchEvent.bind(instance),
		dispatchUIEvent: dispatchUIEvent.bind(instance),
		system,
		levelRefs: {},
		...userEventApi
	});
	return {
		instance,
		api: {
			...Object.fromEntries(Object.entries(userEventApi).map(([name, api]) => [name, wrapAndBindImpl(instance, api)])),
			setup: setupSub.bind(instance)
		}
	};
}
function getDocument(options, node, defaults) {
	var _ref, _options_document;
	return (_ref = (_options_document = options.document) !== null && _options_document !== void 0 ? _options_document : node && getDocumentFromNode(node)) !== null && _ref !== void 0 ? _ref : defaults.document;
}
var defaultOptionsDirect, defaultOptionsSetup;
var init_setup$1 = __esmMin((() => {
	init_patchFocus();
	init_prepareDocument();
	init_dispatchEvent();
	init_Clipboard();
	init_getWindow();
	init_getDocumentFromNode();
	init_level();
	init_wait();
	init_options();
	init_dom_esm();
	init_keyMap$1();
	init_keyMap();
	init_system();
	init_api();
	init_wrapAsync();
	defaultOptionsDirect = {
		applyAccept: true,
		autoModify: true,
		delay: 0,
		document: globalThis.document,
		keyboardMap: defaultKeyMap$1,
		pointerMap: defaultKeyMap,
		pointerEventsCheck: PointerEventsCheckLevel.EachApiCall,
		skipAutoClose: false,
		skipClick: false,
		skipHover: false,
		writeToClipboard: false,
		advanceTimers: () => Promise.resolve()
	};
	defaultOptionsSetup = {
		...defaultOptionsDirect,
		writeToClipboard: true
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/setup/directApi.js
var directApi_exports = /* @__PURE__ */ __exportAll({
	clear: () => clear,
	click: () => click,
	copy: () => copy,
	cut: () => cut,
	dblClick: () => dblClick,
	deselectOptions: () => deselectOptions,
	hover: () => hover,
	keyboard: () => keyboard,
	paste: () => paste,
	pointer: () => pointer,
	selectOptions: () => selectOptions,
	tab: () => tab,
	tripleClick: () => tripleClick,
	type: () => type,
	unhover: () => unhover,
	upload: () => upload
});
function clear(element) {
	return setupDirect().api.clear(element);
}
function click(element, options = {}) {
	return setupDirect(options, element).api.click(element);
}
function copy(options = {}) {
	return setupDirect(options).api.copy();
}
function cut(options = {}) {
	return setupDirect(options).api.cut();
}
function dblClick(element, options = {}) {
	return setupDirect(options).api.dblClick(element);
}
function deselectOptions(select, values, options = {}) {
	return setupDirect(options).api.deselectOptions(select, values);
}
function hover(element, options = {}) {
	return setupDirect(options).api.hover(element);
}
async function keyboard(text, options = {}) {
	const { api, system } = setupDirect(options);
	return api.keyboard(text).then(() => system);
}
async function pointer(input, options = {}) {
	const { api, system } = setupDirect(options);
	return api.pointer(input).then(() => system);
}
function paste(clipboardData, options) {
	return setupDirect(options).api.paste(clipboardData);
}
function selectOptions(select, values, options = {}) {
	return setupDirect(options).api.selectOptions(select, values);
}
function tripleClick(element, options = {}) {
	return setupDirect(options).api.tripleClick(element);
}
function type(element, text, options = {}) {
	return setupDirect(options, element).api.type(element, text, options);
}
function unhover(element, options = {}) {
	const { api, system } = setupDirect(options);
	system.pointer.setMousePosition({ target: element });
	return api.unhover(element);
}
function upload(element, fileOrFiles, options = {}) {
	return setupDirect(options).api.upload(element, fileOrFiles);
}
function tab(options = {}) {
	return setupDirect().api.tab(options);
}
var init_directApi = __esmMin((() => {
	init_setup$1();
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/setup/index.js
var userEvent;
var init_setup = __esmMin((() => {
	init_setup$1();
	init_directApi();
	userEvent = {
		...directApi_exports,
		setup: setupMain
	};
}));
//#endregion
//#region ../../node_modules/@testing-library/user-event/dist/esm/index.js
var init_esm = __esmMin((() => {
	init_setup();
	init_options();
}));
//#endregion
//#region ../../node_modules/@preact/signals-core/dist/signals-core.module.js
function t() {
	if (!(s > 1)) {
		var i, t = !1;
		(function() {
			var i = c;
			c = void 0;
			while (void 0 !== i) {
				if (i.S.v === i.v) i.S.i = i.i;
				i = i.o;
			}
		})();
		while (void 0 !== h) {
			var n = h;
			h = void 0;
			v++;
			while (void 0 !== n) {
				var r = n.u;
				n.u = void 0;
				n.f &= -3;
				if (!(8 & n.f) && w(n)) try {
					n.c();
				} catch (n) {
					if (!t) {
						i = n;
						t = !0;
					}
				}
				n = r;
			}
		}
		v = 0;
		s--;
		if (t) throw i;
	} else s--;
}
function n(i) {
	if (s > 0) return i();
	e = ++u;
	s++;
	try {
		return i();
	} finally {
		t();
	}
}
function o(i) {
	var t = r;
	r = void 0;
	try {
		return i();
	} finally {
		r = t;
	}
}
function a(i) {
	if (void 0 !== r) {
		var t = i.n;
		if (void 0 === t || t.t !== r) {
			t = {
				i: 0,
				S: i,
				p: r.s,
				n: void 0,
				t: r,
				e: void 0,
				x: void 0,
				r: t
			};
			if (void 0 !== r.s) r.s.n = t;
			r.s = t;
			i.n = t;
			if (32 & r.f) i.S(t);
			return t;
		} else if (-1 === t.i) {
			t.i = 0;
			if (void 0 !== t.n) {
				t.n.p = t.p;
				if (void 0 !== t.p) t.p.n = t.n;
				t.p = r.s;
				t.n = void 0;
				r.s.n = t;
				r.s = t;
			}
			return t;
		}
	}
}
function l(i, t) {
	this.v = i;
	this.i = 0;
	this.n = void 0;
	this.t = void 0;
	this.l = 0;
	this.W = null == t ? void 0 : t.watched;
	this.Z = null == t ? void 0 : t.unwatched;
	this.name = null == t ? void 0 : t.name;
}
function y(i, t) {
	return new l(i, t);
}
function w(i) {
	for (var t = i.s; void 0 !== t; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function _(i) {
	for (var t = i.s; void 0 !== t; t = t.n) {
		var n = t.S.n;
		if (void 0 !== n) t.r = n;
		t.S.n = t;
		t.i = -1;
		if (void 0 === t.n) {
			i.s = t;
			break;
		}
	}
}
function b(i) {
	var t = i.s, n = void 0;
	while (void 0 !== t) {
		var r = t.p;
		if (-1 === t.i) {
			t.S.U(t);
			if (void 0 !== r) r.n = t.n;
			if (void 0 !== t.n) t.n.p = r;
		} else n = t;
		t.S.n = t.r;
		if (void 0 !== t.r) t.r = void 0;
		t = r;
	}
	i.s = n;
}
function p(i, t) {
	l.call(this, void 0);
	this.x = i;
	this.s = void 0;
	this.g = d - 1;
	this.f = 4;
	this.W = null == t ? void 0 : t.watched;
	this.Z = null == t ? void 0 : t.unwatched;
	this.name = null == t ? void 0 : t.name;
}
function g(i, t) {
	return new p(i, t);
}
function S(i) {
	var n = i.m;
	i.m = void 0;
	if ("function" == typeof n) {
		s++;
		var o = r;
		r = void 0;
		try {
			n();
		} catch (t) {
			i.f &= -2;
			i.f |= 8;
			m(i);
			throw t;
		} finally {
			r = o;
			t();
		}
	}
}
function m(i) {
	for (var t = i.s; void 0 !== t; t = t.n) t.S.U(t);
	i.x = void 0;
	i.s = void 0;
	S(i);
}
function x(i) {
	if (r !== this) throw new Error("Out-of-order effect");
	b(this);
	r = i;
	this.f &= -2;
	if (8 & this.f) m(this);
	t();
}
function E(i, t) {
	this.x = i;
	this.m = void 0;
	this.s = void 0;
	this.u = void 0;
	this.f = 32;
	this.name = null == t ? void 0 : t.name;
	if (f) f.push(this);
}
function j(i, t) {
	var n = new E(i, t);
	try {
		n.c();
	} catch (i) {
		n.d();
		throw i;
	}
	var r = n.d.bind(n);
	r[Symbol.dispose] = r;
	return r;
}
var i, r, f, h, s, v, u, e, c, d;
var init_signals_core_module = __esmMin((() => {
	i = Symbol.for("preact-signals");
	r = void 0;
	h = void 0;
	s = 0;
	v = 0;
	u = 0;
	e = 0;
	c = void 0;
	d = 0;
	l.prototype.brand = i;
	l.prototype.h = function() {
		return !0;
	};
	l.prototype.S = function(i) {
		var t = this, n = this.t;
		if (n !== i && void 0 === i.e) {
			i.x = n;
			this.t = i;
			if (void 0 !== n) n.e = i;
			else o(function() {
				var i;
				null == (i = t.W) || i.call(t);
			});
		}
	};
	l.prototype.U = function(i) {
		var t = this;
		if (void 0 !== this.t) {
			var n = i.e, r = i.x;
			if (void 0 !== n) {
				n.x = r;
				i.e = void 0;
			}
			if (void 0 !== r) {
				r.e = n;
				i.x = void 0;
			}
			if (i === this.t) {
				this.t = r;
				if (void 0 === r) o(function() {
					var i;
					null == (i = t.Z) || i.call(t);
				});
			}
		}
	};
	l.prototype.subscribe = function(i) {
		var t = this;
		return j(function() {
			var n = t.value, o = r;
			r = void 0;
			try {
				i(n);
			} finally {
				r = o;
			}
		}, { name: "sub" });
	};
	l.prototype.valueOf = function() {
		return this.value;
	};
	l.prototype.toString = function() {
		return this.value + "";
	};
	l.prototype.toJSON = function() {
		return this.value;
	};
	l.prototype.peek = function() {
		var i = this;
		return o(function() {
			return i.value;
		});
	};
	Object.defineProperty(l.prototype, "value", {
		get: function() {
			var i = a(this);
			if (void 0 !== i) i.i = this.i;
			return this.v;
		},
		set: function(i) {
			if (i !== this.v) {
				if (v > 100) throw new Error("Cycle detected");
				(function(i) {
					if (0 !== s && 0 === v) {
						if (i.l !== e) {
							i.l = e;
							c = {
								S: i,
								v: i.v,
								i: i.i,
								o: c
							};
						}
					}
				})(this);
				this.v = i;
				this.i++;
				d++;
				s++;
				try {
					for (var n = this.t; void 0 !== n; n = n.x) n.t.N();
				} finally {
					t();
				}
			}
		}
	});
	p.prototype = new l();
	p.prototype.h = function() {
		this.f &= -3;
		if (1 & this.f) return !1;
		if (32 == (36 & this.f)) return !0;
		this.f &= -5;
		if (this.g === d) return !0;
		this.g = d;
		this.f |= 1;
		if (this.i > 0 && !w(this)) {
			this.f &= -2;
			return !0;
		}
		var i = r;
		try {
			_(this);
			r = this;
			var t = this.x();
			if (16 & this.f || this.v !== t || 0 === this.i) {
				this.v = t;
				this.f &= -17;
				this.i++;
			}
		} catch (i) {
			this.v = i;
			this.f |= 16;
			this.i++;
		}
		r = i;
		b(this);
		this.f &= -2;
		return !0;
	};
	p.prototype.S = function(i) {
		if (void 0 === this.t) {
			this.f |= 36;
			for (var t = this.s; void 0 !== t; t = t.n) t.S.S(t);
		}
		l.prototype.S.call(this, i);
	};
	p.prototype.U = function(i) {
		if (void 0 !== this.t) {
			l.prototype.U.call(this, i);
			if (void 0 === this.t) {
				this.f &= -33;
				for (var t = this.s; void 0 !== t; t = t.n) t.S.U(t);
			}
		}
	};
	p.prototype.N = function() {
		if (!(2 & this.f)) {
			this.f |= 6;
			for (var i = this.t; void 0 !== i; i = i.x) i.t.N();
		}
	};
	Object.defineProperty(p.prototype, "value", { get: function() {
		if (1 & this.f) throw new Error("Cycle detected");
		var i = a(this);
		this.h();
		if (void 0 !== i) i.i = this.i;
		if (16 & this.f) throw this.v;
		return this.v;
	} });
	E.prototype.c = function() {
		var i = this.S();
		try {
			if (8 & this.f) return;
			if (void 0 === this.x) return;
			var t = this.x();
			if ("function" == typeof t) this.m = t;
		} finally {
			i();
		}
	};
	E.prototype.S = function() {
		if (1 & this.f) throw new Error("Cycle detected");
		this.f |= 1;
		this.f &= -9;
		S(this);
		_(this);
		s++;
		var i = r;
		r = this;
		return x.bind(this, i);
	};
	E.prototype.N = function() {
		if (!(2 & this.f)) {
			this.f |= 2;
			this.u = h;
			h = this;
		}
	};
	E.prototype.d = function() {
		this.f |= 8;
		if (!(1 & this.f)) m(this);
	};
	E.prototype.dispose = function() {
		this.d();
	};
}));
//#endregion
export { init_dom_esm as C, dom_esm_exports as S, init_dist as _, n as a, matchers_exports as b, init_esm as c, GLOBAL_EXPECT as d, JestAsymmetricMatchers as f, getState as g, customMatchers as h, l as i, init_setup as l, JestExtend as m, init_signals_core_module as n, o, JestChaiExpect as p, j as r, y as s, g as t, userEvent as u, setState as v, configure as x, init_matchers as y };
