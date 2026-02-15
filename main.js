/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => {
  // webpackBootstrap
  /******/ var __webpack_modules__ = {
    /***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"(
      /*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
      module,
      __webpack_exports__,
      __webpack_require__,
    ) {
      eval(
        '{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ "./node_modules/css-loader/dist/runtime/noSourceMaps.js");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `/* ---- Base / Reset ---- */\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n:root {\n  --bg: #0b0c10;\n  --panel: #11131a;\n  --text: #e9e9ee;\n  --muted: #b6b7c2;\n  --line: rgba(255, 255, 255, 0.08);\n  --accent: #f5d67b; /* warm gold */\n  --shadow: 0 16px 40px rgba(0, 0, 0, 0.45);\n  --radius: 18px;\n}\n\nhtml,\nbody {\n  height: 100%;\n}\n\nbody {\n  margin: 0;\n  font-family:\n    ui-sans-serif,\n    system-ui,\n    -apple-system,\n    Segoe UI,\n    Roboto,\n    Arial,\n    "Apple Color Emoji",\n    "Segoe UI Emoji";\n  color: var(--text);\n  background:\n    radial-gradient(\n      900px 480px at 15% 10%,\n      rgba(245, 214, 123, 0.14),\n      transparent 60%\n    ),\n    radial-gradient(\n      700px 420px at 85% 25%,\n      rgba(255, 255, 255, 0.06),\n      transparent 55%\n    ),\n    var(--bg);\n  line-height: 1.55;\n}\n\n/* ---- Layout ---- */\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  border-bottom: 1px solid var(--line);\n  backdrop-filter: blur(10px);\n  background: rgba(11, 12, 16, 0.7);\n}\n\n.nav {\n  max-width: 980px;\n  margin: 0 auto;\n  padding: 14px 18px;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n\n.brand {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  margin-right: auto;\n}\n\n.brand__name {\n  font-weight: 750;\n  letter-spacing: 0.4px;\n}\n\n.brand__tag {\n  color: var(--muted);\n  font-size: 0.92rem;\n}\n\n.nav__buttons {\n  display: flex;\n  gap: 10px;\n}\n\n.nav button {\n  border: 1px solid var(--line);\n  background: rgba(255, 255, 255, 0.02);\n  color: var(--text);\n  padding: 10px 12px;\n  border-radius: 12px;\n  cursor: pointer;\n  font-weight: 600;\n  letter-spacing: 0.2px;\n  transition:\n    transform 120ms ease,\n    background 120ms ease,\n    border 120ms ease;\n}\n\n.nav button:hover {\n  transform: translateY(-1px);\n  border-color: rgba(245, 214, 123, 0.35);\n  background: rgba(245, 214, 123, 0.08);\n}\n\n.nav button.active {\n  border-color: rgba(245, 214, 123, 0.55);\n  background: rgba(245, 214, 123, 0.14);\n}\n\n#content {\n  max-width: 980px;\n  margin: 0 auto;\n  padding: 26px 18px 60px;\n}\n\n/* ---- Reusable UI ---- */\n.page {\n  display: grid;\n  gap: 16px;\n}\n\n.card {\n  background: linear-gradient(\n    180deg,\n    rgba(255, 255, 255, 0.03),\n    rgba(255, 255, 255, 0.015)\n  );\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow);\n  overflow: hidden;\n}\n\n.card__body {\n  padding: 18px;\n}\n\n.kicker {\n  color: var(--accent);\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  text-transform: uppercase;\n  font-size: 0.8rem;\n}\n\nh1,\nh2 {\n  margin: 8px 0 10px;\n  line-height: 1.15;\n}\n\np {\n  margin: 0;\n  color: var(--muted);\n}\n\n.split {\n  display: grid;\n  grid-template-columns: 1.3fr 1fr;\n  gap: 16px;\n}\n\n@media (max-width: 820px) {\n  .split {\n    grid-template-columns: 1fr;\n  }\n}\n\n.hero {\n  position: relative;\n  min-height: 260px;\n  display: grid;\n  align-content: end;\n  padding: 18px;\n}\n\n.hero::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(\n      900px 340px at 20% 20%,\n      rgba(245, 214, 123, 0.22),\n      transparent 55%\n    ),\n    radial-gradient(\n      700px 380px at 80% 30%,\n      rgba(255, 255, 255, 0.08),\n      transparent 60%\n    ),\n    linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(0, 0, 0, 0.24));\n}\n\n.hero > * {\n  position: relative;\n}\n\n.hero__title {\n  font-size: clamp(2rem, 3.5vw, 2.6rem);\n  margin: 8px 0 8px;\n}\n\n.pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 14px;\n}\n\n.pill {\n  border: 1px solid var(--line);\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.02);\n  padding: 8px 10px;\n  border-radius: 999px;\n  font-size: 0.92rem;\n}\n\n.grid-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n\n@media (max-width: 620px) {\n  .grid-2 {\n    grid-template-columns: 1fr;\n  }\n}\n\n.menu-item {\n  padding: 14px 16px;\n  border-top: 1px solid var(--line);\n  display: grid;\n  gap: 4px;\n}\n\n.menu-item:first-child {\n  border-top: 0;\n}\n\n.menu-item__top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.menu-item__name {\n  font-weight: 700;\n  color: var(--text);\n}\n\n.menu-item__price {\n  color: var(--accent);\n  font-weight: 800;\n}\n\n.footer-note {\n  padding-top: 6px;\n  color: rgba(182, 183, 194, 0.9);\n  font-size: 0.95rem;\n}\n\na {\n  color: var(--accent);\n  text-decoration: none;\n}\na:hover {\n  text-decoration: underline;\n}\n`, ""]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant_page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}',
      );

      /***/
    },

    /***/ "./node_modules/css-loader/dist/runtime/api.js"(
      /*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
      module,
    ) {
      eval(
        '{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = "";\n      var needLayer = typeof item[5] !== "undefined";\n      if (item[4]) {\n        content += "@supports (".concat(item[4], ") {");\n      }\n      if (item[2]) {\n        content += "@media ".concat(item[2], " {");\n      }\n      if (needLayer) {\n        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += "}";\n      }\n      if (item[2]) {\n        content += "}";\n      }\n      if (item[4]) {\n        content += "}";\n      }\n      return content;\n    }).join("");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === "string") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== "undefined") {\n        if (typeof item[5] === "undefined") {\n          item[5] = layer;\n        } else {\n          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = "".concat(supports);\n        } else {\n          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant_page/./node_modules/css-loader/dist/runtime/api.js?\n}',
      );

      /***/
    },

    /***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"(
      /*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
      module,
    ) {
      eval(
        "{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant_page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}",
      );

      /***/
    },

    /***/ "./src/style.css"(
      /*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
      __unused_webpack_module,
      __webpack_exports__,
      __webpack_require__,
    ) {
      eval(
        '{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/style.css");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant_page/./src/style.css?\n}',
      );

      /***/
    },

    /***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"(
      /*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
      module,
    ) {
      eval(
        '{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = "".concat(id, " ").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant_page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}',
      );

      /***/
    },

    /***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"(
      /*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
      module,
    ) {
      eval(
        '{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === "undefined") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error("Couldn\'t find a style target. This probably means that the value for the \'insert\' parameter is invalid.");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant_page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}',
      );

      /***/
    },

    /***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"(
      /*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
      module,
    ) {
      eval(
        '{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement("style");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant_page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}',
      );

      /***/
    },

    /***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"(
      /*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
      module,
      __unused_webpack_exports,
      __webpack_require__,
    ) {
      eval(
        '{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute("nonce", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant_page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}',
      );

      /***/
    },

    /***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"(
      /*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
      module,
    ) {
      eval(
        '{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = "";\n  if (obj.supports) {\n    css += "@supports (".concat(obj.supports, ") {");\n  }\n  if (obj.media) {\n    css += "@media ".concat(obj.media, " {");\n  }\n  var needLayer = typeof obj.layer !== "undefined";\n  if (needLayer) {\n    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += "}";\n  }\n  if (obj.media) {\n    css += "}";\n  }\n  if (obj.supports) {\n    css += "}";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== "undefined") {\n    css += "\\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === "undefined") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant_page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}',
      );

      /***/
    },

    /***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"(
      /*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
      module,
    ) {
      eval(
        "{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant_page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}",
      );

      /***/
    },

    /***/ "./src/contact.js"(
      /*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
      __unused_webpack___webpack_module__,
      __webpack_exports__,
      __webpack_require__,
    ) {
      eval(
        '{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   "default": () => (/* binding */ loadContact)\n/* harmony export */ });\nfunction loadContact() {\n  const content = document.getElementById("content");\n\n  const page = document.createElement("div");\n  page.className = "page";\n\n  const card = document.createElement("section");\n  card.className = "card";\n  card.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Contact</div>\n      <h1 style="margin-top:8px;">Come say hi.</h1>\n      <p>Reservations are optional. Walk-ins are always welcome.</p>\n    </div>\n\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Address</div>\n      </div>\n      <p>12 Basil Street, Downtown</p>\n    </div>\n\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Hours</div>\n      </div>\n      <p>Daily 11:30–22:00 (Last order 21:30)</p>\n    </div>\n\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Phone</div>\n      </div>\n      <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>\n    </div>\n\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Email</div>\n      </div>\n      <p><a href="mailto:hello@garlicpalace.example">hello@garlicpalace.example</a></p>\n    </div>\n  `;\n\n  page.appendChild(card);\n  content.appendChild(page);\n}\n\n\n//# sourceURL=webpack://restaurant_page/./src/contact.js?\n}',
      );

      /***/
    },

    /***/ "./src/home.js"(
      /*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
      __unused_webpack___webpack_module__,
      __webpack_exports__,
      __webpack_require__,
    ) {
      eval(
        '{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   "default": () => (/* binding */ loadHome)\n/* harmony export */ });\nfunction loadHome() {\n  const content = document.getElementById("content");\n\n  const page = document.createElement("div");\n  page.className = "page";\n\n  const hero = document.createElement("section");\n  hero.className = "card hero";\n  hero.innerHTML = `\n    <div class="kicker">Seasonal kitchen</div>\n    <h1 class="hero__title">Dinner that feels calm — and tastes loud.</h1>\n    <p>\n      Garlic Palace is a small, modern restaurant focused on fresh ingredients,\n      simple plates, and warm service. No clutter. Just good food.\n    </p>\n    <div class="pills">\n      <div class="pill">Walk-ins welcome</div>\n      <div class="pill">House-made pasta</div>\n      <div class="pill">Local vegetables</div>\n      <div class="pill">Soft jazz energy</div>\n    </div>\n  `;\n\n  const split = document.createElement("div");\n  split.className = "split";\n\n  const left = document.createElement("section");\n  left.className = "card";\n  left.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Our promise</div>\n      <h2>Simple menu, serious flavor.</h2>\n      <p>\n        We cook with a “less but better” mindset: clean sauces, careful seasoning,\n        and ingredients you can taste.\n      </p>\n      <p class="footer-note" style="margin-top:12px;">\n        Open daily: <strong>11:30–22:00</strong> • Last order: <strong>21:30</strong>\n      </p>\n    </div>\n  `;\n\n  const right = document.createElement("section");\n  right.className = "card";\n  right.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Today’s highlights</div>\n      <h2>Chef’s picks</h2>\n      <p>• Brown butter garlic noodles with lemon zest</p>\n      <p>• Charred broccoli with chili crunch</p>\n      <p>• Vanilla bean panna cotta</p>\n      <p class="footer-note" style="margin-top:12px;">\n        Tip: check the Menu tab for prices and full list.\n      </p>\n    </div>\n  `;\n\n  split.append(left, right);\n  page.append(hero, split);\n  content.appendChild(page);\n}\n\n\n//# sourceURL=webpack://restaurant_page/./src/home.js?\n}',
      );

      /***/
    },

    /***/ "./src/index.js"(
      /*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
      __unused_webpack___webpack_module__,
      __webpack_exports__,
      __webpack_require__,
    ) {
      eval(
        '{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ "./src/style.css");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.js */ "./src/home.js");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.js */ "./src/menu.js");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact.js */ "./src/contact.js");\n\n\n\n\n\nconst content = document.getElementById("content");\n\nfunction clearContent() {\n  content.innerHTML = "";\n}\n\nfunction setActive(buttonId) {\n  const buttons = document.querySelectorAll("nav button");\n  buttons.forEach((btn) => btn.classList.remove("active"));\n  document.getElementById(buttonId).classList.add("active");\n}\n\ndocument.getElementById("homeBtn").addEventListener("click", () => {\n  clearContent();\n  setActive("homeBtn");\n  (0,_home_js__WEBPACK_IMPORTED_MODULE_1__["default"])();\n});\n\ndocument.getElementById("menuBtn").addEventListener("click", () => {\n  clearContent();\n  setActive("menuBtn");\n  (0,_menu_js__WEBPACK_IMPORTED_MODULE_2__["default"])();\n});\n\ndocument.getElementById("contactBtn").addEventListener("click", () => {\n  clearContent();\n  setActive("contactBtn");\n  (0,_contact_js__WEBPACK_IMPORTED_MODULE_3__["default"])();\n});\n\n// default load\nsetActive("homeBtn");\n(0,_home_js__WEBPACK_IMPORTED_MODULE_1__["default"])();\n\n\n//# sourceURL=webpack://restaurant_page/./src/index.js?\n}',
      );

      /***/
    },

    /***/ "./src/menu.js"(
      /*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
      __unused_webpack___webpack_module__,
      __webpack_exports__,
      __webpack_require__,
    ) {
      eval(
        '{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   "default": () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu() {\n  const content = document.getElementById("content");\n\n  const page = document.createElement("div");\n  page.className = "page";\n\n  const top = document.createElement("section");\n  top.className = "card";\n  top.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Menu</div>\n      <h1 style="margin-top:8px;">Small list. Big comfort.</h1>\n      <p>All items are made fresh. Some dishes may sell out.</p>\n    </div>\n  `;\n\n  const grid = document.createElement("div");\n  grid.className = "grid-2";\n\n  const mains = document.createElement("section");\n  mains.className = "card";\n  mains.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Mains</div>\n      <h2>House favorites</h2>\n    </div>\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Garlic Butter Noodles</div>\n        <div class="menu-item__price">$12</div>\n      </div>\n      <p>Brown butter, lemon, parsley, toasted crumbs.</p>\n    </div>\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Roasted Chicken Plate</div>\n        <div class="menu-item__price">$16</div>\n      </div>\n      <p>Crispy skin, herb jus, seasonal greens.</p>\n    </div>\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Miso Mushroom Rice</div>\n        <div class="menu-item__price">$14</div>\n      </div>\n      <p>Umami mushrooms, miso glaze, scallions.</p>\n    </div>\n  `;\n\n  const sidesDessert = document.createElement("section");\n  sidesDessert.className = "card";\n  sidesDessert.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Sides & Dessert</div>\n      <h2>Shareable extras</h2>\n    </div>\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Charred Broccoli</div>\n        <div class="menu-item__price">$7</div>\n      </div>\n      <p>Garlic, chili crunch, sesame.</p>\n    </div>\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Crisp Potatoes</div>\n        <div class="menu-item__price">$6</div>\n      </div>\n      <p>Sea salt, rosemary, aioli.</p>\n    </div>\n    <div class="menu-item">\n      <div class="menu-item__top">\n        <div class="menu-item__name">Panna Cotta</div>\n        <div class="menu-item__price">$6</div>\n      </div>\n      <p>Vanilla bean, berry drizzle.</p>\n    </div>\n  `;\n\n  grid.append(mains, sidesDessert);\n\n  const note = document.createElement("section");\n  note.className = "card";\n  note.innerHTML = `\n    <div class="card__body">\n      <div class="kicker">Drinks</div>\n      <h2>Simple and fresh</h2>\n      <p>House iced tea ($3) • Sparkling water ($3) • Espresso ($3)</p>\n      <p class="footer-note" style="margin-top:12px;">\n        Allergies? Tell us — we can adjust many dishes.\n      </p>\n    </div>\n  `;\n\n  page.append(top, grid, note);\n  content.appendChild(page);\n}\n\n\n//# sourceURL=webpack://restaurant_page/./src/menu.js?\n}',
      );

      /***/
    },

    /******/
  };
  /************************************************************************/
  /******/ // The module cache
  /******/ var __webpack_module_cache__ = {};
  /******/
  /******/ // The require function
  /******/ function __webpack_require__(moduleId) {
    /******/ // Check if module is in cache
    /******/ var cachedModule = __webpack_module_cache__[moduleId];
    /******/ if (cachedModule !== undefined) {
      /******/ return cachedModule.exports;
      /******/
    }
    /******/ // Check if module exists (development only)
    /******/ if (__webpack_modules__[moduleId] === undefined) {
      /******/ var e = new Error("Cannot find module '" + moduleId + "'");
      /******/ e.code = "MODULE_NOT_FOUND";
      /******/ throw e;
      /******/
    }
    /******/ // Create a new module (and put it into the cache)
    /******/ var module = (__webpack_module_cache__[moduleId] = {
      /******/ id: moduleId,
      /******/ // no module.loaded needed
      /******/ exports: {},
      /******/
    });
    /******/
    /******/ // Execute the module function
    /******/ __webpack_modules__[moduleId](
      module,
      module.exports,
      __webpack_require__,
    );
    /******/
    /******/ // Return the exports of the module
    /******/ return module.exports;
    /******/
  }
  /******/
  /************************************************************************/
  /******/ /* webpack/runtime/compat get default export */
  /******/ (() => {
    /******/ // getDefaultExport function for compatibility with non-harmony modules
    /******/ __webpack_require__.n = (module) => {
      /******/ var getter =
        module && module.__esModule
          ? /******/ () => module["default"]
          : /******/ () => module;
      /******/ __webpack_require__.d(getter, { a: getter });
      /******/ return getter;
      /******/
    };
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/define property getters */
  /******/ (() => {
    /******/ // define getter functions for harmony exports
    /******/ __webpack_require__.d = (exports, definition) => {
      /******/ for (var key in definition) {
        /******/ if (
          __webpack_require__.o(definition, key) &&
          !__webpack_require__.o(exports, key)
        ) {
          /******/ Object.defineProperty(exports, key, {
            enumerable: true,
            get: definition[key],
          });
          /******/
        }
        /******/
      }
      /******/
    };
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/hasOwnProperty shorthand */
  /******/ (() => {
    /******/ __webpack_require__.o = (obj, prop) =>
      Object.prototype.hasOwnProperty.call(obj, prop);
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/make namespace object */
  /******/ (() => {
    /******/ // define __esModule on exports
    /******/ __webpack_require__.r = (exports) => {
      /******/ if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
        /******/ Object.defineProperty(exports, Symbol.toStringTag, {
          value: "Module",
        });
        /******/
      }
      /******/ Object.defineProperty(exports, "__esModule", { value: true });
      /******/
    };
    /******/
  })();
  /******/
  /******/ /* webpack/runtime/nonce */
  /******/ (() => {
    /******/ __webpack_require__.nc = undefined;
    /******/
  })();
  /******/
  /************************************************************************/
  /******/
  /******/ // startup
  /******/ // Load entry module and return exports
  /******/ // This entry module can't be inlined because the eval devtool is used.
  /******/ var __webpack_exports__ = __webpack_require__("./src/index.js");
  /******/
  /******/
})();
