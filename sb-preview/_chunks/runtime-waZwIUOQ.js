import { i as __require, n as __esmMin, t as __commonJSMin } from "./runtime-XrdeG17s.js";
import { w as require_strip_indent } from "./runtime-ASpZ_Zfq.js";
import { a as require_ansi_styles, i as require_ansi_regex } from "./runtime-B5w-DKVn.js";
import { i as l$1, n as init_signals_core_module, s as y$1, t as g$1 } from "./runtime-C4s6e4NK.js";
//#region ../../node_modules/picocolors/picocolors.browser.js
var require_picocolors_browser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var x = String;
	var create = function() {
		return {
			isColorSupported: false,
			reset: x,
			bold: x,
			dim: x,
			italic: x,
			underline: x,
			inverse: x,
			hidden: x,
			strikethrough: x,
			black: x,
			red: x,
			green: x,
			yellow: x,
			blue: x,
			magenta: x,
			cyan: x,
			white: x,
			gray: x,
			bgBlack: x,
			bgRed: x,
			bgGreen: x,
			bgYellow: x,
			bgBlue: x,
			bgMagenta: x,
			bgCyan: x,
			bgWhite: x,
			blackBright: x,
			redBright: x,
			greenBright: x,
			yellowBright: x,
			blueBright: x,
			magentaBright: x,
			cyanBright: x,
			whiteBright: x,
			bgBlackBright: x,
			bgRedBright: x,
			bgGreenBright: x,
			bgYellowBright: x,
			bgBlueBright: x,
			bgMagentaBright: x,
			bgCyanBright: x,
			bgWhiteBright: x
		};
	};
	module.exports = create();
	module.exports.createColors = create;
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function getSymbols(object) {
	return Object.getOwnPropertySymbols(object).filter((symbol) => Object.prototype.propertyIsEnumerable.call(object, symbol));
}
var init_getSymbols = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
/**
* Gets the `toStringTag` of `value`.
*
* @private
* @param {T} value The value to query.
* @returns {string} Returns the `Object.prototype.toString.call` result.
*/
function getTag(value) {
	if (value == null) return value === void 0 ? "[object Undefined]" : "[object Null]";
	return Object.prototype.toString.call(value);
}
var init_getTag = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var regexpTag, stringTag, numberTag, booleanTag, symbolTag, dateTag, mapTag, setTag, arrayTag, functionTag, arrayBufferTag, objectTag, errorTag, dataViewTag, uint8ArrayTag, uint8ClampedArrayTag, uint16ArrayTag, uint32ArrayTag, bigUint64ArrayTag, int8ArrayTag, int16ArrayTag, int32ArrayTag, bigInt64ArrayTag, float32ArrayTag, float64ArrayTag;
var init_tags = __esmMin((() => {
	regexpTag = "[object RegExp]";
	stringTag = "[object String]";
	numberTag = "[object Number]";
	booleanTag = "[object Boolean]";
	symbolTag = "[object Symbol]";
	dateTag = "[object Date]";
	mapTag = "[object Map]";
	setTag = "[object Set]";
	arrayTag = "[object Array]";
	functionTag = "[object Function]";
	arrayBufferTag = "[object ArrayBuffer]";
	objectTag = "[object Object]";
	errorTag = "[object Error]";
	dataViewTag = "[object DataView]";
	uint8ArrayTag = "[object Uint8Array]";
	uint8ClampedArrayTag = "[object Uint8ClampedArray]";
	uint16ArrayTag = "[object Uint16Array]";
	uint32ArrayTag = "[object Uint32Array]";
	bigUint64ArrayTag = "[object BigUint64Array]";
	int8ArrayTag = "[object Int8Array]";
	int16ArrayTag = "[object Int16Array]";
	int32ArrayTag = "[object Int32Array]";
	bigInt64ArrayTag = "[object BigInt64Array]";
	float32ArrayTag = "[object Float32Array]";
	float64ArrayTag = "[object Float64Array]";
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/_internal/globalThis.mjs
var globalThis_;
var init_globalThis = __esmMin((() => {
	globalThis_ = typeof globalThis === "object" && globalThis || typeof window === "object" && window || typeof self === "object" && self || typeof global === "object" && global || (function() {
		return this;
	})();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isBuffer.mjs
/**
* Checks if the given value is a Buffer instance.
*
* This function tests whether the provided value is an instance of Buffer.
* It returns `true` if the value is a Buffer, and `false` otherwise.
*
* This function can also serve as a type predicate in TypeScript, narrowing the type of the argument to `Buffer`.
*
* @param x - The value to check if it is a Buffer.
* @returns Returns `true` if `x` is a Buffer, else `false`.
*
* @example
* const buffer = Buffer.from("test");
* console.log(isBuffer(buffer)); // true
*
* const notBuffer = "not a buffer";
* console.log(isBuffer(notBuffer)); // false
*/
function isBuffer(x) {
	return typeof globalThis_.Buffer !== "undefined" && globalThis_.Buffer.isBuffer(x);
}
var init_isBuffer = __esmMin((() => {
	init_globalThis();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
/**
* Checks if a given value is a plain object.
*
* @param value - The value to check.
* @returns True if the value is a plain object, otherwise false.
*
* @example
* ```typescript
* // ✅👇 True
*
* isPlainObject({ });                       // ✅
* isPlainObject({ key: 'value' });          // ✅
* isPlainObject({ key: new Date() });       // ✅
* isPlainObject(new Object());              // ✅
* isPlainObject(Object.create(null));       // ✅
* isPlainObject({ nested: { key: true} });  // ✅
* isPlainObject(new Proxy({}, {}));         // ✅
* isPlainObject({ [Symbol('tag')]: 'A' });  // ✅
*
* // ✅👇 (cross-realms, node context, workers, ...)
* const runInNewContext = await import('node:vm').then(
*     (mod) => mod.runInNewContext
* );
* isPlainObject(runInNewContext('({})'));   // ✅
*
* // ❌👇 False
*
* class Test { };
* isPlainObject(new Test())           // ❌
* isPlainObject(10);                  // ❌
* isPlainObject(null);                // ❌
* isPlainObject('hello');             // ❌
* isPlainObject([]);                  // ❌
* isPlainObject(new Date());          // ❌
* isPlainObject(new Uint8Array([1])); // ❌
* isPlainObject(Buffer.from('ABC'));  // ❌
* isPlainObject(Promise.resolve({})); // ❌
* isPlainObject(Object.create({}));   // ❌
* isPlainObject(new (class Cls {}));  // ❌
* isPlainObject(globalThis);          // ❌,
* ```
*/
function isPlainObject(value) {
	if (!value || typeof value !== "object") return false;
	const proto = Object.getPrototypeOf(value);
	if (!(proto === null || proto === Object.prototype || Object.getPrototypeOf(proto) === null)) return false;
	return Object.prototype.toString.call(value) === "[object Object]";
}
var init_isPlainObject = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/object/mapValues.mjs
/**
* Creates a new object with the same keys as the given object, but with values generated
* by running each own enumerable property of the object through the iteratee function.
*
* @template T - The type of the object.
* @template K - The type of the keys in the object.
* @template V - The type of the new values generated by the iteratee function.
*
* @param object - The object to iterate over.
* @param getNewValue - The function invoked per own enumerable property.
* @returns Returns the new mapped object.
*
* @example
* // Example usage:
* const obj = { a: 1, b: 2 };
* const result = mapValues(obj, (value) => value * 2);
* console.log(result); // { a: 2, b: 4 }
*/
function mapValues(object, getNewValue) {
	const result = {};
	const keys = Object.keys(object);
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		const value = object[key];
		result[key] = getNewValue(value, key, object);
	}
	return result;
}
var init_mapValues = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/object/pickBy.mjs
/**
* Creates a new object composed of the properties that satisfy the predicate function.
*
* This function takes an object and a predicate function, and returns a new object that
* includes only the properties for which the predicate function returns true.
*
* @template T - The type of object.
* @param obj - The object to pick properties from.
* @param shouldPick - A predicate function that determines
* whether a property should be picked. It takes the property's key and value as arguments and returns `true`
* if the property should be picked, and `false` otherwise. Numeric keys are passed as strings.
* @returns A new object with the properties that satisfy the predicate function.
*
* @example
* const obj = { a: 1, b: 'pick', c: 3 };
* const shouldPick = (value) => typeof value === 'string';
* const result = pickBy(obj, shouldPick);
* // result will be { b: 'pick' }
*/
function pickBy(obj, shouldPick) {
	const result = {};
	const keys = Object.keys(obj);
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		const objectKey = key;
		const value = obj[objectKey];
		if (shouldPick(value, key)) result[objectKey] = value;
	}
	return result;
}
var init_pickBy = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/object/index.mjs
var init_object = __esmMin((() => {
	init_mapValues();
	init_pickBy();
}));
//#endregion
//#region ../../node_modules/memoizerific/memoizerific.js
var require_memoizerific = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(f) {
		if (typeof exports === "object" && typeof module !== "undefined") module.exports = f();
		else if (typeof define === "function" && define.amd) define([], f);
		else {
			var g;
			if (typeof window !== "undefined") g = window;
			else if (typeof global !== "undefined") g = global;
			else if (typeof self !== "undefined") g = self;
			else g = this;
			g.memoizerific = f();
		}
	})(function() {
		return (function e(t, n, r) {
			function s(o, u) {
				if (!n[o]) {
					if (!t[o]) {
						var a = typeof __require == "function" && __require;
						if (!u && a) return a(o, !0);
						if (i) return i(o, !0);
						var f = /* @__PURE__ */ new Error("Cannot find module '" + o + "'");
						throw f.code = "MODULE_NOT_FOUND", f;
					}
					var l = n[o] = { exports: {} };
					t[o][0].call(l.exports, function(e) {
						var n = t[o][1][e];
						return s(n ? n : e);
					}, l, l.exports, e, t, n, r);
				}
				return n[o].exports;
			}
			var i = typeof __require == "function" && __require;
			for (var o = 0; o < r.length; o++) s(r[o]);
			return s;
		})({
			1: [function(_dereq_, module$1, exports$2) {
				module$1.exports = function(forceSimilar) {
					if (typeof Map !== "function" || forceSimilar) return new (_dereq_("./similar"))();
					else return /* @__PURE__ */ new Map();
				};
			}, { "./similar": 2 }],
			2: [function(_dereq_, module$2, exports$3) {
				function Similar() {
					this.list = [];
					this.lastItem = void 0;
					this.size = 0;
					return this;
				}
				Similar.prototype.get = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) return this.lastItem.val;
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						return this.list[index].val;
					}
				};
				Similar.prototype.set = function(key, val) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) {
						this.lastItem.val = val;
						return this;
					}
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						this.list[index].val = val;
						return this;
					}
					this.lastItem = {
						key,
						val
					};
					this.list.push(this.lastItem);
					this.size++;
					return this;
				};
				Similar.prototype.delete = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) this.lastItem = void 0;
					index = this.indexOf(key);
					if (index >= 0) {
						this.size--;
						return this.list.splice(index, 1)[0];
					}
				};
				Similar.prototype.has = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) return true;
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						return true;
					}
					return false;
				};
				Similar.prototype.forEach = function(callback, thisArg) {
					var i;
					for (i = 0; i < this.size; i++) callback.call(thisArg || this, this.list[i].val, this.list[i].key, this);
				};
				Similar.prototype.indexOf = function(key) {
					var i;
					for (i = 0; i < this.size; i++) if (this.isEqual(this.list[i].key, key)) return i;
					return -1;
				};
				Similar.prototype.isEqual = function(val1, val2) {
					return val1 === val2 || val1 !== val1 && val2 !== val2;
				};
				module$2.exports = Similar;
			}, {}],
			3: [function(_dereq_, module$3, exports$4) {
				var MapOrSimilar = _dereq_("map-or-similar");
				module$3.exports = function(limit) {
					var cache = new MapOrSimilar(false), lru = [];
					return function(fn) {
						var memoizerific = function() {
							var currentCache = cache, newMap, fnResult, argsLengthMinusOne = arguments.length - 1, lruPath = Array(argsLengthMinusOne + 1), isMemoized = true, i;
							if ((memoizerific.numArgs || memoizerific.numArgs === 0) && memoizerific.numArgs !== argsLengthMinusOne + 1) throw new Error("Memoizerific functions should always be called with the same number of arguments");
							for (i = 0; i < argsLengthMinusOne; i++) {
								lruPath[i] = {
									cacheItem: currentCache,
									arg: arguments[i]
								};
								if (currentCache.has(arguments[i])) {
									currentCache = currentCache.get(arguments[i]);
									continue;
								}
								isMemoized = false;
								newMap = new MapOrSimilar(false);
								currentCache.set(arguments[i], newMap);
								currentCache = newMap;
							}
							if (isMemoized) if (currentCache.has(arguments[argsLengthMinusOne])) fnResult = currentCache.get(arguments[argsLengthMinusOne]);
							else isMemoized = false;
							if (!isMemoized) {
								fnResult = fn.apply(null, arguments);
								currentCache.set(arguments[argsLengthMinusOne], fnResult);
							}
							if (limit > 0) {
								lruPath[argsLengthMinusOne] = {
									cacheItem: currentCache,
									arg: arguments[argsLengthMinusOne]
								};
								if (isMemoized) moveToMostRecentLru(lru, lruPath);
								else lru.push(lruPath);
								if (lru.length > limit) removeCachedResult(lru.shift());
							}
							memoizerific.wasMemoized = isMemoized;
							memoizerific.numArgs = argsLengthMinusOne + 1;
							return fnResult;
						};
						memoizerific.limit = limit;
						memoizerific.wasMemoized = false;
						memoizerific.cache = cache;
						memoizerific.lru = lru;
						return memoizerific;
					};
				};
				function moveToMostRecentLru(lru, lruPath) {
					var lruLen = lru.length, lruPathLen = lruPath.length, isMatch, i, ii;
					for (i = 0; i < lruLen; i++) {
						isMatch = true;
						for (ii = 0; ii < lruPathLen; ii++) if (!isEqual(lru[i][ii].arg, lruPath[ii].arg)) {
							isMatch = false;
							break;
						}
						if (isMatch) break;
					}
					lru.push(lru.splice(i, 1)[0]);
				}
				function removeCachedResult(removedLru) {
					var removedLruLen = removedLru.length, currentLru = removedLru[removedLruLen - 1], tmp, i;
					currentLru.cacheItem.delete(currentLru.arg);
					for (i = removedLruLen - 2; i >= 0; i--) {
						currentLru = removedLru[i];
						tmp = currentLru.cacheItem.get(currentLru.arg);
						if (!tmp || !tmp.size) currentLru.cacheItem.delete(currentLru.arg);
						else break;
					}
				}
				function isEqual(val1, val2) {
					return val1 === val2 || val1 !== val1 && val2 !== val2;
				}
			}, { "map-or-similar": 1 }]
		}, {}, [3])(3);
	});
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/util/eq.mjs
/**
* Performs a `SameValueZero` comparison between two values to determine if they are equivalent.
*
* @param value The value to compare.
* @param other The other value to compare.
* @returns Returns `true` if the values are equivalent, else `false`.
*
* @example
* eq(1, 1); // true
* eq(0, -0); // true
* eq(NaN, NaN); // true
* eq('a', Object('a')); // false
*/
function eq(value, other) {
	return value === other || Number.isNaN(value) && Number.isNaN(other);
}
var init_eq = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isEqualWith.mjs
/**
* Compares two values for equality using a custom comparison function.
*
* The custom function allows for fine-tuned control over the comparison process. If it returns a boolean, that result determines the equality. If it returns undefined, the function falls back to the default equality comparison.
*
* This function also uses the custom equality function to compare values inside objects,
* arrays, maps, sets, and other complex structures, ensuring a deep comparison.
*
* This approach provides flexibility in handling complex comparisons while maintaining efficient default behavior for simpler cases.
*
* The custom comparison function can take up to six parameters:
* - `x`: The value from the first object `a`.
* - `y`: The value from the second object `b`.
* - `property`: The property key used to get `x` and `y`.
* - `xParent`: The parent of the first value `x`.
* - `yParent`: The parent of the second value `y`.
* - `stack`: An internal stack (Map) to handle circular references.
*
* @param a - The first value to compare.
* @param b - The second value to compare.
* @param areValuesEqual - A function to customize the comparison.
*   If it returns a boolean, that result will be used. If it returns undefined,
*   the default equality comparison will be used.
* @returns `true` if the values are equal according to the customizer, otherwise `false`.
*
* @example
* const customizer = (a, b) => {
*   if (typeof a === 'string' && typeof b === 'string') {
*     return a.toLowerCase() === b.toLowerCase();
*   }
* };
* isEqualWith('Hello', 'hello', customizer); // true
* isEqualWith({ a: 'Hello' }, { a: 'hello' }, customizer); // true
* isEqualWith([1, 2, 3], [1, 2, 3], customizer); // true
*/
function isEqualWith(a, b, areValuesEqual) {
	return isEqualWithImpl(a, b, void 0, void 0, void 0, void 0, areValuesEqual);
}
function isEqualWithImpl(a, b, property, aParent, bParent, stack, areValuesEqual) {
	const result = areValuesEqual(a, b, property, aParent, bParent, stack);
	if (result !== void 0) return result;
	if (typeof a === typeof b) switch (typeof a) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return a === b;
		case "number": return a === b || Object.is(a, b);
		case "function": return a === b;
		case "object": return areObjectsEqual(a, b, stack, areValuesEqual);
	}
	return areObjectsEqual(a, b, stack, areValuesEqual);
}
function areObjectsEqual(a, b, stack, areValuesEqual) {
	if (Object.is(a, b)) return true;
	let aTag = getTag(a);
	let bTag = getTag(b);
	if (aTag === "[object Arguments]") aTag = objectTag;
	if (bTag === "[object Arguments]") bTag = objectTag;
	if (aTag !== bTag) return false;
	switch (aTag) {
		case stringTag: return a.toString() === b.toString();
		case numberTag: return eq(a.valueOf(), b.valueOf());
		case booleanTag:
		case dateTag:
		case symbolTag: return Object.is(a.valueOf(), b.valueOf());
		case regexpTag: return a.source === b.source && a.flags === b.flags;
		case functionTag: return a === b;
	}
	stack = stack ?? /* @__PURE__ */ new Map();
	const aStack = stack.get(a);
	const bStack = stack.get(b);
	if (aStack != null && bStack != null) return aStack === b;
	stack.set(a, b);
	stack.set(b, a);
	try {
		switch (aTag) {
			case mapTag:
				if (a.size !== b.size) return false;
				for (const [key, value] of a.entries()) if (!b.has(key) || !isEqualWithImpl(value, b.get(key), key, a, b, stack, areValuesEqual)) return false;
				return true;
			case setTag: {
				if (a.size !== b.size) return false;
				const aValues = Array.from(a.values());
				const bValues = Array.from(b.values());
				for (let i = 0; i < aValues.length; i++) {
					const aValue = aValues[i];
					const index = bValues.findIndex((bValue) => {
						return isEqualWithImpl(aValue, bValue, void 0, a, b, stack, areValuesEqual);
					});
					if (index === -1) return false;
					bValues.splice(index, 1);
				}
				return true;
			}
			case arrayTag:
			case uint8ArrayTag:
			case uint8ClampedArrayTag:
			case uint16ArrayTag:
			case uint32ArrayTag:
			case bigUint64ArrayTag:
			case int8ArrayTag:
			case int16ArrayTag:
			case int32ArrayTag:
			case bigInt64ArrayTag:
			case float32ArrayTag:
			case float64ArrayTag:
				if (isBuffer(a) !== isBuffer(b)) return false;
				if (a.length !== b.length) return false;
				for (let i = 0; i < a.length; i++) if (!isEqualWithImpl(a[i], b[i], i, a, b, stack, areValuesEqual)) return false;
				return true;
			case arrayBufferTag:
				if (a.byteLength !== b.byteLength) return false;
				return areObjectsEqual(new Uint8Array(a), new Uint8Array(b), stack, areValuesEqual);
			case dataViewTag:
				if (a.byteLength !== b.byteLength || a.byteOffset !== b.byteOffset) return false;
				return areObjectsEqual(new Uint8Array(a), new Uint8Array(b), stack, areValuesEqual);
			case errorTag: return a.name === b.name && a.message === b.message;
			case objectTag: {
				if (!(areObjectsEqual(a.constructor, b.constructor, stack, areValuesEqual) || isPlainObject(a) && isPlainObject(b))) return false;
				const aKeys = [...Object.keys(a), ...getSymbols(a)];
				const bKeys = [...Object.keys(b), ...getSymbols(b)];
				if (aKeys.length !== bKeys.length) return false;
				for (let i = 0; i < aKeys.length; i++) {
					const propKey = aKeys[i];
					const aProp = a[propKey];
					if (!Object.hasOwn(b, propKey)) return false;
					const bProp = b[propKey];
					if (!isEqualWithImpl(aProp, bProp, propKey, a, b, stack, areValuesEqual)) return false;
				}
				return true;
			}
			default: return false;
		}
	} finally {
		stack.delete(a);
		stack.delete(b);
	}
}
var init_isEqualWith = __esmMin((() => {
	init_getSymbols();
	init_getTag();
	init_tags();
	init_isBuffer();
	init_isPlainObject();
	init_eq();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/function/noop.mjs
/**
* A no-operation function that does nothing.
* This can be used as a placeholder or default function.
*
* @example
* noop(); // Does nothing
*
* @returns This function does not return anything.
*/
function noop() {}
var init_noop = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isEqual.mjs
/**
* Checks if two values are equal, including support for `Date`, `RegExp`, and deep object comparison.
*
* @param a - The first value to compare.
* @param b - The second value to compare.
* @returns `true` if the values are equal, otherwise `false`.
*
* @example
* isEqual(1, 1); // true
* isEqual({ a: 1 }, { a: 1 }); // true
* isEqual(/abc/g, /abc/g); // true
* isEqual(new Date('2020-01-01'), new Date('2020-01-01')); // true
* isEqual([1, 2, 3], [1, 2, 3]); // true
*/
function isEqual(a, b) {
	return isEqualWith(a, b, noop);
}
var init_isEqual = __esmMin((() => {
	init_noop();
	init_isEqualWith();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/index.mjs
var init_predicate = __esmMin((() => {
	init_isPlainObject();
	init_isEqual();
}));
//#endregion
//#region ../../node_modules/pretty-format/build/collections.js
var require_collections = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.printIteratorEntries = printIteratorEntries;
	exports.printIteratorValues = printIteratorValues;
	exports.printListItems = printListItems;
	exports.printObjectProperties = printObjectProperties;
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*
	*/
	const getKeysOfEnumerableProperties = (object, compareKeys) => {
		const keys = Object.keys(object).sort(compareKeys);
		if (Object.getOwnPropertySymbols) Object.getOwnPropertySymbols(object).forEach((symbol) => {
			if (Object.getOwnPropertyDescriptor(object, symbol).enumerable) keys.push(symbol);
		});
		return keys;
	};
	/**
	* Return entries (for example, of a map)
	* with spacing, indentation, and comma
	* without surrounding punctuation (for example, braces)
	*/
	function printIteratorEntries(iterator, config, indentation, depth, refs, printer, separator = ": ") {
		let result = "";
		let current = iterator.next();
		if (!current.done) {
			result += config.spacingOuter;
			const indentationNext = indentation + config.indent;
			while (!current.done) {
				const name = printer(current.value[0], config, indentationNext, depth, refs);
				const value = printer(current.value[1], config, indentationNext, depth, refs);
				result += indentationNext + name + separator + value;
				current = iterator.next();
				if (!current.done) result += "," + config.spacingInner;
				else if (!config.min) result += ",";
			}
			result += config.spacingOuter + indentation;
		}
		return result;
	}
	/**
	* Return values (for example, of a set)
	* with spacing, indentation, and comma
	* without surrounding punctuation (braces or brackets)
	*/
	function printIteratorValues(iterator, config, indentation, depth, refs, printer) {
		let result = "";
		let current = iterator.next();
		if (!current.done) {
			result += config.spacingOuter;
			const indentationNext = indentation + config.indent;
			while (!current.done) {
				result += indentationNext + printer(current.value, config, indentationNext, depth, refs);
				current = iterator.next();
				if (!current.done) result += "," + config.spacingInner;
				else if (!config.min) result += ",";
			}
			result += config.spacingOuter + indentation;
		}
		return result;
	}
	/**
	* Return items (for example, of an array)
	* with spacing, indentation, and comma
	* without surrounding punctuation (for example, brackets)
	**/
	function printListItems(list, config, indentation, depth, refs, printer) {
		let result = "";
		if (list.length) {
			result += config.spacingOuter;
			const indentationNext = indentation + config.indent;
			for (let i = 0; i < list.length; i++) {
				result += indentationNext;
				if (i in list) result += printer(list[i], config, indentationNext, depth, refs);
				if (i < list.length - 1) result += "," + config.spacingInner;
				else if (!config.min) result += ",";
			}
			result += config.spacingOuter + indentation;
		}
		return result;
	}
	/**
	* Return properties of an object
	* with spacing, indentation, and comma
	* without surrounding punctuation (for example, braces)
	*/
	function printObjectProperties(val, config, indentation, depth, refs, printer) {
		let result = "";
		const keys = getKeysOfEnumerableProperties(val, config.compareKeys);
		if (keys.length) {
			result += config.spacingOuter;
			const indentationNext = indentation + config.indent;
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				const name = printer(key, config, indentationNext, depth, refs);
				const value = printer(val[key], config, indentationNext, depth, refs);
				result += indentationNext + name + ": " + value;
				if (i < keys.length - 1) result += "," + config.spacingInner;
				else if (!config.min) result += ",";
			}
			result += config.spacingOuter + indentation;
		}
		return result;
	}
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/AsymmetricMatcher.js
var require_AsymmetricMatcher = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var _collections = require_collections();
	var global = (function() {
		if (typeof globalThis !== "undefined") return globalThis;
		else if (typeof global !== "undefined") return global;
		else if (typeof self !== "undefined") return self;
		else if (typeof window !== "undefined") return window;
		else return Function("return this")();
	})();
	var Symbol = global["jest-symbol-do-not-touch"] || global.Symbol;
	const asymmetricMatcher = typeof Symbol === "function" && Symbol.for ? Symbol.for("jest.asymmetricMatcher") : 1267621;
	const SPACE = " ";
	const serialize = (val, config, indentation, depth, refs, printer) => {
		const stringedValue = val.toString();
		if (stringedValue === "ArrayContaining" || stringedValue === "ArrayNotContaining") {
			if (++depth > config.maxDepth) return "[" + stringedValue + "]";
			return stringedValue + " [" + (0, _collections.printListItems)(val.sample, config, indentation, depth, refs, printer) + "]";
		}
		if (stringedValue === "ObjectContaining" || stringedValue === "ObjectNotContaining") {
			if (++depth > config.maxDepth) return "[" + stringedValue + "]";
			return stringedValue + " {" + (0, _collections.printObjectProperties)(val.sample, config, indentation, depth, refs, printer) + "}";
		}
		if (stringedValue === "StringMatching" || stringedValue === "StringNotMatching") return stringedValue + SPACE + printer(val.sample, config, indentation, depth, refs);
		if (stringedValue === "StringContaining" || stringedValue === "StringNotContaining") return stringedValue + SPACE + printer(val.sample, config, indentation, depth, refs);
		return val.toAsymmetricMatcher();
	};
	exports.serialize = serialize;
	const test = (val) => val && val.$$typeof === asymmetricMatcher;
	exports.test = test;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/ConvertAnsi.js
var require_ConvertAnsi = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var _ansiRegex = _interopRequireDefault(require_ansi_regex());
	var _ansiStyles = _interopRequireDefault(require_ansi_styles());
	function _interopRequireDefault(obj) {
		return obj && obj.__esModule ? obj : { default: obj };
	}
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const toHumanReadableAnsi = (text) => text.replace((0, _ansiRegex.default)(), (match) => {
		switch (match) {
			case _ansiStyles.default.red.close:
			case _ansiStyles.default.green.close:
			case _ansiStyles.default.cyan.close:
			case _ansiStyles.default.gray.close:
			case _ansiStyles.default.white.close:
			case _ansiStyles.default.yellow.close:
			case _ansiStyles.default.bgRed.close:
			case _ansiStyles.default.bgGreen.close:
			case _ansiStyles.default.bgYellow.close:
			case _ansiStyles.default.inverse.close:
			case _ansiStyles.default.dim.close:
			case _ansiStyles.default.bold.close:
			case _ansiStyles.default.reset.open:
			case _ansiStyles.default.reset.close: return "</>";
			case _ansiStyles.default.red.open: return "<red>";
			case _ansiStyles.default.green.open: return "<green>";
			case _ansiStyles.default.cyan.open: return "<cyan>";
			case _ansiStyles.default.gray.open: return "<gray>";
			case _ansiStyles.default.white.open: return "<white>";
			case _ansiStyles.default.yellow.open: return "<yellow>";
			case _ansiStyles.default.bgRed.open: return "<bgRed>";
			case _ansiStyles.default.bgGreen.open: return "<bgGreen>";
			case _ansiStyles.default.bgYellow.open: return "<bgYellow>";
			case _ansiStyles.default.inverse.open: return "<inverse>";
			case _ansiStyles.default.dim.open: return "<dim>";
			case _ansiStyles.default.bold.open: return "<bold>";
			default: return "";
		}
	});
	const test = (val) => typeof val === "string" && !!val.match((0, _ansiRegex.default)());
	exports.test = test;
	const serialize = (val, config, indentation, depth, refs, printer) => printer(toHumanReadableAnsi(val), config, indentation, depth, refs);
	exports.serialize = serialize;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/DOMCollection.js
var require_DOMCollection = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var _collections = require_collections();
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const SPACE = " ";
	const OBJECT_NAMES = ["DOMStringMap", "NamedNodeMap"];
	const ARRAY_REGEXP = /^(HTML\w*Collection|NodeList)$/;
	const testName = (name) => OBJECT_NAMES.indexOf(name) !== -1 || ARRAY_REGEXP.test(name);
	const test = (val) => val && val.constructor && !!val.constructor.name && testName(val.constructor.name);
	exports.test = test;
	const isNamedNodeMap = (collection) => collection.constructor.name === "NamedNodeMap";
	const serialize = (collection, config, indentation, depth, refs, printer) => {
		const name = collection.constructor.name;
		if (++depth > config.maxDepth) return "[" + name + "]";
		return (config.min ? "" : name + SPACE) + (OBJECT_NAMES.indexOf(name) !== -1 ? "{" + (0, _collections.printObjectProperties)(isNamedNodeMap(collection) ? Array.from(collection).reduce((props, attribute) => {
			props[attribute.name] = attribute.value;
			return props;
		}, {}) : { ...collection }, config, indentation, depth, refs, printer) + "}" : "[" + (0, _collections.printListItems)(Array.from(collection), config, indentation, depth, refs, printer) + "]");
	};
	exports.serialize = serialize;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/lib/escapeHTML.js
var require_escapeHTML = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = escapeHTML;
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	function escapeHTML(str) {
		return str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
	}
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/lib/markup.js
var require_markup = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.printText = exports.printProps = exports.printElementAsLeaf = exports.printElement = exports.printComment = exports.printChildren = void 0;
	var _escapeHTML = _interopRequireDefault(require_escapeHTML());
	function _interopRequireDefault(obj) {
		return obj && obj.__esModule ? obj : { default: obj };
	}
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const printProps = (keys, props, config, indentation, depth, refs, printer) => {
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
	exports.printProps = printProps;
	const printChildren = (children, config, indentation, depth, refs, printer) => children.map((child) => config.spacingOuter + indentation + (typeof child === "string" ? printText(child, config) : printer(child, config, indentation, depth, refs))).join("");
	exports.printChildren = printChildren;
	const printText = (text, config) => {
		const contentColor = config.colors.content;
		return contentColor.open + (0, _escapeHTML.default)(text) + contentColor.close;
	};
	exports.printText = printText;
	const printComment = (comment, config) => {
		const commentColor = config.colors.comment;
		return commentColor.open + "<!--" + (0, _escapeHTML.default)(comment) + "-->" + commentColor.close;
	};
	exports.printComment = printComment;
	const printElement = (type, printedProps, printedChildren, config, indentation) => {
		const tagColor = config.colors.tag;
		return tagColor.open + "<" + type + (printedProps && tagColor.close + printedProps + config.spacingOuter + indentation + tagColor.open) + (printedChildren ? ">" + tagColor.close + printedChildren + config.spacingOuter + indentation + tagColor.open + "</" + type : (printedProps && !config.min ? "" : " ") + "/") + ">" + tagColor.close;
	};
	exports.printElement = printElement;
	const printElementAsLeaf = (type, config) => {
		const tagColor = config.colors.tag;
		return tagColor.open + "<" + type + tagColor.close + " …" + tagColor.open + " />" + tagColor.close;
	};
	exports.printElementAsLeaf = printElementAsLeaf;
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/DOMElement.js
var require_DOMElement = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var _markup = require_markup();
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const ELEMENT_NODE = 1;
	const TEXT_NODE = 3;
	const COMMENT_NODE = 8;
	const FRAGMENT_NODE = 11;
	const ELEMENT_REGEXP = /^((HTML|SVG)\w*)?Element$/;
	const testHasAttribute = (val) => {
		try {
			return typeof val.hasAttribute === "function" && val.hasAttribute("is");
		} catch {
			return false;
		}
	};
	const testNode = (val) => {
		const constructorName = val.constructor.name;
		const { nodeType, tagName } = val;
		const isCustomElement = typeof tagName === "string" && tagName.includes("-") || testHasAttribute(val);
		return nodeType === ELEMENT_NODE && (ELEMENT_REGEXP.test(constructorName) || isCustomElement) || nodeType === TEXT_NODE && constructorName === "Text" || nodeType === COMMENT_NODE && constructorName === "Comment" || nodeType === FRAGMENT_NODE && constructorName === "DocumentFragment";
	};
	const test = (val) => {
		var _val$constructor;
		return (val === null || val === void 0 ? void 0 : (_val$constructor = val.constructor) === null || _val$constructor === void 0 ? void 0 : _val$constructor.name) && testNode(val);
	};
	exports.test = test;
	function nodeIsText(node) {
		return node.nodeType === TEXT_NODE;
	}
	function nodeIsComment(node) {
		return node.nodeType === COMMENT_NODE;
	}
	function nodeIsFragment(node) {
		return node.nodeType === FRAGMENT_NODE;
	}
	const serialize = (node, config, indentation, depth, refs, printer) => {
		if (nodeIsText(node)) return (0, _markup.printText)(node.data, config);
		if (nodeIsComment(node)) return (0, _markup.printComment)(node.data, config);
		const type = nodeIsFragment(node) ? "DocumentFragment" : node.tagName.toLowerCase();
		if (++depth > config.maxDepth) return (0, _markup.printElementAsLeaf)(type, config);
		return (0, _markup.printElement)(type, (0, _markup.printProps)(nodeIsFragment(node) ? [] : Array.from(node.attributes).map((attr) => attr.name).sort(), nodeIsFragment(node) ? {} : Array.from(node.attributes).reduce((props, attribute) => {
			props[attribute.name] = attribute.value;
			return props;
		}, {}), config, indentation + config.indent, depth, refs, printer), (0, _markup.printChildren)(Array.prototype.slice.call(node.childNodes || node.children), config, indentation + config.indent, depth, refs, printer), config, indentation);
	};
	exports.serialize = serialize;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/Immutable.js
var require_Immutable = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var _collections = require_collections();
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const IS_ITERABLE_SENTINEL = "@@__IMMUTABLE_ITERABLE__@@";
	const IS_LIST_SENTINEL = "@@__IMMUTABLE_LIST__@@";
	const IS_KEYED_SENTINEL = "@@__IMMUTABLE_KEYED__@@";
	const IS_MAP_SENTINEL = "@@__IMMUTABLE_MAP__@@";
	const IS_ORDERED_SENTINEL = "@@__IMMUTABLE_ORDERED__@@";
	const IS_RECORD_SENTINEL = "@@__IMMUTABLE_RECORD__@@";
	const IS_SEQ_SENTINEL = "@@__IMMUTABLE_SEQ__@@";
	const IS_SET_SENTINEL = "@@__IMMUTABLE_SET__@@";
	const IS_STACK_SENTINEL = "@@__IMMUTABLE_STACK__@@";
	const getImmutableName = (name) => "Immutable." + name;
	const printAsLeaf = (name) => "[" + name + "]";
	const LAZY = "…";
	const printImmutableEntries = (val, config, indentation, depth, refs, printer, type) => ++depth > config.maxDepth ? printAsLeaf(getImmutableName(type)) : getImmutableName(type) + " {" + (0, _collections.printIteratorEntries)(val.entries(), config, indentation, depth, refs, printer) + "}";
	function getRecordEntries(val) {
		let i = 0;
		return { next() {
			if (i < val._keys.length) {
				const key = val._keys[i++];
				return {
					done: false,
					value: [key, val.get(key)]
				};
			}
			return {
				done: true,
				value: void 0
			};
		} };
	}
	const printImmutableRecord = (val, config, indentation, depth, refs, printer) => {
		const name = getImmutableName(val._name || "Record");
		return ++depth > config.maxDepth ? printAsLeaf(name) : name + " {" + (0, _collections.printIteratorEntries)(getRecordEntries(val), config, indentation, depth, refs, printer) + "}";
	};
	const printImmutableSeq = (val, config, indentation, depth, refs, printer) => {
		const name = getImmutableName("Seq");
		if (++depth > config.maxDepth) return printAsLeaf(name);
		if (val[IS_KEYED_SENTINEL]) return name + " {" + (val._iter || val._object ? (0, _collections.printIteratorEntries)(val.entries(), config, indentation, depth, refs, printer) : LAZY) + "}";
		return name + " [" + (val._iter || val._array || val._collection || val._iterable ? (0, _collections.printIteratorValues)(val.values(), config, indentation, depth, refs, printer) : LAZY) + "]";
	};
	const printImmutableValues = (val, config, indentation, depth, refs, printer, type) => ++depth > config.maxDepth ? printAsLeaf(getImmutableName(type)) : getImmutableName(type) + " [" + (0, _collections.printIteratorValues)(val.values(), config, indentation, depth, refs, printer) + "]";
	const serialize = (val, config, indentation, depth, refs, printer) => {
		if (val[IS_MAP_SENTINEL]) return printImmutableEntries(val, config, indentation, depth, refs, printer, val[IS_ORDERED_SENTINEL] ? "OrderedMap" : "Map");
		if (val[IS_LIST_SENTINEL]) return printImmutableValues(val, config, indentation, depth, refs, printer, "List");
		if (val[IS_SET_SENTINEL]) return printImmutableValues(val, config, indentation, depth, refs, printer, val[IS_ORDERED_SENTINEL] ? "OrderedSet" : "Set");
		if (val[IS_STACK_SENTINEL]) return printImmutableValues(val, config, indentation, depth, refs, printer, "Stack");
		if (val[IS_SEQ_SENTINEL]) return printImmutableSeq(val, config, indentation, depth, refs, printer);
		return printImmutableRecord(val, config, indentation, depth, refs, printer);
	};
	exports.serialize = serialize;
	const test = (val) => val && (val[IS_ITERABLE_SENTINEL] === true || val[IS_RECORD_SENTINEL] === true);
	exports.test = test;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/react-is/cjs/react-is.production.min.js
/** @license React v17.0.2
* react-is.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_is_production_min = /* @__PURE__ */ __commonJSMin(((exports) => {
	var b = 60103;
	var c = 60106;
	var d = 60107;
	var e = 60108;
	var f = 60114;
	var g = 60109;
	var h = 60110;
	var k = 60112;
	var l = 60113;
	var m = 60120;
	var n = 60115;
	var p = 60116;
	var q = 60121;
	var r = 60122;
	var u = 60117;
	var v = 60129;
	var w = 60131;
	if ("function" === typeof Symbol && Symbol.for) {
		var x = Symbol.for;
		b = x("react.element");
		c = x("react.portal");
		d = x("react.fragment");
		e = x("react.strict_mode");
		f = x("react.profiler");
		g = x("react.provider");
		h = x("react.context");
		k = x("react.forward_ref");
		l = x("react.suspense");
		m = x("react.suspense_list");
		n = x("react.memo");
		p = x("react.lazy");
		q = x("react.block");
		r = x("react.server.block");
		u = x("react.fundamental");
		v = x("react.debug_trace_mode");
		w = x("react.legacy_hidden");
	}
	function y(a) {
		if ("object" === typeof a && null !== a) {
			var t = a.$$typeof;
			switch (t) {
				case b: switch (a = a.type, a) {
					case d:
					case f:
					case e:
					case l:
					case m: return a;
					default: switch (a = a && a.$$typeof, a) {
						case h:
						case k:
						case p:
						case n:
						case g: return a;
						default: return t;
					}
				}
				case c: return t;
			}
		}
	}
	var z = g;
	var A = b;
	var B = k;
	var C = d;
	var D = p;
	var E = n;
	var F = c;
	var G = f;
	var H = e;
	var I = l;
	exports.ContextConsumer = h;
	exports.ContextProvider = z;
	exports.Element = A;
	exports.ForwardRef = B;
	exports.Fragment = C;
	exports.Lazy = D;
	exports.Memo = E;
	exports.Portal = F;
	exports.Profiler = G;
	exports.StrictMode = H;
	exports.Suspense = I;
	exports.isAsyncMode = function() {
		return !1;
	};
	exports.isConcurrentMode = function() {
		return !1;
	};
	exports.isContextConsumer = function(a) {
		return y(a) === h;
	};
	exports.isContextProvider = function(a) {
		return y(a) === g;
	};
	exports.isElement = function(a) {
		return "object" === typeof a && null !== a && a.$$typeof === b;
	};
	exports.isForwardRef = function(a) {
		return y(a) === k;
	};
	exports.isFragment = function(a) {
		return y(a) === d;
	};
	exports.isLazy = function(a) {
		return y(a) === p;
	};
	exports.isMemo = function(a) {
		return y(a) === n;
	};
	exports.isPortal = function(a) {
		return y(a) === c;
	};
	exports.isProfiler = function(a) {
		return y(a) === f;
	};
	exports.isStrictMode = function(a) {
		return y(a) === e;
	};
	exports.isSuspense = function(a) {
		return y(a) === l;
	};
	exports.isValidElementType = function(a) {
		return "string" === typeof a || "function" === typeof a || a === d || a === f || a === v || a === e || a === l || a === m || a === w || "object" === typeof a && null !== a && (a.$$typeof === p || a.$$typeof === n || a.$$typeof === g || a.$$typeof === h || a.$$typeof === k || a.$$typeof === u || a.$$typeof === q || a[0] === r) ? !0 : !1;
	};
	exports.typeOf = y;
}));
//#endregion
//#region ../../node_modules/react-is/index.js
var require_react_is = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_is_production_min();
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/ReactElement.js
var require_ReactElement = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var ReactIs = _interopRequireWildcard(require_react_is());
	var _markup = require_markup();
	function _getRequireWildcardCache(nodeInterop) {
		if (typeof WeakMap !== "function") return null;
		var cacheBabelInterop = /* @__PURE__ */ new WeakMap();
		var cacheNodeInterop = /* @__PURE__ */ new WeakMap();
		return (_getRequireWildcardCache = function(nodeInterop) {
			return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
		})(nodeInterop);
	}
	function _interopRequireWildcard(obj, nodeInterop) {
		if (!nodeInterop && obj && obj.__esModule) return obj;
		if (obj === null || typeof obj !== "object" && typeof obj !== "function") return { default: obj };
		var cache = _getRequireWildcardCache(nodeInterop);
		if (cache && cache.has(obj)) return cache.get(obj);
		var newObj = {};
		var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
		for (var key in obj) if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
			var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
			if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
			else newObj[key] = obj[key];
		}
		newObj.default = obj;
		if (cache) cache.set(obj, newObj);
		return newObj;
	}
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const getChildren = (arg, children = []) => {
		if (Array.isArray(arg)) arg.forEach((item) => {
			getChildren(item, children);
		});
		else if (arg != null && arg !== false) children.push(arg);
		return children;
	};
	const getType = (element) => {
		const type = element.type;
		if (typeof type === "string") return type;
		if (typeof type === "function") return type.displayName || type.name || "Unknown";
		if (ReactIs.isFragment(element)) return "React.Fragment";
		if (ReactIs.isSuspense(element)) return "React.Suspense";
		if (typeof type === "object" && type !== null) {
			if (ReactIs.isContextProvider(element)) return "Context.Provider";
			if (ReactIs.isContextConsumer(element)) return "Context.Consumer";
			if (ReactIs.isForwardRef(element)) {
				if (type.displayName) return type.displayName;
				const functionName = type.render.displayName || type.render.name || "";
				return functionName !== "" ? "ForwardRef(" + functionName + ")" : "ForwardRef";
			}
			if (ReactIs.isMemo(element)) {
				const functionName = type.displayName || type.type.displayName || type.type.name || "";
				return functionName !== "" ? "Memo(" + functionName + ")" : "Memo";
			}
		}
		return "UNDEFINED";
	};
	const getPropKeys = (element) => {
		const { props } = element;
		return Object.keys(props).filter((key) => key !== "children" && props[key] !== void 0).sort();
	};
	const serialize = (element, config, indentation, depth, refs, printer) => ++depth > config.maxDepth ? (0, _markup.printElementAsLeaf)(getType(element), config) : (0, _markup.printElement)(getType(element), (0, _markup.printProps)(getPropKeys(element), element.props, config, indentation + config.indent, depth, refs, printer), (0, _markup.printChildren)(getChildren(element.props.children), config, indentation + config.indent, depth, refs, printer), config, indentation);
	exports.serialize = serialize;
	const test = (val) => val != null && ReactIs.isElement(val);
	exports.test = test;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/pretty-format/build/plugins/ReactTestComponent.js
var require_ReactTestComponent = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.test = exports.serialize = exports.default = void 0;
	var _markup = require_markup();
	var global = (function() {
		if (typeof globalThis !== "undefined") return globalThis;
		else if (typeof global !== "undefined") return global;
		else if (typeof self !== "undefined") return self;
		else if (typeof window !== "undefined") return window;
		else return Function("return this")();
	})();
	var Symbol = global["jest-symbol-do-not-touch"] || global.Symbol;
	const testSymbol = typeof Symbol === "function" && Symbol.for ? Symbol.for("react.test.json") : 245830487;
	const getPropKeys = (object) => {
		const { props } = object;
		return props ? Object.keys(props).filter((key) => props[key] !== void 0).sort() : [];
	};
	const serialize = (object, config, indentation, depth, refs, printer) => ++depth > config.maxDepth ? (0, _markup.printElementAsLeaf)(object.type, config) : (0, _markup.printElement)(object.type, object.props ? (0, _markup.printProps)(getPropKeys(object), object.props, config, indentation + config.indent, depth, refs, printer) : "", object.children ? (0, _markup.printChildren)(object.children, config, indentation + config.indent, depth, refs, printer) : "", config, indentation);
	exports.serialize = serialize;
	const test = (val) => val && val.$$typeof === testSymbol;
	exports.test = test;
	exports.default = {
		serialize,
		test
	};
}));
//#endregion
//#region ../../node_modules/pretty-format/build/index.js
var require_build = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = exports.DEFAULT_OPTIONS = void 0;
	exports.format = format;
	exports.plugins = void 0;
	var _ansiStyles = _interopRequireDefault(require_ansi_styles());
	var _collections = require_collections();
	var _AsymmetricMatcher = _interopRequireDefault(require_AsymmetricMatcher());
	var _ConvertAnsi = _interopRequireDefault(require_ConvertAnsi());
	var _DOMCollection = _interopRequireDefault(require_DOMCollection());
	var _DOMElement = _interopRequireDefault(require_DOMElement());
	var _Immutable = _interopRequireDefault(require_Immutable());
	var _ReactElement = _interopRequireDefault(require_ReactElement());
	var _ReactTestComponent = _interopRequireDefault(require_ReactTestComponent());
	function _interopRequireDefault(obj) {
		return obj && obj.__esModule ? obj : { default: obj };
	}
	/**
	* Copyright (c) Facebook, Inc. and its affiliates. All Rights Reserved.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	const toString = Object.prototype.toString;
	const toISOString = Date.prototype.toISOString;
	const errorToString = Error.prototype.toString;
	const regExpToString = RegExp.prototype.toString;
	/**
	* Explicitly comparing typeof constructor to function avoids undefined as name
	* when mock identity-obj-proxy returns the key as the value for any key.
	*/
	const getConstructorName = (val) => typeof val.constructor === "function" && val.constructor.name || "Object";
	/** Is val is equal to global window object? Works even if it does not exist :) */
	const isWindow = (val) => typeof window !== "undefined" && val === window;
	const SYMBOL_REGEXP = /^Symbol\((.*)\)(.*)$/;
	const NEWLINE_REGEXP = /\n/gi;
	var PrettyFormatPluginError = class extends Error {
		constructor(message, stack) {
			super(message);
			this.stack = stack;
			this.name = this.constructor.name;
		}
	};
	function isToStringedArrayType(toStringed) {
		return toStringed === "[object Array]" || toStringed === "[object ArrayBuffer]" || toStringed === "[object DataView]" || toStringed === "[object Float32Array]" || toStringed === "[object Float64Array]" || toStringed === "[object Int8Array]" || toStringed === "[object Int16Array]" || toStringed === "[object Int32Array]" || toStringed === "[object Uint8Array]" || toStringed === "[object Uint8ClampedArray]" || toStringed === "[object Uint16Array]" || toStringed === "[object Uint32Array]";
	}
	function printNumber(val) {
		return Object.is(val, -0) ? "-0" : String(val);
	}
	function printBigInt(val) {
		return String(`${val}n`);
	}
	function printFunction(val, printFunctionName) {
		if (!printFunctionName) return "[Function]";
		return "[Function " + (val.name || "anonymous") + "]";
	}
	function printSymbol(val) {
		return String(val).replace(SYMBOL_REGEXP, "Symbol($1)");
	}
	function printError(val) {
		return "[" + errorToString.call(val) + "]";
	}
	/**
	* The first port of call for printing an object, handles most of the
	* data-types in JS.
	*/
	function printBasicValue(val, printFunctionName, escapeRegex, escapeString) {
		if (val === true || val === false) return "" + val;
		if (val === void 0) return "undefined";
		if (val === null) return "null";
		const typeOf = typeof val;
		if (typeOf === "number") return printNumber(val);
		if (typeOf === "bigint") return printBigInt(val);
		if (typeOf === "string") {
			if (escapeString) return "\"" + val.replace(/"|\\/g, "\\$&") + "\"";
			return "\"" + val + "\"";
		}
		if (typeOf === "function") return printFunction(val, printFunctionName);
		if (typeOf === "symbol") return printSymbol(val);
		const toStringed = toString.call(val);
		if (toStringed === "[object WeakMap]") return "WeakMap {}";
		if (toStringed === "[object WeakSet]") return "WeakSet {}";
		if (toStringed === "[object Function]" || toStringed === "[object GeneratorFunction]") return printFunction(val, printFunctionName);
		if (toStringed === "[object Symbol]") return printSymbol(val);
		if (toStringed === "[object Date]") return isNaN(+val) ? "Date { NaN }" : toISOString.call(val);
		if (toStringed === "[object Error]") return printError(val);
		if (toStringed === "[object RegExp]") {
			if (escapeRegex) return regExpToString.call(val).replace(/[\\^$*+?.()|[\]{}]/g, "\\$&");
			return regExpToString.call(val);
		}
		if (val instanceof Error) return printError(val);
		return null;
	}
	/**
	* Handles more complex objects ( such as objects with circular references.
	* maps and sets etc )
	*/
	function printComplexValue(val, config, indentation, depth, refs, hasCalledToJSON) {
		if (refs.indexOf(val) !== -1) return "[Circular]";
		refs = refs.slice();
		refs.push(val);
		const hitMaxDepth = ++depth > config.maxDepth;
		const min = config.min;
		if (config.callToJSON && !hitMaxDepth && val.toJSON && typeof val.toJSON === "function" && !hasCalledToJSON) return printer(val.toJSON(), config, indentation, depth, refs, true);
		const toStringed = toString.call(val);
		if (toStringed === "[object Arguments]") return hitMaxDepth ? "[Arguments]" : (min ? "" : "Arguments ") + "[" + (0, _collections.printListItems)(val, config, indentation, depth, refs, printer) + "]";
		if (isToStringedArrayType(toStringed)) return hitMaxDepth ? "[" + val.constructor.name + "]" : (min ? "" : !config.printBasicPrototype && val.constructor.name === "Array" ? "" : val.constructor.name + " ") + "[" + (0, _collections.printListItems)(val, config, indentation, depth, refs, printer) + "]";
		if (toStringed === "[object Map]") return hitMaxDepth ? "[Map]" : "Map {" + (0, _collections.printIteratorEntries)(val.entries(), config, indentation, depth, refs, printer, " => ") + "}";
		if (toStringed === "[object Set]") return hitMaxDepth ? "[Set]" : "Set {" + (0, _collections.printIteratorValues)(val.values(), config, indentation, depth, refs, printer) + "}";
		return hitMaxDepth || isWindow(val) ? "[" + getConstructorName(val) + "]" : (min ? "" : !config.printBasicPrototype && getConstructorName(val) === "Object" ? "" : getConstructorName(val) + " ") + "{" + (0, _collections.printObjectProperties)(val, config, indentation, depth, refs, printer) + "}";
	}
	function isNewPlugin(plugin) {
		return plugin.serialize != null;
	}
	function printPlugin(plugin, val, config, indentation, depth, refs) {
		let printed;
		try {
			printed = isNewPlugin(plugin) ? plugin.serialize(val, config, indentation, depth, refs, printer) : plugin.print(val, (valChild) => printer(valChild, config, indentation, depth, refs), (str) => {
				const indentationNext = indentation + config.indent;
				return indentationNext + str.replace(NEWLINE_REGEXP, "\n" + indentationNext);
			}, {
				edgeSpacing: config.spacingOuter,
				min: config.min,
				spacing: config.spacingInner
			}, config.colors);
		} catch (error) {
			throw new PrettyFormatPluginError(error.message, error.stack);
		}
		if (typeof printed !== "string") throw new Error(`pretty-format: Plugin must return type "string" but instead returned "${typeof printed}".`);
		return printed;
	}
	function findPlugin(plugins, val) {
		for (let p = 0; p < plugins.length; p++) try {
			if (plugins[p].test(val)) return plugins[p];
		} catch (error) {
			throw new PrettyFormatPluginError(error.message, error.stack);
		}
		return null;
	}
	function printer(val, config, indentation, depth, refs, hasCalledToJSON) {
		const plugin = findPlugin(config.plugins, val);
		if (plugin !== null) return printPlugin(plugin, val, config, indentation, depth, refs);
		const basicResult = printBasicValue(val, config.printFunctionName, config.escapeRegex, config.escapeString);
		if (basicResult !== null) return basicResult;
		return printComplexValue(val, config, indentation, depth, refs, hasCalledToJSON);
	}
	const DEFAULT_THEME = {
		comment: "gray",
		content: "reset",
		prop: "yellow",
		tag: "cyan",
		value: "green"
	};
	const DEFAULT_THEME_KEYS = Object.keys(DEFAULT_THEME);
	const DEFAULT_OPTIONS = {
		callToJSON: true,
		compareKeys: void 0,
		escapeRegex: false,
		escapeString: true,
		highlight: false,
		indent: 2,
		maxDepth: Infinity,
		min: false,
		plugins: [],
		printBasicPrototype: true,
		printFunctionName: true,
		theme: DEFAULT_THEME
	};
	exports.DEFAULT_OPTIONS = DEFAULT_OPTIONS;
	function validateOptions(options) {
		Object.keys(options).forEach((key) => {
			if (!DEFAULT_OPTIONS.hasOwnProperty(key)) throw new Error(`pretty-format: Unknown option "${key}".`);
		});
		if (options.min && options.indent !== void 0 && options.indent !== 0) throw new Error("pretty-format: Options \"min\" and \"indent\" cannot be used together.");
		if (options.theme !== void 0) {
			if (options.theme === null) throw new Error("pretty-format: Option \"theme\" must not be null.");
			if (typeof options.theme !== "object") throw new Error(`pretty-format: Option "theme" must be of type "object" but instead received "${typeof options.theme}".`);
		}
	}
	const getColorsHighlight = (options) => DEFAULT_THEME_KEYS.reduce((colors, key) => {
		const value = options.theme && options.theme[key] !== void 0 ? options.theme[key] : DEFAULT_THEME[key];
		const color = value && _ansiStyles.default[value];
		if (color && typeof color.close === "string" && typeof color.open === "string") colors[key] = color;
		else throw new Error(`pretty-format: Option "theme" has a key "${key}" whose value "${value}" is undefined in ansi-styles.`);
		return colors;
	}, Object.create(null));
	const getColorsEmpty = () => DEFAULT_THEME_KEYS.reduce((colors, key) => {
		colors[key] = {
			close: "",
			open: ""
		};
		return colors;
	}, Object.create(null));
	const getPrintFunctionName = (options) => options && options.printFunctionName !== void 0 ? options.printFunctionName : DEFAULT_OPTIONS.printFunctionName;
	const getEscapeRegex = (options) => options && options.escapeRegex !== void 0 ? options.escapeRegex : DEFAULT_OPTIONS.escapeRegex;
	const getEscapeString = (options) => options && options.escapeString !== void 0 ? options.escapeString : DEFAULT_OPTIONS.escapeString;
	const getConfig = (options) => {
		var _options$printBasicPr;
		return {
			callToJSON: options && options.callToJSON !== void 0 ? options.callToJSON : DEFAULT_OPTIONS.callToJSON,
			colors: options && options.highlight ? getColorsHighlight(options) : getColorsEmpty(),
			compareKeys: options && typeof options.compareKeys === "function" ? options.compareKeys : DEFAULT_OPTIONS.compareKeys,
			escapeRegex: getEscapeRegex(options),
			escapeString: getEscapeString(options),
			indent: options && options.min ? "" : createIndent(options && options.indent !== void 0 ? options.indent : DEFAULT_OPTIONS.indent),
			maxDepth: options && options.maxDepth !== void 0 ? options.maxDepth : DEFAULT_OPTIONS.maxDepth,
			min: options && options.min !== void 0 ? options.min : DEFAULT_OPTIONS.min,
			plugins: options && options.plugins !== void 0 ? options.plugins : DEFAULT_OPTIONS.plugins,
			printBasicPrototype: (_options$printBasicPr = options === null || options === void 0 ? void 0 : options.printBasicPrototype) !== null && _options$printBasicPr !== void 0 ? _options$printBasicPr : true,
			printFunctionName: getPrintFunctionName(options),
			spacingInner: options && options.min ? " " : "\n",
			spacingOuter: options && options.min ? "" : "\n"
		};
	};
	function createIndent(indent) {
		return new Array(indent + 1).join(" ");
	}
	/**
	* Returns a presentation string of your `val` object
	* @param val any potential JavaScript object
	* @param options Custom settings
	*/
	function format(val, options) {
		if (options) {
			validateOptions(options);
			if (options.plugins) {
				const plugin = findPlugin(options.plugins, val);
				if (plugin !== null) return printPlugin(plugin, val, getConfig(options), "", 0, []);
			}
		}
		const basicResult = printBasicValue(val, getPrintFunctionName(options), getEscapeRegex(options), getEscapeString(options));
		if (basicResult !== null) return basicResult;
		return printComplexValue(val, getConfig(options), "", 0, []);
	}
	exports.plugins = {
		AsymmetricMatcher: _AsymmetricMatcher.default,
		ConvertAnsi: _ConvertAnsi.default,
		DOMCollection: _DOMCollection.default,
		DOMElement: _DOMElement.default,
		Immutable: _Immutable.default,
		ReactElement: _ReactElement.default,
		ReactTestComponent: _ReactTestComponent.default
	};
	exports.default = format;
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/polyfills/array.from.mjs
function isCallable(fn) {
	return typeof fn === "function" || toStr.call(fn) === "[object Function]";
}
function toInteger(value) {
	var number = Number(value);
	if (isNaN(number)) return 0;
	if (number === 0 || !isFinite(number)) return number;
	return (number > 0 ? 1 : -1) * Math.floor(Math.abs(number));
}
function toLength(value) {
	var len = toInteger(value);
	return Math.min(Math.max(len, 0), maxSafeInteger);
}
/**
* Creates an array from an iterable object.
* @param iterable An iterable object to convert to an array.
*/
/**
* Creates an array from an iterable object.
* @param iterable An iterable object to convert to an array.
* @param mapfn A mapping function to call on every element of the array.
* @param thisArg Value of 'this' used to invoke the mapfn.
*/
function arrayFrom(arrayLike, mapFn) {
	var C = Array;
	var items = Object(arrayLike);
	if (arrayLike == null) throw new TypeError("Array.from requires an array-like object - not null or undefined");
	if (typeof mapFn !== "undefined") {
		if (!isCallable(mapFn)) throw new TypeError("Array.from: when provided, the second argument must be a function");
	}
	var len = toLength(items.length);
	var A = isCallable(C) ? Object(new C(len)) : new Array(len);
	var k = 0;
	var kValue;
	while (k < len) {
		kValue = items[k];
		if (mapFn) A[k] = mapFn(kValue, k);
		else A[k] = kValue;
		k += 1;
	}
	A.length = len;
	return A;
}
var toStr, maxSafeInteger;
var init_array_from = __esmMin((() => {
	toStr = Object.prototype.toString;
	maxSafeInteger = Math.pow(2, 53) - 1;
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/polyfills/SetLike.mjs
function _typeof$1(o) {
	"@babel/helpers - typeof";
	return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$1(o);
}
function _classCallCheck(instance, Constructor) {
	if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(target, props) {
	for (var i = 0; i < props.length; i++) {
		var descriptor = props[i];
		descriptor.enumerable = descriptor.enumerable || false;
		descriptor.configurable = true;
		if ("value" in descriptor) descriptor.writable = true;
		Object.defineProperty(target, _toPropertyKey$1(descriptor.key), descriptor);
	}
}
function _createClass(Constructor, protoProps, staticProps) {
	if (protoProps) _defineProperties(Constructor.prototype, protoProps);
	if (staticProps) _defineProperties(Constructor, staticProps);
	Object.defineProperty(Constructor, "prototype", { writable: false });
	return Constructor;
}
function _defineProperty$1(obj, key, value) {
	key = _toPropertyKey$1(key);
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function _toPropertyKey$1(arg) {
	var key = _toPrimitive$1(arg, "string");
	return _typeof$1(key) === "symbol" ? key : String(key);
}
function _toPrimitive$1(input, hint) {
	if (_typeof$1(input) !== "object" || input === null) return input;
	var prim = input[Symbol.toPrimitive];
	if (prim !== void 0) {
		var res = prim.call(input, hint || "default");
		if (_typeof$1(res) !== "object") return res;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return (hint === "string" ? String : Number)(input);
}
var SetLike, SetLike_default;
var init_SetLike = __esmMin((() => {
	SetLike = /*#__PURE__*/ function() {
		function SetLike() {
			var items = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
			_classCallCheck(this, SetLike);
			_defineProperty$1(this, "items", void 0);
			this.items = items;
		}
		_createClass(SetLike, [
			{
				key: "add",
				value: function add(value) {
					if (this.has(value) === false) this.items.push(value);
					return this;
				}
			},
			{
				key: "clear",
				value: function clear() {
					this.items = [];
				}
			},
			{
				key: "delete",
				value: function _delete(value) {
					var previousLength = this.items.length;
					this.items = this.items.filter(function(item) {
						return item !== value;
					});
					return previousLength !== this.items.length;
				}
			},
			{
				key: "forEach",
				value: function forEach(callbackfn) {
					var _this = this;
					this.items.forEach(function(item) {
						callbackfn(item, item, _this);
					});
				}
			},
			{
				key: "has",
				value: function has(value) {
					return this.items.indexOf(value) !== -1;
				}
			},
			{
				key: "size",
				get: function get() {
					return this.items.length;
				}
			}
		]);
		return SetLike;
	}();
	SetLike_default = typeof Set === "undefined" ? Set : SetLike;
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/getRole.mjs
/**
* Safe Element.localName for all supported environments
* @param element
*/
function getLocalName(element) {
	var _element$localName;
	return (_element$localName = element.localName) !== null && _element$localName !== void 0 ? _element$localName : element.tagName.toLowerCase();
}
/**
*
* @param element
* @param role The role used for this element. This is specified to control whether you want to use the implicit or explicit role.
*/
function hasGlobalAriaAttributes(element, role) {
	return [
		"aria-atomic",
		"aria-busy",
		"aria-controls",
		"aria-current",
		"aria-description",
		"aria-describedby",
		"aria-details",
		"aria-dropeffect",
		"aria-flowto",
		"aria-grabbed",
		"aria-hidden",
		"aria-keyshortcuts",
		"aria-label",
		"aria-labelledby",
		"aria-live",
		"aria-owns",
		"aria-relevant",
		"aria-roledescription"
	].some(function(attributeName) {
		var _prohibitedAttributes;
		return element.hasAttribute(attributeName) && !((_prohibitedAttributes = prohibitedAttributes[role]) !== null && _prohibitedAttributes !== void 0 && _prohibitedAttributes.has(attributeName));
	});
}
function ignorePresentationalRole(element, implicitRole) {
	return hasGlobalAriaAttributes(element, implicitRole);
}
function getRole(element) {
	var explicitRole = getExplicitRole(element);
	if (explicitRole === null || presentationRoles.indexOf(explicitRole) !== -1) {
		var implicitRole = getImplicitRole(element);
		if (presentationRoles.indexOf(explicitRole || "") === -1 || ignorePresentationalRole(element, implicitRole || "")) return implicitRole;
	}
	return explicitRole;
}
function getImplicitRole(element) {
	var mappedByTag = localNameToRoleMappings[getLocalName(element)];
	if (mappedByTag !== void 0) return mappedByTag;
	switch (getLocalName(element)) {
		case "a":
		case "area":
		case "link":
			if (element.hasAttribute("href")) return "link";
			break;
		case "img":
			if (element.getAttribute("alt") === "" && !ignorePresentationalRole(element, "img")) return "presentation";
			return "img";
		case "input":
			var type = element.type;
			switch (type) {
				case "button":
				case "image":
				case "reset":
				case "submit": return "button";
				case "checkbox":
				case "radio": return type;
				case "range": return "slider";
				case "email":
				case "tel":
				case "text":
				case "url":
					if (element.hasAttribute("list")) return "combobox";
					return "textbox";
				case "search":
					if (element.hasAttribute("list")) return "combobox";
					return "searchbox";
				case "number": return "spinbutton";
				default: return null;
			}
		case "select":
			if (element.hasAttribute("multiple") || element.size > 1) return "listbox";
			return "combobox";
	}
	return null;
}
function getExplicitRole(element) {
	var role = element.getAttribute("role");
	if (role !== null) {
		var explicitRole = role.trim().split(" ")[0];
		if (explicitRole.length > 0) return explicitRole;
	}
	return null;
}
var localNameToRoleMappings, prohibitedAttributes;
var init_getRole = __esmMin((() => {
	init_util();
	localNameToRoleMappings = {
		article: "article",
		aside: "complementary",
		button: "button",
		datalist: "listbox",
		dd: "definition",
		details: "group",
		dialog: "dialog",
		dt: "term",
		fieldset: "group",
		figure: "figure",
		form: "form",
		footer: "contentinfo",
		h1: "heading",
		h2: "heading",
		h3: "heading",
		h4: "heading",
		h5: "heading",
		h6: "heading",
		header: "banner",
		hr: "separator",
		html: "document",
		legend: "legend",
		li: "listitem",
		math: "math",
		main: "main",
		menu: "list",
		nav: "navigation",
		ol: "list",
		optgroup: "group",
		option: "option",
		output: "status",
		progress: "progressbar",
		section: "region",
		summary: "button",
		table: "table",
		tbody: "rowgroup",
		textarea: "textbox",
		tfoot: "rowgroup",
		td: "cell",
		th: "columnheader",
		thead: "rowgroup",
		tr: "row",
		ul: "list"
	};
	prohibitedAttributes = {
		caption: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		code: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		deletion: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		emphasis: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		generic: /* @__PURE__ */ new Set([
			"aria-label",
			"aria-labelledby",
			"aria-roledescription"
		]),
		insertion: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		none: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		paragraph: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		presentation: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		strong: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		subscript: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		superscript: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"])
	};
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/util.mjs
function isElement(node) {
	return node !== null && node.nodeType === node.ELEMENT_NODE;
}
function isHTMLTableCaptionElement(node) {
	return isElement(node) && getLocalName(node) === "caption";
}
function isHTMLInputElement(node) {
	return isElement(node) && getLocalName(node) === "input";
}
function isHTMLOptGroupElement(node) {
	return isElement(node) && getLocalName(node) === "optgroup";
}
function isHTMLSelectElement(node) {
	return isElement(node) && getLocalName(node) === "select";
}
function isHTMLTableElement(node) {
	return isElement(node) && getLocalName(node) === "table";
}
function isHTMLTextAreaElement(node) {
	return isElement(node) && getLocalName(node) === "textarea";
}
function safeWindow(node) {
	var defaultView = (node.ownerDocument === null ? node : node.ownerDocument).defaultView;
	if (defaultView === null) throw new TypeError("no window available");
	return defaultView;
}
function isHTMLFieldSetElement(node) {
	return isElement(node) && getLocalName(node) === "fieldset";
}
function isHTMLLegendElement(node) {
	return isElement(node) && getLocalName(node) === "legend";
}
function isHTMLSlotElement(node) {
	return isElement(node) && getLocalName(node) === "slot";
}
function isSVGElement(node) {
	return isElement(node) && node.ownerSVGElement !== void 0;
}
function isSVGSVGElement(node) {
	return isElement(node) && getLocalName(node) === "svg";
}
function isSVGTitleElement(node) {
	return isSVGElement(node) && getLocalName(node) === "title";
}
/**
*
* @param {Node} node -
* @param {string} attributeName -
* @returns {Element[]} -
*/
function queryIdRefs(node, attributeName) {
	if (isElement(node) && node.hasAttribute(attributeName)) {
		var ids = node.getAttribute(attributeName).split(" ");
		var root = node.getRootNode ? node.getRootNode() : node.ownerDocument;
		return ids.map(function(id) {
			return root.getElementById(id);
		}).filter(function(element) {
			return element !== null;
		});
	}
	return [];
}
function hasAnyConcreteRoles(node, roles) {
	if (isElement(node)) return roles.indexOf(getRole(node)) !== -1;
	return false;
}
var presentationRoles;
var init_util = __esmMin((() => {
	init_getRole();
	presentationRoles = ["presentation", "none"];
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/accessible-name-and-description.mjs
/**
*  A string of characters where all carriage returns, newlines, tabs, and form-feeds are replaced with a single space, and multiple spaces are reduced to a single space. The string contains only character data; it does not contain any markup.
*/
/**
* interface for an options-bag where `window.getComputedStyle` can be mocked
*/
/**
*
* @param {string} string -
* @returns {FlatString} -
*/
function asFlatString(s) {
	return s.trim().replace(/\s\s+/g, " ");
}
/**
*
* @param node -
* @param options - These are not optional to prevent accidentally calling it without options in `computeAccessibleName`
* @returns {boolean} -
*/
function isHidden(node, getComputedStyleImplementation) {
	if (!isElement(node)) return false;
	if (node.hasAttribute("hidden") || node.getAttribute("aria-hidden") === "true") return true;
	var style = getComputedStyleImplementation(node);
	return style.getPropertyValue("display") === "none" || style.getPropertyValue("visibility") === "hidden";
}
/**
* @param {Node} node -
* @returns {boolean} - As defined in step 2E of https://w3c.github.io/accname/#mapping_additional_nd_te
*/
function isControl(node) {
	return hasAnyConcreteRoles(node, [
		"button",
		"combobox",
		"listbox",
		"textbox"
	]) || hasAbstractRole(node, "range");
}
function hasAbstractRole(node, role) {
	if (!isElement(node)) return false;
	switch (role) {
		case "range": return hasAnyConcreteRoles(node, [
			"meter",
			"progressbar",
			"scrollbar",
			"slider",
			"spinbutton"
		]);
		default: throw new TypeError("No knowledge about abstract role '".concat(role, "'. This is likely a bug :("));
	}
}
/**
* element.querySelectorAll but also considers owned tree
* @param element
* @param selectors
*/
function querySelectorAllSubtree(element, selectors) {
	var elements = arrayFrom(element.querySelectorAll(selectors));
	queryIdRefs(element, "aria-owns").forEach(function(root) {
		elements.push.apply(elements, arrayFrom(root.querySelectorAll(selectors)));
	});
	return elements;
}
function querySelectedOptions(listbox) {
	if (isHTMLSelectElement(listbox)) return listbox.selectedOptions || querySelectorAllSubtree(listbox, "[selected]");
	return querySelectorAllSubtree(listbox, "[aria-selected=\"true\"]");
}
function isMarkedPresentational(node) {
	return hasAnyConcreteRoles(node, presentationRoles);
}
/**
* Elements specifically listed in html-aam
*
* We don't need this for `label` or `legend` elements.
* Their implicit roles already allow "naming from content".
*
* sources:
*
* - https://w3c.github.io/html-aam/#table-element
*/
function isNativeHostLanguageTextAlternativeElement(node) {
	return isHTMLTableCaptionElement(node);
}
/**
* https://w3c.github.io/aria/#namefromcontent
*/
function allowsNameFromContent(node) {
	return hasAnyConcreteRoles(node, [
		"button",
		"cell",
		"checkbox",
		"columnheader",
		"gridcell",
		"heading",
		"label",
		"legend",
		"link",
		"menuitem",
		"menuitemcheckbox",
		"menuitemradio",
		"option",
		"radio",
		"row",
		"rowheader",
		"switch",
		"tab",
		"tooltip",
		"treeitem"
	]);
}
/**
* TODO https://github.com/eps1lon/dom-accessibility-api/issues/100
*/
function isDescendantOfNativeHostLanguageTextAlternativeElement(node) {
	return false;
}
function getValueOfTextbox(element) {
	if (isHTMLInputElement(element) || isHTMLTextAreaElement(element)) return element.value;
	return element.textContent || "";
}
function getTextualContent(declaration) {
	var content = declaration.getPropertyValue("content");
	if (/^["'].*["']$/.test(content)) return content.slice(1, -1);
	return "";
}
/**
* https://html.spec.whatwg.org/multipage/forms.html#category-label
* TODO: form-associated custom elements
* @param element
*/
function isLabelableElement(element) {
	var localName = getLocalName(element);
	return localName === "button" || localName === "input" && element.getAttribute("type") !== "hidden" || localName === "meter" || localName === "output" || localName === "progress" || localName === "select" || localName === "textarea";
}
/**
* > [...], then the first such descendant in tree order is the label element's labeled control.
* -- https://html.spec.whatwg.org/multipage/forms.html#labeled-control
* @param element
*/
function findLabelableElement(element) {
	if (isLabelableElement(element)) return element;
	var labelableElement = null;
	element.childNodes.forEach(function(childNode) {
		if (labelableElement === null && isElement(childNode)) {
			var descendantLabelableElement = findLabelableElement(childNode);
			if (descendantLabelableElement !== null) labelableElement = descendantLabelableElement;
		}
	});
	return labelableElement;
}
/**
* Polyfill of HTMLLabelElement.control
* https://html.spec.whatwg.org/multipage/forms.html#labeled-control
* @param label
*/
function getControlOfLabel(label) {
	if (label.control !== void 0) return label.control;
	var htmlFor = label.getAttribute("for");
	if (htmlFor !== null) return label.ownerDocument.getElementById(htmlFor);
	return findLabelableElement(label);
}
/**
* Polyfill of HTMLInputElement.labels
* https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/labels
* @param element
*/
function getLabels(element) {
	var labelsProperty = element.labels;
	if (labelsProperty === null) return labelsProperty;
	if (labelsProperty !== void 0) return arrayFrom(labelsProperty);
	if (!isLabelableElement(element)) return null;
	var document = element.ownerDocument;
	return arrayFrom(document.querySelectorAll("label")).filter(function(label) {
		return getControlOfLabel(label) === element;
	});
}
/**
* Gets the contents of a slot used for computing the accname
* @param slot
*/
function getSlotContents(slot) {
	var assignedNodes = slot.assignedNodes();
	if (assignedNodes.length === 0) return arrayFrom(slot.childNodes);
	return assignedNodes;
}
/**
* implements https://w3c.github.io/accname/#mapping_additional_nd_te
* @param root
* @param options
* @returns
*/
function computeTextAlternative(root) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	var consultedNodes = new SetLike_default();
	var window = safeWindow(root);
	var _options$compute = options.compute, compute = _options$compute === void 0 ? "name" : _options$compute, _options$computedStyl = options.computedStyleSupportsPseudoElements, computedStyleSupportsPseudoElements = _options$computedStyl === void 0 ? options.getComputedStyle !== void 0 : _options$computedStyl, _options$getComputedS = options.getComputedStyle, getComputedStyle = _options$getComputedS === void 0 ? window.getComputedStyle.bind(window) : _options$getComputedS, _options$hidden = options.hidden, hidden = _options$hidden === void 0 ? false : _options$hidden;
	function computeMiscTextAlternative(node, context) {
		var accumulatedText = "";
		if (isElement(node) && computedStyleSupportsPseudoElements) {
			var beforeContent = getTextualContent(getComputedStyle(node, "::before"));
			accumulatedText = "".concat(beforeContent, " ").concat(accumulatedText);
		}
		(isHTMLSlotElement(node) ? getSlotContents(node) : arrayFrom(node.childNodes).concat(queryIdRefs(node, "aria-owns"))).forEach(function(child) {
			var result = computeTextAlternative(child, {
				isEmbeddedInLabel: context.isEmbeddedInLabel,
				isReferenced: false,
				recursion: true
			});
			var separator = (isElement(child) ? getComputedStyle(child).getPropertyValue("display") : "inline") !== "inline" ? " " : "";
			accumulatedText += "".concat(separator).concat(result).concat(separator);
		});
		if (isElement(node) && computedStyleSupportsPseudoElements) {
			var afterContent = getTextualContent(getComputedStyle(node, "::after"));
			accumulatedText = "".concat(accumulatedText, " ").concat(afterContent);
		}
		return accumulatedText.trim();
	}
	/**
	*
	* @param element
	* @param attributeName
	* @returns A string non-empty string or `null`
	*/
	function useAttribute(element, attributeName) {
		var attribute = element.getAttributeNode(attributeName);
		if (attribute !== null && !consultedNodes.has(attribute) && attribute.value.trim() !== "") {
			consultedNodes.add(attribute);
			return attribute.value;
		}
		return null;
	}
	function computeTooltipAttributeValue(node) {
		if (!isElement(node)) return null;
		return useAttribute(node, "title");
	}
	function computeElementTextAlternative(node) {
		if (!isElement(node)) return null;
		if (isHTMLFieldSetElement(node)) {
			consultedNodes.add(node);
			var children = arrayFrom(node.childNodes);
			for (var i = 0; i < children.length; i += 1) {
				var child = children[i];
				if (isHTMLLegendElement(child)) return computeTextAlternative(child, {
					isEmbeddedInLabel: false,
					isReferenced: false,
					recursion: false
				});
			}
		} else if (isHTMLTableElement(node)) {
			consultedNodes.add(node);
			var _children = arrayFrom(node.childNodes);
			for (var _i = 0; _i < _children.length; _i += 1) {
				var _child = _children[_i];
				if (isHTMLTableCaptionElement(_child)) return computeTextAlternative(_child, {
					isEmbeddedInLabel: false,
					isReferenced: false,
					recursion: false
				});
			}
		} else if (isSVGSVGElement(node)) {
			consultedNodes.add(node);
			var _children2 = arrayFrom(node.childNodes);
			for (var _i2 = 0; _i2 < _children2.length; _i2 += 1) {
				var _child2 = _children2[_i2];
				if (isSVGTitleElement(_child2)) return _child2.textContent;
			}
			return null;
		} else if (getLocalName(node) === "img" || getLocalName(node) === "area") {
			var nameFromAlt = useAttribute(node, "alt");
			if (nameFromAlt !== null) return nameFromAlt;
		} else if (isHTMLOptGroupElement(node)) {
			var nameFromLabel = useAttribute(node, "label");
			if (nameFromLabel !== null) return nameFromLabel;
		}
		if (isHTMLInputElement(node) && (node.type === "button" || node.type === "submit" || node.type === "reset")) {
			var nameFromValue = useAttribute(node, "value");
			if (nameFromValue !== null) return nameFromValue;
			if (node.type === "submit") return "Submit";
			if (node.type === "reset") return "Reset";
		}
		var labels = getLabels(node);
		if (labels !== null && labels.length !== 0) {
			consultedNodes.add(node);
			return arrayFrom(labels).map(function(element) {
				return computeTextAlternative(element, {
					isEmbeddedInLabel: true,
					isReferenced: false,
					recursion: true
				});
			}).filter(function(label) {
				return label.length > 0;
			}).join(" ");
		}
		if (isHTMLInputElement(node) && node.type === "image") {
			var _nameFromAlt = useAttribute(node, "alt");
			if (_nameFromAlt !== null) return _nameFromAlt;
			var nameFromTitle = useAttribute(node, "title");
			if (nameFromTitle !== null) return nameFromTitle;
			return "Submit Query";
		}
		if (hasAnyConcreteRoles(node, ["button"])) {
			var nameFromSubTree = computeMiscTextAlternative(node, {
				isEmbeddedInLabel: false,
				isReferenced: false
			});
			if (nameFromSubTree !== "") return nameFromSubTree;
		}
		return null;
	}
	function computeTextAlternative(current, context) {
		if (consultedNodes.has(current)) return "";
		if (!hidden && isHidden(current, getComputedStyle) && !context.isReferenced) {
			consultedNodes.add(current);
			return "";
		}
		var labelAttributeNode = isElement(current) ? current.getAttributeNode("aria-labelledby") : null;
		var labelElements = labelAttributeNode !== null && !consultedNodes.has(labelAttributeNode) ? queryIdRefs(current, "aria-labelledby") : [];
		if (compute === "name" && !context.isReferenced && labelElements.length > 0) {
			consultedNodes.add(labelAttributeNode);
			return labelElements.map(function(element) {
				return computeTextAlternative(element, {
					isEmbeddedInLabel: context.isEmbeddedInLabel,
					isReferenced: true,
					recursion: false
				});
			}).join(" ");
		}
		var skipToStep2E = context.recursion && isControl(current) && compute === "name";
		if (!skipToStep2E) {
			var ariaLabel = (isElement(current) && current.getAttribute("aria-label") || "").trim();
			if (ariaLabel !== "" && compute === "name") {
				consultedNodes.add(current);
				return ariaLabel;
			}
			if (!isMarkedPresentational(current)) {
				var elementTextAlternative = computeElementTextAlternative(current);
				if (elementTextAlternative !== null) {
					consultedNodes.add(current);
					return elementTextAlternative;
				}
			}
		}
		if (hasAnyConcreteRoles(current, ["menu"])) {
			consultedNodes.add(current);
			return "";
		}
		if (skipToStep2E || context.isEmbeddedInLabel || context.isReferenced) {
			if (hasAnyConcreteRoles(current, ["combobox", "listbox"])) {
				consultedNodes.add(current);
				var selectedOptions = querySelectedOptions(current);
				if (selectedOptions.length === 0) return isHTMLInputElement(current) ? current.value : "";
				return arrayFrom(selectedOptions).map(function(selectedOption) {
					return computeTextAlternative(selectedOption, {
						isEmbeddedInLabel: context.isEmbeddedInLabel,
						isReferenced: false,
						recursion: true
					});
				}).join(" ");
			}
			if (hasAbstractRole(current, "range")) {
				consultedNodes.add(current);
				if (current.hasAttribute("aria-valuetext")) return current.getAttribute("aria-valuetext");
				if (current.hasAttribute("aria-valuenow")) return current.getAttribute("aria-valuenow");
				return current.getAttribute("value") || "";
			}
			if (hasAnyConcreteRoles(current, ["textbox"])) {
				consultedNodes.add(current);
				return getValueOfTextbox(current);
			}
		}
		if (allowsNameFromContent(current) || isElement(current) && context.isReferenced || isNativeHostLanguageTextAlternativeElement(current) || isDescendantOfNativeHostLanguageTextAlternativeElement(current)) {
			var accumulatedText2F = computeMiscTextAlternative(current, {
				isEmbeddedInLabel: context.isEmbeddedInLabel,
				isReferenced: false
			});
			if (accumulatedText2F !== "") {
				consultedNodes.add(current);
				return accumulatedText2F;
			}
		}
		if (current.nodeType === current.TEXT_NODE) {
			consultedNodes.add(current);
			return current.textContent || "";
		}
		if (context.recursion) {
			consultedNodes.add(current);
			return computeMiscTextAlternative(current, {
				isEmbeddedInLabel: context.isEmbeddedInLabel,
				isReferenced: false
			});
		}
		var tooltipAttributeValue = computeTooltipAttributeValue(current);
		if (tooltipAttributeValue !== null) {
			consultedNodes.add(current);
			return tooltipAttributeValue;
		}
		consultedNodes.add(current);
		return "";
	}
	return asFlatString(computeTextAlternative(root, {
		isEmbeddedInLabel: false,
		isReferenced: compute === "description",
		recursion: false
	}));
}
var init_accessible_name_and_description = __esmMin((() => {
	init_array_from();
	init_SetLike();
	init_util();
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/accessible-description.mjs
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty(obj, key, value) {
	key = _toPropertyKey(key);
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function _toPropertyKey(arg) {
	var key = _toPrimitive(arg, "string");
	return _typeof(key) === "symbol" ? key : String(key);
}
function _toPrimitive(input, hint) {
	if (_typeof(input) !== "object" || input === null) return input;
	var prim = input[Symbol.toPrimitive];
	if (prim !== void 0) {
		var res = prim.call(input, hint || "default");
		if (_typeof(res) !== "object") return res;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return (hint === "string" ? String : Number)(input);
}
/**
* @param root
* @param options
* @returns
*/
function computeAccessibleDescription(root) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	var description = queryIdRefs(root, "aria-describedby").map(function(element) {
		return computeTextAlternative(element, _objectSpread(_objectSpread({}, options), {}, { compute: "description" }));
	}).join(" ");
	if (description === "") {
		var ariaDescription = root.getAttribute("aria-description");
		description = ariaDescription === null ? "" : ariaDescription;
	}
	if (description === "") {
		var title = root.getAttribute("title");
		description = title === null ? "" : title;
	}
	return description;
}
var init_accessible_description = __esmMin((() => {
	init_accessible_name_and_description();
	init_util();
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/accessible-name.mjs
/**
* https://w3c.github.io/aria/#namefromprohibited
*/
function prohibitsNaming(node) {
	return hasAnyConcreteRoles(node, [
		"caption",
		"code",
		"deletion",
		"emphasis",
		"generic",
		"insertion",
		"none",
		"paragraph",
		"presentation",
		"strong",
		"subscript",
		"superscript"
	]);
}
/**
* implements https://w3c.github.io/accname/#mapping_additional_nd_name
* @param root
* @param options
* @returns
*/
function computeAccessibleName(root) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	if (prohibitsNaming(root)) return "";
	return computeTextAlternative(root, options);
}
var init_accessible_name = __esmMin((() => {
	init_accessible_name_and_description();
	init_util();
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/is-inaccessible.mjs
var init_is_inaccessible = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/index.mjs
var init_dist = __esmMin((() => {
	init_accessible_description();
	init_accessible_name();
	init_getRole();
	init_is_inaccessible();
}));
//#endregion
//#region ../../node_modules/lz-string/libs/lz-string.js
var require_lz_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var LZString = (function() {
		var f = String.fromCharCode;
		var keyStrBase64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
		var keyStrUriSafe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
		var baseReverseDic = {};
		function getBaseValue(alphabet, character) {
			if (!baseReverseDic[alphabet]) {
				baseReverseDic[alphabet] = {};
				for (var i = 0; i < alphabet.length; i++) baseReverseDic[alphabet][alphabet.charAt(i)] = i;
			}
			return baseReverseDic[alphabet][character];
		}
		var LZString = {
			compressToBase64: function(input) {
				if (input == null) return "";
				var res = LZString._compress(input, 6, function(a) {
					return keyStrBase64.charAt(a);
				});
				switch (res.length % 4) {
					default:
					case 0: return res;
					case 1: return res + "===";
					case 2: return res + "==";
					case 3: return res + "=";
				}
			},
			decompressFromBase64: function(input) {
				if (input == null) return "";
				if (input == "") return null;
				return LZString._decompress(input.length, 32, function(index) {
					return getBaseValue(keyStrBase64, input.charAt(index));
				});
			},
			compressToUTF16: function(input) {
				if (input == null) return "";
				return LZString._compress(input, 15, function(a) {
					return f(a + 32);
				}) + " ";
			},
			decompressFromUTF16: function(compressed) {
				if (compressed == null) return "";
				if (compressed == "") return null;
				return LZString._decompress(compressed.length, 16384, function(index) {
					return compressed.charCodeAt(index) - 32;
				});
			},
			compressToUint8Array: function(uncompressed) {
				var compressed = LZString.compress(uncompressed);
				var buf = new Uint8Array(compressed.length * 2);
				for (var i = 0, TotalLen = compressed.length; i < TotalLen; i++) {
					var current_value = compressed.charCodeAt(i);
					buf[i * 2] = current_value >>> 8;
					buf[i * 2 + 1] = current_value % 256;
				}
				return buf;
			},
			decompressFromUint8Array: function(compressed) {
				if (compressed === null || compressed === void 0) return LZString.decompress(compressed);
				else {
					var buf = new Array(compressed.length / 2);
					for (var i = 0, TotalLen = buf.length; i < TotalLen; i++) buf[i] = compressed[i * 2] * 256 + compressed[i * 2 + 1];
					var result = [];
					buf.forEach(function(c) {
						result.push(f(c));
					});
					return LZString.decompress(result.join(""));
				}
			},
			compressToEncodedURIComponent: function(input) {
				if (input == null) return "";
				return LZString._compress(input, 6, function(a) {
					return keyStrUriSafe.charAt(a);
				});
			},
			decompressFromEncodedURIComponent: function(input) {
				if (input == null) return "";
				if (input == "") return null;
				input = input.replace(/ /g, "+");
				return LZString._decompress(input.length, 32, function(index) {
					return getBaseValue(keyStrUriSafe, input.charAt(index));
				});
			},
			compress: function(uncompressed) {
				return LZString._compress(uncompressed, 16, function(a) {
					return f(a);
				});
			},
			_compress: function(uncompressed, bitsPerChar, getCharFromInt) {
				if (uncompressed == null) return "";
				var i, value, context_dictionary = {}, context_dictionaryToCreate = {}, context_c = "", context_wc = "", context_w = "", context_enlargeIn = 2, context_dictSize = 3, context_numBits = 2, context_data = [], context_data_val = 0, context_data_position = 0, ii;
				for (ii = 0; ii < uncompressed.length; ii += 1) {
					context_c = uncompressed.charAt(ii);
					if (!Object.prototype.hasOwnProperty.call(context_dictionary, context_c)) {
						context_dictionary[context_c] = context_dictSize++;
						context_dictionaryToCreate[context_c] = true;
					}
					context_wc = context_w + context_c;
					if (Object.prototype.hasOwnProperty.call(context_dictionary, context_wc)) context_w = context_wc;
					else {
						if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
							if (context_w.charCodeAt(0) < 256) {
								for (i = 0; i < context_numBits; i++) {
									context_data_val = context_data_val << 1;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
								}
								value = context_w.charCodeAt(0);
								for (i = 0; i < 8; i++) {
									context_data_val = context_data_val << 1 | value & 1;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
									value = value >> 1;
								}
							} else {
								value = 1;
								for (i = 0; i < context_numBits; i++) {
									context_data_val = context_data_val << 1 | value;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
									value = 0;
								}
								value = context_w.charCodeAt(0);
								for (i = 0; i < 16; i++) {
									context_data_val = context_data_val << 1 | value & 1;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
									value = value >> 1;
								}
							}
							context_enlargeIn--;
							if (context_enlargeIn == 0) {
								context_enlargeIn = Math.pow(2, context_numBits);
								context_numBits++;
							}
							delete context_dictionaryToCreate[context_w];
						} else {
							value = context_dictionary[context_w];
							for (i = 0; i < context_numBits; i++) {
								context_data_val = context_data_val << 1 | value & 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = value >> 1;
							}
						}
						context_enlargeIn--;
						if (context_enlargeIn == 0) {
							context_enlargeIn = Math.pow(2, context_numBits);
							context_numBits++;
						}
						context_dictionary[context_wc] = context_dictSize++;
						context_w = String(context_c);
					}
				}
				if (context_w !== "") {
					if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
						if (context_w.charCodeAt(0) < 256) {
							for (i = 0; i < context_numBits; i++) {
								context_data_val = context_data_val << 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
							}
							value = context_w.charCodeAt(0);
							for (i = 0; i < 8; i++) {
								context_data_val = context_data_val << 1 | value & 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = value >> 1;
							}
						} else {
							value = 1;
							for (i = 0; i < context_numBits; i++) {
								context_data_val = context_data_val << 1 | value;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = 0;
							}
							value = context_w.charCodeAt(0);
							for (i = 0; i < 16; i++) {
								context_data_val = context_data_val << 1 | value & 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = value >> 1;
							}
						}
						context_enlargeIn--;
						if (context_enlargeIn == 0) {
							context_enlargeIn = Math.pow(2, context_numBits);
							context_numBits++;
						}
						delete context_dictionaryToCreate[context_w];
					} else {
						value = context_dictionary[context_w];
						for (i = 0; i < context_numBits; i++) {
							context_data_val = context_data_val << 1 | value & 1;
							if (context_data_position == bitsPerChar - 1) {
								context_data_position = 0;
								context_data.push(getCharFromInt(context_data_val));
								context_data_val = 0;
							} else context_data_position++;
							value = value >> 1;
						}
					}
					context_enlargeIn--;
					if (context_enlargeIn == 0) {
						context_enlargeIn = Math.pow(2, context_numBits);
						context_numBits++;
					}
				}
				value = 2;
				for (i = 0; i < context_numBits; i++) {
					context_data_val = context_data_val << 1 | value & 1;
					if (context_data_position == bitsPerChar - 1) {
						context_data_position = 0;
						context_data.push(getCharFromInt(context_data_val));
						context_data_val = 0;
					} else context_data_position++;
					value = value >> 1;
				}
				while (true) {
					context_data_val = context_data_val << 1;
					if (context_data_position == bitsPerChar - 1) {
						context_data.push(getCharFromInt(context_data_val));
						break;
					} else context_data_position++;
				}
				return context_data.join("");
			},
			decompress: function(compressed) {
				if (compressed == null) return "";
				if (compressed == "") return null;
				return LZString._decompress(compressed.length, 32768, function(index) {
					return compressed.charCodeAt(index);
				});
			},
			_decompress: function(length, resetValue, getNextValue) {
				var dictionary = [], enlargeIn = 4, dictSize = 4, numBits = 3, entry = "", result = [], i, w, bits, resb, maxpower, power, c, data = {
					val: getNextValue(0),
					position: resetValue,
					index: 1
				};
				for (i = 0; i < 3; i += 1) dictionary[i] = i;
				bits = 0;
				maxpower = Math.pow(2, 2);
				power = 1;
				while (power != maxpower) {
					resb = data.val & data.position;
					data.position >>= 1;
					if (data.position == 0) {
						data.position = resetValue;
						data.val = getNextValue(data.index++);
					}
					bits |= (resb > 0 ? 1 : 0) * power;
					power <<= 1;
				}
				switch (bits) {
					case 0:
						bits = 0;
						maxpower = Math.pow(2, 8);
						power = 1;
						while (power != maxpower) {
							resb = data.val & data.position;
							data.position >>= 1;
							if (data.position == 0) {
								data.position = resetValue;
								data.val = getNextValue(data.index++);
							}
							bits |= (resb > 0 ? 1 : 0) * power;
							power <<= 1;
						}
						c = f(bits);
						break;
					case 1:
						bits = 0;
						maxpower = Math.pow(2, 16);
						power = 1;
						while (power != maxpower) {
							resb = data.val & data.position;
							data.position >>= 1;
							if (data.position == 0) {
								data.position = resetValue;
								data.val = getNextValue(data.index++);
							}
							bits |= (resb > 0 ? 1 : 0) * power;
							power <<= 1;
						}
						c = f(bits);
						break;
					case 2: return "";
				}
				dictionary[3] = c;
				w = c;
				result.push(c);
				while (true) {
					if (data.index > length) return "";
					bits = 0;
					maxpower = Math.pow(2, numBits);
					power = 1;
					while (power != maxpower) {
						resb = data.val & data.position;
						data.position >>= 1;
						if (data.position == 0) {
							data.position = resetValue;
							data.val = getNextValue(data.index++);
						}
						bits |= (resb > 0 ? 1 : 0) * power;
						power <<= 1;
					}
					switch (c = bits) {
						case 0:
							bits = 0;
							maxpower = Math.pow(2, 8);
							power = 1;
							while (power != maxpower) {
								resb = data.val & data.position;
								data.position >>= 1;
								if (data.position == 0) {
									data.position = resetValue;
									data.val = getNextValue(data.index++);
								}
								bits |= (resb > 0 ? 1 : 0) * power;
								power <<= 1;
							}
							dictionary[dictSize++] = f(bits);
							c = dictSize - 1;
							enlargeIn--;
							break;
						case 1:
							bits = 0;
							maxpower = Math.pow(2, 16);
							power = 1;
							while (power != maxpower) {
								resb = data.val & data.position;
								data.position >>= 1;
								if (data.position == 0) {
									data.position = resetValue;
									data.val = getNextValue(data.index++);
								}
								bits |= (resb > 0 ? 1 : 0) * power;
								power <<= 1;
							}
							dictionary[dictSize++] = f(bits);
							c = dictSize - 1;
							enlargeIn--;
							break;
						case 2: return result.join("");
					}
					if (enlargeIn == 0) {
						enlargeIn = Math.pow(2, numBits);
						numBits++;
					}
					if (dictionary[c]) entry = dictionary[c];
					else if (c === dictSize) entry = w + w.charAt(0);
					else return null;
					result.push(entry);
					dictionary[dictSize++] = w + entry.charAt(0);
					enlargeIn--;
					w = entry;
					if (enlargeIn == 0) {
						enlargeIn = Math.pow(2, numBits);
						numBits++;
					}
				}
			}
		};
		return LZString;
	})();
	if (typeof define === "function" && define.amd) define(function() {
		return LZString;
	});
	else if (typeof module !== "undefined" && module != null) module.exports = LZString;
	else if (typeof angular !== "undefined" && angular != null) angular.module("LZString", []).factory("LZString", function() {
		return LZString;
	});
}));
//#endregion
//#region ../../node_modules/min-indent/index.js
var require_min_indent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (string) => {
		const match = string.match(/^[ \t]*(?=\S)/gm);
		if (!match) return 0;
		return match.reduce((r, a) => Math.min(r, a.length), Infinity);
	};
}));
//#endregion
//#region ../../node_modules/indent-string/index.js
var require_indent_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (string, count = 1, options) => {
		options = {
			indent: " ",
			includeEmptyLines: false,
			...options
		};
		if (typeof string !== "string") throw new TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof string}\``);
		if (typeof count !== "number") throw new TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof count}\``);
		if (typeof options.indent !== "string") throw new TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof options.indent}\``);
		if (count === 0) return string;
		const regex = options.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
		return string.replace(regex, options.indent.repeat(count));
	};
}));
//#endregion
//#region ../../node_modules/redent/index.js
var require_redent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const stripIndent = require_strip_indent();
	const indentString = require_indent_string();
	module.exports = (string, count = 0, options) => indentString(stripIndent(string), count, options);
}));
//#endregion
//#region ../../node_modules/css.escape/css.escape.js
var require_css_escape = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/*! https://mths.be/cssescape v1.5.1 by @mathias | MIT license */
	(function(root, factory) {
		if (typeof exports == "object") module.exports = factory(root);
		else if (typeof define == "function" && define.amd) define([], factory.bind(root, root));
		else factory(root);
	})(typeof global != "undefined" ? global : exports, function(root) {
		if (root.CSS && root.CSS.escape) return root.CSS.escape;
		var cssEscape = function(value) {
			if (arguments.length == 0) throw new TypeError("`CSS.escape` requires an argument.");
			var string = String(value);
			var length = string.length;
			var index = -1;
			var codeUnit;
			var result = "";
			var firstCodeUnit = string.charCodeAt(0);
			while (++index < length) {
				codeUnit = string.charCodeAt(index);
				if (codeUnit == 0) {
					result += "�";
					continue;
				}
				if (codeUnit >= 1 && codeUnit <= 31 || codeUnit == 127 || index == 0 && codeUnit >= 48 && codeUnit <= 57 || index == 1 && codeUnit >= 48 && codeUnit <= 57 && firstCodeUnit == 45) {
					result += "\\" + codeUnit.toString(16) + " ";
					continue;
				}
				if (index == 0 && length == 1 && codeUnit == 45) {
					result += "\\" + string.charAt(index);
					continue;
				}
				if (codeUnit >= 128 || codeUnit == 45 || codeUnit == 95 || codeUnit >= 48 && codeUnit <= 57 || codeUnit >= 65 && codeUnit <= 90 || codeUnit >= 97 && codeUnit <= 122) {
					result += string.charAt(index);
					continue;
				}
				result += "\\" + string.charAt(index);
			}
			return result;
		};
		if (!root.CSS) root.CSS = {};
		root.CSS.escape = cssEscape;
		return cssEscape;
	});
}));
//#endregion
//#region ../../node_modules/nanoid/index.browser.js
var nanoid;
var init_index_browser = __esmMin((() => {
	nanoid = (size = 21) => crypto.getRandomValues(new Uint8Array(size)).reduce((id, byte) => {
		byte &= 63;
		if (byte < 36) id += byte.toString(36);
		else if (byte < 62) id += (byte - 26).toString(36).toUpperCase();
		else if (byte > 62) id += "-";
		else id += "_";
		return id;
	}, "");
}));
//#endregion
//#region ../../node_modules/deepsignal/core/dist/deepsignal-core.module.js
var n, a, o, s, u, f, c, i, l, g, p, v, y, w, d, b, m, R;
var init_deepsignal_core_module = __esmMin((() => {
	init_signals_core_module();
	n = /* @__PURE__ */ new WeakMap();
	a = /* @__PURE__ */ new WeakMap();
	o = /* @__PURE__ */ new WeakMap();
	s = /* @__PURE__ */ new WeakSet();
	u = /* @__PURE__ */ new WeakMap();
	f = /^\$/;
	c = Object.getOwnPropertyDescriptor;
	i = !1;
	l = function(e) {
		if (!R(e)) throw new Error("This object can't be observed.");
		return a.has(e) || a.set(e, p(e, w)), a.get(e);
	};
	g = function(e, t) {
		i = !0;
		var r = e[t];
		try {
			i = !1;
		} catch (e) {}
		return r;
	};
	p = function(e, t) {
		var r = new Proxy(e, t);
		return s.add(r), r;
	};
	v = function() {
		throw new Error("Don't mutate the signals directly.");
	};
	y = function(e) {
		return function(s, u, l) {
			var g;
			if (i) return Reflect.get(s, u, l);
			var h = e || "$" === u[0];
			if (!e && h && Array.isArray(s)) {
				if ("$" === u) return o.has(s) || o.set(s, p(s, d)), o.get(s);
				h = "$length" === u;
			}
			n.has(l) || n.set(l, /* @__PURE__ */ new Map());
			var v = n.get(l), y = h ? u.replace(f, "") : u;
			if (v.has(y) || "function" != typeof (null == (g = c(s, y)) ? void 0 : g.get)) {
				var m = Reflect.get(s, y, l);
				if (h && "function" == typeof m) return;
				if ("symbol" == typeof y && b.has(y)) return m;
				v.has(y) || (R(m) && (a.has(m) || a.set(m, p(m, w)), m = a.get(m)), v.set(y, y$1(m)));
			} else v.set(y, g$1(function() {
				return Reflect.get(s, y, l);
			}));
			return h ? v.get(y) : v.get(y).value;
		};
	};
	w = {
		get: y(!1),
		set: function(r, o, s, i) {
			var l;
			if ("function" == typeof (null == (l = c(r, o)) ? void 0 : l.set)) return Reflect.set(r, o, s, i);
			n.has(i) || n.set(i, /* @__PURE__ */ new Map());
			var g = n.get(i);
			if ("$" === o[0]) {
				s instanceof l$1 || v();
				var h = o.replace(f, "");
				return g.set(h, s), Reflect.set(r, h, s.peek(), i);
			}
			var y = s;
			R(s) && (a.has(s) || a.set(s, p(s, w)), y = a.get(s));
			var d = !(o in r), b = Reflect.set(r, o, s, i);
			return g.has(o) ? g.get(o).value = y : g.set(o, y$1(y)), d && u.has(r) && u.get(r).value++, Array.isArray(r) && g.has("length") && (g.get("length").value = r.length), b;
		},
		deleteProperty: function(e, t) {
			"$" === t[0] && v();
			var r = n.get(a.get(e)), o = Reflect.deleteProperty(e, t);
			return r && r.has(t) && (r.get(t).value = void 0), u.has(e) && u.get(e).value++, o;
		},
		ownKeys: function(e) {
			return u.has(e) || u.set(e, y$1(0)), u._ = u.get(e).value, Reflect.ownKeys(e);
		}
	};
	d = {
		get: y(!0),
		set: v,
		deleteProperty: v
	};
	b = new Set(Object.getOwnPropertyNames(Symbol).map(function(e) {
		return Symbol[e];
	}).filter(function(e) {
		return "symbol" == typeof e;
	}));
	m = /* @__PURE__ */ new Set([Object, Array]);
	R = function(e) {
		return "object" == typeof e && null !== e && m.has(e.constructor) && !s.has(e);
	};
}));
//#endregion
//#region ../../node_modules/slash/index.js
function slash(path) {
	if (path.startsWith("\\\\?\\")) return path;
	return path.replace(/\\/g, "/");
}
var init_slash = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/picoquery/lib/string-util.js
/**
* @param {string} str
* @returns {string}
*/
function encodeString(str) {
	const len = str.length;
	if (len === 0) return "";
	let out = "";
	let lastPos = 0;
	let i = 0;
	outer: for (; i < len; i++) {
		let c = str.charCodeAt(i);
		while (c < 128) {
			if (noEscape[c] !== 1) {
				if (lastPos < i) out += str.slice(lastPos, i);
				lastPos = i + 1;
				out += hexTable[c];
			}
			if (++i === len) break outer;
			c = str.charCodeAt(i);
		}
		if (lastPos < i) out += str.slice(lastPos, i);
		if (c < 2048) {
			lastPos = i + 1;
			out += hexTable[192 | c >> 6] + hexTable[128 | c & 63];
			continue;
		}
		if (c < 55296 || c >= 57344) {
			lastPos = i + 1;
			out += hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
			continue;
		}
		++i;
		if (i >= len) throw new Error("URI malformed");
		const c2 = str.charCodeAt(i) & 1023;
		lastPos = i + 1;
		c = 65536 + ((c & 1023) << 10 | c2);
		out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
	}
	if (lastPos === 0) return str;
	if (lastPos < len) return out + str.slice(lastPos);
	return out;
}
var hexTable, noEscape;
var init_string_util = __esmMin((() => {
	hexTable = Array.from({ length: 256 }, (_, i) => "%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
	noEscape = new Int8Array([
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		0,
		0,
		1,
		1,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		1,
		0
	]);
}));
//#endregion
//#region ../../node_modules/picoquery/lib/shared.js
var defaultValueSerializer, defaultShouldSerializeObject, identityFunc, defaultOptions;
var init_shared = __esmMin((() => {
	init_string_util();
	defaultValueSerializer = (value) => {
		switch (typeof value) {
			case "string": return encodeString(value);
			case "bigint":
			case "boolean": return "" + value;
			case "number":
				if (Number.isFinite(value)) return value < 1e21 ? "" + value : encodeString("" + value);
				break;
		}
		if (value instanceof Date) return encodeString(value.toISOString());
		return "";
	};
	defaultShouldSerializeObject = (val) => {
		return val instanceof Date;
	};
	identityFunc = (v) => v;
	defaultOptions = {
		nesting: true,
		nestingSyntax: "dot",
		arrayRepeat: false,
		arrayRepeatSyntax: "repeat",
		delimiter: 38,
		valueDeserializer: identityFunc,
		valueSerializer: defaultValueSerializer,
		keyDeserializer: identityFunc,
		shouldSerializeObject: defaultShouldSerializeObject
	};
}));
//#endregion
//#region ../../node_modules/picoquery/lib/object-util.js
function isPrototypeKey(value) {
	return value === "__proto__" || value === "constructor" || value === "prototype";
}
function getDeepObject(obj, key, nextKey, forceObject, forceArray) {
	if (isPrototypeKey(key)) return obj;
	const currObj = obj[key];
	if (typeof currObj === "object" && currObj !== null) return currObj;
	if (!forceObject && (forceArray || typeof nextKey === "number" || typeof nextKey === "string" && nextKey * 0 === 0 && nextKey.indexOf(".") === -1)) return obj[key] = [];
	return obj[key] = {};
}
function stringifyObject(obj, options, depth = 0, parentKey, isProbableArray) {
	const { nestingSyntax = defaultOptions.nestingSyntax, arrayRepeat = defaultOptions.arrayRepeat, arrayRepeatSyntax = defaultOptions.arrayRepeatSyntax, nesting = defaultOptions.nesting, delimiter = defaultOptions.delimiter, valueSerializer = defaultOptions.valueSerializer, shouldSerializeObject = defaultOptions.shouldSerializeObject } = options;
	const strDelimiter = typeof delimiter === "number" ? String.fromCharCode(delimiter) : delimiter;
	const useArrayRepeatKey = isProbableArray === true && arrayRepeat;
	const shouldUseDot = nestingSyntax === "dot" || nestingSyntax === "js" && !isProbableArray;
	if (depth > MAX_DEPTH) return "";
	let result = "";
	let firstKey = true;
	let valueIsProbableArray = false;
	for (const key in obj) {
		const value = obj[key];
		if (value === void 0) continue;
		let path;
		if (parentKey) {
			path = parentKey;
			if (useArrayRepeatKey) {
				if (arrayRepeatSyntax === "bracket") path += strBracketPair;
			} else if (shouldUseDot) {
				path += strDot;
				path += key;
			} else {
				path += strBracketLeft;
				path += key;
				path += strBracketRight;
			}
		} else path = key;
		if (!firstKey) result += strDelimiter;
		if (typeof value === "object" && value !== null && !shouldSerializeObject(value)) {
			valueIsProbableArray = value.pop !== void 0;
			if (nesting || arrayRepeat && valueIsProbableArray) result += stringifyObject(value, options, depth + 1, path, valueIsProbableArray);
		} else {
			result += encodeString(path);
			result += "=";
			result += valueSerializer(value, key);
		}
		if (firstKey) firstKey = false;
	}
	return result;
}
var MAX_DEPTH, strBracketPair, strBracketLeft, strBracketRight, strDot;
var init_object_util = __esmMin((() => {
	init_shared();
	init_string_util();
	MAX_DEPTH = 20;
	strBracketPair = "[]";
	strBracketLeft = "[";
	strBracketRight = "]";
	strDot = ".";
}));
//#endregion
//#region ../../node_modules/picoquery/lib/decode-uri-component.js
function decodeURIComponent(uri) {
	let percentPosition = uri.indexOf("%");
	if (percentPosition === -1) return uri;
	const length = uri.length;
	let decoded = "";
	let last = 0;
	let codepoint = 0;
	let startOfOctets = percentPosition;
	let state = UTF8_ACCEPT;
	while (percentPosition > -1 && percentPosition < length) {
		const byte = hexCodeToInt(uri[percentPosition + 1], 4) | hexCodeToInt(uri[percentPosition + 2], 0);
		const type = UTF8_DATA[byte];
		state = UTF8_DATA[256 + state + type];
		codepoint = codepoint << 6 | byte & UTF8_DATA[364 + type];
		if (state === UTF8_ACCEPT) {
			decoded += uri.slice(last, startOfOctets);
			decoded += codepoint <= 65535 ? String.fromCharCode(codepoint) : String.fromCharCode(55232 + (codepoint >> 10), 56320 + (codepoint & 1023));
			codepoint = 0;
			last = percentPosition + 3;
			percentPosition = startOfOctets = uri.indexOf("%", last);
		} else if (state === UTF8_REJECT) return null;
		else {
			percentPosition += 3;
			if (percentPosition < length && uri.charCodeAt(percentPosition) === 37) continue;
			return null;
		}
	}
	return decoded + uri.slice(last);
}
function hexCodeToInt(c, shift) {
	const i = HEX[c];
	return i === void 0 ? 255 : i << shift;
}
var UTF8_ACCEPT, UTF8_REJECT, UTF8_DATA, HEX;
var init_decode_uri_component = __esmMin((() => {
	UTF8_ACCEPT = 12;
	UTF8_REJECT = 0;
	UTF8_DATA = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		4,
		4,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		6,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		8,
		7,
		7,
		10,
		9,
		9,
		9,
		11,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		12,
		0,
		0,
		0,
		0,
		24,
		36,
		48,
		60,
		72,
		84,
		96,
		0,
		12,
		12,
		12,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		24,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		48,
		48,
		48,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		48,
		48,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		48,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		127,
		63,
		63,
		63,
		0,
		31,
		15,
		15,
		15,
		7,
		7,
		7
	];
	HEX = {
		"0": 0,
		"1": 1,
		"2": 2,
		"3": 3,
		"4": 4,
		"5": 5,
		"6": 6,
		"7": 7,
		"8": 8,
		"9": 9,
		a: 10,
		A: 10,
		b: 11,
		B: 11,
		c: 12,
		C: 12,
		d: 13,
		D: 13,
		e: 14,
		E: 14,
		f: 15,
		F: 15
	};
}));
//#endregion
//#region ../../node_modules/picoquery/lib/parse.js
function computeKeySlice(input, startIndex, endIndex, keyHasPlus, shouldDecodeKey) {
	let chunk = input.substring(startIndex, endIndex);
	if (keyHasPlus) chunk = chunk.replace(regexPlus, " ");
	if (shouldDecodeKey) chunk = decodeURIComponent(chunk) || chunk;
	return chunk;
}
/**
* Parses a query string into an object
* @param {string} input
* @param {ParseOptions=} options
*/
function parse(input, options) {
	const { valueDeserializer = defaultOptions.valueDeserializer, keyDeserializer = defaultOptions.keyDeserializer, arrayRepeatSyntax = defaultOptions.arrayRepeatSyntax, nesting = defaultOptions.nesting, arrayRepeat = defaultOptions.arrayRepeat, nestingSyntax = defaultOptions.nestingSyntax, delimiter = defaultOptions.delimiter } = options ?? {};
	const charDelimiter = typeof delimiter === "string" ? delimiter.charCodeAt(0) : delimiter;
	const isJsNestingSyntax = nestingSyntax === "js";
	const result = new Empty();
	if (typeof input !== "string") return result;
	const inputLength = input.length;
	let value = "";
	let startingIndex = -1;
	let equalityIndex = -1;
	let keySeparatorIndex = -1;
	let currentObj = result;
	let lastKey = void 0;
	let currentKey = "";
	let keyChunk = "";
	let shouldDecodeKey = false;
	let shouldDecodeValue = false;
	let keyHasPlus = false;
	let valueHasPlus = false;
	let keyIsDot = false;
	let hasBothKeyValuePair = false;
	let c = 0;
	let arrayRepeatBracketIndex = -1;
	let prevIndex = -1;
	let prevChar = -1;
	for (let i = 0; i < inputLength + 1; i++) {
		c = i !== inputLength ? input.charCodeAt(i) : charDelimiter;
		if (c === charDelimiter) {
			hasBothKeyValuePair = equalityIndex > startingIndex;
			if (!hasBothKeyValuePair) equalityIndex = i;
			if (keySeparatorIndex !== equalityIndex - 1) {
				keyChunk = computeKeySlice(input, keySeparatorIndex + 1, arrayRepeatBracketIndex > -1 ? arrayRepeatBracketIndex : equalityIndex, keyHasPlus, shouldDecodeKey);
				currentKey = keyDeserializer(keyChunk);
				if (lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, isJsNestingSyntax && keyIsDot, void 0);
			}
			if (hasBothKeyValuePair || currentKey !== "") {
				if (hasBothKeyValuePair) {
					value = input.slice(equalityIndex + 1, i);
					if (valueHasPlus) value = value.replace(regexPlus, " ");
					if (shouldDecodeValue) value = decodeURIComponent(value) || value;
				}
				const newValue = valueDeserializer(value, currentKey);
				if (arrayRepeat) {
					const currentValue = currentObj[currentKey];
					if (currentValue === void 0) if (arrayRepeatBracketIndex > -1) currentObj[currentKey] = [newValue];
					else currentObj[currentKey] = newValue;
					else if (currentValue.pop) currentValue.push(newValue);
					else currentObj[currentKey] = [currentValue, newValue];
				} else currentObj[currentKey] = newValue;
			}
			value = "";
			startingIndex = i;
			equalityIndex = i;
			shouldDecodeKey = false;
			shouldDecodeValue = false;
			keyHasPlus = false;
			valueHasPlus = false;
			keyIsDot = false;
			arrayRepeatBracketIndex = -1;
			keySeparatorIndex = i;
			currentObj = result;
			lastKey = void 0;
			currentKey = "";
		} else if (c === 93) {
			if (arrayRepeat && arrayRepeatSyntax === "bracket") {
				if (prevChar === 91) arrayRepeatBracketIndex = prevIndex;
			}
			if (nesting && (nestingSyntax === "index" || isJsNestingSyntax) && equalityIndex <= startingIndex) {
				if (keySeparatorIndex !== prevIndex) {
					keyChunk = computeKeySlice(input, keySeparatorIndex + 1, i, keyHasPlus, shouldDecodeKey);
					currentKey = keyDeserializer(keyChunk);
					if (lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, void 0, void 0);
					lastKey = currentKey;
					keyHasPlus = false;
					shouldDecodeKey = false;
				}
				keySeparatorIndex = i;
				keyIsDot = false;
			}
		} else if (c === 46) {
			if (nesting && (nestingSyntax === "dot" || isJsNestingSyntax) && equalityIndex <= startingIndex) {
				if (keySeparatorIndex !== prevIndex) {
					keyChunk = computeKeySlice(input, keySeparatorIndex + 1, i, keyHasPlus, shouldDecodeKey);
					currentKey = keyDeserializer(keyChunk);
					if (lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, isJsNestingSyntax);
					lastKey = currentKey;
					keyHasPlus = false;
					shouldDecodeKey = false;
				}
				keyIsDot = true;
				keySeparatorIndex = i;
			}
		} else if (c === 91) {
			if (nesting && (nestingSyntax === "index" || isJsNestingSyntax) && equalityIndex <= startingIndex) {
				if (keySeparatorIndex !== prevIndex) {
					keyChunk = computeKeySlice(input, keySeparatorIndex + 1, i, keyHasPlus, shouldDecodeKey);
					currentKey = keyDeserializer(keyChunk);
					if (isJsNestingSyntax && lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, isJsNestingSyntax);
					lastKey = currentKey;
					keyHasPlus = false;
					shouldDecodeKey = false;
					keyIsDot = false;
				}
				keySeparatorIndex = i;
			}
		} else if (c === 61) if (equalityIndex <= startingIndex) equalityIndex = i;
		else shouldDecodeValue = true;
		else if (c === 43) if (equalityIndex > startingIndex) valueHasPlus = true;
		else keyHasPlus = true;
		else if (c === 37) if (equalityIndex > startingIndex) shouldDecodeValue = true;
		else shouldDecodeKey = true;
		prevIndex = i;
		prevChar = c;
	}
	return result;
}
var regexPlus, Empty;
var init_parse = __esmMin((() => {
	init_object_util();
	init_shared();
	init_decode_uri_component();
	regexPlus = /\+/g;
	Empty = function() {};
	Empty.prototype = Object.create(null);
}));
//#endregion
//#region ../../node_modules/picoquery/lib/stringify.js
/**
* @param {unknown} input Object to stringify
* @param {StringifyOptions=} options Stringify options
* @returns {string}
*/
function stringify$1(input, options) {
	if (input === null || typeof input !== "object") return "";
	return stringifyObject(input, options ?? {});
}
var init_stringify = __esmMin((() => {
	init_object_util();
}));
//#endregion
//#region ../../node_modules/picoquery/lib/main.js
var init_main = __esmMin((() => {
	init_parse();
	init_stringify();
	init_shared();
}));
//#endregion
//#region ../../node_modules/entities/lib/maps/entities.json
var require_entities = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		"Aacute": "Á",
		"aacute": "á",
		"Abreve": "Ă",
		"abreve": "ă",
		"ac": "∾",
		"acd": "∿",
		"acE": "∾̳",
		"Acirc": "Â",
		"acirc": "â",
		"acute": "´",
		"Acy": "А",
		"acy": "а",
		"AElig": "Æ",
		"aelig": "æ",
		"af": "⁡",
		"Afr": "𝔄",
		"afr": "𝔞",
		"Agrave": "À",
		"agrave": "à",
		"alefsym": "ℵ",
		"aleph": "ℵ",
		"Alpha": "Α",
		"alpha": "α",
		"Amacr": "Ā",
		"amacr": "ā",
		"amalg": "⨿",
		"amp": "&",
		"AMP": "&",
		"andand": "⩕",
		"And": "⩓",
		"and": "∧",
		"andd": "⩜",
		"andslope": "⩘",
		"andv": "⩚",
		"ang": "∠",
		"ange": "⦤",
		"angle": "∠",
		"angmsdaa": "⦨",
		"angmsdab": "⦩",
		"angmsdac": "⦪",
		"angmsdad": "⦫",
		"angmsdae": "⦬",
		"angmsdaf": "⦭",
		"angmsdag": "⦮",
		"angmsdah": "⦯",
		"angmsd": "∡",
		"angrt": "∟",
		"angrtvb": "⊾",
		"angrtvbd": "⦝",
		"angsph": "∢",
		"angst": "Å",
		"angzarr": "⍼",
		"Aogon": "Ą",
		"aogon": "ą",
		"Aopf": "𝔸",
		"aopf": "𝕒",
		"apacir": "⩯",
		"ap": "≈",
		"apE": "⩰",
		"ape": "≊",
		"apid": "≋",
		"apos": "'",
		"ApplyFunction": "⁡",
		"approx": "≈",
		"approxeq": "≊",
		"Aring": "Å",
		"aring": "å",
		"Ascr": "𝒜",
		"ascr": "𝒶",
		"Assign": "≔",
		"ast": "*",
		"asymp": "≈",
		"asympeq": "≍",
		"Atilde": "Ã",
		"atilde": "ã",
		"Auml": "Ä",
		"auml": "ä",
		"awconint": "∳",
		"awint": "⨑",
		"backcong": "≌",
		"backepsilon": "϶",
		"backprime": "‵",
		"backsim": "∽",
		"backsimeq": "⋍",
		"Backslash": "∖",
		"Barv": "⫧",
		"barvee": "⊽",
		"barwed": "⌅",
		"Barwed": "⌆",
		"barwedge": "⌅",
		"bbrk": "⎵",
		"bbrktbrk": "⎶",
		"bcong": "≌",
		"Bcy": "Б",
		"bcy": "б",
		"bdquo": "„",
		"becaus": "∵",
		"because": "∵",
		"Because": "∵",
		"bemptyv": "⦰",
		"bepsi": "϶",
		"bernou": "ℬ",
		"Bernoullis": "ℬ",
		"Beta": "Β",
		"beta": "β",
		"beth": "ℶ",
		"between": "≬",
		"Bfr": "𝔅",
		"bfr": "𝔟",
		"bigcap": "⋂",
		"bigcirc": "◯",
		"bigcup": "⋃",
		"bigodot": "⨀",
		"bigoplus": "⨁",
		"bigotimes": "⨂",
		"bigsqcup": "⨆",
		"bigstar": "★",
		"bigtriangledown": "▽",
		"bigtriangleup": "△",
		"biguplus": "⨄",
		"bigvee": "⋁",
		"bigwedge": "⋀",
		"bkarow": "⤍",
		"blacklozenge": "⧫",
		"blacksquare": "▪",
		"blacktriangle": "▴",
		"blacktriangledown": "▾",
		"blacktriangleleft": "◂",
		"blacktriangleright": "▸",
		"blank": "␣",
		"blk12": "▒",
		"blk14": "░",
		"blk34": "▓",
		"block": "█",
		"bne": "=⃥",
		"bnequiv": "≡⃥",
		"bNot": "⫭",
		"bnot": "⌐",
		"Bopf": "𝔹",
		"bopf": "𝕓",
		"bot": "⊥",
		"bottom": "⊥",
		"bowtie": "⋈",
		"boxbox": "⧉",
		"boxdl": "┐",
		"boxdL": "╕",
		"boxDl": "╖",
		"boxDL": "╗",
		"boxdr": "┌",
		"boxdR": "╒",
		"boxDr": "╓",
		"boxDR": "╔",
		"boxh": "─",
		"boxH": "═",
		"boxhd": "┬",
		"boxHd": "╤",
		"boxhD": "╥",
		"boxHD": "╦",
		"boxhu": "┴",
		"boxHu": "╧",
		"boxhU": "╨",
		"boxHU": "╩",
		"boxminus": "⊟",
		"boxplus": "⊞",
		"boxtimes": "⊠",
		"boxul": "┘",
		"boxuL": "╛",
		"boxUl": "╜",
		"boxUL": "╝",
		"boxur": "└",
		"boxuR": "╘",
		"boxUr": "╙",
		"boxUR": "╚",
		"boxv": "│",
		"boxV": "║",
		"boxvh": "┼",
		"boxvH": "╪",
		"boxVh": "╫",
		"boxVH": "╬",
		"boxvl": "┤",
		"boxvL": "╡",
		"boxVl": "╢",
		"boxVL": "╣",
		"boxvr": "├",
		"boxvR": "╞",
		"boxVr": "╟",
		"boxVR": "╠",
		"bprime": "‵",
		"breve": "˘",
		"Breve": "˘",
		"brvbar": "¦",
		"bscr": "𝒷",
		"Bscr": "ℬ",
		"bsemi": "⁏",
		"bsim": "∽",
		"bsime": "⋍",
		"bsolb": "⧅",
		"bsol": "\\",
		"bsolhsub": "⟈",
		"bull": "•",
		"bullet": "•",
		"bump": "≎",
		"bumpE": "⪮",
		"bumpe": "≏",
		"Bumpeq": "≎",
		"bumpeq": "≏",
		"Cacute": "Ć",
		"cacute": "ć",
		"capand": "⩄",
		"capbrcup": "⩉",
		"capcap": "⩋",
		"cap": "∩",
		"Cap": "⋒",
		"capcup": "⩇",
		"capdot": "⩀",
		"CapitalDifferentialD": "ⅅ",
		"caps": "∩︀",
		"caret": "⁁",
		"caron": "ˇ",
		"Cayleys": "ℭ",
		"ccaps": "⩍",
		"Ccaron": "Č",
		"ccaron": "č",
		"Ccedil": "Ç",
		"ccedil": "ç",
		"Ccirc": "Ĉ",
		"ccirc": "ĉ",
		"Cconint": "∰",
		"ccups": "⩌",
		"ccupssm": "⩐",
		"Cdot": "Ċ",
		"cdot": "ċ",
		"cedil": "¸",
		"Cedilla": "¸",
		"cemptyv": "⦲",
		"cent": "¢",
		"centerdot": "·",
		"CenterDot": "·",
		"cfr": "𝔠",
		"Cfr": "ℭ",
		"CHcy": "Ч",
		"chcy": "ч",
		"check": "✓",
		"checkmark": "✓",
		"Chi": "Χ",
		"chi": "χ",
		"circ": "ˆ",
		"circeq": "≗",
		"circlearrowleft": "↺",
		"circlearrowright": "↻",
		"circledast": "⊛",
		"circledcirc": "⊚",
		"circleddash": "⊝",
		"CircleDot": "⊙",
		"circledR": "®",
		"circledS": "Ⓢ",
		"CircleMinus": "⊖",
		"CirclePlus": "⊕",
		"CircleTimes": "⊗",
		"cir": "○",
		"cirE": "⧃",
		"cire": "≗",
		"cirfnint": "⨐",
		"cirmid": "⫯",
		"cirscir": "⧂",
		"ClockwiseContourIntegral": "∲",
		"CloseCurlyDoubleQuote": "”",
		"CloseCurlyQuote": "’",
		"clubs": "♣",
		"clubsuit": "♣",
		"colon": ":",
		"Colon": "∷",
		"Colone": "⩴",
		"colone": "≔",
		"coloneq": "≔",
		"comma": ",",
		"commat": "@",
		"comp": "∁",
		"compfn": "∘",
		"complement": "∁",
		"complexes": "ℂ",
		"cong": "≅",
		"congdot": "⩭",
		"Congruent": "≡",
		"conint": "∮",
		"Conint": "∯",
		"ContourIntegral": "∮",
		"copf": "𝕔",
		"Copf": "ℂ",
		"coprod": "∐",
		"Coproduct": "∐",
		"copy": "©",
		"COPY": "©",
		"copysr": "℗",
		"CounterClockwiseContourIntegral": "∳",
		"crarr": "↵",
		"cross": "✗",
		"Cross": "⨯",
		"Cscr": "𝒞",
		"cscr": "𝒸",
		"csub": "⫏",
		"csube": "⫑",
		"csup": "⫐",
		"csupe": "⫒",
		"ctdot": "⋯",
		"cudarrl": "⤸",
		"cudarrr": "⤵",
		"cuepr": "⋞",
		"cuesc": "⋟",
		"cularr": "↶",
		"cularrp": "⤽",
		"cupbrcap": "⩈",
		"cupcap": "⩆",
		"CupCap": "≍",
		"cup": "∪",
		"Cup": "⋓",
		"cupcup": "⩊",
		"cupdot": "⊍",
		"cupor": "⩅",
		"cups": "∪︀",
		"curarr": "↷",
		"curarrm": "⤼",
		"curlyeqprec": "⋞",
		"curlyeqsucc": "⋟",
		"curlyvee": "⋎",
		"curlywedge": "⋏",
		"curren": "¤",
		"curvearrowleft": "↶",
		"curvearrowright": "↷",
		"cuvee": "⋎",
		"cuwed": "⋏",
		"cwconint": "∲",
		"cwint": "∱",
		"cylcty": "⌭",
		"dagger": "†",
		"Dagger": "‡",
		"daleth": "ℸ",
		"darr": "↓",
		"Darr": "↡",
		"dArr": "⇓",
		"dash": "‐",
		"Dashv": "⫤",
		"dashv": "⊣",
		"dbkarow": "⤏",
		"dblac": "˝",
		"Dcaron": "Ď",
		"dcaron": "ď",
		"Dcy": "Д",
		"dcy": "д",
		"ddagger": "‡",
		"ddarr": "⇊",
		"DD": "ⅅ",
		"dd": "ⅆ",
		"DDotrahd": "⤑",
		"ddotseq": "⩷",
		"deg": "°",
		"Del": "∇",
		"Delta": "Δ",
		"delta": "δ",
		"demptyv": "⦱",
		"dfisht": "⥿",
		"Dfr": "𝔇",
		"dfr": "𝔡",
		"dHar": "⥥",
		"dharl": "⇃",
		"dharr": "⇂",
		"DiacriticalAcute": "´",
		"DiacriticalDot": "˙",
		"DiacriticalDoubleAcute": "˝",
		"DiacriticalGrave": "`",
		"DiacriticalTilde": "˜",
		"diam": "⋄",
		"diamond": "⋄",
		"Diamond": "⋄",
		"diamondsuit": "♦",
		"diams": "♦",
		"die": "¨",
		"DifferentialD": "ⅆ",
		"digamma": "ϝ",
		"disin": "⋲",
		"div": "÷",
		"divide": "÷",
		"divideontimes": "⋇",
		"divonx": "⋇",
		"DJcy": "Ђ",
		"djcy": "ђ",
		"dlcorn": "⌞",
		"dlcrop": "⌍",
		"dollar": "$",
		"Dopf": "𝔻",
		"dopf": "𝕕",
		"Dot": "¨",
		"dot": "˙",
		"DotDot": "⃜",
		"doteq": "≐",
		"doteqdot": "≑",
		"DotEqual": "≐",
		"dotminus": "∸",
		"dotplus": "∔",
		"dotsquare": "⊡",
		"doublebarwedge": "⌆",
		"DoubleContourIntegral": "∯",
		"DoubleDot": "¨",
		"DoubleDownArrow": "⇓",
		"DoubleLeftArrow": "⇐",
		"DoubleLeftRightArrow": "⇔",
		"DoubleLeftTee": "⫤",
		"DoubleLongLeftArrow": "⟸",
		"DoubleLongLeftRightArrow": "⟺",
		"DoubleLongRightArrow": "⟹",
		"DoubleRightArrow": "⇒",
		"DoubleRightTee": "⊨",
		"DoubleUpArrow": "⇑",
		"DoubleUpDownArrow": "⇕",
		"DoubleVerticalBar": "∥",
		"DownArrowBar": "⤓",
		"downarrow": "↓",
		"DownArrow": "↓",
		"Downarrow": "⇓",
		"DownArrowUpArrow": "⇵",
		"DownBreve": "̑",
		"downdownarrows": "⇊",
		"downharpoonleft": "⇃",
		"downharpoonright": "⇂",
		"DownLeftRightVector": "⥐",
		"DownLeftTeeVector": "⥞",
		"DownLeftVectorBar": "⥖",
		"DownLeftVector": "↽",
		"DownRightTeeVector": "⥟",
		"DownRightVectorBar": "⥗",
		"DownRightVector": "⇁",
		"DownTeeArrow": "↧",
		"DownTee": "⊤",
		"drbkarow": "⤐",
		"drcorn": "⌟",
		"drcrop": "⌌",
		"Dscr": "𝒟",
		"dscr": "𝒹",
		"DScy": "Ѕ",
		"dscy": "ѕ",
		"dsol": "⧶",
		"Dstrok": "Đ",
		"dstrok": "đ",
		"dtdot": "⋱",
		"dtri": "▿",
		"dtrif": "▾",
		"duarr": "⇵",
		"duhar": "⥯",
		"dwangle": "⦦",
		"DZcy": "Џ",
		"dzcy": "џ",
		"dzigrarr": "⟿",
		"Eacute": "É",
		"eacute": "é",
		"easter": "⩮",
		"Ecaron": "Ě",
		"ecaron": "ě",
		"Ecirc": "Ê",
		"ecirc": "ê",
		"ecir": "≖",
		"ecolon": "≕",
		"Ecy": "Э",
		"ecy": "э",
		"eDDot": "⩷",
		"Edot": "Ė",
		"edot": "ė",
		"eDot": "≑",
		"ee": "ⅇ",
		"efDot": "≒",
		"Efr": "𝔈",
		"efr": "𝔢",
		"eg": "⪚",
		"Egrave": "È",
		"egrave": "è",
		"egs": "⪖",
		"egsdot": "⪘",
		"el": "⪙",
		"Element": "∈",
		"elinters": "⏧",
		"ell": "ℓ",
		"els": "⪕",
		"elsdot": "⪗",
		"Emacr": "Ē",
		"emacr": "ē",
		"empty": "∅",
		"emptyset": "∅",
		"EmptySmallSquare": "◻",
		"emptyv": "∅",
		"EmptyVerySmallSquare": "▫",
		"emsp13": " ",
		"emsp14": " ",
		"emsp": " ",
		"ENG": "Ŋ",
		"eng": "ŋ",
		"ensp": " ",
		"Eogon": "Ę",
		"eogon": "ę",
		"Eopf": "𝔼",
		"eopf": "𝕖",
		"epar": "⋕",
		"eparsl": "⧣",
		"eplus": "⩱",
		"epsi": "ε",
		"Epsilon": "Ε",
		"epsilon": "ε",
		"epsiv": "ϵ",
		"eqcirc": "≖",
		"eqcolon": "≕",
		"eqsim": "≂",
		"eqslantgtr": "⪖",
		"eqslantless": "⪕",
		"Equal": "⩵",
		"equals": "=",
		"EqualTilde": "≂",
		"equest": "≟",
		"Equilibrium": "⇌",
		"equiv": "≡",
		"equivDD": "⩸",
		"eqvparsl": "⧥",
		"erarr": "⥱",
		"erDot": "≓",
		"escr": "ℯ",
		"Escr": "ℰ",
		"esdot": "≐",
		"Esim": "⩳",
		"esim": "≂",
		"Eta": "Η",
		"eta": "η",
		"ETH": "Ð",
		"eth": "ð",
		"Euml": "Ë",
		"euml": "ë",
		"euro": "€",
		"excl": "!",
		"exist": "∃",
		"Exists": "∃",
		"expectation": "ℰ",
		"exponentiale": "ⅇ",
		"ExponentialE": "ⅇ",
		"fallingdotseq": "≒",
		"Fcy": "Ф",
		"fcy": "ф",
		"female": "♀",
		"ffilig": "ﬃ",
		"fflig": "ﬀ",
		"ffllig": "ﬄ",
		"Ffr": "𝔉",
		"ffr": "𝔣",
		"filig": "ﬁ",
		"FilledSmallSquare": "◼",
		"FilledVerySmallSquare": "▪",
		"fjlig": "fj",
		"flat": "♭",
		"fllig": "ﬂ",
		"fltns": "▱",
		"fnof": "ƒ",
		"Fopf": "𝔽",
		"fopf": "𝕗",
		"forall": "∀",
		"ForAll": "∀",
		"fork": "⋔",
		"forkv": "⫙",
		"Fouriertrf": "ℱ",
		"fpartint": "⨍",
		"frac12": "½",
		"frac13": "⅓",
		"frac14": "¼",
		"frac15": "⅕",
		"frac16": "⅙",
		"frac18": "⅛",
		"frac23": "⅔",
		"frac25": "⅖",
		"frac34": "¾",
		"frac35": "⅗",
		"frac38": "⅜",
		"frac45": "⅘",
		"frac56": "⅚",
		"frac58": "⅝",
		"frac78": "⅞",
		"frasl": "⁄",
		"frown": "⌢",
		"fscr": "𝒻",
		"Fscr": "ℱ",
		"gacute": "ǵ",
		"Gamma": "Γ",
		"gamma": "γ",
		"Gammad": "Ϝ",
		"gammad": "ϝ",
		"gap": "⪆",
		"Gbreve": "Ğ",
		"gbreve": "ğ",
		"Gcedil": "Ģ",
		"Gcirc": "Ĝ",
		"gcirc": "ĝ",
		"Gcy": "Г",
		"gcy": "г",
		"Gdot": "Ġ",
		"gdot": "ġ",
		"ge": "≥",
		"gE": "≧",
		"gEl": "⪌",
		"gel": "⋛",
		"geq": "≥",
		"geqq": "≧",
		"geqslant": "⩾",
		"gescc": "⪩",
		"ges": "⩾",
		"gesdot": "⪀",
		"gesdoto": "⪂",
		"gesdotol": "⪄",
		"gesl": "⋛︀",
		"gesles": "⪔",
		"Gfr": "𝔊",
		"gfr": "𝔤",
		"gg": "≫",
		"Gg": "⋙",
		"ggg": "⋙",
		"gimel": "ℷ",
		"GJcy": "Ѓ",
		"gjcy": "ѓ",
		"gla": "⪥",
		"gl": "≷",
		"glE": "⪒",
		"glj": "⪤",
		"gnap": "⪊",
		"gnapprox": "⪊",
		"gne": "⪈",
		"gnE": "≩",
		"gneq": "⪈",
		"gneqq": "≩",
		"gnsim": "⋧",
		"Gopf": "𝔾",
		"gopf": "𝕘",
		"grave": "`",
		"GreaterEqual": "≥",
		"GreaterEqualLess": "⋛",
		"GreaterFullEqual": "≧",
		"GreaterGreater": "⪢",
		"GreaterLess": "≷",
		"GreaterSlantEqual": "⩾",
		"GreaterTilde": "≳",
		"Gscr": "𝒢",
		"gscr": "ℊ",
		"gsim": "≳",
		"gsime": "⪎",
		"gsiml": "⪐",
		"gtcc": "⪧",
		"gtcir": "⩺",
		"gt": ">",
		"GT": ">",
		"Gt": "≫",
		"gtdot": "⋗",
		"gtlPar": "⦕",
		"gtquest": "⩼",
		"gtrapprox": "⪆",
		"gtrarr": "⥸",
		"gtrdot": "⋗",
		"gtreqless": "⋛",
		"gtreqqless": "⪌",
		"gtrless": "≷",
		"gtrsim": "≳",
		"gvertneqq": "≩︀",
		"gvnE": "≩︀",
		"Hacek": "ˇ",
		"hairsp": " ",
		"half": "½",
		"hamilt": "ℋ",
		"HARDcy": "Ъ",
		"hardcy": "ъ",
		"harrcir": "⥈",
		"harr": "↔",
		"hArr": "⇔",
		"harrw": "↭",
		"Hat": "^",
		"hbar": "ℏ",
		"Hcirc": "Ĥ",
		"hcirc": "ĥ",
		"hearts": "♥",
		"heartsuit": "♥",
		"hellip": "…",
		"hercon": "⊹",
		"hfr": "𝔥",
		"Hfr": "ℌ",
		"HilbertSpace": "ℋ",
		"hksearow": "⤥",
		"hkswarow": "⤦",
		"hoarr": "⇿",
		"homtht": "∻",
		"hookleftarrow": "↩",
		"hookrightarrow": "↪",
		"hopf": "𝕙",
		"Hopf": "ℍ",
		"horbar": "―",
		"HorizontalLine": "─",
		"hscr": "𝒽",
		"Hscr": "ℋ",
		"hslash": "ℏ",
		"Hstrok": "Ħ",
		"hstrok": "ħ",
		"HumpDownHump": "≎",
		"HumpEqual": "≏",
		"hybull": "⁃",
		"hyphen": "‐",
		"Iacute": "Í",
		"iacute": "í",
		"ic": "⁣",
		"Icirc": "Î",
		"icirc": "î",
		"Icy": "И",
		"icy": "и",
		"Idot": "İ",
		"IEcy": "Е",
		"iecy": "е",
		"iexcl": "¡",
		"iff": "⇔",
		"ifr": "𝔦",
		"Ifr": "ℑ",
		"Igrave": "Ì",
		"igrave": "ì",
		"ii": "ⅈ",
		"iiiint": "⨌",
		"iiint": "∭",
		"iinfin": "⧜",
		"iiota": "℩",
		"IJlig": "Ĳ",
		"ijlig": "ĳ",
		"Imacr": "Ī",
		"imacr": "ī",
		"image": "ℑ",
		"ImaginaryI": "ⅈ",
		"imagline": "ℐ",
		"imagpart": "ℑ",
		"imath": "ı",
		"Im": "ℑ",
		"imof": "⊷",
		"imped": "Ƶ",
		"Implies": "⇒",
		"incare": "℅",
		"in": "∈",
		"infin": "∞",
		"infintie": "⧝",
		"inodot": "ı",
		"intcal": "⊺",
		"int": "∫",
		"Int": "∬",
		"integers": "ℤ",
		"Integral": "∫",
		"intercal": "⊺",
		"Intersection": "⋂",
		"intlarhk": "⨗",
		"intprod": "⨼",
		"InvisibleComma": "⁣",
		"InvisibleTimes": "⁢",
		"IOcy": "Ё",
		"iocy": "ё",
		"Iogon": "Į",
		"iogon": "į",
		"Iopf": "𝕀",
		"iopf": "𝕚",
		"Iota": "Ι",
		"iota": "ι",
		"iprod": "⨼",
		"iquest": "¿",
		"iscr": "𝒾",
		"Iscr": "ℐ",
		"isin": "∈",
		"isindot": "⋵",
		"isinE": "⋹",
		"isins": "⋴",
		"isinsv": "⋳",
		"isinv": "∈",
		"it": "⁢",
		"Itilde": "Ĩ",
		"itilde": "ĩ",
		"Iukcy": "І",
		"iukcy": "і",
		"Iuml": "Ï",
		"iuml": "ï",
		"Jcirc": "Ĵ",
		"jcirc": "ĵ",
		"Jcy": "Й",
		"jcy": "й",
		"Jfr": "𝔍",
		"jfr": "𝔧",
		"jmath": "ȷ",
		"Jopf": "𝕁",
		"jopf": "𝕛",
		"Jscr": "𝒥",
		"jscr": "𝒿",
		"Jsercy": "Ј",
		"jsercy": "ј",
		"Jukcy": "Є",
		"jukcy": "є",
		"Kappa": "Κ",
		"kappa": "κ",
		"kappav": "ϰ",
		"Kcedil": "Ķ",
		"kcedil": "ķ",
		"Kcy": "К",
		"kcy": "к",
		"Kfr": "𝔎",
		"kfr": "𝔨",
		"kgreen": "ĸ",
		"KHcy": "Х",
		"khcy": "х",
		"KJcy": "Ќ",
		"kjcy": "ќ",
		"Kopf": "𝕂",
		"kopf": "𝕜",
		"Kscr": "𝒦",
		"kscr": "𝓀",
		"lAarr": "⇚",
		"Lacute": "Ĺ",
		"lacute": "ĺ",
		"laemptyv": "⦴",
		"lagran": "ℒ",
		"Lambda": "Λ",
		"lambda": "λ",
		"lang": "⟨",
		"Lang": "⟪",
		"langd": "⦑",
		"langle": "⟨",
		"lap": "⪅",
		"Laplacetrf": "ℒ",
		"laquo": "«",
		"larrb": "⇤",
		"larrbfs": "⤟",
		"larr": "←",
		"Larr": "↞",
		"lArr": "⇐",
		"larrfs": "⤝",
		"larrhk": "↩",
		"larrlp": "↫",
		"larrpl": "⤹",
		"larrsim": "⥳",
		"larrtl": "↢",
		"latail": "⤙",
		"lAtail": "⤛",
		"lat": "⪫",
		"late": "⪭",
		"lates": "⪭︀",
		"lbarr": "⤌",
		"lBarr": "⤎",
		"lbbrk": "❲",
		"lbrace": "{",
		"lbrack": "[",
		"lbrke": "⦋",
		"lbrksld": "⦏",
		"lbrkslu": "⦍",
		"Lcaron": "Ľ",
		"lcaron": "ľ",
		"Lcedil": "Ļ",
		"lcedil": "ļ",
		"lceil": "⌈",
		"lcub": "{",
		"Lcy": "Л",
		"lcy": "л",
		"ldca": "⤶",
		"ldquo": "“",
		"ldquor": "„",
		"ldrdhar": "⥧",
		"ldrushar": "⥋",
		"ldsh": "↲",
		"le": "≤",
		"lE": "≦",
		"LeftAngleBracket": "⟨",
		"LeftArrowBar": "⇤",
		"leftarrow": "←",
		"LeftArrow": "←",
		"Leftarrow": "⇐",
		"LeftArrowRightArrow": "⇆",
		"leftarrowtail": "↢",
		"LeftCeiling": "⌈",
		"LeftDoubleBracket": "⟦",
		"LeftDownTeeVector": "⥡",
		"LeftDownVectorBar": "⥙",
		"LeftDownVector": "⇃",
		"LeftFloor": "⌊",
		"leftharpoondown": "↽",
		"leftharpoonup": "↼",
		"leftleftarrows": "⇇",
		"leftrightarrow": "↔",
		"LeftRightArrow": "↔",
		"Leftrightarrow": "⇔",
		"leftrightarrows": "⇆",
		"leftrightharpoons": "⇋",
		"leftrightsquigarrow": "↭",
		"LeftRightVector": "⥎",
		"LeftTeeArrow": "↤",
		"LeftTee": "⊣",
		"LeftTeeVector": "⥚",
		"leftthreetimes": "⋋",
		"LeftTriangleBar": "⧏",
		"LeftTriangle": "⊲",
		"LeftTriangleEqual": "⊴",
		"LeftUpDownVector": "⥑",
		"LeftUpTeeVector": "⥠",
		"LeftUpVectorBar": "⥘",
		"LeftUpVector": "↿",
		"LeftVectorBar": "⥒",
		"LeftVector": "↼",
		"lEg": "⪋",
		"leg": "⋚",
		"leq": "≤",
		"leqq": "≦",
		"leqslant": "⩽",
		"lescc": "⪨",
		"les": "⩽",
		"lesdot": "⩿",
		"lesdoto": "⪁",
		"lesdotor": "⪃",
		"lesg": "⋚︀",
		"lesges": "⪓",
		"lessapprox": "⪅",
		"lessdot": "⋖",
		"lesseqgtr": "⋚",
		"lesseqqgtr": "⪋",
		"LessEqualGreater": "⋚",
		"LessFullEqual": "≦",
		"LessGreater": "≶",
		"lessgtr": "≶",
		"LessLess": "⪡",
		"lesssim": "≲",
		"LessSlantEqual": "⩽",
		"LessTilde": "≲",
		"lfisht": "⥼",
		"lfloor": "⌊",
		"Lfr": "𝔏",
		"lfr": "𝔩",
		"lg": "≶",
		"lgE": "⪑",
		"lHar": "⥢",
		"lhard": "↽",
		"lharu": "↼",
		"lharul": "⥪",
		"lhblk": "▄",
		"LJcy": "Љ",
		"ljcy": "љ",
		"llarr": "⇇",
		"ll": "≪",
		"Ll": "⋘",
		"llcorner": "⌞",
		"Lleftarrow": "⇚",
		"llhard": "⥫",
		"lltri": "◺",
		"Lmidot": "Ŀ",
		"lmidot": "ŀ",
		"lmoustache": "⎰",
		"lmoust": "⎰",
		"lnap": "⪉",
		"lnapprox": "⪉",
		"lne": "⪇",
		"lnE": "≨",
		"lneq": "⪇",
		"lneqq": "≨",
		"lnsim": "⋦",
		"loang": "⟬",
		"loarr": "⇽",
		"lobrk": "⟦",
		"longleftarrow": "⟵",
		"LongLeftArrow": "⟵",
		"Longleftarrow": "⟸",
		"longleftrightarrow": "⟷",
		"LongLeftRightArrow": "⟷",
		"Longleftrightarrow": "⟺",
		"longmapsto": "⟼",
		"longrightarrow": "⟶",
		"LongRightArrow": "⟶",
		"Longrightarrow": "⟹",
		"looparrowleft": "↫",
		"looparrowright": "↬",
		"lopar": "⦅",
		"Lopf": "𝕃",
		"lopf": "𝕝",
		"loplus": "⨭",
		"lotimes": "⨴",
		"lowast": "∗",
		"lowbar": "_",
		"LowerLeftArrow": "↙",
		"LowerRightArrow": "↘",
		"loz": "◊",
		"lozenge": "◊",
		"lozf": "⧫",
		"lpar": "(",
		"lparlt": "⦓",
		"lrarr": "⇆",
		"lrcorner": "⌟",
		"lrhar": "⇋",
		"lrhard": "⥭",
		"lrm": "‎",
		"lrtri": "⊿",
		"lsaquo": "‹",
		"lscr": "𝓁",
		"Lscr": "ℒ",
		"lsh": "↰",
		"Lsh": "↰",
		"lsim": "≲",
		"lsime": "⪍",
		"lsimg": "⪏",
		"lsqb": "[",
		"lsquo": "‘",
		"lsquor": "‚",
		"Lstrok": "Ł",
		"lstrok": "ł",
		"ltcc": "⪦",
		"ltcir": "⩹",
		"lt": "<",
		"LT": "<",
		"Lt": "≪",
		"ltdot": "⋖",
		"lthree": "⋋",
		"ltimes": "⋉",
		"ltlarr": "⥶",
		"ltquest": "⩻",
		"ltri": "◃",
		"ltrie": "⊴",
		"ltrif": "◂",
		"ltrPar": "⦖",
		"lurdshar": "⥊",
		"luruhar": "⥦",
		"lvertneqq": "≨︀",
		"lvnE": "≨︀",
		"macr": "¯",
		"male": "♂",
		"malt": "✠",
		"maltese": "✠",
		"Map": "⤅",
		"map": "↦",
		"mapsto": "↦",
		"mapstodown": "↧",
		"mapstoleft": "↤",
		"mapstoup": "↥",
		"marker": "▮",
		"mcomma": "⨩",
		"Mcy": "М",
		"mcy": "м",
		"mdash": "—",
		"mDDot": "∺",
		"measuredangle": "∡",
		"MediumSpace": " ",
		"Mellintrf": "ℳ",
		"Mfr": "𝔐",
		"mfr": "𝔪",
		"mho": "℧",
		"micro": "µ",
		"midast": "*",
		"midcir": "⫰",
		"mid": "∣",
		"middot": "·",
		"minusb": "⊟",
		"minus": "−",
		"minusd": "∸",
		"minusdu": "⨪",
		"MinusPlus": "∓",
		"mlcp": "⫛",
		"mldr": "…",
		"mnplus": "∓",
		"models": "⊧",
		"Mopf": "𝕄",
		"mopf": "𝕞",
		"mp": "∓",
		"mscr": "𝓂",
		"Mscr": "ℳ",
		"mstpos": "∾",
		"Mu": "Μ",
		"mu": "μ",
		"multimap": "⊸",
		"mumap": "⊸",
		"nabla": "∇",
		"Nacute": "Ń",
		"nacute": "ń",
		"nang": "∠⃒",
		"nap": "≉",
		"napE": "⩰̸",
		"napid": "≋̸",
		"napos": "ŉ",
		"napprox": "≉",
		"natural": "♮",
		"naturals": "ℕ",
		"natur": "♮",
		"nbsp": "\xA0",
		"nbump": "≎̸",
		"nbumpe": "≏̸",
		"ncap": "⩃",
		"Ncaron": "Ň",
		"ncaron": "ň",
		"Ncedil": "Ņ",
		"ncedil": "ņ",
		"ncong": "≇",
		"ncongdot": "⩭̸",
		"ncup": "⩂",
		"Ncy": "Н",
		"ncy": "н",
		"ndash": "–",
		"nearhk": "⤤",
		"nearr": "↗",
		"neArr": "⇗",
		"nearrow": "↗",
		"ne": "≠",
		"nedot": "≐̸",
		"NegativeMediumSpace": "​",
		"NegativeThickSpace": "​",
		"NegativeThinSpace": "​",
		"NegativeVeryThinSpace": "​",
		"nequiv": "≢",
		"nesear": "⤨",
		"nesim": "≂̸",
		"NestedGreaterGreater": "≫",
		"NestedLessLess": "≪",
		"NewLine": "\n",
		"nexist": "∄",
		"nexists": "∄",
		"Nfr": "𝔑",
		"nfr": "𝔫",
		"ngE": "≧̸",
		"nge": "≱",
		"ngeq": "≱",
		"ngeqq": "≧̸",
		"ngeqslant": "⩾̸",
		"nges": "⩾̸",
		"nGg": "⋙̸",
		"ngsim": "≵",
		"nGt": "≫⃒",
		"ngt": "≯",
		"ngtr": "≯",
		"nGtv": "≫̸",
		"nharr": "↮",
		"nhArr": "⇎",
		"nhpar": "⫲",
		"ni": "∋",
		"nis": "⋼",
		"nisd": "⋺",
		"niv": "∋",
		"NJcy": "Њ",
		"njcy": "њ",
		"nlarr": "↚",
		"nlArr": "⇍",
		"nldr": "‥",
		"nlE": "≦̸",
		"nle": "≰",
		"nleftarrow": "↚",
		"nLeftarrow": "⇍",
		"nleftrightarrow": "↮",
		"nLeftrightarrow": "⇎",
		"nleq": "≰",
		"nleqq": "≦̸",
		"nleqslant": "⩽̸",
		"nles": "⩽̸",
		"nless": "≮",
		"nLl": "⋘̸",
		"nlsim": "≴",
		"nLt": "≪⃒",
		"nlt": "≮",
		"nltri": "⋪",
		"nltrie": "⋬",
		"nLtv": "≪̸",
		"nmid": "∤",
		"NoBreak": "⁠",
		"NonBreakingSpace": "\xA0",
		"nopf": "𝕟",
		"Nopf": "ℕ",
		"Not": "⫬",
		"not": "¬",
		"NotCongruent": "≢",
		"NotCupCap": "≭",
		"NotDoubleVerticalBar": "∦",
		"NotElement": "∉",
		"NotEqual": "≠",
		"NotEqualTilde": "≂̸",
		"NotExists": "∄",
		"NotGreater": "≯",
		"NotGreaterEqual": "≱",
		"NotGreaterFullEqual": "≧̸",
		"NotGreaterGreater": "≫̸",
		"NotGreaterLess": "≹",
		"NotGreaterSlantEqual": "⩾̸",
		"NotGreaterTilde": "≵",
		"NotHumpDownHump": "≎̸",
		"NotHumpEqual": "≏̸",
		"notin": "∉",
		"notindot": "⋵̸",
		"notinE": "⋹̸",
		"notinva": "∉",
		"notinvb": "⋷",
		"notinvc": "⋶",
		"NotLeftTriangleBar": "⧏̸",
		"NotLeftTriangle": "⋪",
		"NotLeftTriangleEqual": "⋬",
		"NotLess": "≮",
		"NotLessEqual": "≰",
		"NotLessGreater": "≸",
		"NotLessLess": "≪̸",
		"NotLessSlantEqual": "⩽̸",
		"NotLessTilde": "≴",
		"NotNestedGreaterGreater": "⪢̸",
		"NotNestedLessLess": "⪡̸",
		"notni": "∌",
		"notniva": "∌",
		"notnivb": "⋾",
		"notnivc": "⋽",
		"NotPrecedes": "⊀",
		"NotPrecedesEqual": "⪯̸",
		"NotPrecedesSlantEqual": "⋠",
		"NotReverseElement": "∌",
		"NotRightTriangleBar": "⧐̸",
		"NotRightTriangle": "⋫",
		"NotRightTriangleEqual": "⋭",
		"NotSquareSubset": "⊏̸",
		"NotSquareSubsetEqual": "⋢",
		"NotSquareSuperset": "⊐̸",
		"NotSquareSupersetEqual": "⋣",
		"NotSubset": "⊂⃒",
		"NotSubsetEqual": "⊈",
		"NotSucceeds": "⊁",
		"NotSucceedsEqual": "⪰̸",
		"NotSucceedsSlantEqual": "⋡",
		"NotSucceedsTilde": "≿̸",
		"NotSuperset": "⊃⃒",
		"NotSupersetEqual": "⊉",
		"NotTilde": "≁",
		"NotTildeEqual": "≄",
		"NotTildeFullEqual": "≇",
		"NotTildeTilde": "≉",
		"NotVerticalBar": "∤",
		"nparallel": "∦",
		"npar": "∦",
		"nparsl": "⫽⃥",
		"npart": "∂̸",
		"npolint": "⨔",
		"npr": "⊀",
		"nprcue": "⋠",
		"nprec": "⊀",
		"npreceq": "⪯̸",
		"npre": "⪯̸",
		"nrarrc": "⤳̸",
		"nrarr": "↛",
		"nrArr": "⇏",
		"nrarrw": "↝̸",
		"nrightarrow": "↛",
		"nRightarrow": "⇏",
		"nrtri": "⋫",
		"nrtrie": "⋭",
		"nsc": "⊁",
		"nsccue": "⋡",
		"nsce": "⪰̸",
		"Nscr": "𝒩",
		"nscr": "𝓃",
		"nshortmid": "∤",
		"nshortparallel": "∦",
		"nsim": "≁",
		"nsime": "≄",
		"nsimeq": "≄",
		"nsmid": "∤",
		"nspar": "∦",
		"nsqsube": "⋢",
		"nsqsupe": "⋣",
		"nsub": "⊄",
		"nsubE": "⫅̸",
		"nsube": "⊈",
		"nsubset": "⊂⃒",
		"nsubseteq": "⊈",
		"nsubseteqq": "⫅̸",
		"nsucc": "⊁",
		"nsucceq": "⪰̸",
		"nsup": "⊅",
		"nsupE": "⫆̸",
		"nsupe": "⊉",
		"nsupset": "⊃⃒",
		"nsupseteq": "⊉",
		"nsupseteqq": "⫆̸",
		"ntgl": "≹",
		"Ntilde": "Ñ",
		"ntilde": "ñ",
		"ntlg": "≸",
		"ntriangleleft": "⋪",
		"ntrianglelefteq": "⋬",
		"ntriangleright": "⋫",
		"ntrianglerighteq": "⋭",
		"Nu": "Ν",
		"nu": "ν",
		"num": "#",
		"numero": "№",
		"numsp": " ",
		"nvap": "≍⃒",
		"nvdash": "⊬",
		"nvDash": "⊭",
		"nVdash": "⊮",
		"nVDash": "⊯",
		"nvge": "≥⃒",
		"nvgt": ">⃒",
		"nvHarr": "⤄",
		"nvinfin": "⧞",
		"nvlArr": "⤂",
		"nvle": "≤⃒",
		"nvlt": "<⃒",
		"nvltrie": "⊴⃒",
		"nvrArr": "⤃",
		"nvrtrie": "⊵⃒",
		"nvsim": "∼⃒",
		"nwarhk": "⤣",
		"nwarr": "↖",
		"nwArr": "⇖",
		"nwarrow": "↖",
		"nwnear": "⤧",
		"Oacute": "Ó",
		"oacute": "ó",
		"oast": "⊛",
		"Ocirc": "Ô",
		"ocirc": "ô",
		"ocir": "⊚",
		"Ocy": "О",
		"ocy": "о",
		"odash": "⊝",
		"Odblac": "Ő",
		"odblac": "ő",
		"odiv": "⨸",
		"odot": "⊙",
		"odsold": "⦼",
		"OElig": "Œ",
		"oelig": "œ",
		"ofcir": "⦿",
		"Ofr": "𝔒",
		"ofr": "𝔬",
		"ogon": "˛",
		"Ograve": "Ò",
		"ograve": "ò",
		"ogt": "⧁",
		"ohbar": "⦵",
		"ohm": "Ω",
		"oint": "∮",
		"olarr": "↺",
		"olcir": "⦾",
		"olcross": "⦻",
		"oline": "‾",
		"olt": "⧀",
		"Omacr": "Ō",
		"omacr": "ō",
		"Omega": "Ω",
		"omega": "ω",
		"Omicron": "Ο",
		"omicron": "ο",
		"omid": "⦶",
		"ominus": "⊖",
		"Oopf": "𝕆",
		"oopf": "𝕠",
		"opar": "⦷",
		"OpenCurlyDoubleQuote": "“",
		"OpenCurlyQuote": "‘",
		"operp": "⦹",
		"oplus": "⊕",
		"orarr": "↻",
		"Or": "⩔",
		"or": "∨",
		"ord": "⩝",
		"order": "ℴ",
		"orderof": "ℴ",
		"ordf": "ª",
		"ordm": "º",
		"origof": "⊶",
		"oror": "⩖",
		"orslope": "⩗",
		"orv": "⩛",
		"oS": "Ⓢ",
		"Oscr": "𝒪",
		"oscr": "ℴ",
		"Oslash": "Ø",
		"oslash": "ø",
		"osol": "⊘",
		"Otilde": "Õ",
		"otilde": "õ",
		"otimesas": "⨶",
		"Otimes": "⨷",
		"otimes": "⊗",
		"Ouml": "Ö",
		"ouml": "ö",
		"ovbar": "⌽",
		"OverBar": "‾",
		"OverBrace": "⏞",
		"OverBracket": "⎴",
		"OverParenthesis": "⏜",
		"para": "¶",
		"parallel": "∥",
		"par": "∥",
		"parsim": "⫳",
		"parsl": "⫽",
		"part": "∂",
		"PartialD": "∂",
		"Pcy": "П",
		"pcy": "п",
		"percnt": "%",
		"period": ".",
		"permil": "‰",
		"perp": "⊥",
		"pertenk": "‱",
		"Pfr": "𝔓",
		"pfr": "𝔭",
		"Phi": "Φ",
		"phi": "φ",
		"phiv": "ϕ",
		"phmmat": "ℳ",
		"phone": "☎",
		"Pi": "Π",
		"pi": "π",
		"pitchfork": "⋔",
		"piv": "ϖ",
		"planck": "ℏ",
		"planckh": "ℎ",
		"plankv": "ℏ",
		"plusacir": "⨣",
		"plusb": "⊞",
		"pluscir": "⨢",
		"plus": "+",
		"plusdo": "∔",
		"plusdu": "⨥",
		"pluse": "⩲",
		"PlusMinus": "±",
		"plusmn": "±",
		"plussim": "⨦",
		"plustwo": "⨧",
		"pm": "±",
		"Poincareplane": "ℌ",
		"pointint": "⨕",
		"popf": "𝕡",
		"Popf": "ℙ",
		"pound": "£",
		"prap": "⪷",
		"Pr": "⪻",
		"pr": "≺",
		"prcue": "≼",
		"precapprox": "⪷",
		"prec": "≺",
		"preccurlyeq": "≼",
		"Precedes": "≺",
		"PrecedesEqual": "⪯",
		"PrecedesSlantEqual": "≼",
		"PrecedesTilde": "≾",
		"preceq": "⪯",
		"precnapprox": "⪹",
		"precneqq": "⪵",
		"precnsim": "⋨",
		"pre": "⪯",
		"prE": "⪳",
		"precsim": "≾",
		"prime": "′",
		"Prime": "″",
		"primes": "ℙ",
		"prnap": "⪹",
		"prnE": "⪵",
		"prnsim": "⋨",
		"prod": "∏",
		"Product": "∏",
		"profalar": "⌮",
		"profline": "⌒",
		"profsurf": "⌓",
		"prop": "∝",
		"Proportional": "∝",
		"Proportion": "∷",
		"propto": "∝",
		"prsim": "≾",
		"prurel": "⊰",
		"Pscr": "𝒫",
		"pscr": "𝓅",
		"Psi": "Ψ",
		"psi": "ψ",
		"puncsp": " ",
		"Qfr": "𝔔",
		"qfr": "𝔮",
		"qint": "⨌",
		"qopf": "𝕢",
		"Qopf": "ℚ",
		"qprime": "⁗",
		"Qscr": "𝒬",
		"qscr": "𝓆",
		"quaternions": "ℍ",
		"quatint": "⨖",
		"quest": "?",
		"questeq": "≟",
		"quot": "\"",
		"QUOT": "\"",
		"rAarr": "⇛",
		"race": "∽̱",
		"Racute": "Ŕ",
		"racute": "ŕ",
		"radic": "√",
		"raemptyv": "⦳",
		"rang": "⟩",
		"Rang": "⟫",
		"rangd": "⦒",
		"range": "⦥",
		"rangle": "⟩",
		"raquo": "»",
		"rarrap": "⥵",
		"rarrb": "⇥",
		"rarrbfs": "⤠",
		"rarrc": "⤳",
		"rarr": "→",
		"Rarr": "↠",
		"rArr": "⇒",
		"rarrfs": "⤞",
		"rarrhk": "↪",
		"rarrlp": "↬",
		"rarrpl": "⥅",
		"rarrsim": "⥴",
		"Rarrtl": "⤖",
		"rarrtl": "↣",
		"rarrw": "↝",
		"ratail": "⤚",
		"rAtail": "⤜",
		"ratio": "∶",
		"rationals": "ℚ",
		"rbarr": "⤍",
		"rBarr": "⤏",
		"RBarr": "⤐",
		"rbbrk": "❳",
		"rbrace": "}",
		"rbrack": "]",
		"rbrke": "⦌",
		"rbrksld": "⦎",
		"rbrkslu": "⦐",
		"Rcaron": "Ř",
		"rcaron": "ř",
		"Rcedil": "Ŗ",
		"rcedil": "ŗ",
		"rceil": "⌉",
		"rcub": "}",
		"Rcy": "Р",
		"rcy": "р",
		"rdca": "⤷",
		"rdldhar": "⥩",
		"rdquo": "”",
		"rdquor": "”",
		"rdsh": "↳",
		"real": "ℜ",
		"realine": "ℛ",
		"realpart": "ℜ",
		"reals": "ℝ",
		"Re": "ℜ",
		"rect": "▭",
		"reg": "®",
		"REG": "®",
		"ReverseElement": "∋",
		"ReverseEquilibrium": "⇋",
		"ReverseUpEquilibrium": "⥯",
		"rfisht": "⥽",
		"rfloor": "⌋",
		"rfr": "𝔯",
		"Rfr": "ℜ",
		"rHar": "⥤",
		"rhard": "⇁",
		"rharu": "⇀",
		"rharul": "⥬",
		"Rho": "Ρ",
		"rho": "ρ",
		"rhov": "ϱ",
		"RightAngleBracket": "⟩",
		"RightArrowBar": "⇥",
		"rightarrow": "→",
		"RightArrow": "→",
		"Rightarrow": "⇒",
		"RightArrowLeftArrow": "⇄",
		"rightarrowtail": "↣",
		"RightCeiling": "⌉",
		"RightDoubleBracket": "⟧",
		"RightDownTeeVector": "⥝",
		"RightDownVectorBar": "⥕",
		"RightDownVector": "⇂",
		"RightFloor": "⌋",
		"rightharpoondown": "⇁",
		"rightharpoonup": "⇀",
		"rightleftarrows": "⇄",
		"rightleftharpoons": "⇌",
		"rightrightarrows": "⇉",
		"rightsquigarrow": "↝",
		"RightTeeArrow": "↦",
		"RightTee": "⊢",
		"RightTeeVector": "⥛",
		"rightthreetimes": "⋌",
		"RightTriangleBar": "⧐",
		"RightTriangle": "⊳",
		"RightTriangleEqual": "⊵",
		"RightUpDownVector": "⥏",
		"RightUpTeeVector": "⥜",
		"RightUpVectorBar": "⥔",
		"RightUpVector": "↾",
		"RightVectorBar": "⥓",
		"RightVector": "⇀",
		"ring": "˚",
		"risingdotseq": "≓",
		"rlarr": "⇄",
		"rlhar": "⇌",
		"rlm": "‏",
		"rmoustache": "⎱",
		"rmoust": "⎱",
		"rnmid": "⫮",
		"roang": "⟭",
		"roarr": "⇾",
		"robrk": "⟧",
		"ropar": "⦆",
		"ropf": "𝕣",
		"Ropf": "ℝ",
		"roplus": "⨮",
		"rotimes": "⨵",
		"RoundImplies": "⥰",
		"rpar": ")",
		"rpargt": "⦔",
		"rppolint": "⨒",
		"rrarr": "⇉",
		"Rrightarrow": "⇛",
		"rsaquo": "›",
		"rscr": "𝓇",
		"Rscr": "ℛ",
		"rsh": "↱",
		"Rsh": "↱",
		"rsqb": "]",
		"rsquo": "’",
		"rsquor": "’",
		"rthree": "⋌",
		"rtimes": "⋊",
		"rtri": "▹",
		"rtrie": "⊵",
		"rtrif": "▸",
		"rtriltri": "⧎",
		"RuleDelayed": "⧴",
		"ruluhar": "⥨",
		"rx": "℞",
		"Sacute": "Ś",
		"sacute": "ś",
		"sbquo": "‚",
		"scap": "⪸",
		"Scaron": "Š",
		"scaron": "š",
		"Sc": "⪼",
		"sc": "≻",
		"sccue": "≽",
		"sce": "⪰",
		"scE": "⪴",
		"Scedil": "Ş",
		"scedil": "ş",
		"Scirc": "Ŝ",
		"scirc": "ŝ",
		"scnap": "⪺",
		"scnE": "⪶",
		"scnsim": "⋩",
		"scpolint": "⨓",
		"scsim": "≿",
		"Scy": "С",
		"scy": "с",
		"sdotb": "⊡",
		"sdot": "⋅",
		"sdote": "⩦",
		"searhk": "⤥",
		"searr": "↘",
		"seArr": "⇘",
		"searrow": "↘",
		"sect": "§",
		"semi": ";",
		"seswar": "⤩",
		"setminus": "∖",
		"setmn": "∖",
		"sext": "✶",
		"Sfr": "𝔖",
		"sfr": "𝔰",
		"sfrown": "⌢",
		"sharp": "♯",
		"SHCHcy": "Щ",
		"shchcy": "щ",
		"SHcy": "Ш",
		"shcy": "ш",
		"ShortDownArrow": "↓",
		"ShortLeftArrow": "←",
		"shortmid": "∣",
		"shortparallel": "∥",
		"ShortRightArrow": "→",
		"ShortUpArrow": "↑",
		"shy": "­",
		"Sigma": "Σ",
		"sigma": "σ",
		"sigmaf": "ς",
		"sigmav": "ς",
		"sim": "∼",
		"simdot": "⩪",
		"sime": "≃",
		"simeq": "≃",
		"simg": "⪞",
		"simgE": "⪠",
		"siml": "⪝",
		"simlE": "⪟",
		"simne": "≆",
		"simplus": "⨤",
		"simrarr": "⥲",
		"slarr": "←",
		"SmallCircle": "∘",
		"smallsetminus": "∖",
		"smashp": "⨳",
		"smeparsl": "⧤",
		"smid": "∣",
		"smile": "⌣",
		"smt": "⪪",
		"smte": "⪬",
		"smtes": "⪬︀",
		"SOFTcy": "Ь",
		"softcy": "ь",
		"solbar": "⌿",
		"solb": "⧄",
		"sol": "/",
		"Sopf": "𝕊",
		"sopf": "𝕤",
		"spades": "♠",
		"spadesuit": "♠",
		"spar": "∥",
		"sqcap": "⊓",
		"sqcaps": "⊓︀",
		"sqcup": "⊔",
		"sqcups": "⊔︀",
		"Sqrt": "√",
		"sqsub": "⊏",
		"sqsube": "⊑",
		"sqsubset": "⊏",
		"sqsubseteq": "⊑",
		"sqsup": "⊐",
		"sqsupe": "⊒",
		"sqsupset": "⊐",
		"sqsupseteq": "⊒",
		"square": "□",
		"Square": "□",
		"SquareIntersection": "⊓",
		"SquareSubset": "⊏",
		"SquareSubsetEqual": "⊑",
		"SquareSuperset": "⊐",
		"SquareSupersetEqual": "⊒",
		"SquareUnion": "⊔",
		"squarf": "▪",
		"squ": "□",
		"squf": "▪",
		"srarr": "→",
		"Sscr": "𝒮",
		"sscr": "𝓈",
		"ssetmn": "∖",
		"ssmile": "⌣",
		"sstarf": "⋆",
		"Star": "⋆",
		"star": "☆",
		"starf": "★",
		"straightepsilon": "ϵ",
		"straightphi": "ϕ",
		"strns": "¯",
		"sub": "⊂",
		"Sub": "⋐",
		"subdot": "⪽",
		"subE": "⫅",
		"sube": "⊆",
		"subedot": "⫃",
		"submult": "⫁",
		"subnE": "⫋",
		"subne": "⊊",
		"subplus": "⪿",
		"subrarr": "⥹",
		"subset": "⊂",
		"Subset": "⋐",
		"subseteq": "⊆",
		"subseteqq": "⫅",
		"SubsetEqual": "⊆",
		"subsetneq": "⊊",
		"subsetneqq": "⫋",
		"subsim": "⫇",
		"subsub": "⫕",
		"subsup": "⫓",
		"succapprox": "⪸",
		"succ": "≻",
		"succcurlyeq": "≽",
		"Succeeds": "≻",
		"SucceedsEqual": "⪰",
		"SucceedsSlantEqual": "≽",
		"SucceedsTilde": "≿",
		"succeq": "⪰",
		"succnapprox": "⪺",
		"succneqq": "⪶",
		"succnsim": "⋩",
		"succsim": "≿",
		"SuchThat": "∋",
		"sum": "∑",
		"Sum": "∑",
		"sung": "♪",
		"sup1": "¹",
		"sup2": "²",
		"sup3": "³",
		"sup": "⊃",
		"Sup": "⋑",
		"supdot": "⪾",
		"supdsub": "⫘",
		"supE": "⫆",
		"supe": "⊇",
		"supedot": "⫄",
		"Superset": "⊃",
		"SupersetEqual": "⊇",
		"suphsol": "⟉",
		"suphsub": "⫗",
		"suplarr": "⥻",
		"supmult": "⫂",
		"supnE": "⫌",
		"supne": "⊋",
		"supplus": "⫀",
		"supset": "⊃",
		"Supset": "⋑",
		"supseteq": "⊇",
		"supseteqq": "⫆",
		"supsetneq": "⊋",
		"supsetneqq": "⫌",
		"supsim": "⫈",
		"supsub": "⫔",
		"supsup": "⫖",
		"swarhk": "⤦",
		"swarr": "↙",
		"swArr": "⇙",
		"swarrow": "↙",
		"swnwar": "⤪",
		"szlig": "ß",
		"Tab": "	",
		"target": "⌖",
		"Tau": "Τ",
		"tau": "τ",
		"tbrk": "⎴",
		"Tcaron": "Ť",
		"tcaron": "ť",
		"Tcedil": "Ţ",
		"tcedil": "ţ",
		"Tcy": "Т",
		"tcy": "т",
		"tdot": "⃛",
		"telrec": "⌕",
		"Tfr": "𝔗",
		"tfr": "𝔱",
		"there4": "∴",
		"therefore": "∴",
		"Therefore": "∴",
		"Theta": "Θ",
		"theta": "θ",
		"thetasym": "ϑ",
		"thetav": "ϑ",
		"thickapprox": "≈",
		"thicksim": "∼",
		"ThickSpace": "  ",
		"ThinSpace": " ",
		"thinsp": " ",
		"thkap": "≈",
		"thksim": "∼",
		"THORN": "Þ",
		"thorn": "þ",
		"tilde": "˜",
		"Tilde": "∼",
		"TildeEqual": "≃",
		"TildeFullEqual": "≅",
		"TildeTilde": "≈",
		"timesbar": "⨱",
		"timesb": "⊠",
		"times": "×",
		"timesd": "⨰",
		"tint": "∭",
		"toea": "⤨",
		"topbot": "⌶",
		"topcir": "⫱",
		"top": "⊤",
		"Topf": "𝕋",
		"topf": "𝕥",
		"topfork": "⫚",
		"tosa": "⤩",
		"tprime": "‴",
		"trade": "™",
		"TRADE": "™",
		"triangle": "▵",
		"triangledown": "▿",
		"triangleleft": "◃",
		"trianglelefteq": "⊴",
		"triangleq": "≜",
		"triangleright": "▹",
		"trianglerighteq": "⊵",
		"tridot": "◬",
		"trie": "≜",
		"triminus": "⨺",
		"TripleDot": "⃛",
		"triplus": "⨹",
		"trisb": "⧍",
		"tritime": "⨻",
		"trpezium": "⏢",
		"Tscr": "𝒯",
		"tscr": "𝓉",
		"TScy": "Ц",
		"tscy": "ц",
		"TSHcy": "Ћ",
		"tshcy": "ћ",
		"Tstrok": "Ŧ",
		"tstrok": "ŧ",
		"twixt": "≬",
		"twoheadleftarrow": "↞",
		"twoheadrightarrow": "↠",
		"Uacute": "Ú",
		"uacute": "ú",
		"uarr": "↑",
		"Uarr": "↟",
		"uArr": "⇑",
		"Uarrocir": "⥉",
		"Ubrcy": "Ў",
		"ubrcy": "ў",
		"Ubreve": "Ŭ",
		"ubreve": "ŭ",
		"Ucirc": "Û",
		"ucirc": "û",
		"Ucy": "У",
		"ucy": "у",
		"udarr": "⇅",
		"Udblac": "Ű",
		"udblac": "ű",
		"udhar": "⥮",
		"ufisht": "⥾",
		"Ufr": "𝔘",
		"ufr": "𝔲",
		"Ugrave": "Ù",
		"ugrave": "ù",
		"uHar": "⥣",
		"uharl": "↿",
		"uharr": "↾",
		"uhblk": "▀",
		"ulcorn": "⌜",
		"ulcorner": "⌜",
		"ulcrop": "⌏",
		"ultri": "◸",
		"Umacr": "Ū",
		"umacr": "ū",
		"uml": "¨",
		"UnderBar": "_",
		"UnderBrace": "⏟",
		"UnderBracket": "⎵",
		"UnderParenthesis": "⏝",
		"Union": "⋃",
		"UnionPlus": "⊎",
		"Uogon": "Ų",
		"uogon": "ų",
		"Uopf": "𝕌",
		"uopf": "𝕦",
		"UpArrowBar": "⤒",
		"uparrow": "↑",
		"UpArrow": "↑",
		"Uparrow": "⇑",
		"UpArrowDownArrow": "⇅",
		"updownarrow": "↕",
		"UpDownArrow": "↕",
		"Updownarrow": "⇕",
		"UpEquilibrium": "⥮",
		"upharpoonleft": "↿",
		"upharpoonright": "↾",
		"uplus": "⊎",
		"UpperLeftArrow": "↖",
		"UpperRightArrow": "↗",
		"upsi": "υ",
		"Upsi": "ϒ",
		"upsih": "ϒ",
		"Upsilon": "Υ",
		"upsilon": "υ",
		"UpTeeArrow": "↥",
		"UpTee": "⊥",
		"upuparrows": "⇈",
		"urcorn": "⌝",
		"urcorner": "⌝",
		"urcrop": "⌎",
		"Uring": "Ů",
		"uring": "ů",
		"urtri": "◹",
		"Uscr": "𝒰",
		"uscr": "𝓊",
		"utdot": "⋰",
		"Utilde": "Ũ",
		"utilde": "ũ",
		"utri": "▵",
		"utrif": "▴",
		"uuarr": "⇈",
		"Uuml": "Ü",
		"uuml": "ü",
		"uwangle": "⦧",
		"vangrt": "⦜",
		"varepsilon": "ϵ",
		"varkappa": "ϰ",
		"varnothing": "∅",
		"varphi": "ϕ",
		"varpi": "ϖ",
		"varpropto": "∝",
		"varr": "↕",
		"vArr": "⇕",
		"varrho": "ϱ",
		"varsigma": "ς",
		"varsubsetneq": "⊊︀",
		"varsubsetneqq": "⫋︀",
		"varsupsetneq": "⊋︀",
		"varsupsetneqq": "⫌︀",
		"vartheta": "ϑ",
		"vartriangleleft": "⊲",
		"vartriangleright": "⊳",
		"vBar": "⫨",
		"Vbar": "⫫",
		"vBarv": "⫩",
		"Vcy": "В",
		"vcy": "в",
		"vdash": "⊢",
		"vDash": "⊨",
		"Vdash": "⊩",
		"VDash": "⊫",
		"Vdashl": "⫦",
		"veebar": "⊻",
		"vee": "∨",
		"Vee": "⋁",
		"veeeq": "≚",
		"vellip": "⋮",
		"verbar": "|",
		"Verbar": "‖",
		"vert": "|",
		"Vert": "‖",
		"VerticalBar": "∣",
		"VerticalLine": "|",
		"VerticalSeparator": "❘",
		"VerticalTilde": "≀",
		"VeryThinSpace": " ",
		"Vfr": "𝔙",
		"vfr": "𝔳",
		"vltri": "⊲",
		"vnsub": "⊂⃒",
		"vnsup": "⊃⃒",
		"Vopf": "𝕍",
		"vopf": "𝕧",
		"vprop": "∝",
		"vrtri": "⊳",
		"Vscr": "𝒱",
		"vscr": "𝓋",
		"vsubnE": "⫋︀",
		"vsubne": "⊊︀",
		"vsupnE": "⫌︀",
		"vsupne": "⊋︀",
		"Vvdash": "⊪",
		"vzigzag": "⦚",
		"Wcirc": "Ŵ",
		"wcirc": "ŵ",
		"wedbar": "⩟",
		"wedge": "∧",
		"Wedge": "⋀",
		"wedgeq": "≙",
		"weierp": "℘",
		"Wfr": "𝔚",
		"wfr": "𝔴",
		"Wopf": "𝕎",
		"wopf": "𝕨",
		"wp": "℘",
		"wr": "≀",
		"wreath": "≀",
		"Wscr": "𝒲",
		"wscr": "𝓌",
		"xcap": "⋂",
		"xcirc": "◯",
		"xcup": "⋃",
		"xdtri": "▽",
		"Xfr": "𝔛",
		"xfr": "𝔵",
		"xharr": "⟷",
		"xhArr": "⟺",
		"Xi": "Ξ",
		"xi": "ξ",
		"xlarr": "⟵",
		"xlArr": "⟸",
		"xmap": "⟼",
		"xnis": "⋻",
		"xodot": "⨀",
		"Xopf": "𝕏",
		"xopf": "𝕩",
		"xoplus": "⨁",
		"xotime": "⨂",
		"xrarr": "⟶",
		"xrArr": "⟹",
		"Xscr": "𝒳",
		"xscr": "𝓍",
		"xsqcup": "⨆",
		"xuplus": "⨄",
		"xutri": "△",
		"xvee": "⋁",
		"xwedge": "⋀",
		"Yacute": "Ý",
		"yacute": "ý",
		"YAcy": "Я",
		"yacy": "я",
		"Ycirc": "Ŷ",
		"ycirc": "ŷ",
		"Ycy": "Ы",
		"ycy": "ы",
		"yen": "¥",
		"Yfr": "𝔜",
		"yfr": "𝔶",
		"YIcy": "Ї",
		"yicy": "ї",
		"Yopf": "𝕐",
		"yopf": "𝕪",
		"Yscr": "𝒴",
		"yscr": "𝓎",
		"YUcy": "Ю",
		"yucy": "ю",
		"yuml": "ÿ",
		"Yuml": "Ÿ",
		"Zacute": "Ź",
		"zacute": "ź",
		"Zcaron": "Ž",
		"zcaron": "ž",
		"Zcy": "З",
		"zcy": "з",
		"Zdot": "Ż",
		"zdot": "ż",
		"zeetrf": "ℨ",
		"ZeroWidthSpace": "​",
		"Zeta": "Ζ",
		"zeta": "ζ",
		"zfr": "𝔷",
		"Zfr": "ℨ",
		"ZHcy": "Ж",
		"zhcy": "ж",
		"zigrarr": "⇝",
		"zopf": "𝕫",
		"Zopf": "ℤ",
		"Zscr": "𝒵",
		"zscr": "𝓏",
		"zwj": "‍",
		"zwnj": "‌"
	};
}));
//#endregion
//#region ../../node_modules/entities/lib/maps/legacy.json
var require_legacy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		"Aacute": "Á",
		"aacute": "á",
		"Acirc": "Â",
		"acirc": "â",
		"acute": "´",
		"AElig": "Æ",
		"aelig": "æ",
		"Agrave": "À",
		"agrave": "à",
		"amp": "&",
		"AMP": "&",
		"Aring": "Å",
		"aring": "å",
		"Atilde": "Ã",
		"atilde": "ã",
		"Auml": "Ä",
		"auml": "ä",
		"brvbar": "¦",
		"Ccedil": "Ç",
		"ccedil": "ç",
		"cedil": "¸",
		"cent": "¢",
		"copy": "©",
		"COPY": "©",
		"curren": "¤",
		"deg": "°",
		"divide": "÷",
		"Eacute": "É",
		"eacute": "é",
		"Ecirc": "Ê",
		"ecirc": "ê",
		"Egrave": "È",
		"egrave": "è",
		"ETH": "Ð",
		"eth": "ð",
		"Euml": "Ë",
		"euml": "ë",
		"frac12": "½",
		"frac14": "¼",
		"frac34": "¾",
		"gt": ">",
		"GT": ">",
		"Iacute": "Í",
		"iacute": "í",
		"Icirc": "Î",
		"icirc": "î",
		"iexcl": "¡",
		"Igrave": "Ì",
		"igrave": "ì",
		"iquest": "¿",
		"Iuml": "Ï",
		"iuml": "ï",
		"laquo": "«",
		"lt": "<",
		"LT": "<",
		"macr": "¯",
		"micro": "µ",
		"middot": "·",
		"nbsp": "\xA0",
		"not": "¬",
		"Ntilde": "Ñ",
		"ntilde": "ñ",
		"Oacute": "Ó",
		"oacute": "ó",
		"Ocirc": "Ô",
		"ocirc": "ô",
		"Ograve": "Ò",
		"ograve": "ò",
		"ordf": "ª",
		"ordm": "º",
		"Oslash": "Ø",
		"oslash": "ø",
		"Otilde": "Õ",
		"otilde": "õ",
		"Ouml": "Ö",
		"ouml": "ö",
		"para": "¶",
		"plusmn": "±",
		"pound": "£",
		"quot": "\"",
		"QUOT": "\"",
		"raquo": "»",
		"reg": "®",
		"REG": "®",
		"sect": "§",
		"shy": "­",
		"sup1": "¹",
		"sup2": "²",
		"sup3": "³",
		"szlig": "ß",
		"THORN": "Þ",
		"thorn": "þ",
		"times": "×",
		"Uacute": "Ú",
		"uacute": "ú",
		"Ucirc": "Û",
		"ucirc": "û",
		"Ugrave": "Ù",
		"ugrave": "ù",
		"uml": "¨",
		"Uuml": "Ü",
		"uuml": "ü",
		"Yacute": "Ý",
		"yacute": "ý",
		"yen": "¥",
		"yuml": "ÿ"
	};
}));
//#endregion
//#region ../../node_modules/entities/lib/maps/xml.json
var require_xml = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		"amp": "&",
		"apos": "'",
		"gt": ">",
		"lt": "<",
		"quot": "\""
	};
}));
//#endregion
//#region ../../node_modules/entities/lib/maps/decode.json
var require_decode$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		"0": 65533,
		"128": 8364,
		"130": 8218,
		"131": 402,
		"132": 8222,
		"133": 8230,
		"134": 8224,
		"135": 8225,
		"136": 710,
		"137": 8240,
		"138": 352,
		"139": 8249,
		"140": 338,
		"142": 381,
		"145": 8216,
		"146": 8217,
		"147": 8220,
		"148": 8221,
		"149": 8226,
		"150": 8211,
		"151": 8212,
		"152": 732,
		"153": 8482,
		"154": 353,
		"155": 8250,
		"156": 339,
		"158": 382,
		"159": 376
	};
}));
//#endregion
//#region ../../node_modules/entities/lib/decode_codepoint.js
var require_decode_codepoint = /* @__PURE__ */ __commonJSMin(((exports) => {
	var __importDefault = exports && exports.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	var decode_json_1 = __importDefault(require_decode$1());
	var fromCodePoint = String.fromCodePoint || function(codePoint) {
		var output = "";
		if (codePoint > 65535) {
			codePoint -= 65536;
			output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
			codePoint = 56320 | codePoint & 1023;
		}
		output += String.fromCharCode(codePoint);
		return output;
	};
	function decodeCodePoint(codePoint) {
		if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) return "�";
		if (codePoint in decode_json_1.default) codePoint = decode_json_1.default[codePoint];
		return fromCodePoint(codePoint);
	}
	exports.default = decodeCodePoint;
}));
//#endregion
//#region ../../node_modules/entities/lib/decode.js
var require_decode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var __importDefault = exports && exports.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.decodeHTML = exports.decodeHTMLStrict = exports.decodeXML = void 0;
	var entities_json_1 = __importDefault(require_entities());
	var legacy_json_1 = __importDefault(require_legacy());
	var xml_json_1 = __importDefault(require_xml());
	var decode_codepoint_1 = __importDefault(require_decode_codepoint());
	var strictEntityRe = /&(?:[a-zA-Z0-9]+|#[xX][\da-fA-F]+|#\d+);/g;
	exports.decodeXML = getStrictDecoder(xml_json_1.default);
	exports.decodeHTMLStrict = getStrictDecoder(entities_json_1.default);
	function getStrictDecoder(map) {
		var replace = getReplacer(map);
		return function(str) {
			return String(str).replace(strictEntityRe, replace);
		};
	}
	var sorter = function(a, b) {
		return a < b ? 1 : -1;
	};
	exports.decodeHTML = (function() {
		var legacy = Object.keys(legacy_json_1.default).sort(sorter);
		var keys = Object.keys(entities_json_1.default).sort(sorter);
		for (var i = 0, j = 0; i < keys.length; i++) if (legacy[j] === keys[i]) {
			keys[i] += ";?";
			j++;
		} else keys[i] += ";";
		var re = new RegExp("&(?:" + keys.join("|") + "|#[xX][\\da-fA-F]+;?|#\\d+;?)", "g");
		var replace = getReplacer(entities_json_1.default);
		function replacer(str) {
			if (str.substr(-1) !== ";") str += ";";
			return replace(str);
		}
		return function(str) {
			return String(str).replace(re, replacer);
		};
	})();
	function getReplacer(map) {
		return function replace(str) {
			if (str.charAt(1) === "#") {
				var secondChar = str.charAt(2);
				if (secondChar === "X" || secondChar === "x") return decode_codepoint_1.default(parseInt(str.substr(3), 16));
				return decode_codepoint_1.default(parseInt(str.substr(2), 10));
			}
			return map[str.slice(1, -1)] || str;
		};
	}
}));
//#endregion
//#region ../../node_modules/entities/lib/encode.js
var require_encode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var __importDefault = exports && exports.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.escapeUTF8 = exports.escape = exports.encodeNonAsciiHTML = exports.encodeHTML = exports.encodeXML = void 0;
	var inverseXML = getInverseObj(__importDefault(require_xml()).default);
	var xmlReplacer = getInverseReplacer(inverseXML);
	/**
	* Encodes all non-ASCII characters, as well as characters not valid in XML
	* documents using XML entities.
	*
	* If a character has no equivalent entity, a
	* numeric hexadecimal reference (eg. `&#xfc;`) will be used.
	*/
	exports.encodeXML = getASCIIEncoder(inverseXML);
	var inverseHTML = getInverseObj(__importDefault(require_entities()).default);
	/**
	* Encodes all entities and non-ASCII characters in the input.
	*
	* This includes characters that are valid ASCII characters in HTML documents.
	* For example `#` will be encoded as `&num;`. To get a more compact output,
	* consider using the `encodeNonAsciiHTML` function.
	*
	* If a character has no equivalent entity, a
	* numeric hexadecimal reference (eg. `&#xfc;`) will be used.
	*/
	exports.encodeHTML = getInverse(inverseHTML, getInverseReplacer(inverseHTML));
	/**
	* Encodes all non-ASCII characters, as well as characters not valid in HTML
	* documents using HTML entities.
	*
	* If a character has no equivalent entity, a
	* numeric hexadecimal reference (eg. `&#xfc;`) will be used.
	*/
	exports.encodeNonAsciiHTML = getASCIIEncoder(inverseHTML);
	function getInverseObj(obj) {
		return Object.keys(obj).sort().reduce(function(inverse, name) {
			inverse[obj[name]] = "&" + name + ";";
			return inverse;
		}, {});
	}
	function getInverseReplacer(inverse) {
		var single = [];
		var multiple = [];
		for (var _i = 0, _a = Object.keys(inverse); _i < _a.length; _i++) {
			var k = _a[_i];
			if (k.length === 1) single.push("\\" + k);
			else multiple.push(k);
		}
		single.sort();
		for (var start = 0; start < single.length - 1; start++) {
			var end = start;
			while (end < single.length - 1 && single[end].charCodeAt(1) + 1 === single[end + 1].charCodeAt(1)) end += 1;
			var count = 1 + end - start;
			if (count < 3) continue;
			single.splice(start, count, single[start] + "-" + single[end]);
		}
		multiple.unshift("[" + single.join("") + "]");
		return new RegExp(multiple.join("|"), "g");
	}
	var reNonASCII = /(?:[\x80-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g;
	var getCodePoint = String.prototype.codePointAt != null ? function(str) {
		return str.codePointAt(0);
	} : function(c) {
		return (c.charCodeAt(0) - 55296) * 1024 + c.charCodeAt(1) - 56320 + 65536;
	};
	function singleCharReplacer(c) {
		return "&#x" + (c.length > 1 ? getCodePoint(c) : c.charCodeAt(0)).toString(16).toUpperCase() + ";";
	}
	function getInverse(inverse, re) {
		return function(data) {
			return data.replace(re, function(name) {
				return inverse[name];
			}).replace(reNonASCII, singleCharReplacer);
		};
	}
	var reEscapeChars = new RegExp(xmlReplacer.source + "|" + reNonASCII.source, "g");
	/**
	* Encodes all non-ASCII characters, as well as characters not valid in XML
	* documents using numeric hexadecimal reference (eg. `&#xfc;`).
	*
	* Have a look at `escapeUTF8` if you want a more concise output at the expense
	* of reduced transportability.
	*
	* @param data String to escape.
	*/
	function escape(data) {
		return data.replace(reEscapeChars, singleCharReplacer);
	}
	exports.escape = escape;
	/**
	* Encodes all characters not valid in XML documents using numeric hexadecimal
	* reference (eg. `&#xfc;`).
	*
	* Note that the output will be character-set dependent.
	*
	* @param data String to escape.
	*/
	function escapeUTF8(data) {
		return data.replace(xmlReplacer, singleCharReplacer);
	}
	exports.escapeUTF8 = escapeUTF8;
	function getASCIIEncoder(obj) {
		return function(data) {
			return data.replace(reEscapeChars, function(c) {
				return obj[c] || singleCharReplacer(c);
			});
		};
	}
}));
//#endregion
//#region ../../node_modules/entities/lib/index.js
var require_lib = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.decodeXMLStrict = exports.decodeHTML5Strict = exports.decodeHTML4Strict = exports.decodeHTML5 = exports.decodeHTML4 = exports.decodeHTMLStrict = exports.decodeHTML = exports.decodeXML = exports.encodeHTML5 = exports.encodeHTML4 = exports.escapeUTF8 = exports.escape = exports.encodeNonAsciiHTML = exports.encodeHTML = exports.encodeXML = exports.encode = exports.decodeStrict = exports.decode = void 0;
	var decode_1 = require_decode();
	var encode_1 = require_encode();
	/**
	* Decodes a string with entities.
	*
	* @param data String to decode.
	* @param level Optional level to decode at. 0 = XML, 1 = HTML. Default is 0.
	* @deprecated Use `decodeXML` or `decodeHTML` directly.
	*/
	function decode(data, level) {
		return (!level || level <= 0 ? decode_1.decodeXML : decode_1.decodeHTML)(data);
	}
	exports.decode = decode;
	/**
	* Decodes a string with entities. Does not allow missing trailing semicolons for entities.
	*
	* @param data String to decode.
	* @param level Optional level to decode at. 0 = XML, 1 = HTML. Default is 0.
	* @deprecated Use `decodeHTMLStrict` or `decodeXML` directly.
	*/
	function decodeStrict(data, level) {
		return (!level || level <= 0 ? decode_1.decodeXML : decode_1.decodeHTMLStrict)(data);
	}
	exports.decodeStrict = decodeStrict;
	/**
	* Encodes a string with entities.
	*
	* @param data String to encode.
	* @param level Optional level to encode at. 0 = XML, 1 = HTML. Default is 0.
	* @deprecated Use `encodeHTML`, `encodeXML` or `encodeNonAsciiHTML` directly.
	*/
	function encode(data, level) {
		return (!level || level <= 0 ? encode_1.encodeXML : encode_1.encodeHTML)(data);
	}
	exports.encode = encode;
	var encode_2 = require_encode();
	Object.defineProperty(exports, "encodeXML", {
		enumerable: true,
		get: function() {
			return encode_2.encodeXML;
		}
	});
	Object.defineProperty(exports, "encodeHTML", {
		enumerable: true,
		get: function() {
			return encode_2.encodeHTML;
		}
	});
	Object.defineProperty(exports, "encodeNonAsciiHTML", {
		enumerable: true,
		get: function() {
			return encode_2.encodeNonAsciiHTML;
		}
	});
	Object.defineProperty(exports, "escape", {
		enumerable: true,
		get: function() {
			return encode_2.escape;
		}
	});
	Object.defineProperty(exports, "escapeUTF8", {
		enumerable: true,
		get: function() {
			return encode_2.escapeUTF8;
		}
	});
	Object.defineProperty(exports, "encodeHTML4", {
		enumerable: true,
		get: function() {
			return encode_2.encodeHTML;
		}
	});
	Object.defineProperty(exports, "encodeHTML5", {
		enumerable: true,
		get: function() {
			return encode_2.encodeHTML;
		}
	});
	var decode_2 = require_decode();
	Object.defineProperty(exports, "decodeXML", {
		enumerable: true,
		get: function() {
			return decode_2.decodeXML;
		}
	});
	Object.defineProperty(exports, "decodeHTML", {
		enumerable: true,
		get: function() {
			return decode_2.decodeHTML;
		}
	});
	Object.defineProperty(exports, "decodeHTMLStrict", {
		enumerable: true,
		get: function() {
			return decode_2.decodeHTMLStrict;
		}
	});
	Object.defineProperty(exports, "decodeHTML4", {
		enumerable: true,
		get: function() {
			return decode_2.decodeHTML;
		}
	});
	Object.defineProperty(exports, "decodeHTML5", {
		enumerable: true,
		get: function() {
			return decode_2.decodeHTML;
		}
	});
	Object.defineProperty(exports, "decodeHTML4Strict", {
		enumerable: true,
		get: function() {
			return decode_2.decodeHTMLStrict;
		}
	});
	Object.defineProperty(exports, "decodeHTML5Strict", {
		enumerable: true,
		get: function() {
			return decode_2.decodeHTMLStrict;
		}
	});
	Object.defineProperty(exports, "decodeXMLStrict", {
		enumerable: true,
		get: function() {
			return decode_2.decodeXML;
		}
	});
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/primitives.js
var Markers;
var init_primitives = __esmMin((() => {
	(function(Markers) {
		Markers["start"] = "/**";
		Markers["nostart"] = "/***";
		Markers["delim"] = "*";
		Markers["end"] = "*/";
	})(Markers = Markers || (Markers = {}));
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/parser/source-parser.js
var init_source_parser = __esmMin((() => {
	init_primitives();
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/parser/tokenizers/description.js
var init_description = __esmMin((() => {
	init_primitives();
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/parser/index.js
var init_parser = __esmMin((() => {
	init_primitives();
	init_source_parser();
	init_description();
}));
var init_stringifier = __esmMin((() => {}));
var init_align = __esmMin((() => {
	init_primitives();
}));
var init_indent = __esmMin((() => {}));
var init_crlf = __esmMin((() => {})), zeroWidth;
var init_inspect = __esmMin((() => {
	zeroWidth = {
		line: 0,
		start: 0,
		delimiter: 0,
		postDelimiter: 0,
		tag: 0,
		postTag: 0,
		name: 0,
		postName: 0,
		type: 0,
		postType: 0,
		description: 0,
		end: 0,
		lineEnd: 0
	};
	Object.keys(zeroWidth);
}));
var init_es6 = __esmMin((() => {
	init_parser();
	init_description();
	init_stringifier();
	init_align();
	init_indent();
	init_crlf();
	init_primitives();
	init_inspect();
}));
//#endregion
//#region ../../node_modules/jsdoc-type-pratt-parser/dist/index.js
var require_dist = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(global, factory) {
		typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.jtpp = {}));
	})(exports, (function(exports$1) {
		"use strict";
		function tokenToString(token) {
			if (token.text !== void 0 && token.text !== "") return `'${token.type}' with value '${token.text}'`;
			else return `'${token.type}'`;
		}
		class NoParsletFoundError extends Error {
			constructor(token) {
				super(`No parslet found for token: ${tokenToString(token)}`);
				this.token = token;
				Object.setPrototypeOf(this, NoParsletFoundError.prototype);
			}
			getToken() {
				return this.token;
			}
		}
		class EarlyEndOfParseError extends Error {
			constructor(token) {
				super(`The parsing ended early. The next token was: ${tokenToString(token)}`);
				this.token = token;
				Object.setPrototypeOf(this, EarlyEndOfParseError.prototype);
			}
			getToken() {
				return this.token;
			}
		}
		class UnexpectedTypeError extends Error {
			constructor(result, message) {
				let error = `Unexpected type: '${result.type}'.`;
				if (message !== void 0) error += ` Message: ${message}`;
				super(error);
				Object.setPrototypeOf(this, UnexpectedTypeError.prototype);
			}
		}
		function makePunctuationRule(type) {
			return (text) => {
				if (text.startsWith(type)) return {
					type,
					text: type
				};
				else return null;
			};
		}
		function getQuoted(text) {
			let position = 0;
			let char;
			const mark = text[0];
			let escaped = false;
			if (mark !== "'" && mark !== "\"") return null;
			while (position < text.length) {
				position++;
				char = text[position];
				if (!escaped && char === mark) {
					position++;
					break;
				}
				escaped = !escaped && char === "\\";
			}
			if (char !== mark) throw new Error("Unterminated String");
			return text.slice(0, position);
		}
		const identifierStartRegex = /[$_\p{ID_Start}]|\\u\p{Hex_Digit}{4}|\\u\{0*(?:\p{Hex_Digit}{1,5}|10\p{Hex_Digit}{4})\}/u;
		const identifierContinueRegex = /[$\-\p{ID_Continue}\u200C\u200D]|\\u\p{Hex_Digit}{4}|\\u\{0*(?:\p{Hex_Digit}{1,5}|10\p{Hex_Digit}{4})\}/u;
		function getIdentifier(text) {
			let char = text[0];
			if (!identifierStartRegex.test(char)) return null;
			let position = 1;
			do {
				char = text[position];
				if (!identifierContinueRegex.test(char)) break;
				position++;
			} while (position < text.length);
			return text.slice(0, position);
		}
		const numberRegex = /^(NaN|-?((\d*\.\d+|\d+)([Ee][+-]?\d+)?|Infinity))/;
		function getNumber(text) {
			var _a, _b;
			return (_b = (_a = numberRegex.exec(text)) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
		}
		const identifierRule = (text) => {
			const value = getIdentifier(text);
			if (value == null) return null;
			return {
				type: "Identifier",
				text: value
			};
		};
		function makeKeyWordRule(type) {
			return (text) => {
				if (!text.startsWith(type)) return null;
				const prepends = text[type.length];
				if (prepends !== void 0 && identifierContinueRegex.test(prepends)) return null;
				return {
					type,
					text: type
				};
			};
		}
		const stringValueRule = (text) => {
			const value = getQuoted(text);
			if (value == null) return null;
			return {
				type: "StringValue",
				text: value
			};
		};
		const eofRule = (text) => {
			if (text.length > 0) return null;
			return {
				type: "EOF",
				text: ""
			};
		};
		const numberRule = (text) => {
			const value = getNumber(text);
			if (value === null) return null;
			return {
				type: "Number",
				text: value
			};
		};
		const rules = [
			eofRule,
			makePunctuationRule("=>"),
			makePunctuationRule("("),
			makePunctuationRule(")"),
			makePunctuationRule("{"),
			makePunctuationRule("}"),
			makePunctuationRule("["),
			makePunctuationRule("]"),
			makePunctuationRule("|"),
			makePunctuationRule("&"),
			makePunctuationRule("<"),
			makePunctuationRule(">"),
			makePunctuationRule(","),
			makePunctuationRule(";"),
			makePunctuationRule("*"),
			makePunctuationRule("?"),
			makePunctuationRule("!"),
			makePunctuationRule("="),
			makePunctuationRule(":"),
			makePunctuationRule("..."),
			makePunctuationRule("."),
			makePunctuationRule("#"),
			makePunctuationRule("~"),
			makePunctuationRule("/"),
			makePunctuationRule("@"),
			makeKeyWordRule("undefined"),
			makeKeyWordRule("null"),
			makeKeyWordRule("function"),
			makeKeyWordRule("this"),
			makeKeyWordRule("new"),
			makeKeyWordRule("module"),
			makeKeyWordRule("event"),
			makeKeyWordRule("extends"),
			makeKeyWordRule("external"),
			makeKeyWordRule("infer"),
			makeKeyWordRule("typeof"),
			makeKeyWordRule("keyof"),
			makeKeyWordRule("readonly"),
			makeKeyWordRule("import"),
			makeKeyWordRule("is"),
			makeKeyWordRule("in"),
			makeKeyWordRule("asserts"),
			numberRule,
			identifierRule,
			stringValueRule
		];
		const breakingWhitespaceRegex = /^\s*\n\s*/;
		class Lexer {
			static create(text) {
				const current = this.read(text);
				text = current.text;
				const next = this.read(text);
				text = next.text;
				return new Lexer(text, void 0, current.token, next.token);
			}
			constructor(text, previous, current, next) {
				this.text = "";
				this.text = text;
				this.previous = previous;
				this.current = current;
				this.next = next;
			}
			static read(text, startOfLine = false) {
				startOfLine = startOfLine || breakingWhitespaceRegex.test(text);
				text = text.trim();
				for (const rule of rules) {
					const partial = rule(text);
					if (partial !== null) {
						const token = Object.assign(Object.assign({}, partial), { startOfLine });
						text = text.slice(token.text.length);
						return {
							text,
							token
						};
					}
				}
				throw new Error("Unexpected Token " + text);
			}
			advance() {
				const next = Lexer.read(this.text);
				return new Lexer(next.text, this.current, this.next, next.token);
			}
		}
		/**
		* Throws an error if the provided result is not a {@link RootResult}
		*/
		function assertRootResult(result) {
			if (result === void 0) throw new Error("Unexpected undefined");
			if (result.type === "JsdocTypeKeyValue" || result.type === "JsdocTypeParameterList" || result.type === "JsdocTypeProperty" || result.type === "JsdocTypeReadonlyProperty" || result.type === "JsdocTypeObjectField" || result.type === "JsdocTypeJsdocObjectField" || result.type === "JsdocTypeIndexSignature" || result.type === "JsdocTypeMappedType" || result.type === "JsdocTypeTypeParameter") throw new UnexpectedTypeError(result);
			return result;
		}
		function assertPlainKeyValueOrRootResult(result) {
			if (result.type === "JsdocTypeKeyValue") return assertPlainKeyValueResult(result);
			return assertRootResult(result);
		}
		function assertPlainKeyValueOrNameResult(result) {
			if (result.type === "JsdocTypeName") return result;
			return assertPlainKeyValueResult(result);
		}
		function assertPlainKeyValueResult(result) {
			if (result.type !== "JsdocTypeKeyValue") throw new UnexpectedTypeError(result);
			return result;
		}
		function assertNumberOrVariadicNameResult(result) {
			var _a;
			if (result.type === "JsdocTypeVariadic") {
				if (((_a = result.element) === null || _a === void 0 ? void 0 : _a.type) === "JsdocTypeName") return result;
				throw new UnexpectedTypeError(result);
			}
			if (result.type !== "JsdocTypeNumber" && result.type !== "JsdocTypeName") throw new UnexpectedTypeError(result);
			return result;
		}
		function assertArrayOrTupleResult(result) {
			if (result.type === "JsdocTypeTuple") return result;
			if (result.type === "JsdocTypeGeneric" && result.meta.brackets === "square") return result;
			throw new UnexpectedTypeError(result);
		}
		function isSquaredProperty(result) {
			return result.type === "JsdocTypeIndexSignature" || result.type === "JsdocTypeMappedType";
		}
		var Precedence;
		(function(Precedence) {
			Precedence[Precedence["ALL"] = 0] = "ALL";
			Precedence[Precedence["PARAMETER_LIST"] = 1] = "PARAMETER_LIST";
			Precedence[Precedence["OBJECT"] = 2] = "OBJECT";
			Precedence[Precedence["KEY_VALUE"] = 3] = "KEY_VALUE";
			Precedence[Precedence["INDEX_BRACKETS"] = 4] = "INDEX_BRACKETS";
			Precedence[Precedence["UNION"] = 5] = "UNION";
			Precedence[Precedence["INTERSECTION"] = 6] = "INTERSECTION";
			Precedence[Precedence["PREFIX"] = 7] = "PREFIX";
			Precedence[Precedence["INFIX"] = 8] = "INFIX";
			Precedence[Precedence["TUPLE"] = 9] = "TUPLE";
			Precedence[Precedence["SYMBOL"] = 10] = "SYMBOL";
			Precedence[Precedence["OPTIONAL"] = 11] = "OPTIONAL";
			Precedence[Precedence["NULLABLE"] = 12] = "NULLABLE";
			Precedence[Precedence["KEY_OF_TYPE_OF"] = 13] = "KEY_OF_TYPE_OF";
			Precedence[Precedence["FUNCTION"] = 14] = "FUNCTION";
			Precedence[Precedence["ARROW"] = 15] = "ARROW";
			Precedence[Precedence["ARRAY_BRACKETS"] = 16] = "ARRAY_BRACKETS";
			Precedence[Precedence["GENERIC"] = 17] = "GENERIC";
			Precedence[Precedence["NAME_PATH"] = 18] = "NAME_PATH";
			Precedence[Precedence["PARENTHESIS"] = 19] = "PARENTHESIS";
			Precedence[Precedence["SPECIAL_TYPES"] = 20] = "SPECIAL_TYPES";
		})(Precedence || (Precedence = {}));
		class Parser {
			constructor(grammar, textOrLexer, baseParser) {
				this.grammar = grammar;
				if (typeof textOrLexer === "string") this._lexer = Lexer.create(textOrLexer);
				else this._lexer = textOrLexer;
				this.baseParser = baseParser;
			}
			get lexer() {
				return this._lexer;
			}
			/**
			* Parses a given string and throws an error if the parse ended before the end of the string.
			*/
			parse() {
				const result = this.parseType(Precedence.ALL);
				if (this.lexer.current.type !== "EOF") throw new EarlyEndOfParseError(this.lexer.current);
				return result;
			}
			/**
			* Parses with the current lexer and asserts that the result is a {@link RootResult}.
			*/
			parseType(precedence) {
				return assertRootResult(this.parseIntermediateType(precedence));
			}
			/**
			* The main parsing function. First it tries to parse the current state in the prefix step, and then it continues
			* to parse the state in the infix step.
			*/
			parseIntermediateType(precedence) {
				const result = this.tryParslets(null, precedence);
				if (result === null) throw new NoParsletFoundError(this.lexer.current);
				return this.parseInfixIntermediateType(result, precedence);
			}
			/**
			* In the infix parsing step the parser continues to parse the current state with all parslets until none returns
			* a result.
			*/
			parseInfixIntermediateType(left, precedence) {
				let result = this.tryParslets(left, precedence);
				while (result !== null) {
					left = result;
					result = this.tryParslets(left, precedence);
				}
				return left;
			}
			/**
			* Tries to parse the current state with all parslets in the grammar and returns the first non null result.
			*/
			tryParslets(left, precedence) {
				for (const parslet of this.grammar) {
					const result = parslet(this, precedence, left);
					if (result !== null) return result;
				}
				return null;
			}
			/**
			* If the given type equals the current type of the {@link Lexer} advance the lexer. Return true if the lexer was
			* advanced.
			*/
			consume(types) {
				if (!Array.isArray(types)) types = [types];
				if (types.includes(this.lexer.current.type)) {
					this._lexer = this.lexer.advance();
					return true;
				} else return false;
			}
			acceptLexerState(parser) {
				this._lexer = parser.lexer;
			}
		}
		function isQuestionMarkUnknownType(next) {
			return next === "}" || next === "EOF" || next === "|" || next === "," || next === ")" || next === ">";
		}
		const nullableParslet = (parser, precedence, left) => {
			const type = parser.lexer.current.type;
			const next = parser.lexer.next.type;
			if (!(left == null && type === "?" && !isQuestionMarkUnknownType(next) || left != null && type === "?")) return null;
			parser.consume("?");
			if (left == null) return {
				type: "JsdocTypeNullable",
				element: parser.parseType(Precedence.NULLABLE),
				meta: { position: "prefix" }
			};
			else return {
				type: "JsdocTypeNullable",
				element: assertRootResult(left),
				meta: { position: "suffix" }
			};
		};
		function composeParslet(options) {
			const parslet = (parser, curPrecedence, left) => {
				const type = parser.lexer.current.type;
				const next = parser.lexer.next.type;
				if (left === null) {
					if ("parsePrefix" in options) {
						if (options.accept(type, next)) return options.parsePrefix(parser);
					}
				} else if ("parseInfix" in options) {
					if (options.precedence > curPrecedence && options.accept(type, next)) return options.parseInfix(parser, left);
				}
				return null;
			};
			Object.defineProperty(parslet, "name", { value: options.name });
			return parslet;
		}
		const optionalParslet = composeParslet({
			name: "optionalParslet",
			accept: (type) => type === "=",
			precedence: Precedence.OPTIONAL,
			parsePrefix: (parser) => {
				parser.consume("=");
				return {
					type: "JsdocTypeOptional",
					element: parser.parseType(Precedence.OPTIONAL),
					meta: { position: "prefix" }
				};
			},
			parseInfix: (parser, left) => {
				parser.consume("=");
				return {
					type: "JsdocTypeOptional",
					element: assertRootResult(left),
					meta: { position: "suffix" }
				};
			}
		});
		const numberParslet = composeParslet({
			name: "numberParslet",
			accept: (type) => type === "Number",
			parsePrefix: (parser) => {
				const value = parseFloat(parser.lexer.current.text);
				parser.consume("Number");
				return {
					type: "JsdocTypeNumber",
					value
				};
			}
		});
		const parenthesisParslet = composeParslet({
			name: "parenthesisParslet",
			accept: (type) => type === "(",
			parsePrefix: (parser) => {
				parser.consume("(");
				if (parser.consume(")")) return {
					type: "JsdocTypeParameterList",
					elements: []
				};
				const result = parser.parseIntermediateType(Precedence.ALL);
				if (!parser.consume(")")) throw new Error("Unterminated parenthesis");
				if (result.type === "JsdocTypeParameterList") return result;
				else if (result.type === "JsdocTypeKeyValue") return {
					type: "JsdocTypeParameterList",
					elements: [result]
				};
				return {
					type: "JsdocTypeParenthesis",
					element: assertRootResult(result)
				};
			}
		});
		const specialTypesParslet = composeParslet({
			name: "specialTypesParslet",
			accept: (type, next) => type === "?" && isQuestionMarkUnknownType(next) || type === "null" || type === "undefined" || type === "*",
			parsePrefix: (parser) => {
				if (parser.consume("null")) return { type: "JsdocTypeNull" };
				if (parser.consume("undefined")) return { type: "JsdocTypeUndefined" };
				if (parser.consume("*")) return { type: "JsdocTypeAny" };
				if (parser.consume("?")) return { type: "JsdocTypeUnknown" };
				throw new Error("Unacceptable token: " + parser.lexer.current.text);
			}
		});
		const notNullableParslet = composeParslet({
			name: "notNullableParslet",
			accept: (type) => type === "!",
			precedence: Precedence.NULLABLE,
			parsePrefix: (parser) => {
				parser.consume("!");
				return {
					type: "JsdocTypeNotNullable",
					element: parser.parseType(Precedence.NULLABLE),
					meta: { position: "prefix" }
				};
			},
			parseInfix: (parser, left) => {
				parser.consume("!");
				return {
					type: "JsdocTypeNotNullable",
					element: assertRootResult(left),
					meta: { position: "suffix" }
				};
			}
		});
		function createParameterListParslet({ allowTrailingComma }) {
			return composeParslet({
				name: "parameterListParslet",
				accept: (type) => type === ",",
				precedence: Precedence.PARAMETER_LIST,
				parseInfix: (parser, left) => {
					const elements = [assertPlainKeyValueOrRootResult(left)];
					parser.consume(",");
					do
						try {
							const next = parser.parseIntermediateType(Precedence.PARAMETER_LIST);
							elements.push(assertPlainKeyValueOrRootResult(next));
						} catch (e) {
							if (e instanceof NoParsletFoundError) break;
							else throw e;
						}
					while (parser.consume(","));
					if (elements.length > 0 && elements.slice(0, -1).some((e) => e.type === "JsdocTypeVariadic")) throw new Error("Only the last parameter may be a rest parameter");
					return {
						type: "JsdocTypeParameterList",
						elements
					};
				}
			});
		}
		const genericParslet = composeParslet({
			name: "genericParslet",
			accept: (type, next) => type === "<" || type === "." && next === "<",
			precedence: Precedence.GENERIC,
			parseInfix: (parser, left) => {
				const dot = parser.consume(".");
				parser.consume("<");
				const objects = [];
				let infer = false;
				if (parser.consume("infer")) {
					infer = true;
					const left = parser.parseIntermediateType(Precedence.SYMBOL);
					if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left, "A typescript asserts always has to have a name on the left side.");
					objects.push(left);
				} else do
					objects.push(parser.parseType(Precedence.PARAMETER_LIST));
				while (parser.consume(","));
				if (!parser.consume(">")) throw new Error("Unterminated generic parameter list");
				return Object.assign(Object.assign({
					type: "JsdocTypeGeneric",
					left: assertRootResult(left),
					elements: objects
				}, infer ? { infer: true } : {}), { meta: {
					brackets: "angle",
					dot
				} });
			}
		});
		const unionParslet = composeParslet({
			name: "unionParslet",
			accept: (type) => type === "|",
			precedence: Precedence.UNION,
			parseInfix: (parser, left) => {
				parser.consume("|");
				const elements = [];
				do
					elements.push(parser.parseType(Precedence.UNION));
				while (parser.consume("|"));
				return {
					type: "JsdocTypeUnion",
					elements: [assertRootResult(left), ...elements]
				};
			}
		});
		const baseGrammar = [
			nullableParslet,
			optionalParslet,
			numberParslet,
			parenthesisParslet,
			specialTypesParslet,
			notNullableParslet,
			createParameterListParslet({ allowTrailingComma: true }),
			genericParslet,
			unionParslet,
			optionalParslet
		];
		function createNamePathParslet({ allowSquareBracketsOnAnyType, allowJsdocNamePaths, pathGrammar }) {
			return function namePathParslet(parser, precedence, left) {
				if (left == null || precedence >= Precedence.NAME_PATH) return null;
				const type = parser.lexer.current.type;
				const next = parser.lexer.next.type;
				if (!(type === "." && next !== "<" || type === "[" && (allowSquareBracketsOnAnyType || left.type === "JsdocTypeName") || allowJsdocNamePaths && (type === "~" || type === "#"))) return null;
				let pathType;
				let brackets = false;
				if (parser.consume(".")) pathType = "property";
				else if (parser.consume("[")) {
					pathType = "property-brackets";
					brackets = true;
				} else if (parser.consume("~")) pathType = "inner";
				else {
					parser.consume("#");
					pathType = "instance";
				}
				const pathParser = pathGrammar !== null ? new Parser(pathGrammar, parser.lexer, parser) : parser;
				const parsed = pathParser.parseIntermediateType(Precedence.NAME_PATH);
				parser.acceptLexerState(pathParser);
				let right;
				switch (parsed.type) {
					case "JsdocTypeName":
						right = {
							type: "JsdocTypeProperty",
							value: parsed.value,
							meta: { quote: void 0 }
						};
						break;
					case "JsdocTypeNumber":
						right = {
							type: "JsdocTypeProperty",
							value: parsed.value.toString(10),
							meta: { quote: void 0 }
						};
						break;
					case "JsdocTypeStringValue":
						right = {
							type: "JsdocTypeProperty",
							value: parsed.value,
							meta: { quote: parsed.meta.quote }
						};
						break;
					case "JsdocTypeSpecialNamePath":
						if (parsed.specialType === "event") right = parsed;
						else throw new UnexpectedTypeError(parsed, "Type 'JsdocTypeSpecialNamePath' is only allowed with specialType 'event'");
						break;
					default: throw new UnexpectedTypeError(parsed, "Expecting 'JsdocTypeName', 'JsdocTypeNumber', 'JsdocStringValue' or 'JsdocTypeSpecialNamePath'");
				}
				if (brackets && !parser.consume("]")) {
					const token = parser.lexer.current;
					throw new Error(`Unterminated square brackets. Next token is '${token.type}' with text '${token.text}'`);
				}
				return {
					type: "JsdocTypeNamePath",
					left: assertRootResult(left),
					right,
					pathType
				};
			};
		}
		function createNameParslet({ allowedAdditionalTokens }) {
			return composeParslet({
				name: "nameParslet",
				accept: (type) => type === "Identifier" || type === "this" || type === "new" || allowedAdditionalTokens.includes(type),
				parsePrefix: (parser) => {
					const { type, text } = parser.lexer.current;
					parser.consume(type);
					return {
						type: "JsdocTypeName",
						value: text
					};
				}
			});
		}
		const stringValueParslet = composeParslet({
			name: "stringValueParslet",
			accept: (type) => type === "StringValue",
			parsePrefix: (parser) => {
				const text = parser.lexer.current.text;
				parser.consume("StringValue");
				return {
					type: "JsdocTypeStringValue",
					value: text.slice(1, -1),
					meta: { quote: text[0] === "'" ? "single" : "double" }
				};
			}
		});
		function createSpecialNamePathParslet({ pathGrammar, allowedTypes }) {
			return composeParslet({
				name: "specialNamePathParslet",
				accept: (type) => allowedTypes.includes(type),
				parsePrefix: (parser) => {
					const type = parser.lexer.current.type;
					parser.consume(type);
					if (!parser.consume(":")) return {
						type: "JsdocTypeName",
						value: type
					};
					let result;
					let token = parser.lexer.current;
					if (parser.consume("StringValue")) result = {
						type: "JsdocTypeSpecialNamePath",
						value: token.text.slice(1, -1),
						specialType: type,
						meta: { quote: token.text[0] === "'" ? "single" : "double" }
					};
					else {
						let value = "";
						const allowed = [
							"Identifier",
							"@",
							"/"
						];
						while (allowed.some((type) => parser.consume(type))) {
							value += token.text;
							token = parser.lexer.current;
						}
						result = {
							type: "JsdocTypeSpecialNamePath",
							value,
							specialType: type,
							meta: { quote: void 0 }
						};
					}
					const moduleParser = new Parser(pathGrammar, parser.lexer, parser);
					const moduleResult = moduleParser.parseInfixIntermediateType(result, Precedence.ALL);
					parser.acceptLexerState(moduleParser);
					return assertRootResult(moduleResult);
				}
			});
		}
		const basePathGrammar = [
			createNameParslet({ allowedAdditionalTokens: ["external", "module"] }),
			stringValueParslet,
			numberParslet,
			createNamePathParslet({
				allowSquareBracketsOnAnyType: false,
				allowJsdocNamePaths: true,
				pathGrammar: null
			})
		];
		const pathGrammar = [...basePathGrammar, createSpecialNamePathParslet({
			allowedTypes: ["event"],
			pathGrammar: basePathGrammar
		})];
		function getParameters(value) {
			let parameters;
			if (value.type === "JsdocTypeParameterList") parameters = value.elements;
			else if (value.type === "JsdocTypeParenthesis") parameters = [value.element];
			else throw new UnexpectedTypeError(value);
			return parameters.map((p) => assertPlainKeyValueOrRootResult(p));
		}
		function getUnnamedParameters(value) {
			const parameters = getParameters(value);
			if (parameters.some((p) => p.type === "JsdocTypeKeyValue")) throw new Error("No parameter should be named");
			return parameters;
		}
		function createFunctionParslet({ allowNamedParameters, allowNoReturnType, allowWithoutParenthesis, allowNewAsFunctionKeyword }) {
			return composeParslet({
				name: "functionParslet",
				accept: (type, next) => type === "function" || allowNewAsFunctionKeyword && type === "new" && next === "(",
				parsePrefix: (parser) => {
					const newKeyword = parser.consume("new");
					parser.consume("function");
					const hasParenthesis = parser.lexer.current.type === "(";
					if (!hasParenthesis) {
						if (!allowWithoutParenthesis) throw new Error("function is missing parameter list");
						return {
							type: "JsdocTypeName",
							value: "function"
						};
					}
					let result = {
						type: "JsdocTypeFunction",
						parameters: [],
						arrow: false,
						constructor: newKeyword,
						parenthesis: hasParenthesis
					};
					const value = parser.parseIntermediateType(Precedence.FUNCTION);
					if (allowNamedParameters === void 0) result.parameters = getUnnamedParameters(value);
					else if (newKeyword && value.type === "JsdocTypeFunction" && value.arrow) {
						result = value;
						result.constructor = true;
						return result;
					} else {
						result.parameters = getParameters(value);
						for (const p of result.parameters) if (p.type === "JsdocTypeKeyValue" && !allowNamedParameters.includes(p.key)) throw new Error(`only allowed named parameters are ${allowNamedParameters.join(", ")} but got ${p.type}`);
					}
					if (parser.consume(":")) result.returnType = parser.parseType(Precedence.PREFIX);
					else if (!allowNoReturnType) throw new Error("function is missing return type");
					return result;
				}
			});
		}
		function createVariadicParslet({ allowPostfix, allowEnclosingBrackets }) {
			return composeParslet({
				name: "variadicParslet",
				accept: (type) => type === "...",
				precedence: Precedence.PREFIX,
				parsePrefix: (parser) => {
					parser.consume("...");
					const brackets = allowEnclosingBrackets && parser.consume("[");
					try {
						const element = parser.parseType(Precedence.PREFIX);
						if (brackets && !parser.consume("]")) throw new Error("Unterminated variadic type. Missing ']'");
						return {
							type: "JsdocTypeVariadic",
							element: assertRootResult(element),
							meta: {
								position: "prefix",
								squareBrackets: brackets
							}
						};
					} catch (e) {
						if (e instanceof NoParsletFoundError) {
							if (brackets) throw new Error("Empty square brackets for variadic are not allowed.");
							return {
								type: "JsdocTypeVariadic",
								meta: {
									position: void 0,
									squareBrackets: false
								}
							};
						} else throw e;
					}
				},
				parseInfix: allowPostfix ? (parser, left) => {
					parser.consume("...");
					return {
						type: "JsdocTypeVariadic",
						element: assertRootResult(left),
						meta: {
							position: "suffix",
							squareBrackets: false
						}
					};
				} : void 0
			});
		}
		const symbolParslet = composeParslet({
			name: "symbolParslet",
			accept: (type) => type === "(",
			precedence: Precedence.SYMBOL,
			parseInfix: (parser, left) => {
				if (left.type !== "JsdocTypeName") throw new Error("Symbol expects a name on the left side. (Reacting on '(')");
				parser.consume("(");
				const result = {
					type: "JsdocTypeSymbol",
					value: left.value
				};
				if (!parser.consume(")")) {
					result.element = assertNumberOrVariadicNameResult(parser.parseIntermediateType(Precedence.SYMBOL));
					if (!parser.consume(")")) throw new Error("Symbol does not end after value");
				}
				return result;
			}
		});
		const arrayBracketsParslet = composeParslet({
			name: "arrayBracketsParslet",
			precedence: Precedence.ARRAY_BRACKETS,
			accept: (type, next) => type === "[" && next === "]",
			parseInfix: (parser, left) => {
				parser.consume("[");
				parser.consume("]");
				return {
					type: "JsdocTypeGeneric",
					left: {
						type: "JsdocTypeName",
						value: "Array"
					},
					elements: [assertRootResult(left)],
					meta: {
						brackets: "square",
						dot: false
					}
				};
			}
		});
		function createObjectParslet({ objectFieldGrammar, allowKeyTypes }) {
			return composeParslet({
				name: "objectParslet",
				accept: (type) => type === "{",
				parsePrefix: (parser) => {
					parser.consume("{");
					const result = {
						type: "JsdocTypeObject",
						meta: { separator: "comma" },
						elements: []
					};
					if (!parser.consume("}")) {
						let separator;
						const fieldParser = new Parser(objectFieldGrammar, parser.lexer, parser);
						while (true) {
							fieldParser.acceptLexerState(parser);
							let field = fieldParser.parseIntermediateType(Precedence.OBJECT);
							parser.acceptLexerState(fieldParser);
							if (field === void 0 && allowKeyTypes) field = parser.parseIntermediateType(Precedence.OBJECT);
							let optional = false;
							if (field.type === "JsdocTypeNullable") {
								optional = true;
								field = field.element;
							}
							if (field.type === "JsdocTypeNumber" || field.type === "JsdocTypeName" || field.type === "JsdocTypeStringValue") {
								let quote;
								if (field.type === "JsdocTypeStringValue") quote = field.meta.quote;
								result.elements.push({
									type: "JsdocTypeObjectField",
									key: field.value.toString(),
									right: void 0,
									optional,
									readonly: false,
									meta: { quote }
								});
							} else if (field.type === "JsdocTypeObjectField" || field.type === "JsdocTypeJsdocObjectField") result.elements.push(field);
							else throw new UnexpectedTypeError(field);
							if (parser.lexer.current.startOfLine) {
								separator = "linebreak";
								parser.consume(",") || parser.consume(";");
							} else if (parser.consume(",")) separator = "comma";
							else if (parser.consume(";")) separator = "semicolon";
							else break;
							if (parser.lexer.current.type === "}") break;
						}
						result.meta.separator = separator !== null && separator !== void 0 ? separator : "comma";
						if (separator === "linebreak") result.meta.propertyIndent = "  ";
						if (!parser.consume("}")) throw new Error("Unterminated record type. Missing '}'");
					}
					return result;
				}
			});
		}
		function createObjectFieldParslet({ allowSquaredProperties, allowKeyTypes, allowReadonly, allowOptional }) {
			return composeParslet({
				name: "objectFieldParslet",
				precedence: Precedence.KEY_VALUE,
				accept: (type) => type === ":",
				parseInfix: (parser, left) => {
					var _a;
					let optional = false;
					let readonlyProperty = false;
					if (allowOptional && left.type === "JsdocTypeNullable") {
						optional = true;
						left = left.element;
					}
					if (allowReadonly && left.type === "JsdocTypeReadonlyProperty") {
						readonlyProperty = true;
						left = left.element;
					}
					const parentParser = (_a = parser.baseParser) !== null && _a !== void 0 ? _a : parser;
					parentParser.acceptLexerState(parser);
					if (left.type === "JsdocTypeNumber" || left.type === "JsdocTypeName" || left.type === "JsdocTypeStringValue" || isSquaredProperty(left)) {
						if (isSquaredProperty(left) && !allowSquaredProperties) throw new UnexpectedTypeError(left);
						parentParser.consume(":");
						let quote;
						if (left.type === "JsdocTypeStringValue") quote = left.meta.quote;
						const right = parentParser.parseType(Precedence.KEY_VALUE);
						parser.acceptLexerState(parentParser);
						return {
							type: "JsdocTypeObjectField",
							key: isSquaredProperty(left) ? left : left.value.toString(),
							right,
							optional,
							readonly: readonlyProperty,
							meta: { quote }
						};
					} else {
						if (!allowKeyTypes) throw new UnexpectedTypeError(left);
						parentParser.consume(":");
						const right = parentParser.parseType(Precedence.KEY_VALUE);
						parser.acceptLexerState(parentParser);
						return {
							type: "JsdocTypeJsdocObjectField",
							left: assertRootResult(left),
							right
						};
					}
				}
			});
		}
		function createKeyValueParslet({ allowOptional, allowVariadic }) {
			return composeParslet({
				name: "keyValueParslet",
				precedence: Precedence.KEY_VALUE,
				accept: (type) => type === ":",
				parseInfix: (parser, left) => {
					let optional = false;
					let variadic = false;
					if (allowOptional && left.type === "JsdocTypeNullable") {
						optional = true;
						left = left.element;
					}
					if (allowVariadic && left.type === "JsdocTypeVariadic" && left.element !== void 0) {
						variadic = true;
						left = left.element;
					}
					if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left);
					parser.consume(":");
					const right = parser.parseType(Precedence.KEY_VALUE);
					return {
						type: "JsdocTypeKeyValue",
						key: left.value,
						right,
						optional,
						variadic
					};
				}
			});
		}
		const jsdocBaseGrammar = [
			...baseGrammar,
			createFunctionParslet({
				allowWithoutParenthesis: true,
				allowNamedParameters: ["this", "new"],
				allowNoReturnType: true,
				allowNewAsFunctionKeyword: false
			}),
			stringValueParslet,
			createSpecialNamePathParslet({
				allowedTypes: [
					"module",
					"external",
					"event"
				],
				pathGrammar
			}),
			createVariadicParslet({
				allowEnclosingBrackets: true,
				allowPostfix: true
			}),
			createNameParslet({ allowedAdditionalTokens: ["keyof"] }),
			symbolParslet,
			arrayBracketsParslet,
			createNamePathParslet({
				allowSquareBracketsOnAnyType: false,
				allowJsdocNamePaths: true,
				pathGrammar
			})
		];
		const jsdocGrammar = [
			...jsdocBaseGrammar,
			createObjectParslet({
				objectFieldGrammar: [
					createNameParslet({ allowedAdditionalTokens: [
						"typeof",
						"module",
						"in"
					] }),
					createObjectFieldParslet({
						allowSquaredProperties: false,
						allowKeyTypes: true,
						allowOptional: false,
						allowReadonly: false
					}),
					...jsdocBaseGrammar
				],
				allowKeyTypes: true
			}),
			createKeyValueParslet({
				allowOptional: true,
				allowVariadic: true
			})
		];
		const typeOfParslet = composeParslet({
			name: "typeOfParslet",
			accept: (type) => type === "typeof",
			parsePrefix: (parser) => {
				parser.consume("typeof");
				return {
					type: "JsdocTypeTypeof",
					element: parser.parseType(Precedence.KEY_OF_TYPE_OF)
				};
			}
		});
		const objectFieldGrammar$1 = [
			createNameParslet({ allowedAdditionalTokens: [
				"typeof",
				"module",
				"keyof",
				"event",
				"external",
				"in"
			] }),
			nullableParslet,
			optionalParslet,
			stringValueParslet,
			numberParslet,
			createObjectFieldParslet({
				allowSquaredProperties: false,
				allowKeyTypes: false,
				allowOptional: false,
				allowReadonly: false
			})
		];
		const closureGrammar = [
			...baseGrammar,
			createObjectParslet({
				allowKeyTypes: false,
				objectFieldGrammar: objectFieldGrammar$1
			}),
			createNameParslet({ allowedAdditionalTokens: [
				"event",
				"external",
				"in"
			] }),
			typeOfParslet,
			createFunctionParslet({
				allowWithoutParenthesis: false,
				allowNamedParameters: ["this", "new"],
				allowNoReturnType: true,
				allowNewAsFunctionKeyword: false
			}),
			createVariadicParslet({
				allowEnclosingBrackets: false,
				allowPostfix: false
			}),
			createNameParslet({ allowedAdditionalTokens: ["keyof"] }),
			createSpecialNamePathParslet({
				allowedTypes: ["module"],
				pathGrammar
			}),
			createNamePathParslet({
				allowSquareBracketsOnAnyType: false,
				allowJsdocNamePaths: true,
				pathGrammar
			}),
			createKeyValueParslet({
				allowOptional: false,
				allowVariadic: false
			}),
			symbolParslet
		];
		const assertsParslet = composeParslet({
			name: "assertsParslet",
			accept: (type) => type === "asserts",
			parsePrefix: (parser) => {
				parser.consume("asserts");
				const left = parser.parseIntermediateType(Precedence.SYMBOL);
				if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left, "A typescript asserts always has to have a name on the left side.");
				if (!parser.consume("is")) return {
					type: "JsdocTypeAssertsPlain",
					element: left
				};
				return {
					type: "JsdocTypeAsserts",
					left,
					right: assertRootResult(parser.parseIntermediateType(Precedence.INFIX))
				};
			}
		});
		function createTupleParslet({ allowQuestionMark }) {
			return composeParslet({
				name: "tupleParslet",
				accept: (type) => type === "[",
				parsePrefix: (parser) => {
					parser.consume("[");
					const result = {
						type: "JsdocTypeTuple",
						elements: []
					};
					if (parser.consume("]")) return result;
					const typeList = parser.parseIntermediateType(Precedence.ALL);
					if (typeList.type === "JsdocTypeParameterList") if (typeList.elements[0].type === "JsdocTypeKeyValue") result.elements = typeList.elements.map(assertPlainKeyValueResult);
					else result.elements = typeList.elements.map(assertRootResult);
					else if (typeList.type === "JsdocTypeKeyValue") result.elements = [assertPlainKeyValueResult(typeList)];
					else result.elements = [assertRootResult(typeList)];
					if (!parser.consume("]")) throw new Error("Unterminated '['");
					if (result.elements.some((e) => e.type === "JsdocTypeUnknown")) throw new Error("Question mark in tuple not allowed");
					return result;
				}
			});
		}
		const keyOfParslet = composeParslet({
			name: "keyOfParslet",
			accept: (type) => type === "keyof",
			parsePrefix: (parser) => {
				parser.consume("keyof");
				return {
					type: "JsdocTypeKeyof",
					element: assertRootResult(parser.parseType(Precedence.KEY_OF_TYPE_OF))
				};
			}
		});
		const importParslet = composeParslet({
			name: "importParslet",
			accept: (type) => type === "import",
			parsePrefix: (parser) => {
				parser.consume("import");
				if (!parser.consume("(")) throw new Error("Missing parenthesis after import keyword");
				const path = parser.parseType(Precedence.PREFIX);
				if (path.type !== "JsdocTypeStringValue") throw new Error("Only string values are allowed as paths for imports");
				if (!parser.consume(")")) throw new Error("Missing closing parenthesis after import keyword");
				return {
					type: "JsdocTypeImport",
					element: path
				};
			}
		});
		const readonlyPropertyParslet = composeParslet({
			name: "readonlyPropertyParslet",
			accept: (type) => type === "readonly",
			parsePrefix: (parser) => {
				parser.consume("readonly");
				return {
					type: "JsdocTypeReadonlyProperty",
					element: parser.parseIntermediateType(Precedence.KEY_VALUE)
				};
			}
		});
		const arrowFunctionParslet = composeParslet({
			name: "arrowFunctionParslet",
			precedence: Precedence.ARROW,
			accept: (type) => type === "=>",
			parseInfix: (parser, left) => {
				parser.consume("=>");
				return {
					type: "JsdocTypeFunction",
					parameters: getParameters(left).map(assertPlainKeyValueOrNameResult),
					arrow: true,
					constructor: false,
					parenthesis: true,
					returnType: parser.parseType(Precedence.OBJECT)
				};
			}
		});
		const genericArrowFunctionParslet = composeParslet({
			name: "genericArrowFunctionParslet",
			accept: (type) => type === "<",
			parsePrefix: (parser) => {
				const typeParameters = [];
				parser.consume("<");
				do {
					let defaultValue;
					let name = parser.parseIntermediateType(Precedence.SYMBOL);
					if (name.type === "JsdocTypeOptional") {
						name = name.element;
						defaultValue = parser.parseType(Precedence.SYMBOL);
					}
					if (name.type !== "JsdocTypeName") throw new UnexpectedTypeError(name);
					let constraint;
					if (parser.consume("extends")) {
						constraint = parser.parseType(Precedence.SYMBOL);
						if (constraint.type === "JsdocTypeOptional") {
							constraint = constraint.element;
							defaultValue = parser.parseType(Precedence.SYMBOL);
						}
					}
					const typeParameter = {
						type: "JsdocTypeTypeParameter",
						name
					};
					if (constraint !== void 0) typeParameter.constraint = constraint;
					if (defaultValue !== void 0) typeParameter.defaultValue = defaultValue;
					typeParameters.push(typeParameter);
					if (parser.consume(">")) break;
				} while (parser.consume(","));
				const functionBase = parser.parseIntermediateType(Precedence.SYMBOL);
				functionBase.typeParameters = typeParameters;
				return functionBase;
			}
		});
		const intersectionParslet = composeParslet({
			name: "intersectionParslet",
			accept: (type) => type === "&",
			precedence: Precedence.INTERSECTION,
			parseInfix: (parser, left) => {
				parser.consume("&");
				const elements = [];
				do
					elements.push(parser.parseType(Precedence.INTERSECTION));
				while (parser.consume("&"));
				return {
					type: "JsdocTypeIntersection",
					elements: [assertRootResult(left), ...elements]
				};
			}
		});
		const predicateParslet = composeParslet({
			name: "predicateParslet",
			precedence: Precedence.INFIX,
			accept: (type) => type === "is",
			parseInfix: (parser, left) => {
				if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left, "A typescript predicate always has to have a name on the left side.");
				parser.consume("is");
				return {
					type: "JsdocTypePredicate",
					left,
					right: assertRootResult(parser.parseIntermediateType(Precedence.INFIX))
				};
			}
		});
		const objectSquaredPropertyParslet = composeParslet({
			name: "objectSquareBracketPropertyParslet",
			accept: (type) => type === "[",
			parsePrefix: (parser) => {
				if (parser.baseParser === void 0) throw new Error("Only allowed inside object grammar");
				parser.consume("[");
				const key = parser.lexer.current.text;
				parser.consume("Identifier");
				let result;
				if (parser.consume(":")) {
					const parentParser = parser.baseParser;
					parentParser.acceptLexerState(parser);
					result = {
						type: "JsdocTypeIndexSignature",
						key,
						right: parentParser.parseType(Precedence.INDEX_BRACKETS)
					};
					parser.acceptLexerState(parentParser);
				} else if (parser.consume("in")) {
					const parentParser = parser.baseParser;
					parentParser.acceptLexerState(parser);
					result = {
						type: "JsdocTypeMappedType",
						key,
						right: parentParser.parseType(Precedence.ARRAY_BRACKETS)
					};
					parser.acceptLexerState(parentParser);
				} else throw new Error("Missing ':' or 'in' inside square bracketed property.");
				if (!parser.consume("]")) throw new Error("Unterminated square brackets");
				return result;
			}
		});
		const readonlyArrayParslet = composeParslet({
			name: "readonlyArrayParslet",
			accept: (type) => type === "readonly",
			parsePrefix: (parser) => {
				parser.consume("readonly");
				return {
					type: "JsdocTypeReadonlyArray",
					element: assertArrayOrTupleResult(parser.parseIntermediateType(Precedence.ALL))
				};
			}
		});
		const conditionalParslet = composeParslet({
			name: "conditionalParslet",
			precedence: Precedence.INFIX,
			accept: (type) => type === "extends",
			parseInfix: (parser, left) => {
				parser.consume("extends");
				const extendsType = parser.parseType(Precedence.KEY_OF_TYPE_OF).element;
				const trueType = parser.parseType(Precedence.INFIX);
				parser.consume(":");
				return {
					type: "JsdocTypeConditional",
					checksType: assertRootResult(left),
					extendsType,
					trueType,
					falseType: parser.parseType(Precedence.INFIX)
				};
			}
		});
		const objectFieldGrammar = [
			readonlyPropertyParslet,
			createNameParslet({ allowedAdditionalTokens: [
				"typeof",
				"module",
				"keyof",
				"event",
				"external",
				"in"
			] }),
			nullableParslet,
			optionalParslet,
			stringValueParslet,
			numberParslet,
			createObjectFieldParslet({
				allowSquaredProperties: true,
				allowKeyTypes: false,
				allowOptional: true,
				allowReadonly: true
			}),
			objectSquaredPropertyParslet
		];
		const typescriptGrammar = [
			...baseGrammar,
			createObjectParslet({
				allowKeyTypes: false,
				objectFieldGrammar
			}),
			readonlyArrayParslet,
			typeOfParslet,
			keyOfParslet,
			importParslet,
			stringValueParslet,
			createFunctionParslet({
				allowWithoutParenthesis: true,
				allowNoReturnType: false,
				allowNamedParameters: [
					"this",
					"new",
					"args"
				],
				allowNewAsFunctionKeyword: true
			}),
			createTupleParslet({ allowQuestionMark: false }),
			createVariadicParslet({
				allowEnclosingBrackets: false,
				allowPostfix: false
			}),
			assertsParslet,
			conditionalParslet,
			createNameParslet({ allowedAdditionalTokens: [
				"event",
				"external",
				"in"
			] }),
			createSpecialNamePathParslet({
				allowedTypes: ["module"],
				pathGrammar
			}),
			arrayBracketsParslet,
			arrowFunctionParslet,
			genericArrowFunctionParslet,
			createNamePathParslet({
				allowSquareBracketsOnAnyType: true,
				allowJsdocNamePaths: false,
				pathGrammar
			}),
			intersectionParslet,
			predicateParslet,
			createKeyValueParslet({
				allowVariadic: true,
				allowOptional: true
			})
		];
		/**
		* This function parses the given expression in the given mode and produces a {@link RootResult}.
		* @param expression
		* @param mode
		*/
		function parse(expression, mode) {
			switch (mode) {
				case "closure": return new Parser(closureGrammar, expression).parse();
				case "jsdoc": return new Parser(jsdocGrammar, expression).parse();
				case "typescript": return new Parser(typescriptGrammar, expression).parse();
			}
		}
		/**
		* This function tries to parse the given expression in multiple modes and returns the first successful
		* {@link RootResult}. By default it tries `'typescript'`, `'closure'` and `'jsdoc'` in this order. If
		* no mode was successful it throws the error that was produced by the last parsing attempt.
		* @param expression
		* @param modes
		*/
		function tryParse(expression, modes = [
			"typescript",
			"closure",
			"jsdoc"
		]) {
			let error;
			for (const mode of modes) try {
				return parse(expression, mode);
			} catch (e) {
				error = e;
			}
			throw error;
		}
		function transform(rules, parseResult) {
			const rule = rules[parseResult.type];
			if (rule === void 0) throw new Error(`In this set of transform rules exists no rule for type ${parseResult.type}.`);
			return rule(parseResult, (aParseResult) => transform(rules, aParseResult));
		}
		function notAvailableTransform(parseResult) {
			throw new Error("This transform is not available. Are you trying the correct parsing mode?");
		}
		function extractSpecialParams(source) {
			const result = { params: [] };
			for (const param of source.parameters) if (param.type === "JsdocTypeKeyValue") if (param.key === "this") result.this = param.right;
			else if (param.key === "new") result.new = param.right;
			else result.params.push(param);
			else result.params.push(param);
			return result;
		}
		function applyPosition(position, target, value) {
			return position === "prefix" ? value + target : target + value;
		}
		function quote(value, quote) {
			switch (quote) {
				case "double": return `"${value}"`;
				case "single": return `'${value}'`;
				case void 0: return value;
			}
		}
		function stringifyRules() {
			return {
				JsdocTypeParenthesis: (result, transform) => `(${result.element !== void 0 ? transform(result.element) : ""})`,
				JsdocTypeKeyof: (result, transform) => `keyof ${transform(result.element)}`,
				JsdocTypeFunction: (result, transform) => {
					var _a;
					if (!result.arrow) {
						let stringified = result.constructor ? "new" : "function";
						if (!result.parenthesis) return stringified;
						stringified += `(${result.parameters.map(transform).join(", ")})`;
						if (result.returnType !== void 0) stringified += `: ${transform(result.returnType)}`;
						return stringified;
					} else {
						if (result.returnType === void 0) throw new Error("Arrow function needs a return type.");
						let stringified = `${result.typeParameters !== void 0 ? `<${(_a = result.typeParameters.map(transform).join(", ")) !== null && _a !== void 0 ? _a : ""}>` : ""}(${result.parameters.map(transform).join(", ")}) => ${transform(result.returnType)}`;
						if (result.constructor) stringified = "new " + stringified;
						return stringified;
					}
				},
				JsdocTypeName: (result) => result.value,
				JsdocTypeTuple: (result, transform) => `[${result.elements.map(transform).join(", ")}]`,
				JsdocTypeVariadic: (result, transform) => result.meta.position === void 0 ? "..." : applyPosition(result.meta.position, transform(result.element), "..."),
				JsdocTypeNamePath: (result, transform) => {
					const left = transform(result.left);
					const right = transform(result.right);
					switch (result.pathType) {
						case "inner": return `${left}~${right}`;
						case "instance": return `${left}#${right}`;
						case "property": return `${left}.${right}`;
						case "property-brackets": return `${left}[${right}]`;
					}
				},
				JsdocTypeStringValue: (result) => quote(result.value, result.meta.quote),
				JsdocTypeAny: () => "*",
				JsdocTypeGeneric: (result, transform) => {
					if (result.meta.brackets === "square") {
						const element = result.elements[0];
						const transformed = transform(element);
						if (element.type === "JsdocTypeUnion" || element.type === "JsdocTypeIntersection") return `(${transformed})[]`;
						else return `${transformed}[]`;
					} else return `${transform(result.left)}${result.meta.dot ? "." : ""}<${result.infer === true ? "infer " : ""}${result.elements.map(transform).join(", ")}>`;
				},
				JsdocTypeImport: (result, transform) => `import(${transform(result.element)})`,
				JsdocTypeObjectField: (result, transform) => {
					let text = "";
					if (result.readonly) text += "readonly ";
					if (typeof result.key === "string") text += quote(result.key, result.meta.quote);
					else text += transform(result.key);
					if (result.optional) text += "?";
					if (result.right === void 0) return text;
					else return text + `: ${transform(result.right)}`;
				},
				JsdocTypeJsdocObjectField: (result, transform) => {
					return `${transform(result.left)}: ${transform(result.right)}`;
				},
				JsdocTypeKeyValue: (result, transform) => {
					let text = result.key;
					if (result.optional) text += "?";
					if (result.variadic) text = "..." + text;
					if (result.right === void 0) return text;
					else return text + `: ${transform(result.right)}`;
				},
				JsdocTypeSpecialNamePath: (result) => `${result.specialType}:${quote(result.value, result.meta.quote)}`,
				JsdocTypeNotNullable: (result, transform) => applyPosition(result.meta.position, transform(result.element), "!"),
				JsdocTypeNull: () => "null",
				JsdocTypeNullable: (result, transform) => applyPosition(result.meta.position, transform(result.element), "?"),
				JsdocTypeNumber: (result) => result.value.toString(),
				JsdocTypeObject: (result, transform) => {
					var _a, _b;
					return `{${(result.meta.separator === "linebreak" && result.elements.length > 1 ? "\n" + ((_a = result.meta.propertyIndent) !== null && _a !== void 0 ? _a : "") : "") + result.elements.map(transform).join(result.meta.separator === "comma" ? ", " : result.meta.separator === "linebreak" ? "\n" + ((_b = result.meta.propertyIndent) !== null && _b !== void 0 ? _b : "") : "; ") + (result.meta.separator === "linebreak" && result.elements.length > 1 ? "\n" : "")}}`;
				},
				JsdocTypeOptional: (result, transform) => applyPosition(result.meta.position, transform(result.element), "="),
				JsdocTypeSymbol: (result, transform) => `${result.value}(${result.element !== void 0 ? transform(result.element) : ""})`,
				JsdocTypeTypeof: (result, transform) => `typeof ${transform(result.element)}`,
				JsdocTypeUndefined: () => "undefined",
				JsdocTypeUnion: (result, transform) => result.elements.map(transform).join(" | "),
				JsdocTypeUnknown: () => "?",
				JsdocTypeIntersection: (result, transform) => result.elements.map(transform).join(" & "),
				JsdocTypeProperty: (result) => quote(result.value, result.meta.quote),
				JsdocTypePredicate: (result, transform) => `${transform(result.left)} is ${transform(result.right)}`,
				JsdocTypeIndexSignature: (result, transform) => `[${result.key}: ${transform(result.right)}]`,
				JsdocTypeMappedType: (result, transform) => `[${result.key} in ${transform(result.right)}]`,
				JsdocTypeAsserts: (result, transform) => `asserts ${transform(result.left)} is ${transform(result.right)}`,
				JsdocTypeReadonlyArray: (result, transform) => `readonly ${transform(result.element)}`,
				JsdocTypeAssertsPlain: (result, transform) => `asserts ${transform(result.element)}`,
				JsdocTypeConditional: (result, transform) => `${transform(result.checksType)} extends ${transform(result.extendsType)} ? ${transform(result.trueType)} : ${transform(result.falseType)}`,
				JsdocTypeTypeParameter: (result, transform) => `${transform(result.name)}${result.constraint !== void 0 ? ` extends ${transform(result.constraint)}` : ""}${result.defaultValue !== void 0 ? ` = ${transform(result.defaultValue)}` : ""}`
			};
		}
		const storedStringifyRules = stringifyRules();
		function stringify(result) {
			return transform(storedStringifyRules, result);
		}
		const reservedWords = [
			"null",
			"true",
			"false",
			"break",
			"case",
			"catch",
			"class",
			"const",
			"continue",
			"debugger",
			"default",
			"delete",
			"do",
			"else",
			"export",
			"extends",
			"finally",
			"for",
			"function",
			"if",
			"import",
			"in",
			"instanceof",
			"new",
			"return",
			"super",
			"switch",
			"this",
			"throw",
			"try",
			"typeof",
			"var",
			"void",
			"while",
			"with",
			"yield"
		];
		function makeName(value) {
			const result = {
				type: "NameExpression",
				name: value
			};
			if (reservedWords.includes(value)) result.reservedWord = true;
			return result;
		}
		const catharsisTransformRules = {
			JsdocTypeOptional: (result, transform) => {
				const transformed = transform(result.element);
				transformed.optional = true;
				return transformed;
			},
			JsdocTypeNullable: (result, transform) => {
				const transformed = transform(result.element);
				transformed.nullable = true;
				return transformed;
			},
			JsdocTypeNotNullable: (result, transform) => {
				const transformed = transform(result.element);
				transformed.nullable = false;
				return transformed;
			},
			JsdocTypeVariadic: (result, transform) => {
				if (result.element === void 0) throw new Error("dots without value are not allowed in catharsis mode");
				const transformed = transform(result.element);
				transformed.repeatable = true;
				return transformed;
			},
			JsdocTypeAny: () => ({ type: "AllLiteral" }),
			JsdocTypeNull: () => ({ type: "NullLiteral" }),
			JsdocTypeStringValue: (result) => makeName(quote(result.value, result.meta.quote)),
			JsdocTypeUndefined: () => ({ type: "UndefinedLiteral" }),
			JsdocTypeUnknown: () => ({ type: "UnknownLiteral" }),
			JsdocTypeFunction: (result, transform) => {
				const params = extractSpecialParams(result);
				const transformed = {
					type: "FunctionType",
					params: params.params.map(transform)
				};
				if (params.this !== void 0) transformed.this = transform(params.this);
				if (params.new !== void 0) transformed.new = transform(params.new);
				if (result.returnType !== void 0) transformed.result = transform(result.returnType);
				return transformed;
			},
			JsdocTypeGeneric: (result, transform) => ({
				type: "TypeApplication",
				applications: result.elements.map((o) => transform(o)),
				expression: transform(result.left)
			}),
			JsdocTypeSpecialNamePath: (result) => makeName(result.specialType + ":" + quote(result.value, result.meta.quote)),
			JsdocTypeName: (result) => {
				if (result.value !== "function") return makeName(result.value);
				else return {
					type: "FunctionType",
					params: []
				};
			},
			JsdocTypeNumber: (result) => makeName(result.value.toString()),
			JsdocTypeObject: (result, transform) => {
				const transformed = {
					type: "RecordType",
					fields: []
				};
				for (const field of result.elements) if (field.type !== "JsdocTypeObjectField" && field.type !== "JsdocTypeJsdocObjectField") transformed.fields.push({
					type: "FieldType",
					key: transform(field),
					value: void 0
				});
				else transformed.fields.push(transform(field));
				return transformed;
			},
			JsdocTypeObjectField: (result, transform) => {
				if (typeof result.key !== "string") throw new Error("Index signatures and mapped types are not supported");
				return {
					type: "FieldType",
					key: makeName(quote(result.key, result.meta.quote)),
					value: result.right === void 0 ? void 0 : transform(result.right)
				};
			},
			JsdocTypeJsdocObjectField: (result, transform) => ({
				type: "FieldType",
				key: transform(result.left),
				value: transform(result.right)
			}),
			JsdocTypeUnion: (result, transform) => ({
				type: "TypeUnion",
				elements: result.elements.map((e) => transform(e))
			}),
			JsdocTypeKeyValue: (result, transform) => {
				return {
					type: "FieldType",
					key: makeName(result.key),
					value: result.right === void 0 ? void 0 : transform(result.right)
				};
			},
			JsdocTypeNamePath: (result, transform) => {
				const leftResult = transform(result.left);
				let rightValue;
				if (result.right.type === "JsdocTypeSpecialNamePath") rightValue = transform(result.right).name;
				else rightValue = quote(result.right.value, result.right.meta.quote);
				const joiner = result.pathType === "inner" ? "~" : result.pathType === "instance" ? "#" : ".";
				return makeName(`${leftResult.name}${joiner}${rightValue}`);
			},
			JsdocTypeSymbol: (result) => {
				let value = "";
				let element = result.element;
				let trailingDots = false;
				if ((element === null || element === void 0 ? void 0 : element.type) === "JsdocTypeVariadic") {
					if (element.meta.position === "prefix") value = "...";
					else trailingDots = true;
					element = element.element;
				}
				if ((element === null || element === void 0 ? void 0 : element.type) === "JsdocTypeName") value += element.value;
				else if ((element === null || element === void 0 ? void 0 : element.type) === "JsdocTypeNumber") value += element.value.toString();
				if (trailingDots) value += "...";
				return makeName(`${result.value}(${value})`);
			},
			JsdocTypeParenthesis: (result, transform) => transform(assertRootResult(result.element)),
			JsdocTypeMappedType: notAvailableTransform,
			JsdocTypeIndexSignature: notAvailableTransform,
			JsdocTypeImport: notAvailableTransform,
			JsdocTypeKeyof: notAvailableTransform,
			JsdocTypeTuple: notAvailableTransform,
			JsdocTypeTypeof: notAvailableTransform,
			JsdocTypeIntersection: notAvailableTransform,
			JsdocTypeProperty: notAvailableTransform,
			JsdocTypePredicate: notAvailableTransform,
			JsdocTypeAsserts: notAvailableTransform,
			JsdocTypeReadonlyArray: notAvailableTransform,
			JsdocTypeAssertsPlain: notAvailableTransform,
			JsdocTypeConditional: notAvailableTransform,
			JsdocTypeTypeParameter: notAvailableTransform
		};
		function catharsisTransform(result) {
			return transform(catharsisTransformRules, result);
		}
		function getQuoteStyle(quote) {
			switch (quote) {
				case void 0: return "none";
				case "single": return "single";
				case "double": return "double";
			}
		}
		function getMemberType(type) {
			switch (type) {
				case "inner": return "INNER_MEMBER";
				case "instance": return "INSTANCE_MEMBER";
				case "property": return "MEMBER";
				case "property-brackets": return "MEMBER";
			}
		}
		function nestResults(type, results) {
			if (results.length === 2) return {
				type,
				left: results[0],
				right: results[1]
			};
			else return {
				type,
				left: results[0],
				right: nestResults(type, results.slice(1))
			};
		}
		const jtpRules = {
			JsdocTypeOptional: (result, transform) => ({
				type: "OPTIONAL",
				value: transform(result.element),
				meta: { syntax: result.meta.position === "prefix" ? "PREFIX_EQUAL_SIGN" : "SUFFIX_EQUALS_SIGN" }
			}),
			JsdocTypeNullable: (result, transform) => ({
				type: "NULLABLE",
				value: transform(result.element),
				meta: { syntax: result.meta.position === "prefix" ? "PREFIX_QUESTION_MARK" : "SUFFIX_QUESTION_MARK" }
			}),
			JsdocTypeNotNullable: (result, transform) => ({
				type: "NOT_NULLABLE",
				value: transform(result.element),
				meta: { syntax: result.meta.position === "prefix" ? "PREFIX_BANG" : "SUFFIX_BANG" }
			}),
			JsdocTypeVariadic: (result, transform) => {
				const transformed = {
					type: "VARIADIC",
					meta: { syntax: result.meta.position === "prefix" ? "PREFIX_DOTS" : result.meta.position === "suffix" ? "SUFFIX_DOTS" : "ONLY_DOTS" }
				};
				if (result.element !== void 0) transformed.value = transform(result.element);
				return transformed;
			},
			JsdocTypeName: (result) => ({
				type: "NAME",
				name: result.value
			}),
			JsdocTypeTypeof: (result, transform) => ({
				type: "TYPE_QUERY",
				name: transform(result.element)
			}),
			JsdocTypeTuple: (result, transform) => ({
				type: "TUPLE",
				entries: result.elements.map(transform)
			}),
			JsdocTypeKeyof: (result, transform) => ({
				type: "KEY_QUERY",
				value: transform(result.element)
			}),
			JsdocTypeImport: (result) => ({
				type: "IMPORT",
				path: {
					type: "STRING_VALUE",
					quoteStyle: getQuoteStyle(result.element.meta.quote),
					string: result.element.value
				}
			}),
			JsdocTypeUndefined: () => ({
				type: "NAME",
				name: "undefined"
			}),
			JsdocTypeAny: () => ({ type: "ANY" }),
			JsdocTypeFunction: (result, transform) => {
				const specialParams = extractSpecialParams(result);
				const transformed = {
					type: result.arrow ? "ARROW" : "FUNCTION",
					params: specialParams.params.map((param) => {
						if (param.type === "JsdocTypeKeyValue") {
							if (param.right === void 0) throw new Error("Function parameter without ':' is not expected to be 'KEY_VALUE'");
							return {
								type: "NAMED_PARAMETER",
								name: param.key,
								typeName: transform(param.right)
							};
						} else return transform(param);
					}),
					new: null,
					returns: null
				};
				if (specialParams.this !== void 0) transformed.this = transform(specialParams.this);
				else if (!result.arrow) transformed.this = null;
				if (specialParams.new !== void 0) transformed.new = transform(specialParams.new);
				if (result.returnType !== void 0) transformed.returns = transform(result.returnType);
				return transformed;
			},
			JsdocTypeGeneric: (result, transform) => {
				const transformed = {
					type: "GENERIC",
					subject: transform(result.left),
					objects: result.elements.map(transform),
					meta: { syntax: result.meta.brackets === "square" ? "SQUARE_BRACKET" : result.meta.dot ? "ANGLE_BRACKET_WITH_DOT" : "ANGLE_BRACKET" }
				};
				if (result.meta.brackets === "square" && result.elements[0].type === "JsdocTypeFunction" && !result.elements[0].parenthesis) transformed.objects[0] = {
					type: "NAME",
					name: "function"
				};
				return transformed;
			},
			JsdocTypeObjectField: (result, transform) => {
				if (typeof result.key !== "string") throw new Error("Index signatures and mapped types are not supported");
				if (result.right === void 0) return {
					type: "RECORD_ENTRY",
					key: result.key,
					quoteStyle: getQuoteStyle(result.meta.quote),
					value: null,
					readonly: false
				};
				let right = transform(result.right);
				if (result.optional) right = {
					type: "OPTIONAL",
					value: right,
					meta: { syntax: "SUFFIX_KEY_QUESTION_MARK" }
				};
				return {
					type: "RECORD_ENTRY",
					key: result.key.toString(),
					quoteStyle: getQuoteStyle(result.meta.quote),
					value: right,
					readonly: false
				};
			},
			JsdocTypeJsdocObjectField: () => {
				throw new Error("Keys may not be typed in jsdoctypeparser.");
			},
			JsdocTypeKeyValue: (result, transform) => {
				if (result.right === void 0) return {
					type: "RECORD_ENTRY",
					key: result.key,
					quoteStyle: "none",
					value: null,
					readonly: false
				};
				let right = transform(result.right);
				if (result.optional) right = {
					type: "OPTIONAL",
					value: right,
					meta: { syntax: "SUFFIX_KEY_QUESTION_MARK" }
				};
				return {
					type: "RECORD_ENTRY",
					key: result.key,
					quoteStyle: "none",
					value: right,
					readonly: false
				};
			},
			JsdocTypeObject: (result, transform) => {
				const entries = [];
				for (const field of result.elements) if (field.type === "JsdocTypeObjectField" || field.type === "JsdocTypeJsdocObjectField") entries.push(transform(field));
				return {
					type: "RECORD",
					entries
				};
			},
			JsdocTypeSpecialNamePath: (result) => {
				if (result.specialType !== "module") throw new Error(`jsdoctypeparser does not support type ${result.specialType} at this point.`);
				return {
					type: "MODULE",
					value: {
						type: "FILE_PATH",
						quoteStyle: getQuoteStyle(result.meta.quote),
						path: result.value
					}
				};
			},
			JsdocTypeNamePath: (result, transform) => {
				let hasEventPrefix = false;
				let name;
				let quoteStyle;
				if (result.right.type === "JsdocTypeSpecialNamePath" && result.right.specialType === "event") {
					hasEventPrefix = true;
					name = result.right.value;
					quoteStyle = getQuoteStyle(result.right.meta.quote);
				} else {
					name = result.right.value;
					quoteStyle = getQuoteStyle(result.right.meta.quote);
				}
				const transformed = {
					type: getMemberType(result.pathType),
					owner: transform(result.left),
					name,
					quoteStyle,
					hasEventPrefix
				};
				if (transformed.owner.type === "MODULE") {
					const tModule = transformed.owner;
					transformed.owner = transformed.owner.value;
					tModule.value = transformed;
					return tModule;
				} else return transformed;
			},
			JsdocTypeUnion: (result, transform) => nestResults("UNION", result.elements.map(transform)),
			JsdocTypeParenthesis: (result, transform) => ({
				type: "PARENTHESIS",
				value: transform(assertRootResult(result.element))
			}),
			JsdocTypeNull: () => ({
				type: "NAME",
				name: "null"
			}),
			JsdocTypeUnknown: () => ({ type: "UNKNOWN" }),
			JsdocTypeStringValue: (result) => ({
				type: "STRING_VALUE",
				quoteStyle: getQuoteStyle(result.meta.quote),
				string: result.value
			}),
			JsdocTypeIntersection: (result, transform) => nestResults("INTERSECTION", result.elements.map(transform)),
			JsdocTypeNumber: (result) => ({
				type: "NUMBER_VALUE",
				number: result.value.toString()
			}),
			JsdocTypeSymbol: notAvailableTransform,
			JsdocTypeProperty: notAvailableTransform,
			JsdocTypePredicate: notAvailableTransform,
			JsdocTypeMappedType: notAvailableTransform,
			JsdocTypeIndexSignature: notAvailableTransform,
			JsdocTypeAsserts: notAvailableTransform,
			JsdocTypeReadonlyArray: notAvailableTransform,
			JsdocTypeAssertsPlain: notAvailableTransform,
			JsdocTypeConditional: notAvailableTransform,
			JsdocTypeTypeParameter: notAvailableTransform
		};
		function jtpTransform(result) {
			return transform(jtpRules, result);
		}
		function identityTransformRules() {
			return {
				JsdocTypeIntersection: (result, transform) => ({
					type: "JsdocTypeIntersection",
					elements: result.elements.map(transform)
				}),
				JsdocTypeGeneric: (result, transform) => ({
					type: "JsdocTypeGeneric",
					left: transform(result.left),
					elements: result.elements.map(transform),
					meta: {
						dot: result.meta.dot,
						brackets: result.meta.brackets
					}
				}),
				JsdocTypeNullable: (result) => result,
				JsdocTypeUnion: (result, transform) => ({
					type: "JsdocTypeUnion",
					elements: result.elements.map(transform)
				}),
				JsdocTypeUnknown: (result) => result,
				JsdocTypeUndefined: (result) => result,
				JsdocTypeTypeof: (result, transform) => ({
					type: "JsdocTypeTypeof",
					element: transform(result.element)
				}),
				JsdocTypeSymbol: (result, transform) => {
					const transformed = {
						type: "JsdocTypeSymbol",
						value: result.value
					};
					if (result.element !== void 0) transformed.element = transform(result.element);
					return transformed;
				},
				JsdocTypeOptional: (result, transform) => ({
					type: "JsdocTypeOptional",
					element: transform(result.element),
					meta: { position: result.meta.position }
				}),
				JsdocTypeObject: (result, transform) => ({
					type: "JsdocTypeObject",
					meta: { separator: "comma" },
					elements: result.elements.map(transform)
				}),
				JsdocTypeNumber: (result) => result,
				JsdocTypeNull: (result) => result,
				JsdocTypeNotNullable: (result, transform) => ({
					type: "JsdocTypeNotNullable",
					element: transform(result.element),
					meta: { position: result.meta.position }
				}),
				JsdocTypeSpecialNamePath: (result) => result,
				JsdocTypeObjectField: (result, transform) => ({
					type: "JsdocTypeObjectField",
					key: result.key,
					right: result.right === void 0 ? void 0 : transform(result.right),
					optional: result.optional,
					readonly: result.readonly,
					meta: result.meta
				}),
				JsdocTypeJsdocObjectField: (result, transform) => ({
					type: "JsdocTypeJsdocObjectField",
					left: transform(result.left),
					right: transform(result.right)
				}),
				JsdocTypeKeyValue: (result, transform) => {
					return {
						type: "JsdocTypeKeyValue",
						key: result.key,
						right: result.right === void 0 ? void 0 : transform(result.right),
						optional: result.optional,
						variadic: result.variadic
					};
				},
				JsdocTypeImport: (result, transform) => ({
					type: "JsdocTypeImport",
					element: transform(result.element)
				}),
				JsdocTypeAny: (result) => result,
				JsdocTypeStringValue: (result) => result,
				JsdocTypeNamePath: (result) => result,
				JsdocTypeVariadic: (result, transform) => {
					const transformed = {
						type: "JsdocTypeVariadic",
						meta: {
							position: result.meta.position,
							squareBrackets: result.meta.squareBrackets
						}
					};
					if (result.element !== void 0) transformed.element = transform(result.element);
					return transformed;
				},
				JsdocTypeTuple: (result, transform) => ({
					type: "JsdocTypeTuple",
					elements: result.elements.map(transform)
				}),
				JsdocTypeName: (result) => result,
				JsdocTypeFunction: (result, transform) => {
					const transformed = {
						type: "JsdocTypeFunction",
						arrow: result.arrow,
						parameters: result.parameters.map(transform),
						constructor: result.constructor,
						parenthesis: result.parenthesis
					};
					if (result.returnType !== void 0) transformed.returnType = transform(result.returnType);
					return transformed;
				},
				JsdocTypeKeyof: (result, transform) => ({
					type: "JsdocTypeKeyof",
					element: transform(result.element)
				}),
				JsdocTypeParenthesis: (result, transform) => ({
					type: "JsdocTypeParenthesis",
					element: transform(result.element)
				}),
				JsdocTypeProperty: (result) => result,
				JsdocTypePredicate: (result, transform) => ({
					type: "JsdocTypePredicate",
					left: transform(result.left),
					right: transform(result.right)
				}),
				JsdocTypeIndexSignature: (result, transform) => ({
					type: "JsdocTypeIndexSignature",
					key: result.key,
					right: transform(result.right)
				}),
				JsdocTypeMappedType: (result, transform) => ({
					type: "JsdocTypeMappedType",
					key: result.key,
					right: transform(result.right)
				}),
				JsdocTypeAsserts: (result, transform) => ({
					type: "JsdocTypeAsserts",
					left: transform(result.left),
					right: transform(result.right)
				}),
				JsdocTypeReadonlyArray: (result, transform) => ({
					type: "JsdocTypeReadonlyArray",
					element: transform(result.element)
				}),
				JsdocTypeAssertsPlain: (result, transform) => ({
					type: "JsdocTypeAssertsPlain",
					element: transform(result.element)
				}),
				JsdocTypeConditional: (result, transform) => ({
					type: "JsdocTypeConditional",
					checksType: transform(result.checksType),
					extendsType: transform(result.extendsType),
					trueType: transform(result.trueType),
					falseType: transform(result.falseType)
				}),
				JsdocTypeTypeParameter: (result, transform) => ({
					type: "JsdocTypeTypeParameter",
					name: transform(result.name),
					constraint: result.constraint !== void 0 ? transform(result.constraint) : void 0,
					defaultValue: result.defaultValue !== void 0 ? transform(result.defaultValue) : void 0
				})
			};
		}
		const visitorKeys = {
			JsdocTypeAny: [],
			JsdocTypeFunction: ["parameters", "returnType"],
			JsdocTypeGeneric: ["left", "elements"],
			JsdocTypeImport: [],
			JsdocTypeIndexSignature: ["right"],
			JsdocTypeIntersection: ["elements"],
			JsdocTypeKeyof: ["element"],
			JsdocTypeKeyValue: ["right"],
			JsdocTypeMappedType: ["right"],
			JsdocTypeName: [],
			JsdocTypeNamePath: ["left", "right"],
			JsdocTypeNotNullable: ["element"],
			JsdocTypeNull: [],
			JsdocTypeNullable: ["element"],
			JsdocTypeNumber: [],
			JsdocTypeObject: ["elements"],
			JsdocTypeObjectField: ["right"],
			JsdocTypeJsdocObjectField: ["left", "right"],
			JsdocTypeOptional: ["element"],
			JsdocTypeParenthesis: ["element"],
			JsdocTypeSpecialNamePath: [],
			JsdocTypeStringValue: [],
			JsdocTypeSymbol: ["element"],
			JsdocTypeTuple: ["elements"],
			JsdocTypeTypeof: ["element"],
			JsdocTypeUndefined: [],
			JsdocTypeUnion: ["elements"],
			JsdocTypeUnknown: [],
			JsdocTypeVariadic: ["element"],
			JsdocTypeProperty: [],
			JsdocTypePredicate: ["left", "right"],
			JsdocTypeAsserts: ["left", "right"],
			JsdocTypeReadonlyArray: ["element"],
			JsdocTypeAssertsPlain: ["element"],
			JsdocTypeConditional: [
				"checksType",
				"extendsType",
				"trueType",
				"falseType"
			],
			JsdocTypeTypeParameter: [
				"name",
				"constraint",
				"defaultValue"
			]
		};
		function _traverse(node, parentNode, property, onEnter, onLeave) {
			onEnter === null || onEnter === void 0 || onEnter(node, parentNode, property);
			const keysToVisit = visitorKeys[node.type];
			for (const key of keysToVisit) {
				const value = node[key];
				if (value !== void 0) if (Array.isArray(value)) for (const element of value) _traverse(element, node, key, onEnter, onLeave);
				else _traverse(value, node, key, onEnter, onLeave);
			}
			onLeave === null || onLeave === void 0 || onLeave(node, parentNode, property);
		}
		/**
		* A function to traverse an AST. It traverses it depth first.
		* @param node the node to start traversing at.
		* @param onEnter node visitor function that will be called on entering the node. This corresponds to preorder traversing.
		* @param onLeave node visitor function that will be called on leaving the node. This corresponds to postorder traversing.
		*/
		function traverse(node, onEnter, onLeave) {
			_traverse(node, void 0, void 0, onEnter, onLeave);
		}
		exports$1.catharsisTransform = catharsisTransform;
		exports$1.identityTransformRules = identityTransformRules;
		exports$1.jtpTransform = jtpTransform;
		exports$1.parse = parse;
		exports$1.stringify = stringify;
		exports$1.stringifyRules = stringifyRules;
		exports$1.transform = transform;
		exports$1.traverse = traverse;
		exports$1.tryParse = tryParse;
		exports$1.visitorKeys = visitorKeys;
	}));
}));
//#endregion
export { init_object as A, computeAccessibleDescription as C, init_isEqual as D, init_predicate as E, init_isPlainObject as F, isPlainObject as I, require_picocolors_browser as L, pickBy as M, init_mapValues as N, isEqual as O, mapValues as P, init_accessible_name as S, require_build as T, require_redent as _, init_stringify as a, init_dist as b, parse as c, g as d, init_deepsignal_core_module as f, require_css_escape as g, nanoid as h, init_main as i, init_pickBy as j, require_memoizerific as k, init_slash as l, init_index_browser as m, init_es6 as n, stringify$1 as o, l as p, require_lib as r, init_parse as s, require_dist as t, slash as u, require_min_indent as v, init_accessible_description as w, computeAccessibleName as x, require_lz_string as y };
