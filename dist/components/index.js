import { createRequire } from 'module';

createRequire(import.meta.url);
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, o2, r2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((o2 = i2.constructor) && null != o2.getDerivedStateFromError && (i2.setState(o2.getDerivedStateFromError(n2)), r2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), r2 = i2.__d), r2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout;

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// src/components/GridBox.tsx
function slugify(v2) {
  return v2.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
var GridBox_default = (() => {
  const GridBox = ({ fileData, allFiles }) => {
    if (fileData.slug !== "index") return null;
    const sourceNotes = allFiles.filter((f3) => Boolean(f3.frontmatter?.type));
    const kinds = Array.from(new Set(sourceNotes.map((f3) => String(f3.frontmatter?.kind ?? "")).filter(Boolean))).sort();
    const modes = Array.from(new Set(sourceNotes.map((f3) => String(f3.frontmatter?.mode ?? "")).filter(Boolean))).sort();
    if (kinds.length === 0 || modes.length === 0) return null;
    const countFor = (kind, mode) => sourceNotes.filter((f3) => f3.frontmatter?.kind === kind && f3.frontmatter?.mode === mode).length;
    return /* @__PURE__ */ u2("div", { class: "grid-box mark-box", children: [
      /* @__PURE__ */ u2("p", { class: "section-label", children: "Browse by Category" }),
      /* @__PURE__ */ u2("table", { class: "index-grid", children: [
        /* @__PURE__ */ u2("tr", { children: [
          /* @__PURE__ */ u2("th", {}),
          modes.map((m2, i2) => /* @__PURE__ */ u2("th", { children: /* @__PURE__ */ u2("a", { href: `./mode/${slugify(m2)}`, style: "color:inherit;", children: m2 }) }, i2))
        ] }),
        kinds.map((k2, ki) => /* @__PURE__ */ u2("tr", { children: [
          /* @__PURE__ */ u2("th", { style: "text-align:left;", children: /* @__PURE__ */ u2("a", { href: `./kind/${slugify(k2)}`, style: "color:inherit;", children: k2 }) }),
          modes.map((m2, mi) => {
            const n2 = countFor(k2, m2);
            return /* @__PURE__ */ u2("td", { children: n2 > 0 ? /* @__PURE__ */ u2("a", { href: `./grid/${slugify(k2)}--${slugify(m2)}`, children: n2 }) : "\u2014" }, mi);
          })
        ] }, ki))
      ] })
    ] });
  };
  return GridBox;
});

export { GridBox_default as GridBox };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map