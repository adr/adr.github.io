// Zensical themes Mermaid through mermaid.initialize({ themeCSS }). It fills the triangle of a UML generalization
// (Mermaid: "marker extension classDiagram") with the background color of labels, which is light gray in dark mode:
// the triangle looks filled, but UML requires a hollow triangle. This appends a rule to Zensical's CSS:
// outline in the color of the lines, filled with the page background, so the triangle stays hollow.
(function () {
  var rule =
    ".marker.extension.classDiagram path, .marker.extension.classDiagram polygon {" +
    " stroke: var(--md-mermaid-edge-color) !important;" +
    " fill: var(--md-default-bg-color) !important; }";
  var current = window.mermaid;
  function wrap(m) {
    if (m && typeof m.initialize === "function" && !m.__umlPatched) {
      var initialize = m.initialize.bind(m);
      m.initialize = function (config) {
        config = Object.assign({}, config);
        config.themeCSS = (config.themeCSS || "") + rule;
        return initialize(config);
      };
      m.__umlPatched = true;
    }
    return m;
  }
  Object.defineProperty(window, "mermaid", {
    configurable: true,
    get: function () { return current; },
    set: function (m) { current = wrap(m); }
  });
  wrap(current);
})();
