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

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => QuickLineDeletePlugin
});
module.exports = __toCommonJS(main_exports);
var import_view = require("@codemirror/view");
var import_obsidian = require("obsidian");
var DeleteLineWidget = class extends import_view.WidgetType {
  toDOM(view) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quick-line-delete-button";
    button.textContent = "\xD7";
    button.setAttribute("aria-label", "Delete current line");
    button.title = "Delete current line";
    button.addEventListener("mousedown", (event) => {
      if (event.button === 0) event.preventDefault();
    });
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const { doc, selection } = view.state;
      const line = doc.lineAt(selection.main.head);
      let from = line.from;
      let to = line.to;
      if (line.to < doc.length) {
        to++;
      } else if (line.from > 0) {
        from--;
      }
      view.dispatch({ changes: { from, to } });
      view.focus();
    });
    return button;
  }
  eq() {
    return true;
  }
  ignoreEvent() {
    return false;
  }
};
var ActiveLineDeleteView = class {
  constructor(view) {
    this.view = view;
    this.decorations = this.buildDecorations();
  }
  update(update) {
    if (update.docChanged || update.selectionSet || update.viewportChanged) {
      this.view = update.view;
      this.decorations = this.buildDecorations();
    }
  }
  buildDecorations() {
    const line = this.view.state.doc.lineAt(this.view.state.selection.main.head);
    return import_view.Decoration.set(
      [
        import_view.Decoration.line({ class: "quick-line-delete-active" }).range(line.from),
        import_view.Decoration.widget({ widget: new DeleteLineWidget(), side: 1 }).range(line.to)
      ],
      true
    );
  }
};
var activeLineDeleteExtension = import_view.ViewPlugin.fromClass(ActiveLineDeleteView, {
  decorations: (plugin) => plugin.decorations
});
var QuickLineDeletePlugin = class extends import_obsidian.Plugin {
  onload() {
    this.registerEditorExtension(activeLineDeleteExtension);
  }
};
