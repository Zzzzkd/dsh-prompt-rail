window.__ModuleLoader__.load({ id: 'dsh-prompt-rail', factory: (require) => { var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/MessageJumpRail.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function MessageJumpRail({ items, jumpTo, t }) {
  const [activeKey, setActiveKey] = (0, import_react.useState)(null);
  const [selectedKey, setSelectedKey] = (0, import_react.useState)(null);
  if (items.length === 0) return null;
  const activeIndex = activeKey === null ? -1 : items.findIndex((item) => item.key === activeKey);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "nav",
    {
      className: "dsh_messageJumpRail_nav",
      "aria-label": t("navigator.aria"),
      onPointerLeave: () => {
        setActiveKey(null);
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh_messageJumpRail_items", children: items.map(({ key, summary }, index) => {
        const distance = activeIndex < 0 ? void 0 : Math.min(3, Math.abs(index - activeIndex));
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh_messageJumpRail_item",
            "data-distance": distance,
            "data-preview-active": activeKey === key || void 0,
            "data-selected": selectedKey === key || void 0,
            "aria-label": t("navigator.item", { summary }),
            "aria-current": selectedKey === key || void 0,
            onPointerEnter: () => {
              setActiveKey(key);
            },
            onFocus: () => {
              setActiveKey(key);
            },
            onBlur: () => {
              setActiveKey(null);
            },
            onClick: () => {
              setSelectedKey(key);
              jumpTo(key);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh_messageJumpRail_mark", "aria-hidden": true }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh_messageJumpRail_preview", "data-message-preview": summary, "aria-hidden": true })
            ]
          },
          key
        );
      }) })
    }
  );
}

// src/client/locales.ts
var zh = {
  "navigator.aria": "\u6D88\u606F\u8DF3\u8F6C",
  "navigator.item": "\u8DF3\u8F6C\u5230\u6D88\u606F\uFF1A{summary}"
};
var en = {
  "navigator.aria": "Message navigation",
  "navigator.item": "Jump to message: {summary}"
};
var NS = "message-jump-rail";

// src/client/styles.ts
var STYLE_ID = "dsh-prompt-rail-style";
var cssText = `
.dsh_messageJumpRail_nav {
  position: sticky;
  z-index: 9;
  top: 50%;
  left: 8px;
  width: 56px;
  height: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  align-items: flex-start;
  pointer-events: none;
}
.dsh_messageJumpRail_items {
  display: flex;
  flex-direction: column;
  width: 100%;
  transform: translateY(-50%);
  pointer-events: none;
}
.dsh_messageJumpRail_item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 56px;
  height: 10px;
  flex: 0 0 10px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  pointer-events: auto;
}
.dsh_messageJumpRail_mark {
  display: block;
  width: 8px;
  height: 3px;
  border-radius: 1px;
  background: var(--dsw-alias-label-caption);
  transition: width 120ms ease, background-color 120ms ease;
}
.dsh_messageJumpRail_preview {
  position: absolute;
  top: 50%;
  left: 36px;
  z-index: 1;
  width: min(300px, calc(100vw - 96px));
  max-height: 72px;
  overflow: hidden;
  padding: 12px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  background: var(--dsw-specific-tip);
  box-shadow: var(--dsw-shadow-lv1);
  opacity: 0;
  pointer-events: none;
  transform: translate(-4px, -50%);
  transition: opacity 120ms ease, transform 120ms ease;
}
.dsh_messageJumpRail_preview::after { content: attr(data-message-preview); }
.dsh_messageJumpRail_item[data-distance='0'] .dsh_messageJumpRail_mark { width: 28px; }
.dsh_messageJumpRail_item[data-distance='1'] .dsh_messageJumpRail_mark { width: 20px; }
.dsh_messageJumpRail_item[data-distance='2'] .dsh_messageJumpRail_mark { width: 14px; }
.dsh_messageJumpRail_item[data-distance='3'] .dsh_messageJumpRail_mark { width: 10px; }
.dsh_messageJumpRail_item[data-distance='0'] .dsh_messageJumpRail_mark,
.dsh_messageJumpRail_item[data-selected] .dsh_messageJumpRail_mark {
  background: var(--dsw-alias-label-primary);
}
.dsh_messageJumpRail_item[data-preview-active] .dsh_messageJumpRail_preview {
  opacity: 1;
  transform: translate(0, -50%);
}
.dsh_messageJumpRail_item:focus-visible { outline: none; }
@media (max-width: 980px) {
  .dsh_messageJumpRail_preview { left: 28px; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh_messageJumpRail_mark,
  .dsh_messageJumpRail_preview { transition: none; }
}
`;
function adoptStyles() {
  if (document.getElementById(STYLE_ID) !== null) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = cssText;
  document.head.appendChild(style);
}

// src/client/index.ts
var inject = ["slots", "locale"];
function apply(ctx) {
  adoptStyles();
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-prompt-rail: dictionaries");
  ctx.slots.inject("conversation.chat.navigator", () => ctx.slots.register({
    name: "conversation.chat.navigator",
    id: "message-jump-rail",
    order: 0,
    locale: NS
  }, MessageJumpRail));
}
return module.exports; } });
//# sourceMappingURL=client.js.map
